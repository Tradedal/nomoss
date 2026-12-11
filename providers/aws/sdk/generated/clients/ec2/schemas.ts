// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";
import { encodeKeys } from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CreateRouteResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Return: Schema.optionalKey(Schema.Boolean),
      }),
      {
        Return: "return",
      },
    ),
  ),
);

export type CreateRouteResult = typeof CreateRouteResult.Type;

export const DeleteNatGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NatGatewayId: Schema.optionalKey(Schema.String),
      }),
      {
        NatGatewayId: "natGatewayId",
      },
    ),
  ),
);

export type DeleteNatGatewayResult = typeof DeleteNatGatewayResult.Type;

export const ModifyVpcEndpointResult = CreateRouteResult;

export type ModifyVpcEndpointResult = typeof ModifyVpcEndpointResult.Type;

export const ModifyVpcTenancyResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReturnValue: Schema.optionalKey(Schema.Boolean),
      }),
      {
        ReturnValue: "return",
      },
    ),
  ),
);

export type ModifyVpcTenancyResult = typeof ModifyVpcTenancyResult.Type;

export const DomainType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("vpc"), Schema.Literal("standard")]).annotate({
    identifier: "DomainType",
  }),
);

export type DomainType = typeof DomainType.Type;

export const AttributeBooleanValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Value: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "AttributeBooleanValue" }),
      {
        Value: "value",
      },
    ),
  ),
);

export type AttributeBooleanValue = typeof AttributeBooleanValue.Type;

export const RouteTableAssociationStateCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "RouteTableAssociationStateCode" }),
);

export type RouteTableAssociationStateCode =
  typeof RouteTableAssociationStateCode.Type;

export const Ipv6AddressAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("public"), Schema.Literal("private")]).annotate({
    identifier: "Ipv6AddressAttribute",
  }),
);

export type Ipv6AddressAttribute = typeof Ipv6AddressAttribute.Type;

export const IpSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("amazon"),
    Schema.Literal("byoip"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "IpSource" }),
);

export type IpSource = typeof IpSource.Type;

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("attaching"),
    Schema.Literal("attached"),
    Schema.Literal("detaching"),
    Schema.Literal("detached"),
    Schema.Literal("available"),
  ]).annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type Tag = typeof Tag.Type;

export const ProvisionedBandwidth = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ProvisionTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Provisioned: Schema.optionalKey(Schema.String),
        RequestTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Requested: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "ProvisionedBandwidth" }),
      {
        ProvisionTime: "provisionTime",
        Provisioned: "provisioned",
        RequestTime: "requestTime",
        Requested: "requested",
        Status: "status",
      },
    ),
  ),
);

export type ProvisionedBandwidth = typeof ProvisionedBandwidth.Type;

export const NatGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("failed"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "NatGatewayState" }),
);

export type NatGatewayState = typeof NatGatewayState.Type;

export const ConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("private"), Schema.Literal("public")]).annotate({
    identifier: "ConnectivityType",
  }),
);

export type ConnectivityType = typeof ConnectivityType.Type;

export const AvailabilityMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("zonal"), Schema.Literal("regional")]).annotate({
    identifier: "AvailabilityMode",
  }),
);

export type AvailabilityMode = typeof AvailabilityMode.Type;

export const AutoScalingIpsState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AutoScalingIpsState" }),
);

export type AutoScalingIpsState = typeof AutoScalingIpsState.Type;

export const AutoProvisionZonesState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AutoProvisionZonesState" }),
);

export type AutoProvisionZonesState = typeof AutoProvisionZonesState.Type;

export const PropagatingVgw = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GatewayId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PropagatingVgw" }),
      {
        GatewayId: "gatewayId",
      },
    ),
  ),
);

export type PropagatingVgw = typeof PropagatingVgw.Type;

export const SubnetState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("unavailable"),
    Schema.Literal("failed"),
    Schema.Literal("failed-insufficient-capacity"),
  ]).annotate({ identifier: "SubnetState" }),
);

export type SubnetState = typeof SubnetState.Type;

export const Tenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("dedicated"),
    Schema.Literal("host"),
  ]).annotate({ identifier: "Tenancy" }),
);

export type Tenancy = typeof Tenancy.Type;

export const VpcState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
  ]).annotate({ identifier: "VpcState" }),
);

export type VpcState = typeof VpcState.Type;

export const VpcEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Interface"),
    Schema.Literal("Gateway"),
    Schema.Literal("GatewayLoadBalancer"),
    Schema.Literal("Resource"),
    Schema.Literal("ServiceNetwork"),
    Schema.Literal("Tunnel"),
  ]).annotate({ identifier: "VpcEndpointType" }),
);

export type VpcEndpointType = typeof VpcEndpointType.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pendingAcceptance"),
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("rejected"),
    Schema.Literal("failed"),
    Schema.Literal("expired"),
    Schema.Literal("partial"),
  ]).annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const SecurityGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "SecurityGroupIdentifier" }),
      {
        GroupId: "groupId",
        GroupName: "groupName",
      },
    ),
  ),
);

export type SecurityGroupIdentifier = typeof SecurityGroupIdentifier.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("ipv6"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const DnsEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DnsName: Schema.optionalKey(Schema.String),
        HostedZoneId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "DnsEntry" }),
      {
        DnsName: "dnsName",
        HostedZoneId: "hostedZoneId",
      },
    ),
  ),
);

export type DnsEntry = typeof DnsEntry.Type;

export const LastError = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Message: Schema.optionalKey(Schema.String),
        Code: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "LastError" }),
      {
        Message: "message",
        Code: "code",
      },
    ),
  ),
);

export type LastError = typeof LastError.Type;

export const SubnetIpPrefixes = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SubnetId: Schema.optionalKey(Schema.String),
        IpPrefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
      }).annotate({ identifier: "SubnetIpPrefixes" }),
      {
        SubnetId: "subnetId",
        IpPrefixes: "ipPrefixSet",
      },
    ),
  ),
);

export type SubnetIpPrefixes = typeof SubnetIpPrefixes.Type;

export const UnsuccessfulItemError = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "UnsuccessfulItemError" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type UnsuccessfulItemError = typeof UnsuccessfulItemError.Type;

export const ServiceManaged = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("alb"),
    Schema.Literal("nlb"),
    Schema.Literal("rnat"),
    Schema.Literal("rds"),
  ]).annotate({ identifier: "ServiceManaged" }),
);

export type ServiceManaged = typeof ServiceManaged.Type;

export const NetworkAclAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type NetworkAclAssociation = typeof NetworkAclAssociation.Type;

export const NetworkInterfaceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AllocationId: Schema.optionalKey(Schema.String),
          AssociationId: Schema.optionalKey(Schema.String),
          IpOwnerId: Schema.optionalKey(Schema.String),
          PublicDnsName: Schema.optionalKey(Schema.String),
          PublicIp: Schema.optionalKey(Schema.String),
          CustomerOwnedIp: Schema.optionalKey(Schema.String),
          CarrierIp: Schema.optionalKey(Schema.String),
        }).annotate({ identifier: "NetworkInterfaceAssociation" }),
        {
          AllocationId: "allocationId",
          AssociationId: "associationId",
          IpOwnerId: "ipOwnerId",
          PublicDnsName: "publicDnsName",
          PublicIp: "publicIp",
          CustomerOwnedIp: "customerOwnedIp",
          CarrierIp: "carrierIp",
        },
      ),
    ),
);

export type NetworkInterfaceAssociation =
  typeof NetworkInterfaceAssociation.Type;

export const ConnectionTrackingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TcpEstablishedTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpStreamTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
        }).annotate({ identifier: "ConnectionTrackingConfiguration" }),
        {
          TcpEstablishedTimeout: "tcpEstablishedTimeout",
          UdpStreamTimeout: "udpStreamTimeout",
          UdpTimeout: "udpTimeout",
        },
      ),
    ),
);

export type ConnectionTrackingConfiguration =
  typeof ConnectionTrackingConfiguration.Type;

export const GroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "GroupIdentifier" }),
      {
        GroupId: "groupId",
        GroupName: "groupName",
      },
    ),
  ),
);

