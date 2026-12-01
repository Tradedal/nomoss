// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type RouteTableAssociationStateCode =
  | "associating"
  | "associated"
  | "disassociating"
  | "disassociated"
  | "failed";

export const RouteTableAssociationStateCode = Schema.Literals([
  "associating",
  "associated",
  "disassociating",
  "disassociated",
  "failed",
]).annotate({ identifier: "RouteTableAssociationStateCode" });

export type RouteTableAssociationState = {
  readonly State?: RouteTableAssociationStateCode;
  readonly StatusMessage?: string;
};

export const RouteTableAssociationState = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(RouteTableAssociationStateCode),
      StatusMessage: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "RouteTableAssociationState" }),
    {
      State: "state",
      StatusMessage: "statusMessage",
    },
  ),
);

export type SubnetCidrBlockStateCode =
  | "associating"
  | "associated"
  | "disassociating"
  | "disassociated"
  | "failing"
  | "failed";

export const SubnetCidrBlockStateCode = Schema.Literals([
  "associating",
  "associated",
  "disassociating",
  "disassociated",
  "failing",
  "failed",
]).annotate({ identifier: "SubnetCidrBlockStateCode" });

export type SubnetCidrBlockState = {
  readonly State?: SubnetCidrBlockStateCode;
  readonly StatusMessage?: string;
};

export const SubnetCidrBlockState = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(SubnetCidrBlockStateCode),
      StatusMessage: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "SubnetCidrBlockState" }),
    {
      State: "state",
      StatusMessage: "statusMessage",
    },
  ),
);

export type Ipv6AddressAttribute = "public" | "private";

export const Ipv6AddressAttribute = Schema.Literals([
  "public",
  "private",
]).annotate({ identifier: "Ipv6AddressAttribute" });

export type IpSource = "amazon" | "byoip" | "none";

export const IpSource = Schema.Literals(["amazon", "byoip", "none"]).annotate({
  identifier: "IpSource",
});

export type SubnetIpv6CidrBlockAssociation = {
  readonly AssociationId?: string;
  readonly Ipv6CidrBlock?: string;
  readonly Ipv6CidrBlockState?: SubnetCidrBlockState;
  readonly Ipv6AddressAttribute?: Ipv6AddressAttribute;
  readonly IpSource?: IpSource;
};

export const SubnetIpv6CidrBlockAssociation = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      AssociationId: Schema.optionalKey(Schema.String),
      Ipv6CidrBlock: Schema.optionalKey(Schema.String),
      Ipv6CidrBlockState: Schema.optionalKey(SubnetCidrBlockState),
      Ipv6AddressAttribute: Schema.optionalKey(Ipv6AddressAttribute),
      IpSource: Schema.optionalKey(IpSource),
    }).annotate({ identifier: "SubnetIpv6CidrBlockAssociation" }),
    {
      AssociationId: "associationId",
      Ipv6CidrBlock: "ipv6CidrBlock",
      Ipv6CidrBlockState: "ipv6CidrBlockState",
      Ipv6AddressAttribute: "ipv6AddressAttribute",
      IpSource: "ipSource",
    },
  ),
);

export type AttachmentStatus =
  | "attaching"
  | "attached"
  | "detaching"
  | "detached"
  | "available";

export const AttachmentStatus = Schema.Literals([
  "attaching",
  "attached",
  "detaching",
  "detached",
  "available",
]).annotate({ identifier: "AttachmentStatus" });

export type VpcAttachment = {
  readonly VpcId?: string;
  readonly State?: AttachmentStatus;
};

export const VpcAttachment = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      VpcId: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(AttachmentStatus),
    }).annotate({ identifier: "VpcAttachment" }),
    {
      VpcId: "vpcId",
      State: "state",
    },
  ),
);

export type InternetGatewayAttachment = {
  readonly State?: AttachmentStatus;
  readonly VpcId?: string;
};

export const InternetGatewayAttachment = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(AttachmentStatus),
      VpcId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "InternetGatewayAttachment" }),
    {
      State: "state",
      VpcId: "vpcId",
    },
  ),
);

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Tag" }),
    {
      Key: "key",
      Value: "value",
    },
  ),
);

export type InternetGateway = {
  readonly Attachments?: globalThis.ReadonlyArray<InternetGatewayAttachment>;
  readonly InternetGatewayId?: string;
  readonly OwnerId?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const InternetGateway = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Attachments: Schema.optionalKey(
        awsXmlList(Schema.Array(InternetGatewayAttachment), "item"),
      ),
      InternetGatewayId: Schema.optionalKey(Schema.String),
      OwnerId: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
    }).annotate({ identifier: "InternetGateway" }),
    {
      Attachments: "attachmentSet",
      InternetGatewayId: "internetGatewayId",
      OwnerId: "ownerId",
      Tags: "tagSet",
    },
  ),
);

export type RouteTableAssociation = {
  readonly Main?: boolean;
  readonly RouteTableAssociationId?: string;
  readonly RouteTableId?: string;
  readonly SubnetId?: string;
  readonly GatewayId?: string;
  readonly PublicIpv4Pool?: string;
  readonly AssociationState?: RouteTableAssociationState;
};

export const RouteTableAssociation = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Main: Schema.optionalKey(Schema.Boolean),
      RouteTableAssociationId: Schema.optionalKey(Schema.String),
      RouteTableId: Schema.optionalKey(Schema.String),
      SubnetId: Schema.optionalKey(Schema.String),
      GatewayId: Schema.optionalKey(Schema.String),
      PublicIpv4Pool: Schema.optionalKey(Schema.String),
      AssociationState: Schema.optionalKey(RouteTableAssociationState),
    }).annotate({ identifier: "RouteTableAssociation" }),
    {
      Main: "main",
      RouteTableAssociationId: "routeTableAssociationId",
      RouteTableId: "routeTableId",
      SubnetId: "subnetId",
      GatewayId: "gatewayId",
      PublicIpv4Pool: "publicIpv4Pool",
      AssociationState: "associationState",
    },
  ),
);

export type PropagatingVgw = { readonly GatewayId?: string };

export const PropagatingVgw = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({ GatewayId: Schema.optionalKey(Schema.String) }).annotate({
      identifier: "PropagatingVgw",
    }),
    {
      GatewayId: "gatewayId",
    },
  ),
);

export type RouteOrigin =
  | "CreateRouteTable"
  | "CreateRoute"
  | "EnableVgwRoutePropagation"
  | "Advertisement";

export const RouteOrigin = Schema.Literals([
  "CreateRouteTable",
  "CreateRoute",
  "EnableVgwRoutePropagation",
  "Advertisement",
]).annotate({ identifier: "RouteOrigin" });

export type RouteState = "active" | "blackhole" | "filtered";

export const RouteState = Schema.Literals([
  "active",
  "blackhole",
  "filtered",
]).annotate({ identifier: "RouteState" });

export type Route = {
  readonly DestinationCidrBlock?: string;
  readonly DestinationIpv6CidrBlock?: string;
  readonly DestinationPrefixListId?: string;
  readonly EgressOnlyInternetGatewayId?: string;
  readonly GatewayId?: string;
  readonly InstanceId?: string;
  readonly InstanceOwnerId?: string;
  readonly NatGatewayId?: string;
  readonly TransitGatewayId?: string;
  readonly LocalGatewayId?: string;
  readonly CarrierGatewayId?: string;
  readonly NetworkInterfaceId?: string;
  readonly Origin?: RouteOrigin;
  readonly State?: RouteState;
  readonly VpcPeeringConnectionId?: string;
  readonly CoreNetworkArn?: string;
  readonly OdbNetworkArn?: string;
  readonly IpAddress?: string;
};

export const Route = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      DestinationCidrBlock: Schema.optionalKey(Schema.String),
      DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
      DestinationPrefixListId: Schema.optionalKey(Schema.String),
      EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
      GatewayId: Schema.optionalKey(Schema.String),
      InstanceId: Schema.optionalKey(Schema.String),
      InstanceOwnerId: Schema.optionalKey(Schema.String),
      NatGatewayId: Schema.optionalKey(Schema.String),
      TransitGatewayId: Schema.optionalKey(Schema.String),
      LocalGatewayId: Schema.optionalKey(Schema.String),
      CarrierGatewayId: Schema.optionalKey(Schema.String),
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      Origin: Schema.optionalKey(RouteOrigin),
      State: Schema.optionalKey(RouteState),
      VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
      CoreNetworkArn: Schema.optionalKey(Schema.String),
      OdbNetworkArn: Schema.optionalKey(Schema.String),
      IpAddress: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Route" }),
    {
      DestinationCidrBlock: "destinationCidrBlock",
      DestinationIpv6CidrBlock: "destinationIpv6CidrBlock",
      DestinationPrefixListId: "destinationPrefixListId",
      EgressOnlyInternetGatewayId: "egressOnlyInternetGatewayId",
      GatewayId: "gatewayId",
      InstanceId: "instanceId",
      InstanceOwnerId: "instanceOwnerId",
      NatGatewayId: "natGatewayId",
      TransitGatewayId: "transitGatewayId",
      LocalGatewayId: "localGatewayId",
      CarrierGatewayId: "carrierGatewayId",
      NetworkInterfaceId: "networkInterfaceId",
      Origin: "origin",
      State: "state",
      VpcPeeringConnectionId: "vpcPeeringConnectionId",
      CoreNetworkArn: "coreNetworkArn",
      OdbNetworkArn: "odbNetworkArn",
      IpAddress: "ipAddress",
    },
  ),
);