export type GroupIdentifier = typeof GroupIdentifier.Type;

export const NetworkInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("interface"),
    Schema.Literal("natGateway"),
    Schema.Literal("efa"),
    Schema.Literal("efa-only"),
    Schema.Literal("trunk"),
    Schema.Literal("load_balancer"),
    Schema.Literal("network_load_balancer"),
    Schema.Literal("vpc_endpoint"),
    Schema.Literal("branch"),
    Schema.Literal("transit_gateway"),
    Schema.Literal("lambda"),
    Schema.Literal("quicksight"),
    Schema.Literal("global_accelerator_managed"),
    Schema.Literal("api_gateway_managed"),
    Schema.Literal("gateway_load_balancer"),
    Schema.Literal("gateway_load_balancer_endpoint"),
    Schema.Literal("iot_rules_managed"),
    Schema.Literal("aws_codestar_connections_managed"),
  ]).annotate({ identifier: "NetworkInterfaceType" }),
);

export type NetworkInterfaceType = typeof NetworkInterfaceType.Type;

export const NetworkInterfaceIpv6Address = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv6Address: Schema.optionalKey(Schema.String),
          PublicIpv6DnsName: Schema.optionalKey(Schema.String),
          IsPrimaryIpv6: Schema.optionalKey(Schema.Boolean),
        }).annotate({ identifier: "NetworkInterfaceIpv6Address" }),
        {
          Ipv6Address: "ipv6Address",
          PublicIpv6DnsName: "publicIpv6DnsName",
          IsPrimaryIpv6: "isPrimaryIpv6",
        },
      ),
    ),
);

export type NetworkInterfaceIpv6Address =
  typeof NetworkInterfaceIpv6Address.Type;

export const PublicIpDnsNameOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DnsHostnameType: Schema.optionalKey(Schema.String),
        PublicIpv4DnsName: Schema.optionalKey(Schema.String),
        PublicIpv6DnsName: Schema.optionalKey(Schema.String),
        PublicDualStackDnsName: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PublicIpDnsNameOptions" }),
      {
        DnsHostnameType: "dnsHostnameType",
        PublicIpv4DnsName: "publicIpv4DnsName",
        PublicIpv6DnsName: "publicIpv6DnsName",
        PublicDualStackDnsName: "publicDualStackDnsName",
      },
    ),
  ),
);

export type PublicIpDnsNameOptions = typeof PublicIpDnsNameOptions.Type;

export const Ipv4PrefixSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv4Prefix: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "Ipv4PrefixSpecification" }),
      {
        Ipv4Prefix: "ipv4Prefix",
      },
    ),
  ),
);

export type Ipv4PrefixSpecification = typeof Ipv4PrefixSpecification.Type;

export const Ipv6PrefixSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv6Prefix: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "Ipv6PrefixSpecification" }),
      {
        Ipv6Prefix: "ipv6Prefix",
      },
    ),
  ),
);

export type Ipv6PrefixSpecification = typeof Ipv6PrefixSpecification.Type;

export const NetworkInterfaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("associated"),
    Schema.Literal("attaching"),
    Schema.Literal("in-use"),
    Schema.Literal("detaching"),
  ]).annotate({ identifier: "NetworkInterfaceStatus" }),
);

export type NetworkInterfaceStatus = typeof NetworkInterfaceStatus.Type;

export const OperatorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Managed: Schema.optionalKey(Schema.Boolean),
        Principal: Schema.optionalKey(Schema.String),
        HiddenByDefault: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "OperatorResponse" }),
      {
        Managed: "managed",
        Principal: "principal",
        HiddenByDefault: "hiddenByDefault",
      },
    ),
  ),
);

export type OperatorResponse = typeof OperatorResponse.Type;

export const VpnState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "VpnState" }),
);

export type VpnState = typeof VpnState.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ipsec.1").annotate({ identifier: "GatewayType" }),
);

export type GatewayType = typeof GatewayType.Type;

export const SubnetCidrBlockStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("associating"),
    Schema.Literal("associated"),
    Schema.Literal("disassociating"),
    Schema.Literal("disassociated"),
    Schema.Literal("failing"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "SubnetCidrBlockStateCode" }),
);

export type SubnetCidrBlockStateCode = typeof SubnetCidrBlockStateCode.Type;

export const NatGatewayAddressStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("assigning"),
    Schema.Literal("unassigning"),
    Schema.Literal("associating"),
    Schema.Literal("disassociating"),
    Schema.Literal("succeeded"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "NatGatewayAddressStatus" }),
);

export type NatGatewayAddressStatus = typeof NatGatewayAddressStatus.Type;

export const NatGatewayApplianceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("network-firewall-proxy").annotate({
    identifier: "NatGatewayApplianceType",
  }),
);

export type NatGatewayApplianceType = typeof NatGatewayApplianceType.Type;

export const NatGatewayApplianceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("attaching"),
    Schema.Literal("attached"),
    Schema.Literal("detaching"),
    Schema.Literal("detached"),
    Schema.Literal("attach-failed"),
    Schema.Literal("detach-failed"),
  ]).annotate({ identifier: "NatGatewayApplianceState" }),
);

export type NatGatewayApplianceState = typeof NatGatewayApplianceState.Type;

export const NatGatewayApplianceModifyState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("modifying"),
      Schema.Literal("completed"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "NatGatewayApplianceModifyState" }),
);

export type NatGatewayApplianceModifyState =
  typeof NatGatewayApplianceModifyState.Type;

export const RouteOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CreateRouteTable"),
    Schema.Literal("CreateRoute"),
    Schema.Literal("EnableVgwRoutePropagation"),
    Schema.Literal("Advertisement"),
  ]).annotate({ identifier: "RouteOrigin" }),
);

export type RouteOrigin = typeof RouteOrigin.Type;

export const RouteState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("blackhole"),
    Schema.Literal("filtered"),
  ]).annotate({ identifier: "RouteState" }),
);

export type RouteState = typeof RouteState.Type;

export const HostnameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ip-name"),
    Schema.Literal("resource-name"),
  ]).annotate({ identifier: "HostnameType" }),
);

export type HostnameType = typeof HostnameType.Type;

export const BlockPublicAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("off"),
    Schema.Literal("block-bidirectional"),
    Schema.Literal("block-ingress"),
  ]).annotate({ identifier: "BlockPublicAccessMode" }),
);

export type BlockPublicAccessMode = typeof BlockPublicAccessMode.Type;

export const VpcEncryptionControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("monitor"), Schema.Literal("enforce")]).annotate(
    { identifier: "VpcEncryptionControlMode" },
  ),
);

export type VpcEncryptionControlMode = typeof VpcEncryptionControlMode.Type;

export const VpcEncryptionControlState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enforce-in-progress"),
    Schema.Literal("monitor-in-progress"),
    Schema.Literal("enforce-failed"),
    Schema.Literal("monitor-failed"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("available"),
    Schema.Literal("creating"),
    Schema.Literal("delete-failed"),
  ]).annotate({ identifier: "VpcEncryptionControlState" }),
);

export type VpcEncryptionControlState = typeof VpcEncryptionControlState.Type;

export const DnsRecordIpType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("ipv6"),
    Schema.Literal("service-defined"),
  ]).annotate({ identifier: "DnsRecordIpType" }),
);

export type DnsRecordIpType = typeof DnsRecordIpType.Type;

export const PayerResponsibilityScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc-endpoint-charges"),
    Schema.Literal("resource-gateway-charges"),
  ]).annotate({ identifier: "PayerResponsibilityScope" }),
);

export type PayerResponsibilityScope = typeof PayerResponsibilityScope.Type;

export const PayerResponsibilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc-endpoint-account"),
    Schema.Literal("resource-gateway-account"),
    Schema.Literal("vpc-endpoint-service-account"),
  ]).annotate({ identifier: "PayerResponsibilityType" }),
);

export type PayerResponsibilityType = typeof PayerResponsibilityType.Type;

export const IcmpTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Type: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "IcmpTypeCode" }),
      {
        Code: "code",
        Type: "type",
      },
    ),
  ),
);

export type IcmpTypeCode = typeof IcmpTypeCode.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        From: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        To: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "PortRange" }),
      {
        From: "from",
        To: "to",
      },
    ),
  ),
);

export type PortRange = typeof PortRange.Type;

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("allow"), Schema.Literal("deny")]).annotate({
    identifier: "RuleAction",
  }),
);

export type RuleAction = typeof RuleAction.Type;

export const UserIdGroupPair = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type UserIdGroupPair = typeof UserIdGroupPair.Type;

export const IpRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type IpRange = typeof IpRange.Type;

export const Ipv6Range = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type Ipv6Range = typeof Ipv6Range.Type;

export const PrefixListId = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type PrefixListId = typeof PrefixListId.Type;

export const VpcCidrBlockStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("associating"),
    Schema.Literal("associated"),
    Schema.Literal("disassociating"),
    Schema.Literal("disassociated"),
    Schema.Literal("failing"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "VpcCidrBlockStateCode" }),
);

export type VpcCidrBlockStateCode = typeof VpcCidrBlockStateCode.Type;

export const AttachmentEnaSrdUdpSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
        }).annotate({ identifier: "AttachmentEnaSrdUdpSpecification" }),
        {
          EnaSrdUdpEnabled: "enaSrdUdpEnabled",
        },
      ),
    ),
  );

export type AttachmentEnaSrdUdpSpecification =
  typeof AttachmentEnaSrdUdpSpecification.Type;

export const VpcEncryptionControlExclusionState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabling"),
      Schema.Literal("enabled"),
      Schema.Literal("disabling"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "VpcEncryptionControlExclusionState" }),
  );

export type VpcEncryptionControlExclusionState =
  typeof VpcEncryptionControlExclusionState.Type;

export const AssociateRouteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayId: Schema.optionalKey(Schema.String),
    PublicIpv4Pool: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    SubnetId: Schema.optionalKey(Schema.String),
    RouteTableId: Schema.String,
  }),
);

export type AssociateRouteTableRequest = typeof AssociateRouteTableRequest.Type;

export const AssociateSubnetCidrBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
      Ipv6NetmaskLength: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SubnetId: Schema.String,
      Ipv6CidrBlock: Schema.optionalKey(Schema.String),
    }),
);

export type AssociateSubnetCidrBlockRequest =
  typeof AssociateSubnetCidrBlockRequest.Type;

export const AttachInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InternetGatewayId: Schema.String,
      VpcId: Schema.String,
    }),
);

export type AttachInternetGatewayRequest =
  typeof AttachInternetGatewayRequest.Type;

export const AttachVpnGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcId: Schema.String,
    VpnGatewayId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type AttachVpnGatewayRequest = typeof AttachVpnGatewayRequest.Type;

export const CreateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }),
);

export type CreateRouteRequest = typeof CreateRouteRequest.Type;

export const DeleteInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InternetGatewayId: Schema.String,
    }),
);

export type DeleteInternetGatewayRequest =
  typeof DeleteInternetGatewayRequest.Type;

export const DeleteNatGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    NatGatewayId: Schema.String,
  }),
);

export type DeleteNatGatewayRequest = typeof DeleteNatGatewayRequest.Type;

export const DeleteRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DestinationPrefixListId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableId: Schema.String,
    DestinationCidrBlock: Schema.optionalKey(Schema.String),
    DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteRouteRequest = typeof DeleteRouteRequest.Type;

export const DeleteRouteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableId: Schema.String,
  }),
);

export type DeleteRouteTableRequest = typeof DeleteRouteTableRequest.Type;

export const DeleteSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteSubnetRequest = typeof DeleteSubnetRequest.Type;

export const DeleteVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteVpcRequest = typeof DeleteVpcRequest.Type;

export const DeleteVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcEndpointIds: Schema.Array(Schema.String),
  }).pipe(
    encodeKeys({
      VpcEndpointIds: "VpcEndpointId",
    }),
  ),
);

export type DeleteVpcEndpointsRequest = typeof DeleteVpcEndpointsRequest.Type;

export const DetachInternetGatewayRequest = AttachInternetGatewayRequest;

export type DetachInternetGatewayRequest =
  typeof DetachInternetGatewayRequest.Type;

export const DetachVpnGatewayRequest = AttachVpnGatewayRequest;

export type DetachVpnGatewayRequest = typeof DetachVpnGatewayRequest.Type;

export const DisassociateRouteTableRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      AssociationId: Schema.String,
    }),
);

export type DisassociateRouteTableRequest =
  typeof DisassociateRouteTableRequest.Type;

export const DisassociateSubnetCidrBlockRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationId: Schema.String,
    }),
  );

export type DisassociateSubnetCidrBlockRequest =
  typeof DisassociateSubnetCidrBlockRequest.Type;

export const ReleaseAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AllocationId: Schema.optionalKey(Schema.String),
    PublicIp: Schema.optionalKey(Schema.String),
    NetworkBorderGroup: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ReleaseAddressRequest = typeof ReleaseAddressRequest.Type;

export const ReplaceRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }),
);

export type ReplaceRouteRequest = typeof ReplaceRouteRequest.Type;

export const DomainType1 = DomainType;

export type DomainType1 = typeof DomainType1.Type;

export const AvailabilityMode1 = AvailabilityMode;

export type AvailabilityMode1 = typeof AvailabilityMode1.Type;

export const AvailabilityZoneAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityZone: Schema.optionalKey(Schema.String),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    AllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
  })
    .annotate({ identifier: "AvailabilityZoneAddress" })
    .pipe(
      encodeKeys({
        AllocationIds: "AllocationId",
      }),
    ),
);

export type AvailabilityZoneAddress = typeof AvailabilityZoneAddress.Type;

export const ConnectivityType1 = ConnectivityType;

export type ConnectivityType1 = typeof ConnectivityType1.Type;

export const Tag1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag1 = typeof Tag1.Type;

export const Tenancy1 = Tenancy;

export type Tenancy1 = typeof Tenancy1.Type;

export const VpcEndpointType1 = VpcEndpointType;

export type VpcEndpointType1 = typeof VpcEndpointType1.Type;

export const IpAddressType1 = IpAddressType;

export type IpAddressType1 = typeof IpAddressType1.Type;

export const SubnetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetId: Schema.optionalKey(Schema.String),
    Ipv4: Schema.optionalKey(Schema.String),
    Ipv6: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SubnetConfiguration" }),
);

export type SubnetConfiguration = typeof SubnetConfiguration.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Values: Schema.optionalKey(Schema.Array(Schema.String)),
  })
    .annotate({ identifier: "Filter" })
    .pipe(
      encodeKeys({
        Values: "Value",
      }),
    ),
);

export type Filter = typeof Filter.Type;

export const VpcAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enableDnsSupport"),
    Schema.Literal("enableDnsHostnames"),
    Schema.Literal("enableNetworkAddressUsageMetrics"),
  ]).annotate({ identifier: "VpcAttributeName" }),
);

export type VpcAttributeName = typeof VpcAttributeName.Type;

export const AttributeBooleanValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "AttributeBooleanValue" }),
);

export type AttributeBooleanValue1 = typeof AttributeBooleanValue1.Type;

export const HostnameType1 = HostnameType;

export type HostnameType1 = typeof HostnameType1.Type;

export const VpcTenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("default").annotate({ identifier: "VpcTenancy" }),
);