export type RouteTable = {
  readonly Associations?: globalThis.ReadonlyArray<RouteTableAssociation>;
  readonly PropagatingVgws?: globalThis.ReadonlyArray<PropagatingVgw>;
  readonly RouteTableId?: string;
  readonly Routes?: globalThis.ReadonlyArray<Route>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VpcId?: string;
  readonly OwnerId?: string;
};

export const RouteTable = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Associations: Schema.optionalKey(
        awsXmlList(Schema.Array(RouteTableAssociation), "item"),
      ),
      PropagatingVgws: Schema.optionalKey(
        awsXmlList(Schema.Array(PropagatingVgw), "item"),
      ),
      RouteTableId: Schema.optionalKey(Schema.String),
      Routes: Schema.optionalKey(awsXmlList(Schema.Array(Route), "item")),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      VpcId: Schema.optionalKey(Schema.String),
      OwnerId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "RouteTable" }),
    {
      Associations: "associationSet",
      PropagatingVgws: "propagatingVgwSet",
      RouteTableId: "routeTableId",
      Routes: "routeSet",
      Tags: "tagSet",
      VpcId: "vpcId",
      OwnerId: "ownerId",
    },
  ),
);

export type HostnameType = "ip-name" | "resource-name";

export const HostnameType = Schema.Literals([
  "ip-name",
  "resource-name",
]).annotate({ identifier: "HostnameType" });

export type PrivateDnsNameOptionsOnLaunch = {
  readonly HostnameType?: HostnameType;
  readonly EnableResourceNameDnsARecord?: boolean;
  readonly EnableResourceNameDnsAAAARecord?: boolean;
};

export const PrivateDnsNameOptionsOnLaunch = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      HostnameType: Schema.optionalKey(HostnameType),
      EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
      EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "PrivateDnsNameOptionsOnLaunch" }),
    {
      HostnameType: "hostnameType",
      EnableResourceNameDnsARecord: "enableResourceNameDnsARecord",
      EnableResourceNameDnsAAAARecord: "enableResourceNameDnsAAAARecord",
    },
  ),
);

export type BlockPublicAccessMode =
  | "off"
  | "block-bidirectional"
  | "block-ingress";

export const BlockPublicAccessMode = Schema.Literals([
  "off",
  "block-bidirectional",
  "block-ingress",
]).annotate({ identifier: "BlockPublicAccessMode" });

export type BlockPublicAccessStates = {
  readonly InternetGatewayBlockMode?: BlockPublicAccessMode;
};

export const BlockPublicAccessStates = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      InternetGatewayBlockMode: Schema.optionalKey(BlockPublicAccessMode),
    }).annotate({ identifier: "BlockPublicAccessStates" }),
    {
      InternetGatewayBlockMode: "internetGatewayBlockMode",
    },
  ),
);

export type SubnetState =
  | "pending"
  | "available"
  | "unavailable"
  | "failed"
  | "failed-insufficient-capacity";

export const SubnetState = Schema.Literals([
  "pending",
  "available",
  "unavailable",
  "failed",
  "failed-insufficient-capacity",
]).annotate({ identifier: "SubnetState" });

export type Subnet = {
  readonly AvailabilityZoneId?: string;
  readonly EnableLniAtDeviceIndex?: number;
  readonly MapCustomerOwnedIpOnLaunch?: boolean;
  readonly CustomerOwnedIpv4Pool?: string;
  readonly OwnerId?: string;
  readonly AssignIpv6AddressOnCreation?: boolean;
  readonly Ipv6CidrBlockAssociationSet?: globalThis.ReadonlyArray<SubnetIpv6CidrBlockAssociation>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly SubnetArn?: string;
  readonly OutpostArn?: string;
  readonly EnableDns64?: boolean;
  readonly Ipv6Native?: boolean;
  readonly PrivateDnsNameOptionsOnLaunch?: PrivateDnsNameOptionsOnLaunch;
  readonly BlockPublicAccessStates?: BlockPublicAccessStates;
  readonly Type?: string;
  readonly SubnetId?: string;
  readonly State?: SubnetState;
  readonly VpcId?: string;
  readonly CidrBlock?: string;
  readonly AvailableIpAddressCount?: number;
  readonly AvailabilityZone?: string;
  readonly DefaultForAz?: boolean;
  readonly MapPublicIpOnLaunch?: boolean;
};

export const Subnet = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      EnableLniAtDeviceIndex: Schema.optionalKey(Schema.Finite),
      MapCustomerOwnedIpOnLaunch: Schema.optionalKey(Schema.Boolean),
      CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
      OwnerId: Schema.optionalKey(Schema.String),
      AssignIpv6AddressOnCreation: Schema.optionalKey(Schema.Boolean),
      Ipv6CidrBlockAssociationSet: Schema.optionalKey(
        awsXmlList(Schema.Array(SubnetIpv6CidrBlockAssociation), "item"),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      SubnetArn: Schema.optionalKey(Schema.String),
      OutpostArn: Schema.optionalKey(Schema.String),
      EnableDns64: Schema.optionalKey(Schema.Boolean),
      Ipv6Native: Schema.optionalKey(Schema.Boolean),
      PrivateDnsNameOptionsOnLaunch: Schema.optionalKey(
        PrivateDnsNameOptionsOnLaunch,
      ),
      BlockPublicAccessStates: Schema.optionalKey(BlockPublicAccessStates),
      Type: Schema.optionalKey(Schema.String),
      SubnetId: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(SubnetState),
      VpcId: Schema.optionalKey(Schema.String),
      CidrBlock: Schema.optionalKey(Schema.String),
      AvailableIpAddressCount: Schema.optionalKey(Schema.Finite),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      DefaultForAz: Schema.optionalKey(Schema.Boolean),
      MapPublicIpOnLaunch: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "Subnet" }),
    {
      AvailabilityZoneId: "availabilityZoneId",
      EnableLniAtDeviceIndex: "enableLniAtDeviceIndex",
      MapCustomerOwnedIpOnLaunch: "mapCustomerOwnedIpOnLaunch",
      CustomerOwnedIpv4Pool: "customerOwnedIpv4Pool",
      OwnerId: "ownerId",
      AssignIpv6AddressOnCreation: "assignIpv6AddressOnCreation",
      Ipv6CidrBlockAssociationSet: "ipv6CidrBlockAssociationSet",
      Tags: "tagSet",
      SubnetArn: "subnetArn",
      OutpostArn: "outpostArn",
      EnableDns64: "enableDns64",
      Ipv6Native: "ipv6Native",
      PrivateDnsNameOptionsOnLaunch: "privateDnsNameOptionsOnLaunch",
      BlockPublicAccessStates: "blockPublicAccessStates",
      Type: "type",
      SubnetId: "subnetId",
      State: "state",
      VpcId: "vpcId",
      CidrBlock: "cidrBlock",
      AvailableIpAddressCount: "availableIpAddressCount",
      AvailabilityZone: "availabilityZone",
      DefaultForAz: "defaultForAz",
      MapPublicIpOnLaunch: "mapPublicIpOnLaunch",
    },
  ),
);

export type Tenancy = "default" | "dedicated" | "host";

export const Tenancy = Schema.Literals([
  "default",
  "dedicated",
  "host",
]).annotate({ identifier: "Tenancy" });

export type VpcCidrBlockStateCode =
  | "associating"
  | "associated"
  | "disassociating"
  | "disassociated"
  | "failing"
  | "failed";

export const VpcCidrBlockStateCode = Schema.Literals([
  "associating",
  "associated",
  "disassociating",
  "disassociated",
  "failing",
  "failed",
]).annotate({ identifier: "VpcCidrBlockStateCode" });

export type VpcCidrBlockState = {
  readonly State?: VpcCidrBlockStateCode;
  readonly StatusMessage?: string;
};

export const VpcCidrBlockState = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(VpcCidrBlockStateCode),
      StatusMessage: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "VpcCidrBlockState" }),
    {
      State: "state",
      StatusMessage: "statusMessage",
    },
  ),
);

export type VpcIpv6CidrBlockAssociation = {
  readonly AssociationId?: string;
  readonly Ipv6CidrBlock?: string;
  readonly Ipv6CidrBlockState?: VpcCidrBlockState;
  readonly NetworkBorderGroup?: string;
  readonly Ipv6Pool?: string;
  readonly Ipv6AddressAttribute?: Ipv6AddressAttribute;
  readonly IpSource?: IpSource;
};