export type VpcTenancy = typeof VpcTenancy.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("capacity-reservation"),
    Schema.Literal("client-vpn-endpoint"),
    Schema.Literal("customer-gateway"),
    Schema.Literal("carrier-gateway"),
    Schema.Literal("coip-pool"),
    Schema.Literal("declarative-policies-report"),
    Schema.Literal("dedicated-host"),
    Schema.Literal("dhcp-options"),
    Schema.Literal("egress-only-internet-gateway"),
    Schema.Literal("elastic-ip"),
    Schema.Literal("elastic-gpu"),
    Schema.Literal("export-image-task"),
    Schema.Literal("export-instance-task"),
    Schema.Literal("fleet"),
    Schema.Literal("fpga-image"),
    Schema.Literal("host-reservation"),
    Schema.Literal("image"),
    Schema.Literal("image-usage-report"),
    Schema.Literal("import-image-task"),
    Schema.Literal("import-snapshot-task"),
    Schema.Literal("instance"),
    Schema.Literal("instance-event-window"),
    Schema.Literal("internet-gateway"),
    Schema.Literal("ipam"),
    Schema.Literal("ipam-pool"),
    Schema.Literal("ipam-scope"),
    Schema.Literal("ipv4pool-ec2"),
    Schema.Literal("ipv6pool-ec2"),
    Schema.Literal("key-pair"),
    Schema.Literal("launch-template"),
    Schema.Literal("local-gateway"),
    Schema.Literal("local-gateway-route-table"),
    Schema.Literal("local-gateway-virtual-interface"),
    Schema.Literal("local-gateway-virtual-interface-group"),
    Schema.Literal("local-gateway-route-table-vpc-association"),
    Schema.Literal(
      "local-gateway-route-table-virtual-interface-group-association",
    ),
    Schema.Literal("natgateway"),
    Schema.Literal("network-acl"),
    Schema.Literal("network-interface"),
    Schema.Literal("network-insights-analysis"),
    Schema.Literal("network-insights-path"),
    Schema.Literal("network-insights-access-scope"),
    Schema.Literal("network-insights-access-scope-analysis"),
    Schema.Literal("outpost-lag"),
    Schema.Literal("placement-group"),
    Schema.Literal("prefix-list"),
    Schema.Literal("replace-root-volume-task"),
    Schema.Literal("reserved-instances"),
    Schema.Literal("route-table"),
    Schema.Literal("security-group"),
    Schema.Literal("security-group-rule"),
    Schema.Literal("service-link-virtual-interface"),
    Schema.Literal("snapshot"),
    Schema.Literal("spot-fleet-request"),
    Schema.Literal("spot-instances-request"),
    Schema.Literal("subnet"),
    Schema.Literal("subnet-cidr-reservation"),
    Schema.Literal("traffic-mirror-filter"),
    Schema.Literal("traffic-mirror-session"),
    Schema.Literal("traffic-mirror-target"),
    Schema.Literal("transit-gateway"),
    Schema.Literal("transit-gateway-attachment"),
    Schema.Literal("transit-gateway-connect-peer"),
    Schema.Literal("transit-gateway-multicast-domain"),
    Schema.Literal("transit-gateway-policy-table"),
    Schema.Literal("transit-gateway-metering-policy"),
    Schema.Literal("transit-gateway-route-table"),
    Schema.Literal("transit-gateway-route-table-announcement"),
    Schema.Literal("volume"),
    Schema.Literal("vpc"),
    Schema.Literal("vpc-endpoint"),
    Schema.Literal("vpc-endpoint-connection"),
    Schema.Literal("vpc-endpoint-service"),
    Schema.Literal("vpc-endpoint-service-permission"),
    Schema.Literal("vpc-peering-connection"),
    Schema.Literal("vpn-connection"),
    Schema.Literal("vpn-gateway"),
    Schema.Literal("vpc-flow-log"),
    Schema.Literal("capacity-reservation-fleet"),
    Schema.Literal("traffic-mirror-filter-rule"),
    Schema.Literal("vpc-endpoint-connection-device-type"),
    Schema.Literal("verified-access-instance"),
    Schema.Literal("verified-access-group"),
    Schema.Literal("verified-access-endpoint"),
    Schema.Literal("verified-access-policy"),
    Schema.Literal("verified-access-trust-provider"),
    Schema.Literal("vpn-connection-device-type"),
    Schema.Literal("vpc-block-public-access-exclusion"),
    Schema.Literal("vpc-encryption-control"),
    Schema.Literal("route-server"),
    Schema.Literal("route-server-endpoint"),
    Schema.Literal("route-server-peer"),
    Schema.Literal("ipam-resource-discovery"),
    Schema.Literal("ipam-resource-discovery-association"),
    Schema.Literal("instance-connect-endpoint"),
    Schema.Literal("verified-access-endpoint-target"),
    Schema.Literal("ipam-external-resource-verification-token"),
    Schema.Literal("capacity-block"),
    Schema.Literal("mac-modification-task"),
    Schema.Literal("ipam-prefix-list-resolver"),
    Schema.Literal("ipam-policy"),
    Schema.Literal("ipam-prefix-list-resolver-target"),
    Schema.Literal("ipam-internet-registry-association"),
    Schema.Literal("secondary-interface"),
    Schema.Literal("secondary-network"),
    Schema.Literal("secondary-subnet"),
    Schema.Literal("capacity-manager-data-export"),
    Schema.Literal("vpn-concentrator"),
    Schema.Literal("ipam-pool-allocation"),
    Schema.Literal("capacity-reservation-cancellation-quote"),
    Schema.Literal("application-status-check"),
    Schema.Literal("capacity-reservation-modification-quote"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const VpcEncryptionControlMode1 = VpcEncryptionControlMode;

export type VpcEncryptionControlMode1 = typeof VpcEncryptionControlMode1.Type;

export const VpcEncryptionControlExclusionStateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "VpcEncryptionControlExclusionStateInput" }),
  );

export type VpcEncryptionControlExclusionStateInput =
  typeof VpcEncryptionControlExclusionStateInput.Type;

export const DnsRecordIpType1 = DnsRecordIpType;

export type DnsRecordIpType1 = typeof DnsRecordIpType1.Type;

export const AllocateAddressResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        PublicIpv4Pool: Schema.optionalKey(Schema.String),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        Domain: Schema.optionalKey(DomainType),
        CustomerOwnedIp: Schema.optionalKey(Schema.String),
        CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
        CarrierIp: Schema.optionalKey(Schema.String),
        PublicIp: Schema.optionalKey(Schema.String),
      }),
      {
        AllocationId: "allocationId",
        PublicIpv4Pool: "publicIpv4Pool",
        NetworkBorderGroup: "networkBorderGroup",
        Domain: "domain",
        CustomerOwnedIp: "customerOwnedIp",
        CustomerOwnedIpv4Pool: "customerOwnedIpv4Pool",
        CarrierIp: "carrierIp",
        PublicIp: "publicIp",
      },
    ),
  ),
);

export type AllocateAddressResult = typeof AllocateAddressResult.Type;

export const DescribeVpcAttributeResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type DescribeVpcAttributeResult = typeof DescribeVpcAttributeResult.Type;

export const RouteTableAssociationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type RouteTableAssociationState = typeof RouteTableAssociationState.Type;

export const VpcAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type VpcAttachment = typeof VpcAttachment.Type;

export const InternetGatewayAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type InternetGatewayAttachment = typeof InternetGatewayAttachment.Type;

export const UnsuccessfulItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Error: Schema.optionalKey(UnsuccessfulItemError),
        ResourceId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "UnsuccessfulItem" }),
      {
        Error: "error",
        ResourceId: "resourceId",
      },
    ),
  ),
);

export type UnsuccessfulItem = typeof UnsuccessfulItem.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        AssociationId: Schema.optionalKey(Schema.String),
        Domain: Schema.optionalKey(DomainType),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        NetworkInterfaceOwnerId: Schema.optionalKey(Schema.String),
        PrivateIpAddress: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        PublicIpv4Pool: Schema.optionalKey(Schema.String),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        CustomerOwnedIp: Schema.optionalKey(Schema.String),
        CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
        CarrierIp: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        ServiceManaged: Schema.optionalKey(ServiceManaged),
        InstanceId: Schema.optionalKey(Schema.String),
        PublicIp: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "Address" }),
      {
        AllocationId: "allocationId",
        AssociationId: "associationId",
        Domain: "domain",
        NetworkInterfaceId: "networkInterfaceId",
        NetworkInterfaceOwnerId: "networkInterfaceOwnerId",
        PrivateIpAddress: "privateIpAddress",
        Tags: "tagSet",
        PublicIpv4Pool: "publicIpv4Pool",
        NetworkBorderGroup: "networkBorderGroup",
        CustomerOwnedIp: "customerOwnedIp",
        CustomerOwnedIpv4Pool: "customerOwnedIpv4Pool",
        CarrierIp: "carrierIp",
        SubnetId: "subnetId",
        ServiceManaged: "serviceManaged",
        InstanceId: "instanceId",
        PublicIp: "publicIp",
      },
    ),
  ),
);

export type Address = typeof Address.Type;

export const NetworkInterfacePrivateIpAddress =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Association: Schema.optionalKey(NetworkInterfaceAssociation),
          Primary: Schema.optionalKey(Schema.Boolean),
          PrivateDnsName: Schema.optionalKey(Schema.String),
          PrivateIpAddress: Schema.optionalKey(Schema.String),
        }).annotate({ identifier: "NetworkInterfacePrivateIpAddress" }),
        {
          Association: "association",
          Primary: "primary",
          PrivateDnsName: "privateDnsName",
          PrivateIpAddress: "privateIpAddress",
        },
      ),
    ),
  );

export type NetworkInterfacePrivateIpAddress =
  typeof NetworkInterfacePrivateIpAddress.Type;

export const SubnetCidrBlockState = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type SubnetCidrBlockState = typeof SubnetCidrBlockState.Type;

export const NatGatewayAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        PrivateIp: Schema.optionalKey(Schema.String),
        PublicIp: Schema.optionalKey(Schema.String),
        AssociationId: Schema.optionalKey(Schema.String),
        IsPrimary: Schema.optionalKey(Schema.Boolean),
        FailureMessage: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(NatGatewayAddressStatus),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "NatGatewayAddress" }),
      {
        AllocationId: "allocationId",
        NetworkInterfaceId: "networkInterfaceId",
        PrivateIp: "privateIp",
        PublicIp: "publicIp",
        AssociationId: "associationId",
        IsPrimary: "isPrimary",
        FailureMessage: "failureMessage",
        Status: "status",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type NatGatewayAddress = typeof NatGatewayAddress.Type;

export const NatGatewayAttachedAppliance = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Type: Schema.optionalKey(NatGatewayApplianceType),
          ApplianceArn: Schema.optionalKey(Schema.String),
          VpcEndpointId: Schema.optionalKey(Schema.String),
          AttachmentState: Schema.optionalKey(NatGatewayApplianceState),
          ModificationState: Schema.optionalKey(NatGatewayApplianceModifyState),
          FailureCode: Schema.optionalKey(Schema.String),
          FailureMessage: Schema.optionalKey(Schema.String),
        }).annotate({ identifier: "NatGatewayAttachedAppliance" }),
        {
          Type: "type",
          ApplianceArn: "applianceArn",
          VpcEndpointId: "vpcEndpointId",
          AttachmentState: "attachmentState",
          ModificationState: "modificationState",
          FailureCode: "failureCode",
          FailureMessage: "failureMessage",
        },
      ),
    ),
);

export type NatGatewayAttachedAppliance =
  typeof NatGatewayAttachedAppliance.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type Route = typeof Route.Type;

export const PrivateDnsNameOptionsOnLaunch = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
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
    ),
);

export type PrivateDnsNameOptionsOnLaunch =
  typeof PrivateDnsNameOptionsOnLaunch.Type;

export const BlockPublicAccessStates = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InternetGatewayBlockMode: Schema.optionalKey(BlockPublicAccessMode),
      }).annotate({ identifier: "BlockPublicAccessStates" }),
      {
        InternetGatewayBlockMode: "internetGatewayBlockMode",
      },
    ),
  ),
);

export type BlockPublicAccessStates = typeof BlockPublicAccessStates.Type;

export const DnsOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DnsRecordIpType: Schema.optionalKey(DnsRecordIpType),
        PrivateDnsOnlyForInboundResolverEndpoint: Schema.optionalKey(
          Schema.Boolean,
        ),
        PrivateDnsPreference: Schema.optionalKey(Schema.String),
        PrivateDnsSpecifiedDomains: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Schema.String).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(10),
            ),
            "item",
          ),
        ),
      }).annotate({ identifier: "DnsOptions" }),
      {
        DnsRecordIpType: "dnsRecordIpType",
        PrivateDnsOnlyForInboundResolverEndpoint:
          "privateDnsOnlyForInboundResolverEndpoint",
        PrivateDnsPreference: "privateDnsPreference",
        PrivateDnsSpecifiedDomains: "privateDnsSpecifiedDomainSet",
      },
    ),
  ),
);

export type DnsOptions = typeof DnsOptions.Type;

export const PayerResponsibilityEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Scope: Schema.optionalKey(PayerResponsibilityScope),
        PayerResponsibilityType: Schema.optionalKey(PayerResponsibilityType),
      }).annotate({ identifier: "PayerResponsibilityEntry" }),
      {
        Scope: "scope",
        PayerResponsibilityType: "payerResponsibilityType",
      },
    ),
  ),
);

export type PayerResponsibilityEntry = typeof PayerResponsibilityEntry.Type;

export const NetworkAclEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CidrBlock: Schema.optionalKey(Schema.String),
        Egress: Schema.optionalKey(Schema.Boolean),
        IcmpTypeCode: Schema.optionalKey(IcmpTypeCode),
        Ipv6CidrBlock: Schema.optionalKey(Schema.String),
        PortRange: Schema.optionalKey(PortRange),
        Protocol: Schema.optionalKey(Schema.String),
        RuleAction: Schema.optionalKey(RuleAction),
        RuleNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  ),
);

export type NetworkAclEntry = typeof NetworkAclEntry.Type;

export const IpPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpProtocol: Schema.optionalKey(Schema.String),
        FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  ),
);

export type IpPermission = typeof IpPermission.Type;

export const VpcCidrBlockState = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type VpcCidrBlockState = typeof VpcCidrBlockState.Type;

export const AttachmentEnaSrdSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdEnabled: Schema.optionalKey(Schema.Boolean),
          EnaSrdUdpSpecification: Schema.optionalKey(
            AttachmentEnaSrdUdpSpecification,
          ),
        }).annotate({ identifier: "AttachmentEnaSrdSpecification" }),
        {
          EnaSrdEnabled: "enaSrdEnabled",
          EnaSrdUdpSpecification: "enaSrdUdpSpecification",
        },
      ),
    ),
);

export type AttachmentEnaSrdSpecification =
  typeof AttachmentEnaSrdSpecification.Type;

export const VpcEncryptionControlExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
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
    ),
);

export type VpcEncryptionControlExclusion =
  typeof VpcEncryptionControlExclusion.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Resources: Schema.Array(Schema.String),
    Tags: Schema.Array(Tag1),
  }).pipe(
    encodeKeys({
      Resources: "ResourceId",
      Tags: "Tag",
    }),
  ),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Resources: Schema.Array(Schema.String),
    Tags: Schema.optionalKey(Schema.Array(Tag1)),
  }).pipe(
    encodeKeys({
      Resources: "ResourceId",
      Tags: "Tag",
    }),
  ),
);

export type DeleteTagsRequest = typeof DeleteTagsRequest.Type;

export const DescribeAddressesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PublicIps: Schema.optionalKey(Schema.Array(Schema.String)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    AllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
  }).pipe(
    encodeKeys({
      PublicIps: "PublicIp",
      Filters: "Filter",
      AllocationIds: "AllocationId",
    }),
  ),
);

export type DescribeAddressesRequest = typeof DescribeAddressesRequest.Type;

export const DescribeInternetGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      InternetGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
    }).pipe(
      encodeKeys({
        InternetGatewayIds: "InternetGatewayId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeInternetGatewaysRequest =
  typeof DescribeInternetGatewaysRequest.Type;

export const DescribeNatGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filter: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NatGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      NatGatewayIds: "NatGatewayId",
    }),
  ),
);

export type DescribeNatGatewaysRequest = typeof DescribeNatGatewaysRequest.Type;