export const VpcIpv6CidrBlockAssociation = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      AssociationId: Schema.optionalKey(Schema.String),
      Ipv6CidrBlock: Schema.optionalKey(Schema.String),
      Ipv6CidrBlockState: Schema.optionalKey(VpcCidrBlockState),
      NetworkBorderGroup: Schema.optionalKey(Schema.String),
      Ipv6Pool: Schema.optionalKey(Schema.String),
      Ipv6AddressAttribute: Schema.optionalKey(Ipv6AddressAttribute),
      IpSource: Schema.optionalKey(IpSource),
    }).annotate({ identifier: "VpcIpv6CidrBlockAssociation" }),
    {
      AssociationId: "associationId",
      Ipv6CidrBlock: "ipv6CidrBlock",
      Ipv6CidrBlockState: "ipv6CidrBlockState",
      NetworkBorderGroup: "networkBorderGroup",
      Ipv6Pool: "ipv6Pool",
      Ipv6AddressAttribute: "ipv6AddressAttribute",
      IpSource: "ipSource",
    },
  ),
);

export type VpcCidrBlockAssociation = {
  readonly AssociationId?: string;
  readonly CidrBlock?: string;
  readonly CidrBlockState?: VpcCidrBlockState;
};

export const VpcCidrBlockAssociation = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      AssociationId: Schema.optionalKey(Schema.String),
      CidrBlock: Schema.optionalKey(Schema.String),
      CidrBlockState: Schema.optionalKey(VpcCidrBlockState),
    }).annotate({ identifier: "VpcCidrBlockAssociation" }),
    {
      AssociationId: "associationId",
      CidrBlock: "cidrBlock",
      CidrBlockState: "cidrBlockState",
    },
  ),
);

export type VpcEncryptionControlMode = "monitor" | "enforce";

export const VpcEncryptionControlMode = Schema.Literals([
  "monitor",
  "enforce",
]).annotate({ identifier: "VpcEncryptionControlMode" });

export type VpcEncryptionControlState =
  | "enforce-in-progress"
  | "monitor-in-progress"
  | "enforce-failed"
  | "monitor-failed"
  | "deleting"
  | "deleted"
  | "available"
  | "creating"
  | "delete-failed";

export const VpcEncryptionControlState = Schema.Literals([
  "enforce-in-progress",
  "monitor-in-progress",
  "enforce-failed",
  "monitor-failed",
  "deleting",
  "deleted",
  "available",
  "creating",
  "delete-failed",
]).annotate({ identifier: "VpcEncryptionControlState" });

export type VpcEncryptionControlExclusionState =
  | "enabling"
  | "enabled"
  | "disabling"
  | "disabled";

export const VpcEncryptionControlExclusionState = Schema.Literals([
  "enabling",
  "enabled",
  "disabling",
  "disabled",
]).annotate({ identifier: "VpcEncryptionControlExclusionState" });

export type VpcEncryptionControlExclusion = {
  readonly State?: VpcEncryptionControlExclusionState;
  readonly StateMessage?: string;
};

export const VpcEncryptionControlExclusion = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(VpcEncryptionControlExclusionState),
      StateMessage: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "VpcEncryptionControlExclusion" }),
    {
      State: "state",
      StateMessage: "stateMessage",
    },
  ),
);

export type VpcEncryptionControlExclusions = {
  readonly InternetGateway?: VpcEncryptionControlExclusion;
  readonly EgressOnlyInternetGateway?: VpcEncryptionControlExclusion;
  readonly NatGateway?: VpcEncryptionControlExclusion;
  readonly VirtualPrivateGateway?: VpcEncryptionControlExclusion;
  readonly VpcPeering?: VpcEncryptionControlExclusion;
  readonly Lambda?: VpcEncryptionControlExclusion;
  readonly VpcLattice?: VpcEncryptionControlExclusion;
  readonly ElasticFileSystem?: VpcEncryptionControlExclusion;
};

export const VpcEncryptionControlExclusions = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      InternetGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
      EgressOnlyInternetGateway: Schema.optionalKey(
        VpcEncryptionControlExclusion,
      ),
      NatGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
      VirtualPrivateGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
      VpcPeering: Schema.optionalKey(VpcEncryptionControlExclusion),
      Lambda: Schema.optionalKey(VpcEncryptionControlExclusion),
      VpcLattice: Schema.optionalKey(VpcEncryptionControlExclusion),
      ElasticFileSystem: Schema.optionalKey(VpcEncryptionControlExclusion),
    }).annotate({ identifier: "VpcEncryptionControlExclusions" }),
    {
      InternetGateway: "internetGateway",
      EgressOnlyInternetGateway: "egressOnlyInternetGateway",
      NatGateway: "natGateway",
      VirtualPrivateGateway: "virtualPrivateGateway",
      VpcPeering: "vpcPeering",
      Lambda: "lambda",
      VpcLattice: "vpcLattice",
      ElasticFileSystem: "elasticFileSystem",
    },
  ),
);

export type VpcEncryptionControl = {
  readonly VpcId?: string;
  readonly VpcEncryptionControlId?: string;
  readonly Mode?: VpcEncryptionControlMode;
  readonly State?: VpcEncryptionControlState;
  readonly StateMessage?: string;
  readonly ResourceExclusions?: VpcEncryptionControlExclusions;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const VpcEncryptionControl = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      VpcId: Schema.optionalKey(Schema.String),
      VpcEncryptionControlId: Schema.optionalKey(Schema.String),
      Mode: Schema.optionalKey(VpcEncryptionControlMode),
      State: Schema.optionalKey(VpcEncryptionControlState),
      StateMessage: Schema.optionalKey(Schema.String),
      ResourceExclusions: Schema.optionalKey(VpcEncryptionControlExclusions),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
    }).annotate({ identifier: "VpcEncryptionControl" }),
    {
      VpcId: "vpcId",
      VpcEncryptionControlId: "vpcEncryptionControlId",
      Mode: "mode",
      State: "state",
      StateMessage: "stateMessage",
      ResourceExclusions: "resourceExclusions",
      Tags: "tagSet",
    },
  ),
);

export type VpcState = "pending" | "available" | "deleting";

export const VpcState = Schema.Literals([
  "pending",
  "available",
  "deleting",
]).annotate({ identifier: "VpcState" });

export type Vpc = {
  readonly OwnerId?: string;
  readonly InstanceTenancy?: Tenancy;
  readonly Ipv6CidrBlockAssociationSet?: globalThis.ReadonlyArray<VpcIpv6CidrBlockAssociation>;
  readonly CidrBlockAssociationSet?: globalThis.ReadonlyArray<VpcCidrBlockAssociation>;
  readonly IsDefault?: boolean;
  readonly EncryptionControl?: VpcEncryptionControl;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly BlockPublicAccessStates?: BlockPublicAccessStates;
  readonly VpcId?: string;
  readonly State?: VpcState;
  readonly CidrBlock?: string;
  readonly DhcpOptionsId?: string;
};

export const Vpc = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      OwnerId: Schema.optionalKey(Schema.String),
      InstanceTenancy: Schema.optionalKey(Tenancy),
      Ipv6CidrBlockAssociationSet: Schema.optionalKey(
        awsXmlList(Schema.Array(VpcIpv6CidrBlockAssociation), "item"),
      ),
      CidrBlockAssociationSet: Schema.optionalKey(
        awsXmlList(Schema.Array(VpcCidrBlockAssociation), "item"),
      ),
      IsDefault: Schema.optionalKey(Schema.Boolean),
      EncryptionControl: Schema.optionalKey(VpcEncryptionControl),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      BlockPublicAccessStates: Schema.optionalKey(BlockPublicAccessStates),
      VpcId: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(VpcState),
      CidrBlock: Schema.optionalKey(Schema.String),
      DhcpOptionsId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Vpc" }),
    {
      OwnerId: "ownerId",
      InstanceTenancy: "instanceTenancy",
      Ipv6CidrBlockAssociationSet: "ipv6CidrBlockAssociationSet",
      CidrBlockAssociationSet: "cidrBlockAssociationSet",
      IsDefault: "isDefault",
      EncryptionControl: "encryptionControl",
      Tags: "tagSet",
      BlockPublicAccessStates: "blockPublicAccessStates",
      VpcId: "vpcId",
      State: "state",
      CidrBlock: "cidrBlock",
      DhcpOptionsId: "dhcpOptionsId",
    },
  ),
);

export type NetworkAclAssociation = {
  readonly NetworkAclAssociationId?: string;
  readonly NetworkAclId?: string;
  readonly SubnetId?: string;
};

export const NetworkAclAssociation = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      NetworkAclAssociationId: Schema.optionalKey(Schema.String),
      NetworkAclId: Schema.optionalKey(Schema.String),
      SubnetId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "NetworkAclAssociation" }),
    {
      NetworkAclAssociationId: "networkAclAssociationId",
      NetworkAclId: "networkAclId",
      SubnetId: "subnetId",
    },
  ),
);

export type IcmpTypeCode = { readonly Code?: number; readonly Type?: number };

export const IcmpTypeCode = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.Finite),
      Type: Schema.optionalKey(Schema.Finite),
    }).annotate({ identifier: "IcmpTypeCode" }),
    {
      Code: "code",
      Type: "type",
    },
  ),
);

export type PortRange = { readonly From?: number; readonly To?: number };

export const PortRange = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      From: Schema.optionalKey(Schema.Finite),
      To: Schema.optionalKey(Schema.Finite),
    }).annotate({ identifier: "PortRange" }),
    {
      From: "from",
      To: "to",
    },
  ),
);