export const DescribeNetworkAclsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    NetworkAclIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
  }).pipe(
    encodeKeys({
      NetworkAclIds: "NetworkAclId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeNetworkAclsRequest = typeof DescribeNetworkAclsRequest.Type;

export const DescribeNetworkInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
    }).pipe(
      encodeKeys({
        NetworkInterfaceIds: "NetworkInterfaceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInterfacesRequest =
  typeof DescribeNetworkInterfacesRequest.Type;

export const DescribeRouteTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
  }).pipe(
    encodeKeys({
      RouteTableIds: "RouteTableId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeRouteTablesRequest = typeof DescribeRouteTablesRequest.Type;

export const DescribeSecurityGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      GroupNames: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
    }).pipe(
      encodeKeys({
        GroupIds: "GroupId",
        GroupNames: "GroupName",
        Filters: "Filter",
      }),
    ),
);

export type DescribeSecurityGroupsRequest =
  typeof DescribeSecurityGroupsRequest.Type;

export const DescribeSubnetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      SubnetIds: "SubnetId",
    }),
  ),
);

export type DescribeSubnetsRequest = typeof DescribeSubnetsRequest.Type;

export const DescribeVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcEndpointIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        VpcEndpointIds: "VpcEndpointId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeVpcEndpointsRequest =
  typeof DescribeVpcEndpointsRequest.Type;

export const DescribeVpcsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    VpcIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      VpcIds: "VpcId",
    }),
  ),
);

export type DescribeVpcsRequest = typeof DescribeVpcsRequest.Type;

export const DescribeVpnGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    VpnGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      VpnGatewayIds: "VpnGatewayId",
    }),
  ),
);

export type DescribeVpnGatewaysRequest = typeof DescribeVpnGatewaysRequest.Type;

export const DescribeVpcAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Attribute: VpcAttributeName,
      VpcId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DescribeVpcAttributeRequest =
  typeof DescribeVpcAttributeRequest.Type;

export const ModifyVpcAttributeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EnableDnsHostnames: Schema.optionalKey(AttributeBooleanValue1),
    EnableDnsSupport: Schema.optionalKey(AttributeBooleanValue1),
    VpcId: Schema.String,
    EnableNetworkAddressUsageMetrics: Schema.optionalKey(
      AttributeBooleanValue1,
    ),
  }),
);

export type ModifyVpcAttributeRequest = typeof ModifyVpcAttributeRequest.Type;

export const ModifySubnetAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
      EnableLniAtDeviceIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DisableLniAtDeviceIndex: Schema.optionalKey(AttributeBooleanValue1),
    }),
);

export type ModifySubnetAttributeRequest =
  typeof ModifySubnetAttributeRequest.Type;

export const ModifyVpcTenancyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcId: Schema.String,
    InstanceTenancy: VpcTenancy,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyVpcTenancyRequest = typeof ModifyVpcTenancyRequest.Type;

export const TagSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(ResourceType),
    Tags: Schema.optionalKey(Schema.Array(Tag1)),
  })
    .annotate({ identifier: "TagSpecification" })
    .pipe(
      encodeKeys({
        Tags: "Tag",
      }),
    ),
);

export type TagSpecification = typeof TagSpecification.Type;

export const VpcEncryptionControlConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
      LambdaExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VpcLatticeExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      ElasticFileSystemExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
    }).annotate({ identifier: "VpcEncryptionControlConfiguration" }),
  );

export type VpcEncryptionControlConfiguration =
  typeof VpcEncryptionControlConfiguration.Type;

export const DnsOptionsSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DnsRecordIpType: Schema.optionalKey(DnsRecordIpType1),
    PrivateDnsOnlyForInboundResolverEndpoint: Schema.optionalKey(
      Schema.Boolean,
    ),
    PrivateDnsPreference: Schema.optionalKey(Schema.String),
    PrivateDnsSpecifiedDomains: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(10),
      ),
    ),
  })
    .annotate({ identifier: "DnsOptionsSpecification" })
    .pipe(
      encodeKeys({
        PrivateDnsSpecifiedDomains: "PrivateDnsSpecifiedDomain",
      }),
    ),
);

export type DnsOptionsSpecification = typeof DnsOptionsSpecification.Type;

export const AssociateRouteTableResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type AssociateRouteTableResult = typeof AssociateRouteTableResult.Type;

export const RouteTableAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type RouteTableAssociation = typeof RouteTableAssociation.Type;

export const AttachVpnGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcAttachment: Schema.optionalKey(VpcAttachment),
      }),
      {
        VpcAttachment: "attachment",
      },
    ),
  ),
);

export type AttachVpnGatewayResult = typeof AttachVpnGatewayResult.Type;

export const VpnGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AmazonSideAsn: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
  ),
);

export type VpnGateway = typeof VpnGateway.Type;

export const InternetGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type InternetGateway = typeof InternetGateway.Type;

export const DeleteVpcEndpointsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Unsuccessful: Schema.optionalKey(
          awsXmlList(Schema.Array(UnsuccessfulItem), "item"),
        ),
      }),
      {
        Unsuccessful: "unsuccessful",
      },
    ),
  ),
);

export type DeleteVpcEndpointsResult = typeof DeleteVpcEndpointsResult.Type;

export const DescribeAddressesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Addresses: Schema.optionalKey(
          awsXmlList(Schema.Array(Address), "item"),
        ),
      }),
      {
        Addresses: "addressesSet",
      },
    ),
  ),
);

export type DescribeAddressesResult = typeof DescribeAddressesResult.Type;

export const SubnetIpv6CidrBlockAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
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
    ),
);

export type SubnetIpv6CidrBlockAssociation =
  typeof SubnetIpv6CidrBlockAssociation.Type;

export const NatGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        DeleteTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        FailureCode: Schema.optionalKey(Schema.String),
        FailureMessage: Schema.optionalKey(Schema.String),
        NatGatewayAddresses: Schema.optionalKey(
          awsXmlList(Schema.Array(NatGatewayAddress), "item"),
        ),
        NatGatewayId: Schema.optionalKey(Schema.String),
        ProvisionedBandwidth: Schema.optionalKey(ProvisionedBandwidth),
        State: Schema.optionalKey(NatGatewayState),
        SubnetId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        ConnectivityType: Schema.optionalKey(ConnectivityType),
        AvailabilityMode: Schema.optionalKey(AvailabilityMode),
        AutoScalingIps: Schema.optionalKey(AutoScalingIpsState),
        AutoProvisionZones: Schema.optionalKey(AutoProvisionZonesState),
        AttachedAppliances: Schema.optionalKey(
          awsXmlList(Schema.Array(NatGatewayAttachedAppliance), "item"),
        ),
        RouteTableId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "NatGateway" }),
      {
        CreateTime: "createTime",
        DeleteTime: "deleteTime",
        FailureCode: "failureCode",
        FailureMessage: "failureMessage",
        NatGatewayAddresses: "natGatewayAddressSet",
        NatGatewayId: "natGatewayId",
        ProvisionedBandwidth: "provisionedBandwidth",
        State: "state",
        SubnetId: "subnetId",
        VpcId: "vpcId",
        Tags: "tagSet",
        ConnectivityType: "connectivityType",
        AvailabilityMode: "availabilityMode",
        AutoScalingIps: "autoScalingIps",
        AutoProvisionZones: "autoProvisionZones",
        AttachedAppliances: "attachedApplianceSet",
        RouteTableId: "routeTableId",
      },
    ),
  ),
);