export type RuleAction = "allow" | "deny";

export const RuleAction = Schema.Literals(["allow", "deny"]).annotate({
  identifier: "RuleAction",
});

export type NetworkAclEntry = {
  readonly CidrBlock?: string;
  readonly Egress?: boolean;
  readonly IcmpTypeCode?: IcmpTypeCode;
  readonly Ipv6CidrBlock?: string;
  readonly PortRange?: PortRange;
  readonly Protocol?: string;
  readonly RuleAction?: RuleAction;
  readonly RuleNumber?: number;
};

export const NetworkAclEntry = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      CidrBlock: Schema.optionalKey(Schema.String),
      Egress: Schema.optionalKey(Schema.Boolean),
      IcmpTypeCode: Schema.optionalKey(IcmpTypeCode),
      Ipv6CidrBlock: Schema.optionalKey(Schema.String),
      PortRange: Schema.optionalKey(PortRange),
      Protocol: Schema.optionalKey(Schema.String),
      RuleAction: Schema.optionalKey(RuleAction),
      RuleNumber: Schema.optionalKey(Schema.Finite),
    }).annotate({ identifier: "NetworkAclEntry" }),
    {
      CidrBlock: "cidrBlock",
      Egress: "egress",
      IcmpTypeCode: "icmpTypeCode",
      Ipv6CidrBlock: "ipv6CidrBlock",
      PortRange: "portRange",
      Protocol: "protocol",
      RuleAction: "ruleAction",
      RuleNumber: "ruleNumber",
    },
  ),
);

export type NetworkAcl = {
  readonly Associations?: globalThis.ReadonlyArray<NetworkAclAssociation>;
  readonly Entries?: globalThis.ReadonlyArray<NetworkAclEntry>;
  readonly IsDefault?: boolean;
  readonly NetworkAclId?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VpcId?: string;
  readonly OwnerId?: string;
};

export const NetworkAcl = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Associations: Schema.optionalKey(
        awsXmlList(Schema.Array(NetworkAclAssociation), "item"),
      ),
      Entries: Schema.optionalKey(
        awsXmlList(Schema.Array(NetworkAclEntry), "item"),
      ),
      IsDefault: Schema.optionalKey(Schema.Boolean),
      NetworkAclId: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      VpcId: Schema.optionalKey(Schema.String),
      OwnerId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "NetworkAcl" }),
    {
      Associations: "associationSet",
      Entries: "entrySet",
      IsDefault: "default",
      NetworkAclId: "networkAclId",
      Tags: "tagSet",
      VpcId: "vpcId",
      OwnerId: "ownerId",
    },
  ),
);

export type UserIdGroupPair = {
  readonly Description?: string;
  readonly UserId?: string;
  readonly GroupName?: string;
  readonly GroupId?: string;
  readonly VpcId?: string;
  readonly VpcPeeringConnectionId?: string;
  readonly PeeringStatus?: string;
};

export const UserIdGroupPair = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      UserId: Schema.optionalKey(Schema.String),
      GroupName: Schema.optionalKey(Schema.String),
      GroupId: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
      PeeringStatus: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "UserIdGroupPair" }),
    {
      Description: "description",
      UserId: "userId",
      GroupName: "groupName",
      GroupId: "groupId",
      VpcId: "vpcId",
      VpcPeeringConnectionId: "vpcPeeringConnectionId",
      PeeringStatus: "peeringStatus",
    },
  ),
);

export type IpRange = {
  readonly Description?: string;
  readonly CidrIp?: string;
};

export const IpRange = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      CidrIp: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IpRange" }),
    {
      Description: "description",
      CidrIp: "cidrIp",
    },
  ),
);

export type Ipv6Range = {
  readonly Description?: string;
  readonly CidrIpv6?: string;
};

export const Ipv6Range = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      CidrIpv6: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Ipv6Range" }),
    {
      Description: "description",
      CidrIpv6: "cidrIpv6",
    },
  ),
);

export type PrefixListId = {
  readonly Description?: string;
  readonly PrefixListId?: string;
};

export const PrefixListId = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      PrefixListId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PrefixListId" }),
    {
      Description: "description",
      PrefixListId: "prefixListId",
    },
  ),
);

export type IpPermission = {
  readonly IpProtocol?: string;
  readonly FromPort?: number;
  readonly ToPort?: number;
  readonly UserIdGroupPairs?: globalThis.ReadonlyArray<UserIdGroupPair>;
  readonly IpRanges?: globalThis.ReadonlyArray<IpRange>;
  readonly Ipv6Ranges?: globalThis.ReadonlyArray<Ipv6Range>;
  readonly PrefixListIds?: globalThis.ReadonlyArray<PrefixListId>;
};

export const IpPermission = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      IpProtocol: Schema.optionalKey(Schema.String),
      FromPort: Schema.optionalKey(Schema.Finite),
      ToPort: Schema.optionalKey(Schema.Finite),
      UserIdGroupPairs: Schema.optionalKey(
        awsXmlList(Schema.Array(UserIdGroupPair), "item"),
      ),
      IpRanges: Schema.optionalKey(awsXmlList(Schema.Array(IpRange), "item")),
      Ipv6Ranges: Schema.optionalKey(
        awsXmlList(Schema.Array(Ipv6Range), "item"),
      ),
      PrefixListIds: Schema.optionalKey(
        awsXmlList(Schema.Array(PrefixListId), "item"),
      ),
    }).annotate({ identifier: "IpPermission" }),
    {
      IpProtocol: "ipProtocol",
      FromPort: "fromPort",
      ToPort: "toPort",
      UserIdGroupPairs: "groups",
      IpRanges: "ipRanges",
      Ipv6Ranges: "ipv6Ranges",
      PrefixListIds: "prefixListIds",
    },
  ),
);

export type SecurityGroup = {
  readonly GroupId?: string;
  readonly IpPermissionsEgress?: globalThis.ReadonlyArray<IpPermission>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VpcId?: string;
  readonly SecurityGroupArn?: string;
  readonly OwnerId?: string;
  readonly GroupName?: string;
  readonly Description?: string;
  readonly IpPermissions?: globalThis.ReadonlyArray<IpPermission>;
};

export const SecurityGroup = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      GroupId: Schema.optionalKey(Schema.String),
      IpPermissionsEgress: Schema.optionalKey(
        awsXmlList(Schema.Array(IpPermission), "item"),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      VpcId: Schema.optionalKey(Schema.String),
      SecurityGroupArn: Schema.optionalKey(Schema.String),
      OwnerId: Schema.optionalKey(Schema.String),
      GroupName: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      IpPermissions: Schema.optionalKey(
        awsXmlList(Schema.Array(IpPermission), "item"),
      ),
    }).annotate({ identifier: "SecurityGroup" }),
    {
      GroupId: "groupId",
      IpPermissionsEgress: "ipPermissionsEgress",
      Tags: "tagSet",
      VpcId: "vpcId",
      SecurityGroupArn: "securityGroupArn",
      OwnerId: "ownerId",
      GroupName: "groupName",
      Description: "groupDescription",
      IpPermissions: "ipPermissions",
    },
  ),
);

export type AttributeBooleanValue = { readonly Value?: boolean };

export const AttributeBooleanValue = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({ Value: Schema.optionalKey(Schema.Boolean) }).annotate({
      identifier: "AttributeBooleanValue",
    }),
    {
      Value: "value",
    },
  ),
);

export type VpnState = "pending" | "available" | "deleting" | "deleted";

export const VpnState = Schema.Literals([
  "pending",
  "available",
  "deleting",
  "deleted",
]).annotate({ identifier: "VpnState" });

export type GatewayType = "ipsec.1";

export const GatewayType = Schema.Literal("ipsec.1").annotate({
  identifier: "GatewayType",
});

export type VpnGateway = {
  readonly AmazonSideAsn?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VpnGatewayId?: string;
  readonly State?: VpnState;
  readonly Type?: GatewayType;
  readonly AvailabilityZone?: string;
  readonly VpcAttachments?: globalThis.ReadonlyArray<VpcAttachment>;
};

export const VpnGateway = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      AmazonSideAsn: Schema.optionalKey(Schema.Finite),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      VpnGatewayId: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(VpnState),
      Type: Schema.optionalKey(GatewayType),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      VpcAttachments: Schema.optionalKey(
        awsXmlList(Schema.Array(VpcAttachment), "item"),
      ),
    }).annotate({ identifier: "VpnGateway" }),
    {
      AmazonSideAsn: "amazonSideAsn",
      Tags: "tagSet",
      VpnGatewayId: "vpnGatewayId",
      State: "state",
      Type: "type",
      AvailabilityZone: "availabilityZone",
      VpcAttachments: "attachments",
    },
  ),
);

export type AssociateRouteTableResult = {
  readonly AssociationId?: string;
  readonly AssociationState?: RouteTableAssociationState;
};

export const AssociateRouteTableResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      AssociationId: Schema.optionalKey(Schema.String),
      AssociationState: Schema.optionalKey(RouteTableAssociationState),
    }),
    {
      AssociationId: "associationId",
      AssociationState: "associationState",
    },
  ),
);

export type AssociateSubnetCidrBlockResult = {
  readonly Ipv6CidrBlockAssociation?: SubnetIpv6CidrBlockAssociation;
  readonly SubnetId?: string;
};

export const AssociateSubnetCidrBlockResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Ipv6CidrBlockAssociation: Schema.optionalKey(
        SubnetIpv6CidrBlockAssociation,
      ),
      SubnetId: Schema.optionalKey(Schema.String),
    }),
    {
      Ipv6CidrBlockAssociation: "ipv6CidrBlockAssociation",
      SubnetId: "subnetId",
    },
  ),
);

export type AttachVpnGatewayResult = { readonly VpcAttachment?: VpcAttachment };

export const AttachVpnGatewayResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({ VpcAttachment: Schema.optionalKey(VpcAttachment) }),
    {
      VpcAttachment: "attachment",
    },
  ),
);

export type CreateInternetGatewayResult = {
  readonly InternetGateway?: InternetGateway;
};

export const CreateInternetGatewayResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({ InternetGateway: Schema.optionalKey(InternetGateway) }),
    {
      InternetGateway: "internetGateway",
    },
  ),
);

export type CreateRouteResult = { readonly Return?: boolean };

export const CreateRouteResult = Schema.revealCodec(
  awsXmlStruct(Schema.Struct({ Return: Schema.optionalKey(Schema.Boolean) }), {
    Return: "return",
  }),
);

export type CreateRouteTableResult = {
  readonly RouteTable?: RouteTable;
  readonly ClientToken?: string;
};

export const CreateRouteTableResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      RouteTable: Schema.optionalKey(RouteTable),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
    {
      RouteTable: "routeTable",
      ClientToken: "clientToken",
    },
  ),
);

export type CreateSubnetResult = { readonly Subnet?: Subnet };

export const CreateSubnetResult = Schema.revealCodec(
  awsXmlStruct(Schema.Struct({ Subnet: Schema.optionalKey(Subnet) }), {
    Subnet: "subnet",
  }),
);

export type CreateVpcResult = { readonly Vpc?: Vpc };

export const CreateVpcResult = Schema.revealCodec(
  awsXmlStruct(Schema.Struct({ Vpc: Schema.optionalKey(Vpc) }), {
    Vpc: "vpc",
  }),
);

export type DescribeInternetGatewaysResult = {
  readonly InternetGateways?: globalThis.ReadonlyArray<InternetGateway>;
  readonly NextToken?: string;
};

export const DescribeInternetGatewaysResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      InternetGateways: Schema.optionalKey(
        awsXmlList(Schema.Array(InternetGateway), "item"),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
    {
      InternetGateways: "internetGatewaySet",
      NextToken: "nextToken",
    },
  ),
);

export type DescribeNetworkAclsResult = {
  readonly NetworkAcls?: globalThis.ReadonlyArray<NetworkAcl>;
  readonly NextToken?: string;
};

export const DescribeNetworkAclsResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      NetworkAcls: Schema.optionalKey(
        awsXmlList(Schema.Array(NetworkAcl), "item"),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
    {
      NetworkAcls: "networkAclSet",
      NextToken: "nextToken",
    },
  ),
);

export type DescribeRouteTablesResult = {
  readonly RouteTables?: globalThis.ReadonlyArray<RouteTable>;
  readonly NextToken?: string;
};

export const DescribeRouteTablesResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      RouteTables: Schema.optionalKey(
        awsXmlList(Schema.Array(RouteTable), "item"),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
    {
      RouteTables: "routeTableSet",
      NextToken: "nextToken",
    },
  ),
);

export type DescribeSecurityGroupsResult = {
  readonly NextToken?: string;
  readonly SecurityGroups?: globalThis.ReadonlyArray<SecurityGroup>;
};

export const DescribeSecurityGroupsResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      SecurityGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(SecurityGroup), "item"),
      ),
    }),
    {
      NextToken: "nextToken",
      SecurityGroups: "securityGroupInfo",
    },
  ),
);

export type DescribeSubnetsResult = {
  readonly NextToken?: string;
  readonly Subnets?: globalThis.ReadonlyArray<Subnet>;
};

export const DescribeSubnetsResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Subnets: Schema.optionalKey(awsXmlList(Schema.Array(Subnet), "item")),
    }),
    {
      NextToken: "nextToken",
      Subnets: "subnetSet",
    },
  ),
);

export type DescribeVpcAttributeResult = {
  readonly EnableDnsHostnames?: AttributeBooleanValue;
  readonly EnableDnsSupport?: AttributeBooleanValue;
  readonly EnableNetworkAddressUsageMetrics?: AttributeBooleanValue;
  readonly VpcId?: string;
};

export const DescribeVpcAttributeResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      EnableDnsHostnames: Schema.optionalKey(AttributeBooleanValue),
      EnableDnsSupport: Schema.optionalKey(AttributeBooleanValue),
      EnableNetworkAddressUsageMetrics: Schema.optionalKey(
        AttributeBooleanValue,
      ),
      VpcId: Schema.optionalKey(Schema.String),
    }),
    {
      EnableDnsHostnames: "enableDnsHostnames",
      EnableDnsSupport: "enableDnsSupport",
      EnableNetworkAddressUsageMetrics: "enableNetworkAddressUsageMetrics",
      VpcId: "vpcId",
    },
  ),
);

export type DescribeVpcsResult = {
  readonly NextToken?: string;
  readonly Vpcs?: globalThis.ReadonlyArray<Vpc>;
};

export const DescribeVpcsResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Vpcs: Schema.optionalKey(awsXmlList(Schema.Array(Vpc), "item")),
    }),
    {
      NextToken: "nextToken",
      Vpcs: "vpcSet",
    },
  ),
);

export type DescribeVpnGatewaysResult = {
  readonly VpnGateways?: globalThis.ReadonlyArray<VpnGateway>;
};

export const DescribeVpnGatewaysResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      VpnGateways: Schema.optionalKey(
        awsXmlList(Schema.Array(VpnGateway), "item"),
      ),
    }),
    {
      VpnGateways: "vpnGatewaySet",
    },
  ),
);

export type DisassociateSubnetCidrBlockResult = {
  readonly Ipv6CidrBlockAssociation?: SubnetIpv6CidrBlockAssociation;
  readonly SubnetId?: string;
};

export const DisassociateSubnetCidrBlockResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({
      Ipv6CidrBlockAssociation: Schema.optionalKey(
        SubnetIpv6CidrBlockAssociation,
      ),
      SubnetId: Schema.optionalKey(Schema.String),
    }),
    {
      Ipv6CidrBlockAssociation: "ipv6CidrBlockAssociation",
      SubnetId: "subnetId",
    },
  ),
);

export type ModifyVpcTenancyResult = { readonly ReturnValue?: boolean };

export const ModifyVpcTenancyResult = Schema.revealCodec(
  awsXmlStruct(
    Schema.Struct({ ReturnValue: Schema.optionalKey(Schema.Boolean) }),
    {
      ReturnValue: "return",
    },
  ),
);

export type ResourceType =
  | "capacity-reservation"
  | "client-vpn-endpoint"
  | "customer-gateway"
  | "carrier-gateway"
  | "coip-pool"
  | "declarative-policies-report"
  | "dedicated-host"
  | "dhcp-options"
  | "egress-only-internet-gateway"
  | "elastic-ip"
  | "elastic-gpu"
  | "export-image-task"
  | "export-instance-task"
  | "fleet"
  | "fpga-image"
  | "host-reservation"
  | "image"
  | "image-usage-report"
  | "import-image-task"
  | "import-snapshot-task"
  | "instance"
  | "instance-event-window"
  | "internet-gateway"
  | "ipam"
  | "ipam-pool"
  | "ipam-scope"
  | "ipv4pool-ec2"
  | "ipv6pool-ec2"
  | "key-pair"
  | "launch-template"
  | "local-gateway"
  | "local-gateway-route-table"
  | "local-gateway-virtual-interface"
  | "local-gateway-virtual-interface-group"
  | "local-gateway-route-table-vpc-association"
  | "local-gateway-route-table-virtual-interface-group-association"
  | "natgateway"
  | "network-acl"
  | "network-interface"
  | "network-insights-analysis"
  | "network-insights-path"
  | "network-insights-access-scope"
  | "network-insights-access-scope-analysis"
  | "outpost-lag"
  | "placement-group"
  | "prefix-list"
  | "replace-root-volume-task"
  | "reserved-instances"
  | "route-table"
  | "security-group"
  | "security-group-rule"
  | "service-link-virtual-interface"
  | "snapshot"
  | "spot-fleet-request"
  | "spot-instances-request"
  | "subnet"
  | "subnet-cidr-reservation"
  | "traffic-mirror-filter"
  | "traffic-mirror-session"
  | "traffic-mirror-target"
  | "transit-gateway"
  | "transit-gateway-attachment"
  | "transit-gateway-connect-peer"
  | "transit-gateway-multicast-domain"
  | "transit-gateway-policy-table"
  | "transit-gateway-metering-policy"
  | "transit-gateway-route-table"
  | "transit-gateway-route-table-announcement"
  | "volume"
  | "vpc"
  | "vpc-endpoint"
  | "vpc-endpoint-connection"
  | "vpc-endpoint-service"
  | "vpc-endpoint-service-permission"
  | "vpc-peering-connection"
  | "vpn-connection"
  | "vpn-gateway"
  | "vpc-flow-log"
  | "capacity-reservation-fleet"
  | "traffic-mirror-filter-rule"
  | "vpc-endpoint-connection-device-type"
  | "verified-access-instance"
  | "verified-access-group"
  | "verified-access-endpoint"
  | "verified-access-policy"
  | "verified-access-trust-provider"
  | "vpn-connection-device-type"
  | "vpc-block-public-access-exclusion"
  | "vpc-encryption-control"
  | "route-server"
  | "route-server-endpoint"
  | "route-server-peer"
  | "ipam-resource-discovery"
  | "ipam-resource-discovery-association"
  | "instance-connect-endpoint"
  | "verified-access-endpoint-target"
  | "ipam-external-resource-verification-token"
  | "capacity-block"
  | "mac-modification-task"
  | "ipam-prefix-list-resolver"
  | "ipam-policy"
  | "ipam-prefix-list-resolver-target"
  | "ipam-internet-registry-association"
  | "secondary-interface"
  | "secondary-network"
  | "secondary-subnet"
  | "capacity-manager-data-export"
  | "vpn-concentrator"
  | "ipam-pool-allocation"
  | "capacity-reservation-cancellation-quote"
  | "application-status-check"
  | "capacity-reservation-modification-quote";