export type NatGateway = typeof NatGateway.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcEndpointId: Schema.optionalKey(Schema.String),
        VpcEndpointType: Schema.optionalKey(VpcEndpointType),
        VpcId: Schema.optionalKey(Schema.String),
        ServiceName: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(State),
        PolicyDocument: Schema.optionalKey(Schema.String),
        RouteTableIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SubnetIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(SecurityGroupIdentifier), "item"),
        ),
        IpAddressType: Schema.optionalKey(IpAddressType),
        DnsOptions: Schema.optionalKey(DnsOptions),
        PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
        RequesterManaged: Schema.optionalKey(Schema.Boolean),
        NetworkInterfaceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        DnsEntries: Schema.optionalKey(
          awsXmlList(Schema.Array(DnsEntry), "item"),
        ),
        CreationTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        OwnerId: Schema.optionalKey(Schema.String),
        LastError: Schema.optionalKey(LastError),
        Ipv4Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(SubnetIpPrefixes), "item"),
        ),
        Ipv6Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(SubnetIpPrefixes), "item"),
        ),
        FailureReason: Schema.optionalKey(Schema.String),
        ServiceNetworkArn: Schema.optionalKey(Schema.String),
        ResourceConfigurationArn: Schema.optionalKey(Schema.String),
        ServiceRegion: Schema.optionalKey(Schema.String),
        PayerResponsibilities: Schema.optionalKey(
          awsXmlList(Schema.Array(PayerResponsibilityEntry), "item"),
        ),
      }).annotate({ identifier: "VpcEndpoint" }),
      {
        VpcEndpointId: "vpcEndpointId",
        VpcEndpointType: "vpcEndpointType",
        VpcId: "vpcId",
        ServiceName: "serviceName",
        State: "state",
        PolicyDocument: "policyDocument",
        RouteTableIds: "routeTableIdSet",
        SubnetIds: "subnetIdSet",
        Groups: "groupSet",
        IpAddressType: "ipAddressType",
        DnsOptions: "dnsOptions",
        PrivateDnsEnabled: "privateDnsEnabled",
        RequesterManaged: "requesterManaged",
        NetworkInterfaceIds: "networkInterfaceIdSet",
        DnsEntries: "dnsEntrySet",
        CreationTimestamp: "creationTimestamp",
        Tags: "tagSet",
        OwnerId: "ownerId",
        LastError: "lastError",
        Ipv4Prefixes: "ipv4PrefixSet",
        Ipv6Prefixes: "ipv6PrefixSet",
        FailureReason: "failureReason",
        ServiceNetworkArn: "serviceNetworkArn",
        ResourceConfigurationArn: "resourceConfigurationArn",
        ServiceRegion: "serviceRegion",
        PayerResponsibilities: "payerResponsibilitySet",
      },
    ),
  ),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const NetworkAcl = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type NetworkAcl = typeof NetworkAcl.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type SecurityGroup = typeof SecurityGroup.Type;

export const VpcIpv6CidrBlockAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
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
    ),
);

export type VpcIpv6CidrBlockAssociation =
  typeof VpcIpv6CidrBlockAssociation.Type;

export const VpcCidrBlockAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type VpcCidrBlockAssociation = typeof VpcCidrBlockAssociation.Type;

export const NetworkInterfaceAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AttachTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AttachmentId: Schema.optionalKey(Schema.String),
        DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
        DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        NetworkCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceOwnerId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(AttachmentStatus),
        EnaSrdSpecification: Schema.optionalKey(AttachmentEnaSrdSpecification),
        EnaQueueCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
      }).annotate({ identifier: "NetworkInterfaceAttachment" }),
      {
        AttachTime: "attachTime",
        AttachmentId: "attachmentId",
        DeleteOnTermination: "deleteOnTermination",
        DeviceIndex: "deviceIndex",
        NetworkCardIndex: "networkCardIndex",
        InstanceId: "instanceId",
        InstanceOwnerId: "instanceOwnerId",
        Status: "status",
        EnaSrdSpecification: "enaSrdSpecification",
        EnaQueueCount: "enaQueueCount",
      },
    ),
  ),
);

export type NetworkInterfaceAttachment = typeof NetworkInterfaceAttachment.Type;

export const VpcEncryptionControlExclusions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InternetGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
          EgressOnlyInternetGateway: Schema.optionalKey(
            VpcEncryptionControlExclusion,
          ),
          NatGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
          VirtualPrivateGateway: Schema.optionalKey(
            VpcEncryptionControlExclusion,
          ),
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
    ),
);

export type VpcEncryptionControlExclusions =
  typeof VpcEncryptionControlExclusions.Type;

export const AllocateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.optionalKey(DomainType1),
    Address: Schema.optionalKey(Schema.String),
    PublicIpv4Pool: Schema.optionalKey(Schema.String),
    NetworkBorderGroup: Schema.optionalKey(Schema.String),
    CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
    IpamPoolId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type AllocateAddressRequest = typeof AllocateAddressRequest.Type;

export const CreateInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateInternetGatewayRequest =
  typeof CreateInternetGatewayRequest.Type;

export const CreateNatGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityMode: Schema.optionalKey(AvailabilityMode1),
    AllocationId: Schema.optionalKey(Schema.String),
    ClientToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    SubnetId: Schema.optionalKey(Schema.String),
    VpcId: Schema.optionalKey(Schema.String),
    AvailabilityZoneAddresses: Schema.optionalKey(
      Schema.Array(AvailabilityZoneAddress),
    ),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
    ConnectivityType: Schema.optionalKey(ConnectivityType1),
    PrivateIpAddress: Schema.optionalKey(Schema.String),
    SecondaryAllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SecondaryPrivateIpAddresses: Schema.optionalKey(
      Schema.Array(Schema.String),
    ),
    SecondaryPrivateIpAddressCount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(31).annotate({
          expected: "a value less than or equal to 31",
        }),
      ),
    ),
  }).pipe(
    encodeKeys({
      AvailabilityZoneAddresses: "AvailabilityZoneAddress",
      TagSpecifications: "TagSpecification",
      SecondaryAllocationIds: "SecondaryAllocationId",
      SecondaryPrivateIpAddresses: "SecondaryPrivateIpAddress",
    }),
  ),
);

export type CreateNatGatewayRequest = typeof CreateNatGatewayRequest.Type;

export const CreateRouteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
    ClientToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcId: Schema.String,
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateRouteTableRequest = typeof CreateRouteTableRequest.Type;

export const CreateSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    CidrBlock: Schema.optionalKey(Schema.String),
    Ipv6CidrBlock: Schema.optionalKey(Schema.String),
    OutpostArn: Schema.optionalKey(Schema.String),
    VpcId: Schema.String,
    Ipv6Native: Schema.optionalKey(Schema.Boolean),
    Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSubnetRequest = typeof CreateSubnetRequest.Type;

export const CreateVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CidrBlock: Schema.optionalKey(Schema.String),
    Ipv6Pool: Schema.optionalKey(Schema.String),
    Ipv6CidrBlock: Schema.optionalKey(Schema.String),
    Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(Schema.String),
    VpcEncryptionControl: Schema.optionalKey(VpcEncryptionControlConfiguration),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    InstanceTenancy: Schema.optionalKey(Tenancy1),
    AmazonProvidedIpv6CidrBlock: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVpcRequest = typeof CreateVpcRequest.Type;

export const CreateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcEndpointType: Schema.optionalKey(VpcEndpointType1),
    VpcId: Schema.String,
    ServiceName: Schema.optionalKey(Schema.String),
    PolicyDocument: Schema.optionalKey(Schema.String),
    RouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    IpAddressType: Schema.optionalKey(IpAddressType1),
    DnsOptions: Schema.optionalKey(DnsOptionsSpecification),
    ClientToken: Schema.optionalKey(Schema.String),
    PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
    SubnetConfigurations: Schema.optionalKey(Schema.Array(SubnetConfiguration)),
    ServiceNetworkArn: Schema.optionalKey(Schema.String),
    ResourceConfigurationArn: Schema.optionalKey(Schema.String),
    ServiceRegion: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      RouteTableIds: "RouteTableId",
      SubnetIds: "SubnetId",
      SecurityGroupIds: "SecurityGroupId",
      TagSpecifications: "TagSpecification",
      SubnetConfigurations: "SubnetConfiguration",
    }),
  ),
);

export type CreateVpcEndpointRequest = typeof CreateVpcEndpointRequest.Type;