export const ResourceType = Schema.Literals([
  "capacity-reservation",
  "client-vpn-endpoint",
  "customer-gateway",
  "carrier-gateway",
  "coip-pool",
  "declarative-policies-report",
  "dedicated-host",
  "dhcp-options",
  "egress-only-internet-gateway",
  "elastic-ip",
  "elastic-gpu",
  "export-image-task",
  "export-instance-task",
  "fleet",
  "fpga-image",
  "host-reservation",
  "image",
  "image-usage-report",
  "import-image-task",
  "import-snapshot-task",
  "instance",
  "instance-event-window",
  "internet-gateway",
  "ipam",
  "ipam-pool",
  "ipam-scope",
  "ipv4pool-ec2",
  "ipv6pool-ec2",
  "key-pair",
  "launch-template",
  "local-gateway",
  "local-gateway-route-table",
  "local-gateway-virtual-interface",
  "local-gateway-virtual-interface-group",
  "local-gateway-route-table-vpc-association",
  "local-gateway-route-table-virtual-interface-group-association",
  "natgateway",
  "network-acl",
  "network-interface",
  "network-insights-analysis",
  "network-insights-path",
  "network-insights-access-scope",
  "network-insights-access-scope-analysis",
  "outpost-lag",
  "placement-group",
  "prefix-list",
  "replace-root-volume-task",
  "reserved-instances",
  "route-table",
  "security-group",
  "security-group-rule",
  "service-link-virtual-interface",
  "snapshot",
  "spot-fleet-request",
  "spot-instances-request",
  "subnet",
  "subnet-cidr-reservation",
  "traffic-mirror-filter",
  "traffic-mirror-session",
  "traffic-mirror-target",
  "transit-gateway",
  "transit-gateway-attachment",
  "transit-gateway-connect-peer",
  "transit-gateway-multicast-domain",
  "transit-gateway-policy-table",
  "transit-gateway-metering-policy",
  "transit-gateway-route-table",
  "transit-gateway-route-table-announcement",
  "volume",
  "vpc",
  "vpc-endpoint",
  "vpc-endpoint-connection",
  "vpc-endpoint-service",
  "vpc-endpoint-service-permission",
  "vpc-peering-connection",
  "vpn-connection",
  "vpn-gateway",
  "vpc-flow-log",
  "capacity-reservation-fleet",
  "traffic-mirror-filter-rule",
  "vpc-endpoint-connection-device-type",
  "verified-access-instance",
  "verified-access-group",
  "verified-access-endpoint",
  "verified-access-policy",
  "verified-access-trust-provider",
  "vpn-connection-device-type",
  "vpc-block-public-access-exclusion",
  "vpc-encryption-control",
  "route-server",
  "route-server-endpoint",
  "route-server-peer",
  "ipam-resource-discovery",
  "ipam-resource-discovery-association",
  "instance-connect-endpoint",
  "verified-access-endpoint-target",
  "ipam-external-resource-verification-token",
  "capacity-block",
  "mac-modification-task",
  "ipam-prefix-list-resolver",
  "ipam-policy",
  "ipam-prefix-list-resolver-target",
  "ipam-internet-registry-association",
  "secondary-interface",
  "secondary-network",
  "secondary-subnet",
  "capacity-manager-data-export",
  "vpn-concentrator",
  "ipam-pool-allocation",
  "capacity-reservation-cancellation-quote",
  "application-status-check",
  "capacity-reservation-modification-quote",
]).annotate({ identifier: "ResourceType" });

export type Tag1 = { readonly Key?: string; readonly Value?: string };

export const Tag1 = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

export type TagSpecification = {
  readonly ResourceType?: ResourceType;
  readonly Tags?: globalThis.ReadonlyArray<Tag1>;
};

export const TagSpecification = Schema.Struct({
  ResourceType: Schema.optionalKey(ResourceType),
  Tags: Schema.optionalKey(Schema.Array(Tag1)),
})
  .annotate({ identifier: "TagSpecification" })
  .pipe(
    Schema.encodeKeys({
      Tags: "Tag",
    }),
  );

export type VpcEncryptionControlMode1 = "monitor" | "enforce";

export const VpcEncryptionControlMode1 = Schema.Literals([
  "monitor",
  "enforce",
]).annotate({ identifier: "VpcEncryptionControlMode" });

export type VpcEncryptionControlExclusionStateInput = "enable" | "disable";

export const VpcEncryptionControlExclusionStateInput = Schema.Literals([
  "enable",
  "disable",
]).annotate({ identifier: "VpcEncryptionControlExclusionStateInput" });

export type VpcEncryptionControlConfiguration = {
  readonly Mode: VpcEncryptionControlMode1;
  readonly InternetGatewayExclusion?: VpcEncryptionControlExclusionStateInput;
  readonly EgressOnlyInternetGatewayExclusion?: VpcEncryptionControlExclusionStateInput;
  readonly NatGatewayExclusion?: VpcEncryptionControlExclusionStateInput;
  readonly VirtualPrivateGatewayExclusion?: VpcEncryptionControlExclusionStateInput;
  readonly VpcPeeringExclusion?: VpcEncryptionControlExclusionStateInput;
  readonly LambdaExclusion?: VpcEncryptionControlExclusionStateInput;
  readonly VpcLatticeExclusion?: VpcEncryptionControlExclusionStateInput;
  readonly ElasticFileSystemExclusion?: VpcEncryptionControlExclusionStateInput;
};

export const VpcEncryptionControlConfiguration = Schema.Struct({
  Mode: VpcEncryptionControlMode1,
  InternetGatewayExclusion: Schema.optionalKey(
    VpcEncryptionControlExclusionStateInput,
  ),
  EgressOnlyInternetGatewayExclusion: Schema.optionalKey(
    VpcEncryptionControlExclusionStateInput,
  ),
  NatGatewayExclusion: Schema.optionalKey(
    VpcEncryptionControlExclusionStateInput,
  ),
  VirtualPrivateGatewayExclusion: Schema.optionalKey(
    VpcEncryptionControlExclusionStateInput,
  ),
  VpcPeeringExclusion: Schema.optionalKey(
    VpcEncryptionControlExclusionStateInput,
  ),
  LambdaExclusion: Schema.optionalKey(VpcEncryptionControlExclusionStateInput),
  VpcLatticeExclusion: Schema.optionalKey(
    VpcEncryptionControlExclusionStateInput,
  ),
  ElasticFileSystemExclusion: Schema.optionalKey(
    VpcEncryptionControlExclusionStateInput,
  ),
}).annotate({ identifier: "VpcEncryptionControlConfiguration" });

export type Tenancy1 = "default" | "dedicated" | "host";

export const Tenancy1 = Schema.Literals([
  "default",
  "dedicated",
  "host",
]).annotate({ identifier: "Tenancy" });

export type Filter = {
  readonly Name?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const Filter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({ identifier: "Filter" })
  .pipe(
    Schema.encodeKeys({
      Values: "Value",
    }),
  );

export type VpcAttributeName =
  | "enableDnsSupport"
  | "enableDnsHostnames"
  | "enableNetworkAddressUsageMetrics";

export const VpcAttributeName = Schema.Literals([
  "enableDnsSupport",
  "enableDnsHostnames",
  "enableNetworkAddressUsageMetrics",
]).annotate({ identifier: "VpcAttributeName" });

export type AttributeBooleanValue1 = { readonly Value?: boolean };

export const AttributeBooleanValue1 = Schema.Struct({
  Value: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AttributeBooleanValue" });

export type HostnameType1 = "ip-name" | "resource-name";

export const HostnameType1 = Schema.Literals([
  "ip-name",
  "resource-name",
]).annotate({ identifier: "HostnameType" });

export type VpcTenancy = "default";

export const VpcTenancy = Schema.Literal("default").annotate({
  identifier: "VpcTenancy",
});

export type AssociateRouteTableRequest = {
  readonly GatewayId?: string;
  readonly PublicIpv4Pool?: string;
  readonly DryRun?: boolean;
  readonly SubnetId?: string;
  readonly RouteTableId: string;
};

export const AssociateRouteTableRequest = Schema.Struct({
  GatewayId: Schema.optionalKey(Schema.String),
  PublicIpv4Pool: Schema.optionalKey(Schema.String),
  DryRun: Schema.optionalKey(Schema.Boolean),
  SubnetId: Schema.optionalKey(Schema.String),
  RouteTableId: Schema.String,
});

export type AssociateSubnetCidrBlockRequest = {
  readonly Ipv6IpamPoolId?: string;
  readonly Ipv6NetmaskLength?: number;
  readonly SubnetId: string;
  readonly Ipv6CidrBlock?: string;
};

export const AssociateSubnetCidrBlockRequest = Schema.Struct({
  Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
  Ipv6NetmaskLength: Schema.optionalKey(Schema.Finite),
  SubnetId: Schema.String,
  Ipv6CidrBlock: Schema.optionalKey(Schema.String),
});

export type AttachInternetGatewayRequest = {
  readonly DryRun?: boolean;
  readonly InternetGatewayId: string;
  readonly VpcId: string;
};

export const AttachInternetGatewayRequest = Schema.Struct({
  DryRun: Schema.optionalKey(Schema.Boolean),
  InternetGatewayId: Schema.String,
  VpcId: Schema.String,
});

export type AttachVpnGatewayRequest = {
  readonly VpcId: string;
  readonly VpnGatewayId: string;
  readonly DryRun?: boolean;
};

export const AttachVpnGatewayRequest = Schema.Struct({
  VpcId: Schema.String,
  VpnGatewayId: Schema.String,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type CreateInternetGatewayRequest = {
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly DryRun?: boolean;
};

export const CreateInternetGatewayRequest = Schema.Struct({
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  DryRun: Schema.optionalKey(Schema.Boolean),
}).pipe(
  Schema.encodeKeys({
    TagSpecifications: "TagSpecification",
  }),
);

export type CreateRouteRequest = {
  readonly DestinationPrefixListId?: string;
  readonly VpcEndpointId?: string;
  readonly TransitGatewayId?: string;
  readonly LocalGatewayId?: string;
  readonly CarrierGatewayId?: string;
  readonly CoreNetworkArn?: string;
  readonly OdbNetworkArn?: string;
  readonly DryRun?: boolean;
  readonly RouteTableId: string;
  readonly DestinationCidrBlock?: string;
  readonly GatewayId?: string;
  readonly DestinationIpv6CidrBlock?: string;
  readonly EgressOnlyInternetGatewayId?: string;
  readonly InstanceId?: string;
  readonly NetworkInterfaceId?: string;
  readonly VpcPeeringConnectionId?: string;
  readonly NatGatewayId?: string;
};

export const CreateRouteRequest = Schema.Struct({
  DestinationPrefixListId: Schema.optionalKey(Schema.String),
  VpcEndpointId: Schema.optionalKey(Schema.String),
  TransitGatewayId: Schema.optionalKey(Schema.String),
  LocalGatewayId: Schema.optionalKey(Schema.String),
  CarrierGatewayId: Schema.optionalKey(Schema.String),
  CoreNetworkArn: Schema.optionalKey(Schema.String),
  OdbNetworkArn: Schema.optionalKey(Schema.String),
  DryRun: Schema.optionalKey(Schema.Boolean),
  RouteTableId: Schema.String,
  DestinationCidrBlock: Schema.optionalKey(Schema.String),
  GatewayId: Schema.optionalKey(Schema.String),
  DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
  EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
  InstanceId: Schema.optionalKey(Schema.String),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
  NatGatewayId: Schema.optionalKey(Schema.String),
});

export type CreateRouteTableRequest = {
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly ClientToken?: string;
  readonly DryRun?: boolean;
  readonly VpcId: string;
};

export const CreateRouteTableRequest = Schema.Struct({
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  ClientToken: Schema.optionalKey(Schema.String),
  DryRun: Schema.optionalKey(Schema.Boolean),
  VpcId: Schema.String,
}).pipe(
  Schema.encodeKeys({
    TagSpecifications: "TagSpecification",
  }),
);

export type CreateSubnetRequest = {
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly AvailabilityZone?: string;
  readonly AvailabilityZoneId?: string;
  readonly CidrBlock?: string;
  readonly Ipv6CidrBlock?: string;
  readonly OutpostArn?: string;
  readonly VpcId: string;
  readonly Ipv6Native?: boolean;
  readonly Ipv4IpamPoolId?: string;
  readonly Ipv4NetmaskLength?: number;
  readonly Ipv6IpamPoolId?: string;
  readonly Ipv6NetmaskLength?: number;
  readonly DryRun?: boolean;
};

export const CreateSubnetRequest = Schema.Struct({
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  CidrBlock: Schema.optionalKey(Schema.String),
  Ipv6CidrBlock: Schema.optionalKey(Schema.String),
  OutpostArn: Schema.optionalKey(Schema.String),
  VpcId: Schema.String,
  Ipv6Native: Schema.optionalKey(Schema.Boolean),
  Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
  Ipv4NetmaskLength: Schema.optionalKey(Schema.Finite),
  Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
  Ipv6NetmaskLength: Schema.optionalKey(Schema.Finite),
  DryRun: Schema.optionalKey(Schema.Boolean),
}).pipe(
  Schema.encodeKeys({
    TagSpecifications: "TagSpecification",
  }),
);

export type CreateTagsRequest = {
  readonly DryRun?: boolean;
  readonly Resources: globalThis.ReadonlyArray<string>;
  readonly Tags: globalThis.ReadonlyArray<Tag1>;
};

export const CreateTagsRequest = Schema.Struct({
  DryRun: Schema.optionalKey(Schema.Boolean),
  Resources: Schema.Array(Schema.String),
  Tags: Schema.Array(Tag1),
}).pipe(
  Schema.encodeKeys({
    Resources: "ResourceId",
    Tags: "Tag",
  }),
);

export type CreateVpcRequest = {
  readonly CidrBlock?: string;
  readonly Ipv6Pool?: string;
  readonly Ipv6CidrBlock?: string;
  readonly Ipv4IpamPoolId?: string;
  readonly Ipv4NetmaskLength?: number;
  readonly Ipv6IpamPoolId?: string;
  readonly Ipv6NetmaskLength?: number;
  readonly Ipv6CidrBlockNetworkBorderGroup?: string;
  readonly VpcEncryptionControl?: VpcEncryptionControlConfiguration;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly DryRun?: boolean;
  readonly InstanceTenancy?: Tenancy1;
  readonly AmazonProvidedIpv6CidrBlock?: boolean;
};

export const CreateVpcRequest = Schema.Struct({
  CidrBlock: Schema.optionalKey(Schema.String),
  Ipv6Pool: Schema.optionalKey(Schema.String),
  Ipv6CidrBlock: Schema.optionalKey(Schema.String),
  Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
  Ipv4NetmaskLength: Schema.optionalKey(Schema.Finite),
  Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
  Ipv6NetmaskLength: Schema.optionalKey(Schema.Finite),
  Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(Schema.String),
  VpcEncryptionControl: Schema.optionalKey(VpcEncryptionControlConfiguration),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  DryRun: Schema.optionalKey(Schema.Boolean),
  InstanceTenancy: Schema.optionalKey(Tenancy1),
  AmazonProvidedIpv6CidrBlock: Schema.optionalKey(Schema.Boolean),
}).pipe(
  Schema.encodeKeys({
    TagSpecifications: "TagSpecification",
  }),
);

export type DeleteInternetGatewayRequest = {
  readonly DryRun?: boolean;
  readonly InternetGatewayId: string;
};

export const DeleteInternetGatewayRequest = Schema.Struct({
  DryRun: Schema.optionalKey(Schema.Boolean),
  InternetGatewayId: Schema.String,
});

export type DeleteRouteRequest = {
  readonly DestinationPrefixListId?: string;
  readonly DryRun?: boolean;
  readonly RouteTableId: string;
  readonly DestinationCidrBlock?: string;
  readonly DestinationIpv6CidrBlock?: string;
};

export const DeleteRouteRequest = Schema.Struct({
  DestinationPrefixListId: Schema.optionalKey(Schema.String),
  DryRun: Schema.optionalKey(Schema.Boolean),
  RouteTableId: Schema.String,
  DestinationCidrBlock: Schema.optionalKey(Schema.String),
  DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
});

export type DeleteRouteTableRequest = {
  readonly DryRun?: boolean;
  readonly RouteTableId: string;
};

export const DeleteRouteTableRequest = Schema.Struct({
  DryRun: Schema.optionalKey(Schema.Boolean),
  RouteTableId: Schema.String,
});

export type DeleteSubnetRequest = {
  readonly SubnetId: string;
  readonly DryRun?: boolean;
};

export const DeleteSubnetRequest = Schema.Struct({
  SubnetId: Schema.String,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type DeleteTagsRequest = {
  readonly DryRun?: boolean;
  readonly Resources: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag1>;
};

export const DeleteTagsRequest = Schema.Struct({
  DryRun: Schema.optionalKey(Schema.Boolean),
  Resources: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag1)),
}).pipe(
  Schema.encodeKeys({
    Resources: "ResourceId",
    Tags: "Tag",
  }),
);

export type DeleteVpcRequest = {
  readonly VpcId: string;
  readonly DryRun?: boolean;
};

export const DeleteVpcRequest = Schema.Struct({
  VpcId: Schema.String,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type DescribeInternetGatewaysRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly DryRun?: boolean;
  readonly InternetGatewayIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeInternetGatewaysRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
  InternetGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
}).pipe(
  Schema.encodeKeys({
    InternetGatewayIds: "InternetGatewayId",
    Filters: "Filter",
  }),
);

export type DescribeNetworkAclsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly DryRun?: boolean;
  readonly NetworkAclIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeNetworkAclsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
  NetworkAclIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
}).pipe(
  Schema.encodeKeys({
    NetworkAclIds: "NetworkAclId",
    Filters: "Filter",
  }),
);

export type DescribeRouteTablesRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly DryRun?: boolean;
  readonly RouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeRouteTablesRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
  RouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
}).pipe(
  Schema.encodeKeys({
    RouteTableIds: "RouteTableId",
    Filters: "Filter",
  }),
);

export type DescribeSecurityGroupsRequest = {
  readonly GroupIds?: globalThis.ReadonlyArray<string>;
  readonly GroupNames?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly DryRun?: boolean;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeSecurityGroupsRequest = Schema.Struct({
  GroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  GroupNames: Schema.optionalKey(Schema.Array(Schema.String)),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
}).pipe(
  Schema.encodeKeys({
    GroupIds: "GroupId",
    GroupNames: "GroupName",
    Filters: "Filter",
  }),
);

export type DescribeSubnetsRequest = {
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly DryRun?: boolean;
};

export const DescribeSubnetsRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
}).pipe(
  Schema.encodeKeys({
    Filters: "Filter",
    SubnetIds: "SubnetId",
  }),
);