export const ModifyVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcEndpointId: Schema.String,
    ResetPolicy: Schema.optionalKey(Schema.Boolean),
    PolicyDocument: Schema.optionalKey(Schema.String),
    AddRouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    RemoveRouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    AddSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    RemoveSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    AddSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    RemoveSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    IpAddressType: Schema.optionalKey(IpAddressType1),
    DnsOptions: Schema.optionalKey(DnsOptionsSpecification),
    PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
    SubnetConfigurations: Schema.optionalKey(Schema.Array(SubnetConfiguration)),
  }).pipe(
    encodeKeys({
      AddRouteTableIds: "AddRouteTableId",
      RemoveRouteTableIds: "RemoveRouteTableId",
      AddSubnetIds: "AddSubnetId",
      RemoveSubnetIds: "RemoveSubnetId",
      AddSecurityGroupIds: "AddSecurityGroupId",
      RemoveSecurityGroupIds: "RemoveSecurityGroupId",
      SubnetConfigurations: "SubnetConfiguration",
    }),
  ),
);

export type ModifyVpcEndpointRequest = typeof ModifyVpcEndpointRequest.Type;

export const RouteTable = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type RouteTable = typeof RouteTable.Type;

export const DescribeVpnGatewaysResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type DescribeVpnGatewaysResult = typeof DescribeVpnGatewaysResult.Type;

export const CreateInternetGatewayResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InternetGateway: Schema.optionalKey(InternetGateway),
        }),
        {
          InternetGateway: "internetGateway",
        },
      ),
    ),
);

export type CreateInternetGatewayResult =
  typeof CreateInternetGatewayResult.Type;

export const DescribeInternetGatewaysResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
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
    ),
);

export type DescribeInternetGatewaysResult =
  typeof DescribeInternetGatewaysResult.Type;

export const AssociateSubnetCidrBlockResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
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
    ),
);

export type AssociateSubnetCidrBlockResult =
  typeof AssociateSubnetCidrBlockResult.Type;

export const DisassociateSubnetCidrBlockResult = AssociateSubnetCidrBlockResult;

export type DisassociateSubnetCidrBlockResult =
  typeof DisassociateSubnetCidrBlockResult.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        EnableLniAtDeviceIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
        AvailableIpAddressCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
  ),
);

export type Subnet = typeof Subnet.Type;

export const CreateNatGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientToken: Schema.optionalKey(Schema.String),
        NatGateway: Schema.optionalKey(NatGateway),
      }),
      {
        ClientToken: "clientToken",
        NatGateway: "natGateway",
      },
    ),
  ),
);

export type CreateNatGatewayResult = typeof CreateNatGatewayResult.Type;

export const DescribeNatGatewaysResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NatGateways: Schema.optionalKey(
          awsXmlList(Schema.Array(NatGateway), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
      }),
      {
        NatGateways: "natGatewaySet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeNatGatewaysResult = typeof DescribeNatGatewaysResult.Type;

export const CreateVpcEndpointResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcEndpoint: Schema.optionalKey(VpcEndpoint),
        ClientToken: Schema.optionalKey(Schema.String),
      }),
      {
        VpcEndpoint: "vpcEndpoint",
        ClientToken: "clientToken",
      },
    ),
  ),
);

export type CreateVpcEndpointResult = typeof CreateVpcEndpointResult.Type;

export const DescribeVpcEndpointsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcEndpoints: Schema.optionalKey(
          awsXmlList(Schema.Array(VpcEndpoint), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
      }),
      {
        VpcEndpoints: "vpcEndpointSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeVpcEndpointsResult = typeof DescribeVpcEndpointsResult.Type;

export const DescribeNetworkAclsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type DescribeNetworkAclsResult = typeof DescribeNetworkAclsResult.Type;

export const DescribeSecurityGroupsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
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
    ),
);

export type DescribeSecurityGroupsResult =
  typeof DescribeSecurityGroupsResult.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Association: Schema.optionalKey(NetworkInterfaceAssociation),
        Attachment: Schema.optionalKey(NetworkInterfaceAttachment),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        ConnectionTrackingConfiguration: Schema.optionalKey(
          ConnectionTrackingConfiguration,
        ),
        Description: Schema.optionalKey(Schema.String),
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
        InterfaceType: Schema.optionalKey(NetworkInterfaceType),
        Ipv6Addresses: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkInterfaceIpv6Address), "item"),
        ),
        MacAddress: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        PrivateDnsName: Schema.optionalKey(Schema.String),
        PublicDnsName: Schema.optionalKey(Schema.String),
        PublicIpDnsNameOptions: Schema.optionalKey(PublicIpDnsNameOptions),
        PrivateIpAddress: Schema.optionalKey(Schema.String),
        PrivateIpAddresses: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkInterfacePrivateIpAddress), "item"),
        ),
        Ipv4Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(Ipv4PrefixSpecification), "item"),
        ),
        Ipv6Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(Ipv6PrefixSpecification), "item"),
        ),
        RequesterId: Schema.optionalKey(Schema.String),
        RequesterManaged: Schema.optionalKey(Schema.Boolean),
        SourceDestCheck: Schema.optionalKey(Schema.Boolean),
        Status: Schema.optionalKey(NetworkInterfaceStatus),
        SubnetId: Schema.optionalKey(Schema.String),
        TagSet: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcId: Schema.optionalKey(Schema.String),
        DenyAllIgwTraffic: Schema.optionalKey(Schema.Boolean),
        Ipv6Native: Schema.optionalKey(Schema.Boolean),
        Ipv6Address: Schema.optionalKey(Schema.String),
        Operator: Schema.optionalKey(OperatorResponse),
        AssociatedSubnets: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "NetworkInterface" }),
      {
        Association: "association",
        Attachment: "attachment",
        AvailabilityZone: "availabilityZone",
        ConnectionTrackingConfiguration: "connectionTrackingConfiguration",
        Description: "description",
        Groups: "groupSet",
        InterfaceType: "interfaceType",
        Ipv6Addresses: "ipv6AddressesSet",
        MacAddress: "macAddress",
        NetworkInterfaceId: "networkInterfaceId",
        OutpostArn: "outpostArn",
        OwnerId: "ownerId",
        PrivateDnsName: "privateDnsName",
        PublicDnsName: "publicDnsName",
        PublicIpDnsNameOptions: "publicIpDnsNameOptions",
        PrivateIpAddress: "privateIpAddress",
        PrivateIpAddresses: "privateIpAddressesSet",
        Ipv4Prefixes: "ipv4PrefixSet",
        Ipv6Prefixes: "ipv6PrefixSet",
        RequesterId: "requesterId",
        RequesterManaged: "requesterManaged",
        SourceDestCheck: "sourceDestCheck",
        Status: "status",
        SubnetId: "subnetId",
        TagSet: "tagSet",
        VpcId: "vpcId",
        DenyAllIgwTraffic: "denyAllIgwTraffic",
        Ipv6Native: "ipv6Native",
        Ipv6Address: "ipv6Address",
        Operator: "operator",
        AssociatedSubnets: "associatedSubnetSet",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const VpcEncryptionControl = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type VpcEncryptionControl = typeof VpcEncryptionControl.Type;

export const CreateRouteTableResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type CreateRouteTableResult = typeof CreateRouteTableResult.Type;

export const DescribeRouteTablesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type DescribeRouteTablesResult = typeof DescribeRouteTablesResult.Type;

export const CreateSubnetResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Subnet: Schema.optionalKey(Subnet),
      }),
      {
        Subnet: "subnet",
      },
    ),
  ),
);

export type CreateSubnetResult = typeof CreateSubnetResult.Type;

export const DescribeSubnetsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type DescribeSubnetsResult = typeof DescribeSubnetsResult.Type;

export const DescribeNetworkInterfacesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInterfaces: Schema.optionalKey(
            awsXmlList(Schema.Array(NetworkInterface), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
        }),
        {
          NetworkInterfaces: "networkInterfaceSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeNetworkInterfacesResult =
  typeof DescribeNetworkInterfacesResult.Type;

export const Vpc = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type Vpc = typeof Vpc.Type;

export const CreateVpcResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Vpc: Schema.optionalKey(Vpc),
      }),
      {
        Vpc: "vpc",
      },
    ),
  ),
);

export type CreateVpcResult = typeof CreateVpcResult.Type;

export const DescribeVpcsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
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
  ),
);

export type DescribeVpcsResult = typeof DescribeVpcsResult.Type;