export type DescribeVpcAttributeRequest = {
  readonly Attribute: VpcAttributeName;
  readonly VpcId: string;
  readonly DryRun?: boolean;
};

export const DescribeVpcAttributeRequest = Schema.Struct({
  Attribute: VpcAttributeName,
  VpcId: Schema.String,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type DescribeVpcsRequest = {
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly VpcIds?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly DryRun?: boolean;
};

export const DescribeVpcsRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  VpcIds: Schema.optionalKey(Schema.Array(Schema.String)),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
}).pipe(
  Schema.encodeKeys({
    Filters: "Filter",
    VpcIds: "VpcId",
  }),
);

export type DescribeVpnGatewaysRequest = {
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly VpnGatewayIds?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const DescribeVpnGatewaysRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  VpnGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
  DryRun: Schema.optionalKey(Schema.Boolean),
}).pipe(
  Schema.encodeKeys({
    Filters: "Filter",
    VpnGatewayIds: "VpnGatewayId",
  }),
);

export type DetachInternetGatewayRequest = {
  readonly DryRun?: boolean;
  readonly InternetGatewayId: string;
  readonly VpcId: string;
};

export const DetachInternetGatewayRequest = Schema.Struct({
  DryRun: Schema.optionalKey(Schema.Boolean),
  InternetGatewayId: Schema.String,
  VpcId: Schema.String,
});

export type DetachVpnGatewayRequest = {
  readonly VpcId: string;
  readonly VpnGatewayId: string;
  readonly DryRun?: boolean;
};

export const DetachVpnGatewayRequest = Schema.Struct({
  VpcId: Schema.String,
  VpnGatewayId: Schema.String,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type DisassociateRouteTableRequest = {
  readonly DryRun?: boolean;
  readonly AssociationId: string;
};

export const DisassociateRouteTableRequest = Schema.Struct({
  DryRun: Schema.optionalKey(Schema.Boolean),
  AssociationId: Schema.String,
});

export type DisassociateSubnetCidrBlockRequest = {
  readonly AssociationId: string;
};

export const DisassociateSubnetCidrBlockRequest = Schema.Struct({
  AssociationId: Schema.String,
});

export type ModifySubnetAttributeRequest = {
  readonly AssignIpv6AddressOnCreation?: AttributeBooleanValue1;
  readonly MapPublicIpOnLaunch?: AttributeBooleanValue1;
  readonly SubnetId: string;
  readonly MapCustomerOwnedIpOnLaunch?: AttributeBooleanValue1;
  readonly CustomerOwnedIpv4Pool?: string;
  readonly EnableDns64?: AttributeBooleanValue1;
  readonly PrivateDnsHostnameTypeOnLaunch?: HostnameType1;
  readonly EnableResourceNameDnsARecordOnLaunch?: AttributeBooleanValue1;
  readonly EnableResourceNameDnsAAAARecordOnLaunch?: AttributeBooleanValue1;
  readonly EnableLniAtDeviceIndex?: number;
  readonly DisableLniAtDeviceIndex?: AttributeBooleanValue1;
};

export const ModifySubnetAttributeRequest = Schema.Struct({
  AssignIpv6AddressOnCreation: Schema.optionalKey(AttributeBooleanValue1),
  MapPublicIpOnLaunch: Schema.optionalKey(AttributeBooleanValue1),
  SubnetId: Schema.String,
  MapCustomerOwnedIpOnLaunch: Schema.optionalKey(AttributeBooleanValue1),
  CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
  EnableDns64: Schema.optionalKey(AttributeBooleanValue1),
  PrivateDnsHostnameTypeOnLaunch: Schema.optionalKey(HostnameType1),
  EnableResourceNameDnsARecordOnLaunch: Schema.optionalKey(
    AttributeBooleanValue1,
  ),
  EnableResourceNameDnsAAAARecordOnLaunch: Schema.optionalKey(
    AttributeBooleanValue1,
  ),
  EnableLniAtDeviceIndex: Schema.optionalKey(Schema.Finite),
  DisableLniAtDeviceIndex: Schema.optionalKey(AttributeBooleanValue1),
});

export type ModifyVpcAttributeRequest = {
  readonly EnableDnsHostnames?: AttributeBooleanValue1;
  readonly EnableDnsSupport?: AttributeBooleanValue1;
  readonly VpcId: string;
  readonly EnableNetworkAddressUsageMetrics?: AttributeBooleanValue1;
};

export const ModifyVpcAttributeRequest = Schema.Struct({
  EnableDnsHostnames: Schema.optionalKey(AttributeBooleanValue1),
  EnableDnsSupport: Schema.optionalKey(AttributeBooleanValue1),
  VpcId: Schema.String,
  EnableNetworkAddressUsageMetrics: Schema.optionalKey(AttributeBooleanValue1),
});

export type ModifyVpcTenancyRequest = {
  readonly VpcId: string;
  readonly InstanceTenancy: VpcTenancy;
  readonly DryRun?: boolean;
};

export const ModifyVpcTenancyRequest = Schema.Struct({
  VpcId: Schema.String,
  InstanceTenancy: VpcTenancy,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type ReplaceRouteRequest = {
  readonly DestinationPrefixListId?: string;
  readonly VpcEndpointId?: string;
  readonly LocalTarget?: boolean;
  readonly TransitGatewayId?: string;
  readonly LocalGatewayId?: string;
  readonly CarrierGatewayId?: string;
  readonly CoreNetworkArn?: string;
  readonly OdbNetworkArn?: string;
  readonly DryRun?: boolean;
  readonly RouteTableId: string;
  readonly DestinationCidrBlock?: string;
  readonly GatewayId?: string;
  readonly DestinationIpv6CidrBlock?: string;
  readonly EgressOnlyInternetGatewayId?: string;
  readonly InstanceId?: string;
  readonly NetworkInterfaceId?: string;
  readonly VpcPeeringConnectionId?: string;
  readonly NatGatewayId?: string;
};

export const ReplaceRouteRequest = Schema.Struct({
  DestinationPrefixListId: Schema.optionalKey(Schema.String),
  VpcEndpointId: Schema.optionalKey(Schema.String),
  LocalTarget: Schema.optionalKey(Schema.Boolean),
  TransitGatewayId: Schema.optionalKey(Schema.String),
  LocalGatewayId: Schema.optionalKey(Schema.String),
  CarrierGatewayId: Schema.optionalKey(Schema.String),
  CoreNetworkArn: Schema.optionalKey(Schema.String),
  OdbNetworkArn: Schema.optionalKey(Schema.String),
  DryRun: Schema.optionalKey(Schema.Boolean),
  RouteTableId: Schema.String,
  DestinationCidrBlock: Schema.optionalKey(Schema.String),
  GatewayId: Schema.optionalKey(Schema.String),
  DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
  EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
  InstanceId: Schema.optionalKey(Schema.String),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
  NatGatewayId: Schema.optionalKey(Schema.String),
});
