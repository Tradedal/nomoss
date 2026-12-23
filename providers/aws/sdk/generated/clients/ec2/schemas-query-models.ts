// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import {
  encodeKeys,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";
import {
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
  schemaPattern_11,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const TargetConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    OfferingId: Schema_String,
  }).annotate({ identifier: "TargetConfigurationRequest" }),
);

export type TargetConfigurationRequest = typeof TargetConfigurationRequest.Type;

export const DomainType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("vpc"), Literal("standard")]).annotate({
    identifier: "DomainType",
  }),
);

export type DomainType1 = typeof DomainType1.Type;

export const HostRecovery1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("on"), Literal("off")]).annotate({
    identifier: "HostRecovery",
  }),
);

export type HostRecovery1 = typeof HostRecovery1.Type;

export const HostMaintenance1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("on"), Literal("off")]).annotate({
    identifier: "HostMaintenance",
  }),
);

export type HostMaintenance1 = typeof HostMaintenance1.Type;

export const AutoPlacement1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("on"), Literal("off")]).annotate({
    identifier: "AutoPlacement",
  }),
);

export type AutoPlacement1 = typeof AutoPlacement1.Type;

export const CustomTagKeyValueRequestPair = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "CustomTagKeyValueRequestPair" }),
);

export type CustomTagKeyValueRequestPair =
  typeof CustomTagKeyValueRequestPair.Type;

export const IamInstanceProfileSpecification1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(Schema_String),
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "IamInstanceProfileSpecification" }),
  );

export type IamInstanceProfileSpecification1 =
  typeof IamInstanceProfileSpecification1.Type;

export const ApplyCancellationCharges1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("commitment-wind-down").annotate({
    identifier: "ApplyCancellationCharges",
  }),
);

export type ApplyCancellationCharges1 = typeof ApplyCancellationCharges1.Type;

export const VolumeType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("standard"),
    Literal("io1"),
    Literal("io2"),
    Literal("gp2"),
    Literal("sc1"),
    Literal("st1"),
    Literal("gp3"),
    Literal("gp3a"),
    Literal("io2a"),
  ]).annotate({ identifier: "VolumeType" }),
);

export type VolumeType1 = typeof VolumeType1.Type;

export const AggregationStatusEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("included"), Literal("excluded")]).annotate({
    identifier: "AggregationStatusEnum",
  }),
);

export type AggregationStatusEnum1 = typeof AggregationStatusEnum1.Type;

export const NetworkProtocolEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("http"), Literal("https")]).annotate({
    identifier: "NetworkProtocolEnum",
  }),
);

export type NetworkProtocolEnum1 = typeof NetworkProtocolEnum1.Type;

export const IpVersionEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "IpVersionEnum",
  }),
);

export type IpVersionEnum1 = typeof IpVersionEnum1.Type;

export const IpScopeEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("private").annotate({ identifier: "IpScopeEnum" }),
);

export type IpScopeEnum1 = typeof IpScopeEnum1.Type;

export const Schedule1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("hourly").annotate({ identifier: "Schedule" }),
);

export type Schedule1 = typeof Schedule1.Type;

export const OutputFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("csv"), Literal("parquet")]).annotate({
    identifier: "OutputFormat",
  }),
);

export type OutputFormat1 = typeof OutputFormat1.Type;

export const CapacityReservationInstancePlatform1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("Linux/UNIX"),
      Literal("Red Hat Enterprise Linux"),
      Literal("SUSE Linux"),
      Literal("Windows"),
      Literal("Windows with SQL Server"),
      Literal("Windows with SQL Server Enterprise"),
      Literal("Windows with SQL Server Standard"),
      Literal("Windows with SQL Server Web"),
      Literal("Linux with SQL Server Standard"),
      Literal("Linux with SQL Server Web"),
      Literal("Linux with SQL Server Enterprise"),
      Literal("RHEL with SQL Server Standard"),
      Literal("RHEL with SQL Server Enterprise"),
      Literal("RHEL with SQL Server Web"),
      Literal("RHEL with HA"),
      Literal("RHEL with HA and SQL Server Standard"),
      Literal("RHEL with HA and SQL Server Enterprise"),
      Literal("Ubuntu Pro"),
    ]).annotate({ identifier: "CapacityReservationInstancePlatform" }),
  );

export type CapacityReservationInstancePlatform1 =
  typeof CapacityReservationInstancePlatform1.Type;

export const CapacityReservationTenancy1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("default"), Literal("dedicated")]).annotate({
      identifier: "CapacityReservationTenancy",
    }),
);

export type CapacityReservationTenancy1 =
  typeof CapacityReservationTenancy1.Type;

export const EndDateType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unlimited"), Literal("limited")]).annotate({
    identifier: "EndDateType",
  }),
);

export type EndDateType1 = typeof EndDateType1.Type;

export const InstanceMatchCriteria1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("open"), Literal("targeted")]).annotate({
    identifier: "InstanceMatchCriteria",
  }),
);

export type InstanceMatchCriteria1 = typeof InstanceMatchCriteria1.Type;

export const CapacityReservationDeliveryPreference1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("fixed"), Literal("incremental")]).annotate({
      identifier: "CapacityReservationDeliveryPreference",
    }),
  );

export type CapacityReservationDeliveryPreference1 =
  typeof CapacityReservationDeliveryPreference1.Type;

export const FleetCapacityReservationTenancy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("default").annotate({
      identifier: "FleetCapacityReservationTenancy",
    }),
  );

export type FleetCapacityReservationTenancy1 =
  typeof FleetCapacityReservationTenancy1.Type;

export const FleetInstanceMatchCriteria1 = /* @__PURE__ */ initializeSchema(
  () => Literal("open").annotate({ identifier: "FleetInstanceMatchCriteria" }),
);

export type FleetInstanceMatchCriteria1 =
  typeof FleetInstanceMatchCriteria1.Type;

export const ConnectionLogOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean),
    CloudwatchLogGroup: optionalKey(Schema_String),
    CloudwatchLogStream: optionalKey(Schema_String),
    IncludeAuthorizationPolicyContext: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ConnectionLogOptions" }),
);

export type ConnectionLogOptions = typeof ConnectionLogOptions.Type;

export const TransportProtocol1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("tcp"), Literal("udp")]).annotate({
    identifier: "TransportProtocol",
  }),
);

export type TransportProtocol1 = typeof TransportProtocol1.Type;

export const SelfServicePortal = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "SelfServicePortal",
  }),
);

export type SelfServicePortal = typeof SelfServicePortal.Type;

export const ClientConnectOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean),
    LambdaFunctionArn: optionalKey(Schema_String),
  }).annotate({ identifier: "ClientConnectOptions" }),
);

export type ClientConnectOptions = typeof ClientConnectOptions.Type;

export const ClientLoginBannerOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean),
    BannerText: optionalKey(Schema_String),
  }).annotate({ identifier: "ClientLoginBannerOptions" }),
);

export type ClientLoginBannerOptions = typeof ClientLoginBannerOptions.Type;

export const ClientRouteEnforcementOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enforced: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ClientRouteEnforcementOptions" }),
);

export type ClientRouteEnforcementOptions =
  typeof ClientRouteEnforcementOptions.Type;

export const EndpointIpAddressType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6"), Literal("dual-stack")]).annotate({
    identifier: "EndpointIpAddressType",
  }),
);

export type EndpointIpAddressType1 = typeof EndpointIpAddressType1.Type;

export const TrafficIpAddressType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6"), Literal("dual-stack")]).annotate({
    identifier: "TrafficIpAddressType",
  }),
);

export type TrafficIpAddressType1 = typeof TrafficIpAddressType1.Type;

export const TransitGatewayConfigurationInputStructure =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayId: optionalKey(Schema_String),
      AvailabilityZones: optionalKey(Schema_Array(Schema_String)),
      AvailabilityZoneIds: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "TransitGatewayConfigurationInputStructure" })
      .pipe(
        encodeKeys({
          AvailabilityZones: "AvailabilityZone",
          AvailabilityZoneIds: "AvailabilityZoneId",
        }),
      ),
  );

export type TransitGatewayConfigurationInputStructure =
  typeof TransitGatewayConfigurationInputStructure.Type;

export const GatewayType1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("ipsec.1").annotate({ identifier: "GatewayType" }),
);

export type GatewayType1 = typeof GatewayType1.Type;

export const NewDhcpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Values: optionalKey(Schema_Array(Schema_String)),
  })
    .annotate({ identifier: "NewDhcpConfiguration" })
    .pipe(
      encodeKeys({
        Values: "Value",
      }),
    ),
);

export type NewDhcpConfiguration = typeof NewDhcpConfiguration.Type;

export const FleetExcessCapacityTerminationPolicy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("no-termination"), Literal("termination")]).annotate({
      identifier: "FleetExcessCapacityTerminationPolicy",
    }),
  );

export type FleetExcessCapacityTerminationPolicy1 =
  typeof FleetExcessCapacityTerminationPolicy1.Type;

export const FleetType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("request"), Literal("maintain"), Literal("instant")]).annotate(
    { identifier: "FleetType" },
  ),
);

export type FleetType1 = typeof FleetType1.Type;

export const FlowLogsResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VPC"),
    Literal("Subnet"),
    Literal("NetworkInterface"),
    Literal("TransitGateway"),
    Literal("TransitGatewayAttachment"),
    Literal("RegionalNatGateway"),
    Literal("CoreNetwork"),
    Literal("CoreNetworkEdge"),
    Literal("CoreNetworkAttachment"),
  ]).annotate({ identifier: "FlowLogsResourceType" }),
);

export type FlowLogsResourceType = typeof FlowLogsResourceType.Type;

export const TrafficType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCEPT"), Literal("REJECT"), Literal("ALL")]).annotate({
    identifier: "TrafficType",
  }),
);

export type TrafficType1 = typeof TrafficType1.Type;

export const LogDestinationType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("cloud-watch-logs"),
    Literal("s3"),
    Literal("kinesis-data-firehose"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType1 = typeof LogDestinationType1.Type;

export const StorageLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: optionalKey(Schema_String),
    Key: optionalKey(Schema_String),
  }).annotate({ identifier: "StorageLocation" }),
);

export type StorageLocation = typeof StorageLocation.Type;

export const SnapshotLocationEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("regional"), Literal("local")]).annotate({
    identifier: "SnapshotLocationEnum",
  }),
);

export type SnapshotLocationEnum = typeof SnapshotLocationEnum.Type;

export const BootModeOverrideValues = /* @__PURE__ */ initializeSchema(() =>
  Literal("uefi").annotate({ identifier: "BootModeOverrideValues" }),
);

export type BootModeOverrideValues = typeof BootModeOverrideValues.Type;

export const IpAddressType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("dualstack"), Literal("ipv6")]).annotate({
    identifier: "IpAddressType",
  }),
);

export type IpAddressType1 = typeof IpAddressType1.Type;

export const ExportEnvironment1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("citrix"), Literal("vmware"), Literal("microsoft")]).annotate({
    identifier: "ExportEnvironment",
  }),
);

export type ExportEnvironment1 = typeof ExportEnvironment1.Type;

export const ZeroSizePreference1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("retain"), Literal("default")]).annotate({
    identifier: "ZeroSizePreference",
  }),
);

export type ZeroSizePreference1 = typeof ZeroSizePreference1.Type;

export const AddIpamOperatingRegion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: optionalKey(Schema_String),
  }).annotate({ identifier: "AddIpamOperatingRegion" }),
);

export type AddIpamOperatingRegion = typeof AddIpamOperatingRegion.Type;

export const IpamTier1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("free"), Literal("advanced")]).annotate({
    identifier: "IpamTier",
  }),
);

export type IpamTier1 = typeof IpamTier1.Type;

export const IpamMeteredAccount1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipam-owner"), Literal("resource-owner")]).annotate({
    identifier: "IpamMeteredAccount",
  }),
);

export type IpamMeteredAccount1 = typeof IpamMeteredAccount1.Type;

export const Rir1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ripe"),
    Literal("apnic"),
    Literal("arin"),
    Literal("lacnic"),
    Literal("nicbr"),
  ]).annotate({ identifier: "Rir" }),
);

export type Rir1 = typeof Rir1.Type;

export const AddressFamily1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "AddressFamily",
  }),
);

export type AddressFamily1 = typeof AddressFamily1.Type;

export const RequestIpamResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "RequestIpamResourceTag" }),
);

export type RequestIpamResourceTag = typeof RequestIpamResourceTag.Type;

export const IpamPoolAwsService1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ec2"),
    Literal("global-services"),
    Literal("virtual-edge-network"),
  ]).annotate({ identifier: "IpamPoolAwsService" }),
);

export type IpamPoolAwsService1 = typeof IpamPoolAwsService1.Type;

export const IpamPoolPublicIpSource1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("amazon"), Literal("byoip")]).annotate({
    identifier: "IpamPoolPublicIpSource",
  }),
);

export type IpamPoolPublicIpSource1 = typeof IpamPoolPublicIpSource1.Type;

export const KeyType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("rsa"), Literal("ed25519")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType1 = typeof KeyType1.Type;

export const KeyFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("pem"), Literal("ppk")]).annotate({ identifier: "KeyFormat" }),
);

export type KeyFormat = typeof KeyFormat.Type;

export const OperatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: optionalKey(Schema_String),
  }).annotate({ identifier: "OperatorRequest" }),
);

export type OperatorRequest = typeof OperatorRequest.Type;

export const LocalGatewayRouteTableMode1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("direct-vpc-routing"), Literal("coip")]).annotate({
      identifier: "LocalGatewayRouteTableMode",
    }),
);

export type LocalGatewayRouteTableMode1 =
  typeof LocalGatewayRouteTableMode1.Type;

export const MacSystemIntegrityProtectionSettingStatus1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "MacSystemIntegrityProtectionSettingStatus",
    }),
  );

export type MacSystemIntegrityProtectionSettingStatus1 =
  typeof MacSystemIntegrityProtectionSettingStatus1.Type;

export const AddPrefixListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: Schema_String,
    Description: optionalKey(Schema_String),
  }).annotate({ identifier: "AddPrefixListEntry" }),
);

export type AddPrefixListEntry = typeof AddPrefixListEntry.Type;

export const AvailabilityMode1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("zonal"), Literal("regional")]).annotate({
    identifier: "AvailabilityMode",
  }),
);

export type AvailabilityMode1 = typeof AvailabilityMode1.Type;

export const AvailabilityZoneAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZone: optionalKey(Schema_String),
    AvailabilityZoneId: optionalKey(Schema_String),
    AllocationIds: optionalKey(Schema_Array(Schema_String)),
  })
    .annotate({ identifier: "AvailabilityZoneAddress" })
    .pipe(
      encodeKeys({
        AllocationIds: "AllocationId",
      }),
    ),
);

export type AvailabilityZoneAddress = typeof AvailabilityZoneAddress.Type;

export const ConnectivityType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("private"), Literal("public")]).annotate({
    identifier: "ConnectivityType",
  }),
);

export type ConnectivityType1 = typeof ConnectivityType1.Type;

export const RuleAction1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("allow"), Literal("deny")]).annotate({
    identifier: "RuleAction",
  }),
);

export type RuleAction1 = typeof RuleAction1.Type;

export const IcmpTypeCode1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(Schema_Number.check(Schema_isFinite())),
    Type: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "IcmpTypeCode" }),
);

export type IcmpTypeCode1 = typeof IcmpTypeCode1.Type;

export const PortRange1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    From: optionalKey(Schema_Number.check(Schema_isFinite())),
    To: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange1 = typeof PortRange1.Type;

export const Protocol1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("tcp"), Literal("udp")]).annotate({ identifier: "Protocol" }),
);

export type Protocol1 = typeof Protocol1.Type;

export const Ipv4PrefixSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv4Prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "Ipv4PrefixSpecificationRequest" }),
);

export type Ipv4PrefixSpecificationRequest1 =
  typeof Ipv4PrefixSpecificationRequest1.Type;

export const Ipv6PrefixSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv6Prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "Ipv6PrefixSpecificationRequest" }),
);

export type Ipv6PrefixSpecificationRequest1 =
  typeof Ipv6PrefixSpecificationRequest1.Type;

export const NetworkInterfaceCreationType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("efa"),
      Literal("efa-only"),
      Literal("branch"),
      Literal("trunk"),
    ]).annotate({ identifier: "NetworkInterfaceCreationType" }),
);

export type NetworkInterfaceCreationType =
  typeof NetworkInterfaceCreationType.Type;

export const ConnectionTrackingSpecificationRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TcpEstablishedTimeout: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      UdpStreamTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      UdpTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ConnectionTrackingSpecificationRequest" }),
  );

export type ConnectionTrackingSpecificationRequest1 =
  typeof ConnectionTrackingSpecificationRequest1.Type;

export const PrivateIpAddressSpecification1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Primary: optionalKey(Schema_Boolean),
      PrivateIpAddress: optionalKey(Schema_String),
    }).annotate({ identifier: "PrivateIpAddressSpecification" }),
);

export type PrivateIpAddressSpecification1 =
  typeof PrivateIpAddressSpecification1.Type;

export const InstanceIpv6Address1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ipv6Address: optionalKey(Schema_String),
    IsPrimaryIpv6: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InstanceIpv6Address" }),
);

export type InstanceIpv6Address1 = typeof InstanceIpv6Address1.Type;

export const InterfacePermissionType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INSTANCE-ATTACH"), Literal("EIP-ASSOCIATE")]).annotate({
    identifier: "InterfacePermissionType",
  }),
);

export type InterfacePermissionType1 = typeof InterfacePermissionType1.Type;

export const FlexCostAllocationNetworkResourceType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("natgw"), Literal("pcx"), Literal("ec2")]).annotate({
      identifier: "FlexCostAllocationNetworkResourceType",
    }),
  );

export type FlexCostAllocationNetworkResourceType1 =
  typeof FlexCostAllocationNetworkResourceType1.Type;

export const SpreadLevel1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("host"), Literal("rack")]).annotate({
    identifier: "SpreadLevel",
  }),
);

export type SpreadLevel1 = typeof SpreadLevel1.Type;

export const PlacementStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("cluster"),
    Literal("spread"),
    Literal("partition"),
    Literal("precision-time"),
  ]).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy1 = typeof PlacementStrategy1.Type;

export const RouteServerPersistRoutesAction = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("enable"), Literal("disable"), Literal("reset")]).annotate({
      identifier: "RouteServerPersistRoutesAction",
    }),
);

export type RouteServerPersistRoutesAction =
  typeof RouteServerPersistRoutesAction.Type;

export const SecondaryNetworkType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("rdma"), Literal("virtual-edge")]).annotate({
    identifier: "SecondaryNetworkType",
  }),
);

export type SecondaryNetworkType1 = typeof SecondaryNetworkType1.Type;

export const SecondaryNetworkVlanMode1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("access").annotate({ identifier: "SecondaryNetworkVlanMode" }),
);

export type SecondaryNetworkVlanMode1 = typeof SecondaryNetworkVlanMode1.Type;

export const SecondaryNetworkAclAddressType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ipv4"), Literal("ipv6")]).annotate({
      identifier: "SecondaryNetworkAclAddressType",
    }),
);

export type SecondaryNetworkAclAddressType1 =
  typeof SecondaryNetworkAclAddressType1.Type;

export const InstanceSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String,
    ExcludeBootVolume: optionalKey(Schema_Boolean),
    ExcludeDataVolumeIds: optionalKey(Schema_Array(Schema_String)),
  })
    .annotate({ identifier: "InstanceSpecification" })
    .pipe(
      encodeKeys({
        ExcludeDataVolumeIds: "ExcludeDataVolumeId",
      }),
    ),
);

export type InstanceSpecification = typeof InstanceSpecification.Type;

export const CopyTagsFromSource = /* @__PURE__ */ initializeSchema(() =>
  Literal("volume").annotate({ identifier: "CopyTagsFromSource" }),
);

export type CopyTagsFromSource = typeof CopyTagsFromSource.Type;

export const S3ObjectTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "S3ObjectTag" }),
);

export type S3ObjectTag = typeof S3ObjectTag.Type;

export const SubnetCidrReservationType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("prefix"), Literal("explicit")]).annotate({
    identifier: "SubnetCidrReservationType",
  }),
);

export type SubnetCidrReservationType1 = typeof SubnetCidrReservationType1.Type;

export const Tag1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag1 = typeof Tag1.Type;

export const TrafficDirection1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ingress"), Literal("egress")]).annotate({
    identifier: "TrafficDirection",
  }),
);

export type TrafficDirection1 = typeof TrafficDirection1.Type;

export const TrafficMirrorRuleAction1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("accept"), Literal("reject")]).annotate({
    identifier: "TrafficMirrorRuleAction",
  }),
);

export type TrafficMirrorRuleAction1 = typeof TrafficMirrorRuleAction1.Type;

export const TrafficMirrorPortRangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "TrafficMirrorPortRangeRequest" }),
);

export type TrafficMirrorPortRangeRequest =
  typeof TrafficMirrorPortRangeRequest.Type;

export const TransitGatewayConnectRequestBgpOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PeerAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "TransitGatewayConnectRequestBgpOptions" }),
  );

export type TransitGatewayConnectRequestBgpOptions =
  typeof TransitGatewayConnectRequestBgpOptions.Type;

export const TransitGatewayAttachmentResourceType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("vpc"),
      Literal("vpn"),
      Literal("vpn-concentrator"),
      Literal("direct-connect-gateway"),
      Literal("connect"),
      Literal("peering"),
      Literal("tgw-peering"),
      Literal("network-function"),
      Literal("client-vpn"),
      Literal("sse-connect"),
    ]).annotate({ identifier: "TransitGatewayAttachmentResourceType" }),
  );

export type TransitGatewayAttachmentResourceType1 =
  typeof TransitGatewayAttachmentResourceType1.Type;

export const TransitGatewayMeteringPayerType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("source-attachment-owner"),
      Literal("destination-attachment-owner"),
      Literal("transit-gateway-owner"),
    ]).annotate({ identifier: "TransitGatewayMeteringPayerType" }),
  );

export type TransitGatewayMeteringPayerType1 =
  typeof TransitGatewayMeteringPayerType1.Type;

export const VerifiedAccessEndpointType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("load-balancer"),
      Literal("network-interface"),
      Literal("rds"),
      Literal("cidr"),
    ]).annotate({ identifier: "VerifiedAccessEndpointType" }),
);

export type VerifiedAccessEndpointType1 =
  typeof VerifiedAccessEndpointType1.Type;

export const VerifiedAccessEndpointAttachmentType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("vpc").annotate({
      identifier: "VerifiedAccessEndpointAttachmentType",
    }),
  );

export type VerifiedAccessEndpointAttachmentType1 =
  typeof VerifiedAccessEndpointAttachmentType1.Type;

export const VerifiedAccessSseSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomerManagedKeyEnabled: optionalKey(Schema_Boolean),
      KmsKeyArn: optionalKey(Schema_String),
    }).annotate({ identifier: "VerifiedAccessSseSpecificationRequest" }),
  );

export type VerifiedAccessSseSpecificationRequest =
  typeof VerifiedAccessSseSpecificationRequest.Type;

export const TrustProviderType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("user"), Literal("device")]).annotate({
    identifier: "TrustProviderType",
  }),
);

export type TrustProviderType1 = typeof TrustProviderType1.Type;

export const UserTrustProviderType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("iam-identity-center"), Literal("oidc")]).annotate({
    identifier: "UserTrustProviderType",
  }),
);

export type UserTrustProviderType1 = typeof UserTrustProviderType1.Type;

export const DeviceTrustProviderType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("jamf"),
    Literal("crowdstrike"),
    Literal("jumpcloud"),
  ]).annotate({ identifier: "DeviceTrustProviderType" }),
);

export type DeviceTrustProviderType1 = typeof DeviceTrustProviderType1.Type;

export const CreateVerifiedAccessTrustProviderOidcOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Issuer: optionalKey(Schema_String),
      AuthorizationEndpoint: optionalKey(Schema_String),
      TokenEndpoint: optionalKey(Schema_String),
      UserInfoEndpoint: optionalKey(Schema_String),
      ClientId: optionalKey(Schema_String),
      ClientSecret: optionalKey(Schema_String.annotate({ format: "password" })),
      Scope: optionalKey(Schema_String),
    }).annotate({ identifier: "CreateVerifiedAccessTrustProviderOidcOptions" }),
  );

export type CreateVerifiedAccessTrustProviderOidcOptions =
  typeof CreateVerifiedAccessTrustProviderOidcOptions.Type;

export const CreateVerifiedAccessTrustProviderDeviceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TenantId: optionalKey(Schema_String),
      PublicSigningKeyUrl: optionalKey(Schema_String),
    }).annotate({
      identifier: "CreateVerifiedAccessTrustProviderDeviceOptions",
    }),
  );

export type CreateVerifiedAccessTrustProviderDeviceOptions =
  typeof CreateVerifiedAccessTrustProviderDeviceOptions.Type;

export const CreateVerifiedAccessNativeApplicationOidcOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PublicSigningKeyEndpoint: optionalKey(Schema_String),
      Issuer: optionalKey(Schema_String),
      AuthorizationEndpoint: optionalKey(Schema_String),
      TokenEndpoint: optionalKey(Schema_String),
      UserInfoEndpoint: optionalKey(Schema_String),
      ClientId: optionalKey(Schema_String),
      ClientSecret: optionalKey(Schema_String.annotate({ format: "password" })),
      Scope: optionalKey(Schema_String),
    }).annotate({
      identifier: "CreateVerifiedAccessNativeApplicationOidcOptions",
    }),
  );

export type CreateVerifiedAccessNativeApplicationOidcOptions =
  typeof CreateVerifiedAccessNativeApplicationOidcOptions.Type;

export const VirtualEdgeNetworkGatewayAllowedAdvertisementType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("internet"), Literal("aws-global-network")]).annotate({
      identifier: "VirtualEdgeNetworkGatewayAllowedAdvertisementType",
    }),
  );

export type VirtualEdgeNetworkGatewayAllowedAdvertisementType1 =
  typeof VirtualEdgeNetworkGatewayAllowedAdvertisementType1.Type;

export const VirtualEdgeNetworkGatewayRouteTableAddressType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ipv4"), Literal("ipv6")]).annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteTableAddressType",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteTableAddressType1 =
  typeof VirtualEdgeNetworkGatewayRouteTableAddressType1.Type;

export const VirtualEdgeNetworkRouteServerPeerEndpoint1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("endpoint-1"), Literal("endpoint-2")]).annotate({
      identifier: "VirtualEdgeNetworkRouteServerPeerEndpoint",
    }),
  );

export type VirtualEdgeNetworkRouteServerPeerEndpoint1 =
  typeof VirtualEdgeNetworkRouteServerPeerEndpoint1.Type;

export const VolumePlacement1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupId: optionalKey(Schema_String),
    PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "VolumePlacement" }),
);

export type VolumePlacement1 = typeof VolumePlacement1.Type;

export const TrimOnAttach1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "TrimOnAttach",
  }),
);

export type TrimOnAttach1 = typeof TrimOnAttach1.Type;

export const Tenancy1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("dedicated"), Literal("host")]).annotate({
    identifier: "Tenancy",
  }),
);

export type Tenancy1 = typeof Tenancy1.Type;

export const InternetGatewayExclusionMode1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("allow-bidirectional"), Literal("allow-egress")]).annotate({
      identifier: "InternetGatewayExclusionMode",
    }),
);

export type InternetGatewayExclusionMode1 =
  typeof InternetGatewayExclusionMode1.Type;

export const VpcEndpointType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Interface"),
    Literal("Gateway"),
    Literal("GatewayLoadBalancer"),
    Literal("Resource"),
    Literal("ServiceNetwork"),
    Literal("Tunnel"),
  ]).annotate({ identifier: "VpcEndpointType" }),
);

export type VpcEndpointType1 = typeof VpcEndpointType1.Type;

export const SubnetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetId: optionalKey(Schema_String),
    Ipv4: optionalKey(Schema_String),
    Ipv6: optionalKey(Schema_String),
  }).annotate({ identifier: "SubnetConfiguration" }),
);

export type SubnetConfiguration = typeof SubnetConfiguration.Type;

export const VpnConcentratorType = /* @__PURE__ */ initializeSchema(() =>
  Literal("ipsec.1").annotate({ identifier: "VpnConcentratorType" }),
);

export type VpnConcentratorType = typeof VpnConcentratorType.Type;

export const DeregisterInstanceTagAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IncludeAllTagsOfInstance: optionalKey(Schema_Boolean),
      InstanceTagKeys: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "DeregisterInstanceTagAttributeRequest" })
      .pipe(
        encodeKeys({
          InstanceTagKeys: "InstanceTagKey",
        }),
      ),
  );

export type DeregisterInstanceTagAttributeRequest =
  typeof DeregisterInstanceTagAttributeRequest.Type;

export const AccountAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("supported-platforms"), Literal("default-vpc")]).annotate({
    identifier: "AccountAttributeName",
  }),
);

export type AccountAttributeName = typeof AccountAttributeName.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Values: optionalKey(Schema_Array(Schema_String)),
  })
    .annotate({ identifier: "Filter" })
    .pipe(
      encodeKeys({
        Values: "Value",
      }),
    ),
);

export type Filter = typeof Filter.Type;

export const AddressAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Literal("domain-name").annotate({ identifier: "AddressAttributeName" }),
);

export type AddressAttributeName = typeof AddressAttributeName.Type;

export const CapacityBlockInstanceTypePreference =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceType: optionalKey(Schema_String),
    }).annotate({ identifier: "CapacityBlockInstanceTypePreference" }),
  );

export type CapacityBlockInstanceTypePreference =
  typeof CapacityBlockInstanceTypePreference.Type;

export const CallerRole = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("odcr-owner"),
    Literal("unused-reservation-billing-owner"),
  ]).annotate({ identifier: "CallerRole" }),
);

export type CallerRole = typeof CallerRole.Type;

export const FleetEventType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instance-change"),
    Literal("fleet-change"),
    Literal("service-error"),
  ]).annotate({ identifier: "FleetEventType" }),
);

export type FleetEventType1 = typeof FleetEventType1.Type;

export const FpgaImageAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("description"),
    Literal("name"),
    Literal("loadPermission"),
    Literal("productCodes"),
  ]).annotate({ identifier: "FpgaImageAttributeName" }),
);

export type FpgaImageAttributeName = typeof FpgaImageAttributeName.Type;

export const ImageAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("description"),
    Literal("kernel"),
    Literal("ramdisk"),
    Literal("launchPermission"),
    Literal("productCodes"),
    Literal("blockDeviceMapping"),
    Literal("sriovNetSupport"),
    Literal("bootMode"),
    Literal("tpmSupport"),
    Literal("uefiData"),
    Literal("lastLaunchedTime"),
    Literal("imdsSupport"),
    Literal("deregistrationProtection"),
  ]).annotate({ identifier: "ImageAttributeName" }),
);

export type ImageAttributeName = typeof ImageAttributeName.Type;

export const InstanceAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instanceType"),
    Literal("kernel"),
    Literal("ramdisk"),
    Literal("userData"),
    Literal("disableApiTermination"),
    Literal("instanceInitiatedShutdownBehavior"),
    Literal("rootDeviceName"),
    Literal("blockDeviceMapping"),
    Literal("productCodes"),
    Literal("sourceDestCheck"),
    Literal("groupSet"),
    Literal("ebsOptimized"),
    Literal("sriovNetSupport"),
    Literal("enaSupport"),
    Literal("enclaveOptions"),
    Literal("disableApiStop"),
  ]).annotate({ identifier: "InstanceAttributeName" }),
);

export type InstanceAttributeName = typeof InstanceAttributeName.Type;

export const LocationType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("region"),
    Literal("availability-zone"),
    Literal("availability-zone-id"),
    Literal("outpost"),
  ]).annotate({ identifier: "LocationType" }),
);

export type LocationType1 = typeof LocationType1.Type;

export const InstanceType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("a1.medium"),
    Literal("a1.large"),
    Literal("a1.xlarge"),
    Literal("a1.2xlarge"),
    Literal("a1.4xlarge"),
    Literal("a1.metal"),
    Literal("c1.medium"),
    Literal("c1.xlarge"),
    Literal("c3.large"),
    Literal("c3.xlarge"),
    Literal("c3.2xlarge"),
    Literal("c3.4xlarge"),
    Literal("c3.8xlarge"),
    Literal("c4.large"),
    Literal("c4.xlarge"),
    Literal("c4.2xlarge"),
    Literal("c4.4xlarge"),
    Literal("c4.8xlarge"),
    Literal("c5.large"),
    Literal("c5.xlarge"),
    Literal("c5.2xlarge"),
    Literal("c5.4xlarge"),
    Literal("c5.9xlarge"),
    Literal("c5.12xlarge"),
    Literal("c5.18xlarge"),
    Literal("c5.24xlarge"),
    Literal("c5.metal"),
    Literal("c5a.large"),
    Literal("c5a.xlarge"),
    Literal("c5a.2xlarge"),
    Literal("c5a.4xlarge"),
    Literal("c5a.8xlarge"),
    Literal("c5a.12xlarge"),
    Literal("c5a.16xlarge"),
    Literal("c5a.24xlarge"),
    Literal("c5ad.large"),
    Literal("c5ad.xlarge"),
    Literal("c5ad.2xlarge"),
    Literal("c5ad.4xlarge"),
    Literal("c5ad.8xlarge"),
    Literal("c5ad.12xlarge"),
    Literal("c5ad.16xlarge"),
    Literal("c5ad.24xlarge"),
    Literal("c5d.large"),
    Literal("c5d.xlarge"),
    Literal("c5d.2xlarge"),
    Literal("c5d.4xlarge"),
    Literal("c5d.9xlarge"),
    Literal("c5d.12xlarge"),
    Literal("c5d.18xlarge"),
    Literal("c5d.24xlarge"),
    Literal("c5d.metal"),
    Literal("c5n.large"),
    Literal("c5n.xlarge"),
    Literal("c5n.2xlarge"),
    Literal("c5n.4xlarge"),
    Literal("c5n.9xlarge"),
    Literal("c5n.18xlarge"),
    Literal("c5n.metal"),
    Literal("c6g.medium"),
    Literal("c6g.large"),
    Literal("c6g.xlarge"),
    Literal("c6g.2xlarge"),
    Literal("c6g.4xlarge"),
    Literal("c6g.8xlarge"),
    Literal("c6g.12xlarge"),
    Literal("c6g.16xlarge"),
    Literal("c6g.metal"),
    Literal("c6gd.medium"),
    Literal("c6gd.large"),
    Literal("c6gd.xlarge"),
    Literal("c6gd.2xlarge"),
    Literal("c6gd.4xlarge"),
    Literal("c6gd.8xlarge"),
    Literal("c6gd.12xlarge"),
    Literal("c6gd.16xlarge"),
    Literal("c6gd.metal"),
    Literal("c6gn.medium"),
    Literal("c6gn.large"),
    Literal("c6gn.xlarge"),
    Literal("c6gn.2xlarge"),
    Literal("c6gn.4xlarge"),
    Literal("c6gn.8xlarge"),
    Literal("c6gn.12xlarge"),
    Literal("c6gn.16xlarge"),
    Literal("c6i.large"),
    Literal("c6i.xlarge"),
    Literal("c6i.2xlarge"),
    Literal("c6i.4xlarge"),
    Literal("c6i.8xlarge"),
    Literal("c6i.12xlarge"),
    Literal("c6i.16xlarge"),
    Literal("c6i.24xlarge"),
    Literal("c6i.32xlarge"),
    Literal("c6i.metal"),
    Literal("cc1.4xlarge"),
    Literal("cc2.8xlarge"),
    Literal("cg1.4xlarge"),
    Literal("cr1.8xlarge"),
    Literal("d2.xlarge"),
    Literal("d2.2xlarge"),
    Literal("d2.4xlarge"),
    Literal("d2.8xlarge"),
    Literal("d3.xlarge"),
    Literal("d3.2xlarge"),
    Literal("d3.4xlarge"),
    Literal("d3.8xlarge"),
    Literal("d3en.xlarge"),
    Literal("d3en.2xlarge"),
    Literal("d3en.4xlarge"),
    Literal("d3en.6xlarge"),
    Literal("d3en.8xlarge"),
    Literal("d3en.12xlarge"),
    Literal("dl1.24xlarge"),
    Literal("f1.2xlarge"),
    Literal("f1.4xlarge"),
    Literal("f1.16xlarge"),
    Literal("g2.2xlarge"),
    Literal("g2.8xlarge"),
    Literal("g3.4xlarge"),
    Literal("g3.8xlarge"),
    Literal("g3.16xlarge"),
    Literal("g3s.xlarge"),
    Literal("g4ad.xlarge"),
    Literal("g4ad.2xlarge"),
    Literal("g4ad.4xlarge"),
    Literal("g4ad.8xlarge"),
    Literal("g4ad.16xlarge"),
    Literal("g4dn.xlarge"),
    Literal("g4dn.2xlarge"),
    Literal("g4dn.4xlarge"),
    Literal("g4dn.8xlarge"),
    Literal("g4dn.12xlarge"),
    Literal("g4dn.16xlarge"),
    Literal("g4dn.metal"),
    Literal("g5.xlarge"),
    Literal("g5.2xlarge"),
    Literal("g5.4xlarge"),
    Literal("g5.8xlarge"),
    Literal("g5.12xlarge"),
    Literal("g5.16xlarge"),
    Literal("g5.24xlarge"),
    Literal("g5.48xlarge"),
    Literal("g5g.xlarge"),
    Literal("g5g.2xlarge"),
    Literal("g5g.4xlarge"),
    Literal("g5g.8xlarge"),
    Literal("g5g.16xlarge"),
    Literal("g5g.metal"),
    Literal("hi1.4xlarge"),
    Literal("hpc6a.48xlarge"),
    Literal("hs1.8xlarge"),
    Literal("h1.2xlarge"),
    Literal("h1.4xlarge"),
    Literal("h1.8xlarge"),
    Literal("h1.16xlarge"),
    Literal("i2.xlarge"),
    Literal("i2.2xlarge"),
    Literal("i2.4xlarge"),
    Literal("i2.8xlarge"),
    Literal("i3.large"),
    Literal("i3.xlarge"),
    Literal("i3.2xlarge"),
    Literal("i3.4xlarge"),
    Literal("i3.8xlarge"),
    Literal("i3.16xlarge"),
    Literal("i3.metal"),
    Literal("i3en.large"),
    Literal("i3en.xlarge"),
    Literal("i3en.2xlarge"),
    Literal("i3en.3xlarge"),
    Literal("i3en.6xlarge"),
    Literal("i3en.12xlarge"),
    Literal("i3en.24xlarge"),
    Literal("i3en.metal"),
    Literal("im4gn.large"),
    Literal("im4gn.xlarge"),
    Literal("im4gn.2xlarge"),
    Literal("im4gn.4xlarge"),
    Literal("im4gn.8xlarge"),
    Literal("im4gn.16xlarge"),
    Literal("inf1.xlarge"),
    Literal("inf1.2xlarge"),
    Literal("inf1.6xlarge"),
    Literal("inf1.24xlarge"),
    Literal("is4gen.medium"),
    Literal("is4gen.large"),
    Literal("is4gen.xlarge"),
    Literal("is4gen.2xlarge"),
    Literal("is4gen.4xlarge"),
    Literal("is4gen.8xlarge"),
    Literal("m1.small"),
    Literal("m1.medium"),
    Literal("m1.large"),
    Literal("m1.xlarge"),
    Literal("m2.xlarge"),
    Literal("m2.2xlarge"),
    Literal("m2.4xlarge"),
    Literal("m3.medium"),
    Literal("m3.large"),
    Literal("m3.xlarge"),
    Literal("m3.2xlarge"),
    Literal("m4.large"),
    Literal("m4.xlarge"),
    Literal("m4.2xlarge"),
    Literal("m4.4xlarge"),
    Literal("m4.10xlarge"),
    Literal("m4.16xlarge"),
    Literal("m5.large"),
    Literal("m5.xlarge"),
    Literal("m5.2xlarge"),
    Literal("m5.4xlarge"),
    Literal("m5.8xlarge"),
    Literal("m5.12xlarge"),
    Literal("m5.16xlarge"),
    Literal("m5.24xlarge"),
    Literal("m5.metal"),
    Literal("m5a.large"),
    Literal("m5a.xlarge"),
    Literal("m5a.2xlarge"),
    Literal("m5a.4xlarge"),
    Literal("m5a.8xlarge"),
    Literal("m5a.12xlarge"),
    Literal("m5a.16xlarge"),
    Literal("m5a.24xlarge"),
    Literal("m5ad.large"),
    Literal("m5ad.xlarge"),
    Literal("m5ad.2xlarge"),
    Literal("m5ad.4xlarge"),
    Literal("m5ad.8xlarge"),
    Literal("m5ad.12xlarge"),
    Literal("m5ad.16xlarge"),
    Literal("m5ad.24xlarge"),
    Literal("m5d.large"),
    Literal("m5d.xlarge"),
    Literal("m5d.2xlarge"),
    Literal("m5d.4xlarge"),
    Literal("m5d.8xlarge"),
    Literal("m5d.12xlarge"),
    Literal("m5d.16xlarge"),
    Literal("m5d.24xlarge"),
    Literal("m5d.metal"),
    Literal("m5dn.large"),
    Literal("m5dn.xlarge"),
    Literal("m5dn.2xlarge"),
    Literal("m5dn.4xlarge"),
    Literal("m5dn.8xlarge"),
    Literal("m5dn.12xlarge"),
    Literal("m5dn.16xlarge"),
    Literal("m5dn.24xlarge"),
    Literal("m5dn.metal"),
    Literal("m5n.large"),
    Literal("m5n.xlarge"),
    Literal("m5n.2xlarge"),
    Literal("m5n.4xlarge"),
    Literal("m5n.8xlarge"),
    Literal("m5n.12xlarge"),
    Literal("m5n.16xlarge"),
    Literal("m5n.24xlarge"),
    Literal("m5n.metal"),
    Literal("m5zn.large"),
    Literal("m5zn.xlarge"),
    Literal("m5zn.2xlarge"),
    Literal("m5zn.3xlarge"),
    Literal("m5zn.6xlarge"),
    Literal("m5zn.12xlarge"),
    Literal("m5zn.metal"),
    Literal("m6a.large"),
    Literal("m6a.xlarge"),
    Literal("m6a.2xlarge"),
    Literal("m6a.4xlarge"),
    Literal("m6a.8xlarge"),
    Literal("m6a.12xlarge"),
    Literal("m6a.16xlarge"),
    Literal("m6a.24xlarge"),
    Literal("m6a.32xlarge"),
    Literal("m6a.48xlarge"),
    Literal("m6g.metal"),
    Literal("m6g.medium"),
    Literal("m6g.large"),
    Literal("m6g.xlarge"),
    Literal("m6g.2xlarge"),
    Literal("m6g.4xlarge"),
    Literal("m6g.8xlarge"),
    Literal("m6g.12xlarge"),
    Literal("m6g.16xlarge"),
    Literal("m6gd.metal"),
    Literal("m6gd.medium"),
    Literal("m6gd.large"),
    Literal("m6gd.xlarge"),
    Literal("m6gd.2xlarge"),
    Literal("m6gd.4xlarge"),
    Literal("m6gd.8xlarge"),
    Literal("m6gd.12xlarge"),
    Literal("m6gd.16xlarge"),
    Literal("m6i.large"),
    Literal("m6i.xlarge"),
    Literal("m6i.2xlarge"),
    Literal("m6i.4xlarge"),
    Literal("m6i.8xlarge"),
    Literal("m6i.12xlarge"),
    Literal("m6i.16xlarge"),
    Literal("m6i.24xlarge"),
    Literal("m6i.32xlarge"),
    Literal("m6i.metal"),
    Literal("mac1.metal"),
    Literal("p2.xlarge"),
    Literal("p2.8xlarge"),
    Literal("p2.16xlarge"),
    Literal("p3.2xlarge"),
    Literal("p3.8xlarge"),
    Literal("p3.16xlarge"),
    Literal("p3dn.24xlarge"),
    Literal("p4d.24xlarge"),
    Literal("r3.large"),
    Literal("r3.xlarge"),
    Literal("r3.2xlarge"),
    Literal("r3.4xlarge"),
    Literal("r3.8xlarge"),
    Literal("r4.large"),
    Literal("r4.xlarge"),
    Literal("r4.2xlarge"),
    Literal("r4.4xlarge"),
    Literal("r4.8xlarge"),
    Literal("r4.16xlarge"),
    Literal("r5.large"),
    Literal("r5.xlarge"),
    Literal("r5.2xlarge"),
    Literal("r5.4xlarge"),
    Literal("r5.8xlarge"),
    Literal("r5.12xlarge"),
    Literal("r5.16xlarge"),
    Literal("r5.24xlarge"),
    Literal("r5.metal"),
    Literal("r5a.large"),
    Literal("r5a.xlarge"),
    Literal("r5a.2xlarge"),
    Literal("r5a.4xlarge"),
    Literal("r5a.8xlarge"),
    Literal("r5a.12xlarge"),
    Literal("r5a.16xlarge"),
    Literal("r5a.24xlarge"),
    Literal("r5ad.large"),
    Literal("r5ad.xlarge"),
    Literal("r5ad.2xlarge"),
    Literal("r5ad.4xlarge"),
    Literal("r5ad.8xlarge"),
    Literal("r5ad.12xlarge"),
    Literal("r5ad.16xlarge"),
    Literal("r5ad.24xlarge"),
    Literal("r5b.large"),
    Literal("r5b.xlarge"),
    Literal("r5b.2xlarge"),
    Literal("r5b.4xlarge"),
    Literal("r5b.8xlarge"),
    Literal("r5b.12xlarge"),
    Literal("r5b.16xlarge"),
    Literal("r5b.24xlarge"),
    Literal("r5b.metal"),
    Literal("r5d.large"),
    Literal("r5d.xlarge"),
    Literal("r5d.2xlarge"),
    Literal("r5d.4xlarge"),
    Literal("r5d.8xlarge"),
    Literal("r5d.12xlarge"),
    Literal("r5d.16xlarge"),
    Literal("r5d.24xlarge"),
    Literal("r5d.metal"),
    Literal("r5dn.large"),
    Literal("r5dn.xlarge"),
    Literal("r5dn.2xlarge"),
    Literal("r5dn.4xlarge"),
    Literal("r5dn.8xlarge"),
    Literal("r5dn.12xlarge"),
    Literal("r5dn.16xlarge"),
    Literal("r5dn.24xlarge"),
    Literal("r5dn.metal"),
    Literal("r5n.large"),
    Literal("r5n.xlarge"),
    Literal("r5n.2xlarge"),
    Literal("r5n.4xlarge"),
    Literal("r5n.8xlarge"),
    Literal("r5n.12xlarge"),
    Literal("r5n.16xlarge"),
    Literal("r5n.24xlarge"),
    Literal("r5n.metal"),
    Literal("r6g.medium"),
    Literal("r6g.large"),
    Literal("r6g.xlarge"),
    Literal("r6g.2xlarge"),
    Literal("r6g.4xlarge"),
    Literal("r6g.8xlarge"),
    Literal("r6g.12xlarge"),
    Literal("r6g.16xlarge"),
    Literal("r6g.metal"),
    Literal("r6gd.medium"),
    Literal("r6gd.large"),
    Literal("r6gd.xlarge"),
    Literal("r6gd.2xlarge"),
    Literal("r6gd.4xlarge"),
    Literal("r6gd.8xlarge"),
    Literal("r6gd.12xlarge"),
    Literal("r6gd.16xlarge"),
    Literal("r6gd.metal"),
    Literal("r6i.large"),
    Literal("r6i.xlarge"),
    Literal("r6i.2xlarge"),
    Literal("r6i.4xlarge"),
    Literal("r6i.8xlarge"),
    Literal("r6i.12xlarge"),
    Literal("r6i.16xlarge"),
    Literal("r6i.24xlarge"),
    Literal("r6i.32xlarge"),
    Literal("r6i.metal"),
    Literal("t1.micro"),
    Literal("t2.nano"),
    Literal("t2.micro"),
    Literal("t2.small"),
    Literal("t2.medium"),
    Literal("t2.large"),
    Literal("t2.xlarge"),
    Literal("t2.2xlarge"),
    Literal("t3.nano"),
    Literal("t3.micro"),
    Literal("t3.small"),
    Literal("t3.medium"),
    Literal("t3.large"),
    Literal("t3.xlarge"),
    Literal("t3.2xlarge"),
    Literal("t3a.nano"),
    Literal("t3a.micro"),
    Literal("t3a.small"),
    Literal("t3a.medium"),
    Literal("t3a.large"),
    Literal("t3a.xlarge"),
    Literal("t3a.2xlarge"),
    Literal("t4g.nano"),
    Literal("t4g.micro"),
    Literal("t4g.small"),
    Literal("t4g.medium"),
    Literal("t4g.large"),
    Literal("t4g.xlarge"),
    Literal("t4g.2xlarge"),
    Literal("u-6tb1.56xlarge"),
    Literal("u-6tb1.112xlarge"),
    Literal("u-9tb1.112xlarge"),
    Literal("u-12tb1.112xlarge"),
    Literal("u-6tb1.metal"),
    Literal("u-9tb1.metal"),
    Literal("u-12tb1.metal"),
    Literal("u-18tb1.metal"),
    Literal("u-24tb1.metal"),
    Literal("vt1.3xlarge"),
    Literal("vt1.6xlarge"),
    Literal("vt1.24xlarge"),
    Literal("x1.16xlarge"),
    Literal("x1.32xlarge"),
    Literal("x1e.xlarge"),
    Literal("x1e.2xlarge"),
    Literal("x1e.4xlarge"),
    Literal("x1e.8xlarge"),
    Literal("x1e.16xlarge"),
    Literal("x1e.32xlarge"),
    Literal("x2iezn.2xlarge"),
    Literal("x2iezn.4xlarge"),
    Literal("x2iezn.6xlarge"),
    Literal("x2iezn.8xlarge"),
    Literal("x2iezn.12xlarge"),
    Literal("x2iezn.metal"),
    Literal("x2gd.medium"),
    Literal("x2gd.large"),
    Literal("x2gd.xlarge"),
    Literal("x2gd.2xlarge"),
    Literal("x2gd.4xlarge"),
    Literal("x2gd.8xlarge"),
    Literal("x2gd.12xlarge"),
    Literal("x2gd.16xlarge"),
    Literal("x2gd.metal"),
    Literal("z1d.large"),
    Literal("z1d.xlarge"),
    Literal("z1d.2xlarge"),
    Literal("z1d.3xlarge"),
    Literal("z1d.6xlarge"),
    Literal("z1d.12xlarge"),
    Literal("z1d.metal"),
    Literal("x2idn.16xlarge"),
    Literal("x2idn.24xlarge"),
    Literal("x2idn.32xlarge"),
    Literal("x2iedn.xlarge"),
    Literal("x2iedn.2xlarge"),
    Literal("x2iedn.4xlarge"),
    Literal("x2iedn.8xlarge"),
    Literal("x2iedn.16xlarge"),
    Literal("x2iedn.24xlarge"),
    Literal("x2iedn.32xlarge"),
    Literal("c6a.large"),
    Literal("c6a.xlarge"),
    Literal("c6a.2xlarge"),
    Literal("c6a.4xlarge"),
    Literal("c6a.8xlarge"),
    Literal("c6a.12xlarge"),
    Literal("c6a.16xlarge"),
    Literal("c6a.24xlarge"),
    Literal("c6a.32xlarge"),
    Literal("c6a.48xlarge"),
    Literal("c6a.metal"),
    Literal("m6a.metal"),
    Literal("i4i.large"),
    Literal("i4i.xlarge"),
    Literal("i4i.2xlarge"),
    Literal("i4i.4xlarge"),
    Literal("i4i.8xlarge"),
    Literal("i4i.16xlarge"),
    Literal("i4i.32xlarge"),
    Literal("i4i.metal"),
    Literal("x2idn.metal"),
    Literal("x2iedn.metal"),
    Literal("c7g.medium"),
    Literal("c7g.large"),
    Literal("c7g.xlarge"),
    Literal("c7g.2xlarge"),
    Literal("c7g.4xlarge"),
    Literal("c7g.8xlarge"),
    Literal("c7g.12xlarge"),
    Literal("c7g.16xlarge"),
    Literal("mac2.metal"),
    Literal("c6id.large"),
    Literal("c6id.xlarge"),
    Literal("c6id.2xlarge"),
    Literal("c6id.4xlarge"),
    Literal("c6id.8xlarge"),
    Literal("c6id.12xlarge"),
    Literal("c6id.16xlarge"),
    Literal("c6id.24xlarge"),
    Literal("c6id.32xlarge"),
    Literal("c6id.metal"),
    Literal("m6id.large"),
    Literal("m6id.xlarge"),
    Literal("m6id.2xlarge"),
    Literal("m6id.4xlarge"),
    Literal("m6id.8xlarge"),
    Literal("m6id.12xlarge"),
    Literal("m6id.16xlarge"),
    Literal("m6id.24xlarge"),
    Literal("m6id.32xlarge"),
    Literal("m6id.metal"),
    Literal("r6id.large"),
    Literal("r6id.xlarge"),
    Literal("r6id.2xlarge"),
    Literal("r6id.4xlarge"),
    Literal("r6id.8xlarge"),
    Literal("r6id.12xlarge"),
    Literal("r6id.16xlarge"),
    Literal("r6id.24xlarge"),
    Literal("r6id.32xlarge"),
    Literal("r6id.metal"),
    Literal("r6a.large"),
    Literal("r6a.xlarge"),
    Literal("r6a.2xlarge"),
    Literal("r6a.4xlarge"),
    Literal("r6a.8xlarge"),
    Literal("r6a.12xlarge"),
    Literal("r6a.16xlarge"),
    Literal("r6a.24xlarge"),
    Literal("r6a.32xlarge"),
    Literal("r6a.48xlarge"),
    Literal("r6a.metal"),
    Literal("p4de.24xlarge"),
    Literal("u-3tb1.56xlarge"),
    Literal("u-18tb1.112xlarge"),
    Literal("u-24tb1.112xlarge"),
    Literal("trn1.2xlarge"),
    Literal("trn1.32xlarge"),
    Literal("hpc6id.32xlarge"),
    Literal("c6in.large"),
    Literal("c6in.xlarge"),
    Literal("c6in.2xlarge"),
    Literal("c6in.4xlarge"),
    Literal("c6in.8xlarge"),
    Literal("c6in.12xlarge"),
    Literal("c6in.16xlarge"),
    Literal("c6in.24xlarge"),
    Literal("c6in.32xlarge"),
    Literal("m6in.large"),
    Literal("m6in.xlarge"),
    Literal("m6in.2xlarge"),
    Literal("m6in.4xlarge"),
    Literal("m6in.8xlarge"),
    Literal("m6in.12xlarge"),
    Literal("m6in.16xlarge"),
    Literal("m6in.24xlarge"),
    Literal("m6in.32xlarge"),
    Literal("m6idn.large"),
    Literal("m6idn.xlarge"),
    Literal("m6idn.2xlarge"),
    Literal("m6idn.4xlarge"),
    Literal("m6idn.8xlarge"),
    Literal("m6idn.12xlarge"),
    Literal("m6idn.16xlarge"),
    Literal("m6idn.24xlarge"),
    Literal("m6idn.32xlarge"),
    Literal("r6in.large"),
    Literal("r6in.xlarge"),
    Literal("r6in.2xlarge"),
    Literal("r6in.4xlarge"),
    Literal("r6in.8xlarge"),
    Literal("r6in.12xlarge"),
    Literal("r6in.16xlarge"),
    Literal("r6in.24xlarge"),
    Literal("r6in.32xlarge"),
    Literal("r6idn.large"),
    Literal("r6idn.xlarge"),
    Literal("r6idn.2xlarge"),
    Literal("r6idn.4xlarge"),
    Literal("r6idn.8xlarge"),
    Literal("r6idn.12xlarge"),
    Literal("r6idn.16xlarge"),
    Literal("r6idn.24xlarge"),
    Literal("r6idn.32xlarge"),
    Literal("c7g.metal"),
    Literal("m7g.medium"),
    Literal("m7g.large"),
    Literal("m7g.xlarge"),
    Literal("m7g.2xlarge"),
    Literal("m7g.4xlarge"),
    Literal("m7g.8xlarge"),
    Literal("m7g.12xlarge"),
    Literal("m7g.16xlarge"),
    Literal("m7g.metal"),
    Literal("r7g.medium"),
    Literal("r7g.large"),
    Literal("r7g.xlarge"),
    Literal("r7g.2xlarge"),
    Literal("r7g.4xlarge"),
    Literal("r7g.8xlarge"),
    Literal("r7g.12xlarge"),
    Literal("r7g.16xlarge"),
    Literal("r7g.metal"),
    Literal("c6in.metal"),
    Literal("m6in.metal"),
    Literal("m6idn.metal"),
    Literal("r6in.metal"),
    Literal("r6idn.metal"),
    Literal("inf2.xlarge"),
    Literal("inf2.8xlarge"),
    Literal("inf2.24xlarge"),
    Literal("inf2.48xlarge"),
    Literal("trn1n.32xlarge"),
    Literal("i4g.large"),
    Literal("i4g.xlarge"),
    Literal("i4g.2xlarge"),
    Literal("i4g.4xlarge"),
    Literal("i4g.8xlarge"),
    Literal("i4g.16xlarge"),
    Literal("hpc7g.4xlarge"),
    Literal("hpc7g.8xlarge"),
    Literal("hpc7g.16xlarge"),
    Literal("c7gn.medium"),
    Literal("c7gn.large"),
    Literal("c7gn.xlarge"),
    Literal("c7gn.2xlarge"),
    Literal("c7gn.4xlarge"),
    Literal("c7gn.8xlarge"),
    Literal("c7gn.12xlarge"),
    Literal("c7gn.16xlarge"),
    Literal("p5.48xlarge"),
    Literal("m7i.large"),
    Literal("m7i.xlarge"),
    Literal("m7i.2xlarge"),
    Literal("m7i.4xlarge"),
    Literal("m7i.8xlarge"),
    Literal("m7i.12xlarge"),
    Literal("m7i.16xlarge"),
    Literal("m7i.24xlarge"),
    Literal("m7i.48xlarge"),
    Literal("m7i-flex.large"),
    Literal("m7i-flex.xlarge"),
    Literal("m7i-flex.2xlarge"),
    Literal("m7i-flex.4xlarge"),
    Literal("m7i-flex.8xlarge"),
    Literal("m7a.medium"),
    Literal("m7a.large"),
    Literal("m7a.xlarge"),
    Literal("m7a.2xlarge"),
    Literal("m7a.4xlarge"),
    Literal("m7a.8xlarge"),
    Literal("m7a.12xlarge"),
    Literal("m7a.16xlarge"),
    Literal("m7a.24xlarge"),
    Literal("m7a.32xlarge"),
    Literal("m7a.48xlarge"),
    Literal("m7a.metal-48xl"),
    Literal("hpc7a.12xlarge"),
    Literal("hpc7a.24xlarge"),
    Literal("hpc7a.48xlarge"),
    Literal("hpc7a.96xlarge"),
    Literal("c7gd.medium"),
    Literal("c7gd.large"),
    Literal("c7gd.xlarge"),
    Literal("c7gd.2xlarge"),
    Literal("c7gd.4xlarge"),
    Literal("c7gd.8xlarge"),
    Literal("c7gd.12xlarge"),
    Literal("c7gd.16xlarge"),
    Literal("m7gd.medium"),
    Literal("m7gd.large"),
    Literal("m7gd.xlarge"),
    Literal("m7gd.2xlarge"),
    Literal("m7gd.4xlarge"),
    Literal("m7gd.8xlarge"),
    Literal("m7gd.12xlarge"),
    Literal("m7gd.16xlarge"),
    Literal("r7gd.medium"),
    Literal("r7gd.large"),
    Literal("r7gd.xlarge"),
    Literal("r7gd.2xlarge"),
    Literal("r7gd.4xlarge"),
    Literal("r7gd.8xlarge"),
    Literal("r7gd.12xlarge"),
    Literal("r7gd.16xlarge"),
    Literal("r7a.medium"),
    Literal("r7a.large"),
    Literal("r7a.xlarge"),
    Literal("r7a.2xlarge"),
    Literal("r7a.4xlarge"),
    Literal("r7a.8xlarge"),
    Literal("r7a.12xlarge"),
    Literal("r7a.16xlarge"),
    Literal("r7a.24xlarge"),
    Literal("r7a.32xlarge"),
    Literal("r7a.48xlarge"),
    Literal("c7i.large"),
    Literal("c7i.xlarge"),
    Literal("c7i.2xlarge"),
    Literal("c7i.4xlarge"),
    Literal("c7i.8xlarge"),
    Literal("c7i.12xlarge"),
    Literal("c7i.16xlarge"),
    Literal("c7i.24xlarge"),
    Literal("c7i.48xlarge"),
    Literal("mac2-m2pro.metal"),
    Literal("r7iz.large"),
    Literal("r7iz.xlarge"),
    Literal("r7iz.2xlarge"),
    Literal("r7iz.4xlarge"),
    Literal("r7iz.8xlarge"),
    Literal("r7iz.12xlarge"),
    Literal("r7iz.16xlarge"),
    Literal("r7iz.32xlarge"),
    Literal("c7a.medium"),
    Literal("c7a.large"),
    Literal("c7a.xlarge"),
    Literal("c7a.2xlarge"),
    Literal("c7a.4xlarge"),
    Literal("c7a.8xlarge"),
    Literal("c7a.12xlarge"),
    Literal("c7a.16xlarge"),
    Literal("c7a.24xlarge"),
    Literal("c7a.32xlarge"),
    Literal("c7a.48xlarge"),
    Literal("c7a.metal-48xl"),
    Literal("r7a.metal-48xl"),
    Literal("r7i.large"),
    Literal("r7i.xlarge"),
    Literal("r7i.2xlarge"),
    Literal("r7i.4xlarge"),
    Literal("r7i.8xlarge"),
    Literal("r7i.12xlarge"),
    Literal("r7i.16xlarge"),
    Literal("r7i.24xlarge"),
    Literal("r7i.48xlarge"),
    Literal("dl2q.24xlarge"),
    Literal("mac2-m2.metal"),
    Literal("i4i.12xlarge"),
    Literal("i4i.24xlarge"),
    Literal("c7i.metal-24xl"),
    Literal("c7i.metal-48xl"),
    Literal("m7i.metal-24xl"),
    Literal("m7i.metal-48xl"),
    Literal("r7i.metal-24xl"),
    Literal("r7i.metal-48xl"),
    Literal("r7iz.metal-16xl"),
    Literal("r7iz.metal-32xl"),
    Literal("c7gd.metal"),
    Literal("m7gd.metal"),
    Literal("r7gd.metal"),
    Literal("g6.xlarge"),
    Literal("g6.2xlarge"),
    Literal("g6.4xlarge"),
    Literal("g6.8xlarge"),
    Literal("g6.12xlarge"),
    Literal("g6.16xlarge"),
    Literal("g6.24xlarge"),
    Literal("g6.48xlarge"),
    Literal("gr6.4xlarge"),
    Literal("gr6.8xlarge"),
    Literal("c7i-flex.large"),
    Literal("c7i-flex.xlarge"),
    Literal("c7i-flex.2xlarge"),
    Literal("c7i-flex.4xlarge"),
    Literal("c7i-flex.8xlarge"),
    Literal("u7i-12tb.224xlarge"),
    Literal("u7in-16tb.224xlarge"),
    Literal("u7in-24tb.224xlarge"),
    Literal("u7in-32tb.224xlarge"),
    Literal("u7ib-12tb.224xlarge"),
    Literal("c7gn.metal"),
    Literal("r8g.medium"),
    Literal("r8g.large"),
    Literal("r8g.xlarge"),
    Literal("r8g.2xlarge"),
    Literal("r8g.4xlarge"),
    Literal("r8g.8xlarge"),
    Literal("r8g.12xlarge"),
    Literal("r8g.16xlarge"),
    Literal("r8g.24xlarge"),
    Literal("r8g.48xlarge"),
    Literal("r8g.metal-24xl"),
    Literal("r8g.metal-48xl"),
    Literal("mac2-m1ultra.metal"),
    Literal("g6e.xlarge"),
    Literal("g6e.2xlarge"),
    Literal("g6e.4xlarge"),
    Literal("g6e.8xlarge"),
    Literal("g6e.12xlarge"),
    Literal("g6e.16xlarge"),
    Literal("g6e.24xlarge"),
    Literal("g6e.48xlarge"),
    Literal("c8g.medium"),
    Literal("c8g.large"),
    Literal("c8g.xlarge"),
    Literal("c8g.2xlarge"),
    Literal("c8g.4xlarge"),
    Literal("c8g.8xlarge"),
    Literal("c8g.12xlarge"),
    Literal("c8g.16xlarge"),
    Literal("c8g.24xlarge"),
    Literal("c8g.48xlarge"),
    Literal("c8g.metal-24xl"),
    Literal("c8g.metal-48xl"),
    Literal("m8g.medium"),
    Literal("m8g.large"),
    Literal("m8g.xlarge"),
    Literal("m8g.2xlarge"),
    Literal("m8g.4xlarge"),
    Literal("m8g.8xlarge"),
    Literal("m8g.12xlarge"),
    Literal("m8g.16xlarge"),
    Literal("m8g.24xlarge"),
    Literal("m8g.48xlarge"),
    Literal("m8g.metal-24xl"),
    Literal("m8g.metal-48xl"),
    Literal("x8g.medium"),
    Literal("x8g.large"),
    Literal("x8g.xlarge"),
    Literal("x8g.2xlarge"),
    Literal("x8g.4xlarge"),
    Literal("x8g.8xlarge"),
    Literal("x8g.12xlarge"),
    Literal("x8g.16xlarge"),
    Literal("x8g.24xlarge"),
    Literal("x8g.48xlarge"),
    Literal("x8g.metal-24xl"),
    Literal("x8g.metal-48xl"),
    Literal("i7ie.large"),
    Literal("i7ie.xlarge"),
    Literal("i7ie.2xlarge"),
    Literal("i7ie.3xlarge"),
    Literal("i7ie.6xlarge"),
    Literal("i7ie.12xlarge"),
    Literal("i7ie.18xlarge"),
    Literal("i7ie.24xlarge"),
    Literal("i7ie.48xlarge"),
    Literal("i8g.large"),
    Literal("i8g.xlarge"),
    Literal("i8g.2xlarge"),
    Literal("i8g.4xlarge"),
    Literal("i8g.8xlarge"),
    Literal("i8g.12xlarge"),
    Literal("i8g.16xlarge"),
    Literal("i8g.24xlarge"),
    Literal("i8g.metal-24xl"),
    Literal("u7i-6tb.112xlarge"),
    Literal("u7i-8tb.112xlarge"),
    Literal("u7inh-32tb.480xlarge"),
    Literal("p5e.48xlarge"),
    Literal("p5en.48xlarge"),
    Literal("f2.12xlarge"),
    Literal("f2.48xlarge"),
    Literal("trn2.48xlarge"),
    Literal("c7i-flex.12xlarge"),
    Literal("c7i-flex.16xlarge"),
    Literal("m7i-flex.12xlarge"),
    Literal("m7i-flex.16xlarge"),
    Literal("i7ie.metal-24xl"),
    Literal("i7ie.metal-48xl"),
    Literal("i8g.48xlarge"),
    Literal("c8gd.medium"),
    Literal("c8gd.large"),
    Literal("c8gd.xlarge"),
    Literal("c8gd.2xlarge"),
    Literal("c8gd.4xlarge"),
    Literal("c8gd.8xlarge"),
    Literal("c8gd.12xlarge"),
    Literal("c8gd.16xlarge"),
    Literal("c8gd.24xlarge"),
    Literal("c8gd.48xlarge"),
    Literal("c8gd.metal-24xl"),
    Literal("c8gd.metal-48xl"),
    Literal("i7i.large"),
    Literal("i7i.xlarge"),
    Literal("i7i.2xlarge"),
    Literal("i7i.4xlarge"),
    Literal("i7i.8xlarge"),
    Literal("i7i.12xlarge"),
    Literal("i7i.16xlarge"),
    Literal("i7i.24xlarge"),
    Literal("i7i.48xlarge"),
    Literal("i7i.metal-24xl"),
    Literal("i7i.metal-48xl"),
    Literal("p6-b200.48xlarge"),
    Literal("m8gd.medium"),
    Literal("m8gd.large"),
    Literal("m8gd.xlarge"),
    Literal("m8gd.2xlarge"),
    Literal("m8gd.4xlarge"),
    Literal("m8gd.8xlarge"),
    Literal("m8gd.12xlarge"),
    Literal("m8gd.16xlarge"),
    Literal("m8gd.24xlarge"),
    Literal("m8gd.48xlarge"),
    Literal("m8gd.metal-24xl"),
    Literal("m8gd.metal-48xl"),
    Literal("r8gd.medium"),
    Literal("r8gd.large"),
    Literal("r8gd.xlarge"),
    Literal("r8gd.2xlarge"),
    Literal("r8gd.4xlarge"),
    Literal("r8gd.8xlarge"),
    Literal("r8gd.12xlarge"),
    Literal("r8gd.16xlarge"),
    Literal("r8gd.24xlarge"),
    Literal("r8gd.48xlarge"),
    Literal("r8gd.metal-24xl"),
    Literal("r8gd.metal-48xl"),
    Literal("c8gn.medium"),
    Literal("c8gn.large"),
    Literal("c8gn.xlarge"),
    Literal("c8gn.2xlarge"),
    Literal("c8gn.4xlarge"),
    Literal("c8gn.8xlarge"),
    Literal("c8gn.12xlarge"),
    Literal("c8gn.16xlarge"),
    Literal("c8gn.24xlarge"),
    Literal("c8gn.48xlarge"),
    Literal("c8gn.metal-24xl"),
    Literal("c8gn.metal-48xl"),
    Literal("f2.6xlarge"),
    Literal("p6e-gb200.36xlarge"),
    Literal("g6f.large"),
    Literal("g6f.xlarge"),
    Literal("g6f.2xlarge"),
    Literal("g6f.4xlarge"),
    Literal("gr6f.4xlarge"),
    Literal("p5.4xlarge"),
    Literal("r8i.large"),
    Literal("r8i.xlarge"),
    Literal("r8i.2xlarge"),
    Literal("r8i.4xlarge"),
    Literal("r8i.8xlarge"),
    Literal("r8i.12xlarge"),
    Literal("r8i.16xlarge"),
    Literal("r8i.24xlarge"),
    Literal("r8i.32xlarge"),
    Literal("r8i.48xlarge"),
    Literal("r8i.96xlarge"),
    Literal("r8i.metal-48xl"),
    Literal("r8i.metal-96xl"),
    Literal("r8i-flex.large"),
    Literal("r8i-flex.xlarge"),
    Literal("r8i-flex.2xlarge"),
    Literal("r8i-flex.4xlarge"),
    Literal("r8i-flex.8xlarge"),
    Literal("r8i-flex.12xlarge"),
    Literal("r8i-flex.16xlarge"),
    Literal("m8i.large"),
    Literal("m8i.xlarge"),
    Literal("m8i.2xlarge"),
    Literal("m8i.4xlarge"),
    Literal("m8i.8xlarge"),
    Literal("m8i.12xlarge"),
    Literal("m8i.16xlarge"),
    Literal("m8i.24xlarge"),
    Literal("m8i.32xlarge"),
    Literal("m8i.48xlarge"),
    Literal("m8i.96xlarge"),
    Literal("m8i.metal-48xl"),
    Literal("m8i.metal-96xl"),
    Literal("m8i-flex.large"),
    Literal("m8i-flex.xlarge"),
    Literal("m8i-flex.2xlarge"),
    Literal("m8i-flex.4xlarge"),
    Literal("m8i-flex.8xlarge"),
    Literal("m8i-flex.12xlarge"),
    Literal("m8i-flex.16xlarge"),
    Literal("i8ge.large"),
    Literal("i8ge.xlarge"),
    Literal("i8ge.2xlarge"),
    Literal("i8ge.3xlarge"),
    Literal("i8ge.6xlarge"),
    Literal("i8ge.12xlarge"),
    Literal("i8ge.18xlarge"),
    Literal("i8ge.24xlarge"),
    Literal("i8ge.48xlarge"),
    Literal("i8ge.metal-24xl"),
    Literal("i8ge.metal-48xl"),
    Literal("mac-m4.metal"),
    Literal("mac-m4pro.metal"),
    Literal("r8gn.medium"),
    Literal("r8gn.large"),
    Literal("r8gn.xlarge"),
    Literal("r8gn.2xlarge"),
    Literal("r8gn.4xlarge"),
    Literal("r8gn.8xlarge"),
    Literal("r8gn.12xlarge"),
    Literal("r8gn.16xlarge"),
    Literal("r8gn.24xlarge"),
    Literal("r8gn.48xlarge"),
    Literal("r8gn.metal-24xl"),
    Literal("r8gn.metal-48xl"),
    Literal("c8i.large"),
    Literal("c8i.xlarge"),
    Literal("c8i.2xlarge"),
    Literal("c8i.4xlarge"),
    Literal("c8i.8xlarge"),
    Literal("c8i.12xlarge"),
    Literal("c8i.16xlarge"),
    Literal("c8i.24xlarge"),
    Literal("c8i.32xlarge"),
    Literal("c8i.48xlarge"),
    Literal("c8i.96xlarge"),
    Literal("c8i.metal-48xl"),
    Literal("c8i.metal-96xl"),
    Literal("c8i-flex.large"),
    Literal("c8i-flex.xlarge"),
    Literal("c8i-flex.2xlarge"),
    Literal("c8i-flex.4xlarge"),
    Literal("c8i-flex.8xlarge"),
    Literal("c8i-flex.12xlarge"),
    Literal("c8i-flex.16xlarge"),
    Literal("r8gb.medium"),
    Literal("r8gb.large"),
    Literal("r8gb.xlarge"),
    Literal("r8gb.2xlarge"),
    Literal("r8gb.4xlarge"),
    Literal("r8gb.8xlarge"),
    Literal("r8gb.12xlarge"),
    Literal("r8gb.16xlarge"),
    Literal("r8gb.24xlarge"),
    Literal("r8gb.metal-24xl"),
    Literal("m8a.medium"),
    Literal("m8a.large"),
    Literal("m8a.xlarge"),
    Literal("m8a.2xlarge"),
    Literal("m8a.4xlarge"),
    Literal("m8a.8xlarge"),
    Literal("m8a.12xlarge"),
    Literal("m8a.16xlarge"),
    Literal("m8a.24xlarge"),
    Literal("m8a.48xlarge"),
    Literal("m8a.metal-24xl"),
    Literal("m8a.metal-48xl"),
    Literal("trn2.3xlarge"),
    Literal("r8a.medium"),
    Literal("r8a.large"),
    Literal("r8a.xlarge"),
    Literal("r8a.2xlarge"),
    Literal("r8a.4xlarge"),
    Literal("r8a.8xlarge"),
    Literal("r8a.12xlarge"),
    Literal("r8a.16xlarge"),
    Literal("r8a.24xlarge"),
    Literal("r8a.48xlarge"),
    Literal("r8a.metal-24xl"),
    Literal("r8a.metal-48xl"),
    Literal("p6-b300.48xlarge"),
    Literal("c8a.medium"),
    Literal("c8a.large"),
    Literal("c8a.xlarge"),
    Literal("c8a.2xlarge"),
    Literal("c8a.4xlarge"),
    Literal("c8a.8xlarge"),
    Literal("c8a.12xlarge"),
    Literal("c8a.16xlarge"),
    Literal("c8a.24xlarge"),
    Literal("c8a.48xlarge"),
    Literal("c8a.metal-24xl"),
    Literal("c8a.metal-48xl"),
    Literal("c8gb.12xlarge"),
    Literal("c8gb.16xlarge"),
    Literal("c8gb.24xlarge"),
    Literal("c8gb.2xlarge"),
    Literal("c8gb.4xlarge"),
    Literal("c8gb.8xlarge"),
    Literal("c8gb.large"),
    Literal("c8gb.medium"),
    Literal("c8gb.metal-24xl"),
    Literal("c8gb.xlarge"),
    Literal("c8gb.48xlarge"),
    Literal("c8gb.metal-48xl"),
    Literal("m8gb.12xlarge"),
    Literal("m8gb.16xlarge"),
    Literal("m8gb.24xlarge"),
    Literal("m8gb.2xlarge"),
    Literal("m8gb.4xlarge"),
    Literal("m8gb.8xlarge"),
    Literal("m8gb.large"),
    Literal("m8gb.medium"),
    Literal("m8gb.xlarge"),
    Literal("m8gb.48xlarge"),
    Literal("m8gb.metal-24xl"),
    Literal("m8gb.metal-48xl"),
    Literal("m8gn.12xlarge"),
    Literal("m8gn.16xlarge"),
    Literal("m8gn.24xlarge"),
    Literal("m8gn.2xlarge"),
    Literal("m8gn.48xlarge"),
    Literal("m8gn.4xlarge"),
    Literal("m8gn.8xlarge"),
    Literal("m8gn.large"),
    Literal("m8gn.medium"),
    Literal("m8gn.xlarge"),
    Literal("m8gn.metal-24xl"),
    Literal("m8gn.metal-48xl"),
    Literal("x8aedz.12xlarge"),
    Literal("x8aedz.24xlarge"),
    Literal("x8aedz.3xlarge"),
    Literal("x8aedz.6xlarge"),
    Literal("x8aedz.large"),
    Literal("x8aedz.metal-12xl"),
    Literal("x8aedz.metal-24xl"),
    Literal("x8aedz.xlarge"),
    Literal("m8azn.medium"),
    Literal("m8azn.large"),
    Literal("m8azn.xlarge"),
    Literal("m8azn.3xlarge"),
    Literal("m8azn.6xlarge"),
    Literal("m8azn.12xlarge"),
    Literal("m8azn.24xlarge"),
    Literal("m8azn.metal-12xl"),
    Literal("m8azn.metal-24xl"),
    Literal("x8i.large"),
    Literal("x8i.xlarge"),
    Literal("x8i.2xlarge"),
    Literal("x8i.4xlarge"),
    Literal("x8i.8xlarge"),
    Literal("x8i.12xlarge"),
    Literal("x8i.16xlarge"),
    Literal("x8i.24xlarge"),
    Literal("x8i.32xlarge"),
    Literal("x8i.48xlarge"),
    Literal("x8i.64xlarge"),
    Literal("x8i.96xlarge"),
    Literal("x8i.metal-48xl"),
    Literal("x8i.metal-96xl"),
    Literal("mac-m4max.metal"),
    Literal("g7e.2xlarge"),
    Literal("g7e.4xlarge"),
    Literal("g7e.8xlarge"),
    Literal("g7e.12xlarge"),
    Literal("g7e.24xlarge"),
    Literal("g7e.48xlarge"),
    Literal("r8id.large"),
    Literal("r8id.xlarge"),
    Literal("r8id.2xlarge"),
    Literal("r8id.4xlarge"),
    Literal("r8id.8xlarge"),
    Literal("r8id.12xlarge"),
    Literal("r8id.16xlarge"),
    Literal("r8id.24xlarge"),
    Literal("r8id.32xlarge"),
    Literal("r8id.48xlarge"),
    Literal("r8id.96xlarge"),
    Literal("r8id.metal-48xl"),
    Literal("r8id.metal-96xl"),
    Literal("c8id.large"),
    Literal("c8id.xlarge"),
    Literal("c8id.2xlarge"),
    Literal("c8id.4xlarge"),
    Literal("c8id.8xlarge"),
    Literal("c8id.12xlarge"),
    Literal("c8id.16xlarge"),
    Literal("c8id.24xlarge"),
    Literal("c8id.32xlarge"),
    Literal("c8id.48xlarge"),
    Literal("c8id.96xlarge"),
    Literal("c8id.metal-48xl"),
    Literal("c8id.metal-96xl"),
    Literal("m8id.large"),
    Literal("m8id.xlarge"),
    Literal("m8id.2xlarge"),
    Literal("m8id.4xlarge"),
    Literal("m8id.8xlarge"),
    Literal("m8id.12xlarge"),
    Literal("m8id.16xlarge"),
    Literal("m8id.24xlarge"),
    Literal("m8id.32xlarge"),
    Literal("m8id.48xlarge"),
    Literal("m8id.96xlarge"),
    Literal("m8id.metal-48xl"),
    Literal("m8id.metal-96xl"),
    Literal("hpc8a.96xlarge"),
    Literal("c8in.large"),
    Literal("c8in.xlarge"),
    Literal("c8in.2xlarge"),
    Literal("c8in.4xlarge"),
    Literal("c8in.8xlarge"),
    Literal("c8in.12xlarge"),
    Literal("c8in.16xlarge"),
    Literal("c8in.24xlarge"),
    Literal("c8in.32xlarge"),
    Literal("c8in.48xlarge"),
    Literal("c8in.96xlarge"),
    Literal("c8in.metal-48xl"),
    Literal("c8in.metal-96xl"),
    Literal("c8ib.large"),
    Literal("c8ib.xlarge"),
    Literal("c8ib.2xlarge"),
    Literal("c8ib.4xlarge"),
    Literal("c8ib.8xlarge"),
    Literal("c8ib.12xlarge"),
    Literal("c8ib.16xlarge"),
    Literal("c8ib.24xlarge"),
    Literal("c8ib.32xlarge"),
    Literal("c8ib.48xlarge"),
    Literal("c8ib.96xlarge"),
    Literal("c8ib.metal-48xl"),
    Literal("c8ib.metal-96xl"),
    Literal("r8in.large"),
    Literal("r8in.xlarge"),
    Literal("r8in.2xlarge"),
    Literal("r8in.4xlarge"),
    Literal("r8in.8xlarge"),
    Literal("r8in.12xlarge"),
    Literal("r8in.16xlarge"),
    Literal("r8in.24xlarge"),
    Literal("r8in.32xlarge"),
    Literal("r8in.48xlarge"),
    Literal("r8in.96xlarge"),
    Literal("r8ib.large"),
    Literal("r8ib.xlarge"),
    Literal("r8ib.2xlarge"),
    Literal("r8ib.4xlarge"),
    Literal("r8ib.8xlarge"),
    Literal("r8ib.12xlarge"),
    Literal("r8ib.16xlarge"),
    Literal("r8ib.24xlarge"),
    Literal("r8ib.32xlarge"),
    Literal("r8ib.48xlarge"),
    Literal("r8ib.96xlarge"),
    Literal("m8in.large"),
    Literal("m8in.xlarge"),
    Literal("m8in.2xlarge"),
    Literal("m8in.4xlarge"),
    Literal("m8in.8xlarge"),
    Literal("m8in.12xlarge"),
    Literal("m8in.16xlarge"),
    Literal("m8in.24xlarge"),
    Literal("m8in.32xlarge"),
    Literal("m8in.48xlarge"),
    Literal("m8in.96xlarge"),
    Literal("m8ib.large"),
    Literal("m8ib.xlarge"),
    Literal("m8ib.2xlarge"),
    Literal("m8ib.4xlarge"),
    Literal("m8ib.8xlarge"),
    Literal("m8ib.12xlarge"),
    Literal("m8ib.16xlarge"),
    Literal("m8ib.24xlarge"),
    Literal("m8ib.32xlarge"),
    Literal("m8ib.48xlarge"),
    Literal("m8ib.96xlarge"),
    Literal("m8ine.large"),
    Literal("m8ine.xlarge"),
    Literal("m8ine.2xlarge"),
    Literal("m8ine.4xlarge"),
    Literal("m8ine.8xlarge"),
    Literal("m8ine.12xlarge"),
    Literal("c8ine.large"),
    Literal("c8ine.xlarge"),
    Literal("c8ine.2xlarge"),
    Literal("c8ine.4xlarge"),
    Literal("c8ine.8xlarge"),
    Literal("c8ine.12xlarge"),
    Literal("m8idn.large"),
    Literal("m8idn.xlarge"),
    Literal("m8idn.2xlarge"),
    Literal("m8idn.4xlarge"),
    Literal("m8idn.8xlarge"),
    Literal("m8idn.12xlarge"),
    Literal("m8idn.16xlarge"),
    Literal("m8idn.24xlarge"),
    Literal("m8idn.32xlarge"),
    Literal("m8idn.48xlarge"),
    Literal("m8idn.96xlarge"),
    Literal("r8idn.large"),
    Literal("r8idn.xlarge"),
    Literal("r8idn.2xlarge"),
    Literal("r8idn.4xlarge"),
    Literal("r8idn.8xlarge"),
    Literal("r8idn.12xlarge"),
    Literal("r8idn.16xlarge"),
    Literal("r8idn.24xlarge"),
    Literal("r8idn.32xlarge"),
    Literal("r8idn.48xlarge"),
    Literal("r8idn.96xlarge"),
    Literal("m8idb.large"),
    Literal("m8idb.xlarge"),
    Literal("m8idb.2xlarge"),
    Literal("m8idb.4xlarge"),
    Literal("m8idb.8xlarge"),
    Literal("m8idb.12xlarge"),
    Literal("m8idb.16xlarge"),
    Literal("m8idb.24xlarge"),
    Literal("m8idb.32xlarge"),
    Literal("m8idb.48xlarge"),
    Literal("m8idb.96xlarge"),
    Literal("r8idb.large"),
    Literal("r8idb.xlarge"),
    Literal("r8idb.2xlarge"),
    Literal("r8idb.4xlarge"),
    Literal("r8idb.8xlarge"),
    Literal("r8idb.12xlarge"),
    Literal("r8idb.16xlarge"),
    Literal("r8idb.24xlarge"),
    Literal("r8idb.32xlarge"),
    Literal("r8idb.48xlarge"),
    Literal("r8idb.96xlarge"),
    Literal("mac-m3ultra.metal"),
    Literal("m9g.large"),
    Literal("m9g.xlarge"),
    Literal("m9g.2xlarge"),
    Literal("m9g.4xlarge"),
    Literal("m9g.8xlarge"),
    Literal("m9g.12xlarge"),
    Literal("m9g.16xlarge"),
    Literal("m9g.24xlarge"),
    Literal("m9g.48xlarge"),
    Literal("m9g.metal-24xl"),
    Literal("m9g.metal-48xl"),
    Literal("m9gd.large"),
    Literal("m9gd.xlarge"),
    Literal("m9gd.2xlarge"),
    Literal("m9gd.4xlarge"),
    Literal("m9gd.8xlarge"),
    Literal("m9gd.12xlarge"),
    Literal("m9gd.16xlarge"),
    Literal("m9gd.24xlarge"),
    Literal("m9gd.48xlarge"),
    Literal("m9gd.metal-24xl"),
    Literal("m9gd.metal-48xl"),
    Literal("r8in.metal-48xl"),
    Literal("r8in.metal-96xl"),
    Literal("r8ib.metal-48xl"),
    Literal("r8ib.metal-96xl"),
    Literal("r8idn.metal-48xl"),
    Literal("r8idn.metal-96xl"),
    Literal("r8idb.metal-48xl"),
    Literal("r8idb.metal-96xl"),
    Literal("m8in.metal-48xl"),
    Literal("m8in.metal-96xl"),
    Literal("m8ib.metal-48xl"),
    Literal("m8ib.metal-96xl"),
    Literal("m8idn.metal-48xl"),
    Literal("m8idn.metal-96xl"),
    Literal("m8idb.metal-48xl"),
    Literal("m8idb.metal-96xl"),
    Literal("g7.2xlarge"),
    Literal("g7.4xlarge"),
    Literal("g7.8xlarge"),
    Literal("g7.12xlarge"),
    Literal("g7.24xlarge"),
    Literal("g7.48xlarge"),
    Literal("c9g.medium"),
    Literal("c9g.large"),
    Literal("c9g.xlarge"),
    Literal("c9g.2xlarge"),
    Literal("c9g.4xlarge"),
    Literal("c9g.8xlarge"),
    Literal("c9g.12xlarge"),
    Literal("c9g.16xlarge"),
    Literal("c9g.24xlarge"),
    Literal("c9g.48xlarge"),
    Literal("c9g.metal-48xl"),
    Literal("c9gd.medium"),
    Literal("c9gd.large"),
    Literal("c9gd.xlarge"),
    Literal("c9gd.2xlarge"),
    Literal("c9gd.4xlarge"),
    Literal("c9gd.8xlarge"),
    Literal("c9gd.12xlarge"),
    Literal("c9gd.16xlarge"),
    Literal("c9gd.24xlarge"),
    Literal("c9gd.48xlarge"),
    Literal("c9gd.metal-48xl"),
    Literal("r9g.medium"),
    Literal("r9g.large"),
    Literal("r9g.xlarge"),
    Literal("r9g.2xlarge"),
    Literal("r9g.4xlarge"),
    Literal("r9g.8xlarge"),
    Literal("r9g.12xlarge"),
    Literal("r9g.16xlarge"),
    Literal("r9g.24xlarge"),
    Literal("r9g.48xlarge"),
    Literal("r9g.metal-48xl"),
    Literal("r9gd.medium"),
    Literal("r9gd.large"),
    Literal("r9gd.xlarge"),
    Literal("r9gd.2xlarge"),
    Literal("r9gd.4xlarge"),
    Literal("r9gd.8xlarge"),
    Literal("r9gd.12xlarge"),
    Literal("r9gd.16xlarge"),
    Literal("r9gd.24xlarge"),
    Literal("r9gd.48xlarge"),
    Literal("r9gd.metal-48xl"),
    Literal("m9g.medium"),
    Literal("t8i.nano"),
    Literal("t8i.micro"),
    Literal("t8i.small"),
    Literal("t8i.medium"),
    Literal("i8g.metal-48xl"),
    Literal("r8gb.48xlarge"),
    Literal("r8gb.metal-48xl"),
    Literal("m9gd.medium"),
    Literal("trn2u.48xlarge"),
    Literal("t9g.nano"),
    Literal("t9g.micro"),
    Literal("t9g.small"),
    Literal("t9g.medium"),
    Literal("g7.metal"),
    Literal("trn3.48xlarge"),
    Literal("i9g.large"),
    Literal("i9g.xlarge"),
    Literal("i9g.2xlarge"),
    Literal("i9g.4xlarge"),
    Literal("i9g.8xlarge"),
    Literal("i9g.12xlarge"),
    Literal("i9g.16xlarge"),
    Literal("i9g.24xlarge"),
    Literal("i9g.48xlarge"),
    Literal("i9g.metal-48xl"),
    Literal("i9ge.large"),
    Literal("i9ge.xlarge"),
    Literal("i9ge.2xlarge"),
    Literal("i9ge.3xlarge"),
    Literal("i9ge.6xlarge"),
    Literal("i9ge.12xlarge"),
    Literal("i9ge.18xlarge"),
    Literal("i9ge.24xlarge"),
    Literal("i9ge.48xlarge"),
    Literal("i9ge.metal-48xl"),
    Literal("x9g.medium"),
    Literal("x9g.large"),
    Literal("x9g.xlarge"),
    Literal("x9g.2xlarge"),
    Literal("x9g.4xlarge"),
    Literal("x9g.12xlarge"),
    Literal("x9g.24xlarge"),
    Literal("x9g.48xlarge"),
    Literal("x9g.metal-48xl"),
    Literal("x9gd.medium"),
    Literal("x9gd.large"),
    Literal("x9gd.xlarge"),
    Literal("x9gd.2xlarge"),
    Literal("x9gd.4xlarge"),
    Literal("x9gd.12xlarge"),
    Literal("x9gd.24xlarge"),
    Literal("x9gd.48xlarge"),
    Literal("x9gd.metal-48xl"),
    Literal("p7-verarubin.88xlarge"),
    Literal("p7-rubin.48xlarge"),
  ]).annotate({ identifier: "InstanceType" }),
);

export type InstanceType1 = typeof InstanceType1.Type;

export const NetworkInterfaceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("description"),
    Literal("groupSet"),
    Literal("sourceDestCheck"),
    Literal("attachment"),
    Literal("associatePublicIpAddress"),
  ]).annotate({ identifier: "NetworkInterfaceAttribute" }),
);

export type NetworkInterfaceAttribute = typeof NetworkInterfaceAttribute.Type;

export const OfferingClassType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("standard"), Literal("convertible")]).annotate({
    identifier: "OfferingClassType",
  }),
);

export type OfferingClassType1 = typeof OfferingClassType1.Type;

export const OfferingTypeValues1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Heavy Utilization"),
    Literal("Medium Utilization"),
    Literal("Light Utilization"),
    Literal("No Upfront"),
    Literal("Partial Upfront"),
    Literal("All Upfront"),
  ]).annotate({ identifier: "OfferingTypeValues" }),
);

export type OfferingTypeValues1 = typeof OfferingTypeValues1.Type;

export const RIProductDescription1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Linux/UNIX"),
    Literal("Linux/UNIX (Amazon VPC)"),
    Literal("Windows"),
    Literal("Windows (Amazon VPC)"),
  ]).annotate({ identifier: "RIProductDescription" }),
);

export type RIProductDescription1 = typeof RIProductDescription1.Type;

export const SlotDateTimeRangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EarliestTime: Schema_String.annotate({ format: "date-time" }),
    LatestTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SlotDateTimeRangeRequest" }),
);

export type SlotDateTimeRangeRequest = typeof SlotDateTimeRangeRequest.Type;

export const ScheduledInstanceRecurrenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Frequency: optionalKey(Schema_String),
      Interval: optionalKey(Schema_Number.check(Schema_isFinite())),
      OccurrenceDays: optionalKey(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
      OccurrenceRelativeToEnd: optionalKey(Schema_Boolean),
      OccurrenceUnit: optionalKey(Schema_String),
    })
      .annotate({ identifier: "ScheduledInstanceRecurrenceRequest" })
      .pipe(
        encodeKeys({
          OccurrenceDays: "OccurrenceDay",
        }),
      ),
  );

export type ScheduledInstanceRecurrenceRequest =
  typeof ScheduledInstanceRecurrenceRequest.Type;

export const SlotStartTimeRangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EarliestTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    LatestTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "SlotStartTimeRangeRequest" }),
);

export type SlotStartTimeRangeRequest = typeof SlotStartTimeRangeRequest.Type;

export const SnapshotAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("productCodes"), Literal("createVolumePermission")]).annotate({
    identifier: "SnapshotAttributeName",
  }),
);

export type SnapshotAttributeName = typeof SnapshotAttributeName.Type;

export const EventType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instanceChange"),
    Literal("fleetRequestChange"),
    Literal("error"),
    Literal("information"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType1 = typeof EventType1.Type;

export const VolumeAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("autoEnableIO"), Literal("productCodes")]).annotate({
    identifier: "VolumeAttributeName",
  }),
);

export type VolumeAttributeName = typeof VolumeAttributeName.Type;

export const VpcAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enableDnsSupport"),
    Literal("enableDnsHostnames"),
    Literal("enableNetworkAddressUsageMetrics"),
  ]).annotate({ identifier: "VpcAttributeName" }),
);

export type VpcAttributeName = typeof VpcAttributeName.Type;

export const MetricType1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("aggregate-latency").annotate({ identifier: "MetricType" }),
);

export type MetricType1 = typeof MetricType1.Type;

export const StatisticType1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("p50").annotate({ identifier: "StatisticType" }),
);

export type StatisticType1 = typeof StatisticType1.Type;

export const AwsOrganizationsFeature1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("image-organization-path-stamping").annotate({
    identifier: "AwsOrganizationsFeature",
  }),
);

export type AwsOrganizationsFeature1 = typeof AwsOrganizationsFeature1.Type;

export const AllowedImagesSettingsEnabledState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("audit-mode")]).annotate({
      identifier: "AllowedImagesSettingsEnabledState",
    }),
  );

export type AllowedImagesSettingsEnabledState1 =
  typeof AllowedImagesSettingsEnabledState1.Type;

export const FastLaunchSnapshotConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetResourceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "FastLaunchSnapshotConfigurationRequest" }),
  );

export type FastLaunchSnapshotConfigurationRequest =
  typeof FastLaunchSnapshotConfigurationRequest.Type;

export const FastLaunchLaunchTemplateSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(Schema_String),
      Version: Schema_String,
    }).annotate({ identifier: "FastLaunchLaunchTemplateSpecificationRequest" }),
  );

export type FastLaunchLaunchTemplateSpecificationRequest =
  typeof FastLaunchLaunchTemplateSpecificationRequest.Type;

export const ImageBlockPublicAccessEnabledState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("block-new-sharing").annotate({
      identifier: "ImageBlockPublicAccessEnabledState",
    }),
  );

export type ImageBlockPublicAccessEnabledState1 =
  typeof ImageBlockPublicAccessEnabledState1.Type;

export const SnapshotBlockPublicAccessState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("block-all-sharing"),
      Literal("block-new-sharing"),
      Literal("unblocked"),
    ]).annotate({ identifier: "SnapshotBlockPublicAccessState" }),
);

export type SnapshotBlockPublicAccessState1 =
  typeof SnapshotBlockPublicAccessState1.Type;

export const DiskImageFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("VMDK"), Literal("RAW"), Literal("VHD")]).annotate({
    identifier: "DiskImageFormat",
  }),
);

export type DiskImageFormat1 = typeof DiskImageFormat1.Type;

export const ExportTaskS3LocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3Bucket: Schema_String,
      S3Prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "ExportTaskS3LocationRequest" }),
);

export type ExportTaskS3LocationRequest =
  typeof ExportTaskS3LocationRequest.Type;

export const Metric1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("reservation-total-capacity-hrs-vcpu"),
    Literal("reservation-total-capacity-hrs-inst"),
    Literal("reservation-max-size-vcpu"),
    Literal("reservation-max-size-inst"),
    Literal("reservation-min-size-vcpu"),
    Literal("reservation-min-size-inst"),
    Literal("reservation-unused-total-capacity-hrs-vcpu"),
    Literal("reservation-unused-total-capacity-hrs-inst"),
    Literal("reservation-unused-total-estimated-cost"),
    Literal("reservation-max-unused-size-vcpu"),
    Literal("reservation-max-unused-size-inst"),
    Literal("reservation-min-unused-size-vcpu"),
    Literal("reservation-min-unused-size-inst"),
    Literal("reservation-max-utilization"),
    Literal("reservation-min-utilization"),
    Literal("reservation-avg-utilization-vcpu"),
    Literal("reservation-avg-utilization-inst"),
    Literal("reservation-total-count"),
    Literal("reservation-total-estimated-cost"),
    Literal("reservation-avg-future-size-vcpu"),
    Literal("reservation-avg-future-size-inst"),
    Literal("reservation-min-future-size-vcpu"),
    Literal("reservation-min-future-size-inst"),
    Literal("reservation-max-future-size-vcpu"),
    Literal("reservation-max-future-size-inst"),
    Literal("reservation-avg-committed-size-vcpu"),
    Literal("reservation-avg-committed-size-inst"),
    Literal("reservation-max-committed-size-vcpu"),
    Literal("reservation-max-committed-size-inst"),
    Literal("reservation-min-committed-size-vcpu"),
    Literal("reservation-min-committed-size-inst"),
    Literal("reserved-total-usage-hrs-vcpu"),
    Literal("reserved-total-usage-hrs-inst"),
    Literal("reserved-total-estimated-cost"),
    Literal("unreserved-total-usage-hrs-vcpu"),
    Literal("unreserved-total-usage-hrs-inst"),
    Literal("unreserved-total-estimated-cost"),
    Literal("spot-total-usage-hrs-vcpu"),
    Literal("spot-total-usage-hrs-inst"),
    Literal("spot-total-estimated-cost"),
    Literal("spot-avg-run-time-before-interruption-inst"),
    Literal("spot-max-run-time-before-interruption-inst"),
    Literal("spot-min-run-time-before-interruption-inst"),
    Literal("spot-total-interruptions-inst"),
    Literal("spot-total-interruptions-vcpu"),
    Literal("spot-total-count-inst"),
    Literal("spot-total-count-vcpu"),
    Literal("spot-interruption-rate-inst"),
    Literal("spot-interruption-rate-vcpu"),
    Literal("capacity-total-requested-vcpu"),
    Literal("capacity-total-fulfilled-vcpu"),
    Literal("spot-capacity-total-requested-vcpu"),
    Literal("spot-capacity-total-fulfilled-vcpu"),
    Literal("capacity-request-fulfillment-rate"),
    Literal("avg-inst-az-count-per-requested-vcpu"),
    Literal("inst-az-fulfillment-rate"),
    Literal("spot-capacity-request-fulfillment-rate"),
    Literal("spot-avg-inst-az-count-per-requested-vcpu"),
    Literal("spot-inst-az-fulfillment-rate"),
  ]).annotate({ identifier: "Metric" }),
);

export type Metric1 = typeof Metric1.Type;

export const GroupBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("resource-region"),
    Literal("availability-zone-id"),
    Literal("account-id"),
    Literal("account-name"),
    Literal("instance-family"),
    Literal("instance-type"),
    Literal("instance-platform"),
    Literal("reservation-arn"),
    Literal("reservation-id"),
    Literal("reservation-type"),
    Literal("reservation-create-timestamp"),
    Literal("reservation-start-timestamp"),
    Literal("reservation-end-timestamp"),
    Literal("reservation-end-date-type"),
    Literal("tenancy"),
    Literal("reservation-state"),
    Literal("reservation-instance-match-criteria"),
    Literal("reservation-unused-financial-owner"),
  ]).annotate({ identifier: "GroupBy" }),
);

export type GroupBy = typeof GroupBy.Type;

export const SupportabilityMarketType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("on-demand"), Literal("spot")]).annotate({
    identifier: "SupportabilityMarketType",
  }),
);

export type SupportabilityMarketType = typeof SupportabilityMarketType.Type;

export const CapacityUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("vcpus"), Literal("instances")]).annotate({
    identifier: "CapacityUnit",
  }),
);

export type CapacityUnit = typeof CapacityUnit.Type;

export const UnlimitedSupportedInstanceFamily1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("t2"),
      Literal("t3"),
      Literal("t3a"),
      Literal("t4g"),
      Literal("t8i"),
      Literal("t9g"),
    ]).annotate({ identifier: "UnlimitedSupportedInstanceFamily" }),
  );

export type UnlimitedSupportedInstanceFamily1 =
  typeof UnlimitedSupportedInstanceFamily1.Type;

export const EkPubKeyType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("rsa-2048"), Literal("ecc-sec-p384")]).annotate({
    identifier: "EkPubKeyType",
  }),
);

export type EkPubKeyType1 = typeof EkPubKeyType1.Type;

export const EkPubKeyFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("der"), Literal("tpmt")]).annotate({
    identifier: "EkPubKeyFormat",
  }),
);

export type EkPubKeyFormat1 = typeof EkPubKeyFormat1.Type;

export const ArchitectureType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("i386"),
    Literal("x86_64"),
    Literal("arm64"),
    Literal("x86_64_mac"),
    Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureType" }),
);

export type ArchitectureType1 = typeof ArchitectureType1.Type;

export const VirtualizationType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("hvm"), Literal("paravirtual")]).annotate({
    identifier: "VirtualizationType",
  }),
);

export type VirtualizationType1 = typeof VirtualizationType1.Type;

export const IpamPolicyResourceType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("alb"),
    Literal("eip"),
    Literal("rds"),
    Literal("rnat"),
    Literal("lambda-network-connector"),
    Literal("igw-firewall"),
    Literal("nlb"),
  ]).annotate({ identifier: "IpamPolicyResourceType" }),
);

export type IpamPolicyResourceType1 = typeof IpamPolicyResourceType1.Type;

export const IpamResourceType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc"),
    Literal("subnet"),
    Literal("eip"),
    Literal("public-ipv4-pool"),
    Literal("ipv6-pool"),
    Literal("eni"),
    Literal("anycast-ip-list"),
  ]).annotate({ identifier: "IpamResourceType" }),
);

export type IpamResourceType1 = typeof IpamResourceType1.Type;

export const ChronologicalOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("forward"), Literal("reverse")]).annotate({
    identifier: "ChronologicalOrder",
  }),
);

export type ChronologicalOrder = typeof ChronologicalOrder.Type;

export const TargetCapacityUnitType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("vcpu"), Literal("memory-mib"), Literal("units")]).annotate({
    identifier: "TargetCapacityUnitType",
  }),
);

export type TargetCapacityUnitType1 = typeof TargetCapacityUnitType1.Type;

export const ClientData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comment: optionalKey(Schema_String),
    UploadEnd: optionalKey(Schema_String.annotate({ format: "date-time" })),
    UploadSize: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UploadStart: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "ClientData" }),
);

export type ClientData = typeof ClientData.Type;

export const ImportImageLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArn: optionalKey(Schema_String),
    }).annotate({ identifier: "ImportImageLicenseConfigurationRequest" }),
  );

export type ImportImageLicenseConfigurationRequest =
  typeof ImportImageLicenseConfigurationRequest.Type;

export const BootModeValues1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("legacy-bios"),
    Literal("uefi"),
    Literal("uefi-preferred"),
  ]).annotate({ identifier: "BootModeValues" }),
);

export type BootModeValues1 = typeof BootModeValues1.Type;

export const PlatformValues1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("Windows").annotate({ identifier: "PlatformValues" }),
);

export type PlatformValues1 = typeof PlatformValues1.Type;

export const VolumeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Size: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "VolumeDetail" }),
);

export type VolumeDetail = typeof VolumeDetail.Type;

export const LockMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("compliance"), Literal("governance")]).annotate({
    identifier: "LockMode",
  }),
);

export type LockMode = typeof LockMode.Type;

export const AccountVpcEncryptionControlMode1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("unmanaged"),
      Literal("attempt-monitor"),
      Literal("attempt-enforce"),
    ]).annotate({ identifier: "AccountVpcEncryptionControlMode" }),
  );

export type AccountVpcEncryptionControlMode1 =
  typeof AccountVpcEncryptionControlMode1.Type;

export const VpcEncryptionControlExclusionStateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "VpcEncryptionControlExclusionStateInput",
    }),
  );

export type VpcEncryptionControlExclusionStateInput =
  typeof VpcEncryptionControlExclusionStateInput.Type;

export const ModifyAvailabilityZoneOptInStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("opted-in"), Literal("not-opted-in")]).annotate({
      identifier: "ModifyAvailabilityZoneOptInStatus",
    }),
  );

export type ModifyAvailabilityZoneOptInStatus =
  typeof ModifyAvailabilityZoneOptInStatus.Type;

export const DnsServersOptionsModifyStructure =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomDnsServers: optionalKey(Schema_Array(Schema_String)),
      Enabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DnsServersOptionsModifyStructure" }),
  );

export type DnsServersOptionsModifyStructure =
  typeof DnsServersOptionsModifyStructure.Type;

export const ClientVpnAuthorizationPolicyShadowMode1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "ClientVpnAuthorizationPolicyShadowMode",
    }),
  );

export type ClientVpnAuthorizationPolicyShadowMode1 =
  typeof ClientVpnAuthorizationPolicyShadowMode1.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("add"), Literal("remove")]).annotate({
    identifier: "OperationType",
  }),
);

export type OperationType = typeof OperationType.Type;

export const AttributeValue1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "AttributeValue" }),
);

export type AttributeValue1 = typeof AttributeValue1.Type;

export const AttributeBooleanValue1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AttributeBooleanValue" }),
);

export type AttributeBooleanValue1 = typeof AttributeBooleanValue1.Type;

export const EnclaveOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EnclaveOptionsRequest" }),
);

export type EnclaveOptionsRequest = typeof EnclaveOptionsRequest.Type;

export const SecureBlobAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "SecureBlobAttributeValue" }),
);

export type SecureBlobAttributeValue = typeof SecureBlobAttributeValue.Type;

export const NestedVirtualizationSpecification1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "NestedVirtualizationSpecification",
    }),
  );

export type NestedVirtualizationSpecification1 =
  typeof NestedVirtualizationSpecification1.Type;

export const InstanceCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String,
      CpuCredits: optionalKey(Schema_String),
    }).annotate({ identifier: "InstanceCreditSpecificationRequest" }),
  );

export type InstanceCreditSpecificationRequest =
  typeof InstanceCreditSpecificationRequest.Type;

export const InstanceAutoRecoveryState1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("disabled"), Literal("default")]).annotate({
    identifier: "InstanceAutoRecoveryState",
  }),
);

export type InstanceAutoRecoveryState1 = typeof InstanceAutoRecoveryState1.Type;

export const InstanceRebootMigrationState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("disabled"), Literal("default")]).annotate({
      identifier: "InstanceRebootMigrationState",
    }),
);

export type InstanceRebootMigrationState1 =
  typeof InstanceRebootMigrationState1.Type;

export const MetadataDefaultHttpTokensState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("optional"),
      Literal("required"),
      Literal("no-preference"),
    ]).annotate({ identifier: "MetadataDefaultHttpTokensState" }),
);

export type MetadataDefaultHttpTokensState =
  typeof MetadataDefaultHttpTokensState.Type;

export const DefaultInstanceMetadataEndpointState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("disabled"),
      Literal("enabled"),
      Literal("no-preference"),
    ]).annotate({ identifier: "DefaultInstanceMetadataEndpointState" }),
  );

export type DefaultInstanceMetadataEndpointState =
  typeof DefaultInstanceMetadataEndpointState.Type;

export const DefaultInstanceMetadataTagsState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("disabled"),
      Literal("enabled"),
      Literal("no-preference"),
    ]).annotate({ identifier: "DefaultInstanceMetadataTagsState" }),
  );

export type DefaultInstanceMetadataTagsState =
  typeof DefaultInstanceMetadataTagsState.Type;

export const DefaultHttpTokensEnforcedState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("disabled"),
      Literal("enabled"),
      Literal("no-preference"),
    ]).annotate({ identifier: "DefaultHttpTokensEnforcedState" }),
);

export type DefaultHttpTokensEnforcedState =
  typeof DefaultHttpTokensEnforcedState.Type;

export const HttpTokensState1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("optional"), Literal("required")]).annotate({
    identifier: "HttpTokensState",
  }),
);

export type HttpTokensState1 = typeof HttpTokensState1.Type;

export const InstanceMetadataEndpointState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "InstanceMetadataEndpointState",
    }),
);

export type InstanceMetadataEndpointState1 =
  typeof InstanceMetadataEndpointState1.Type;

export const InstanceMetadataProtocolState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "InstanceMetadataProtocolState",
    }),
);

export type InstanceMetadataProtocolState1 =
  typeof InstanceMetadataProtocolState1.Type;

export const InstanceMetadataTagsState1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("disabled"), Literal("enabled")]).annotate({
    identifier: "InstanceMetadataTagsState",
  }),
);

export type InstanceMetadataTagsState1 = typeof InstanceMetadataTagsState1.Type;

export const InstanceBandwidthWeighting1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("default"), Literal("vpc-1"), Literal("ebs-1")]).annotate({
      identifier: "InstanceBandwidthWeighting",
    }),
);

export type InstanceBandwidthWeighting1 =
  typeof InstanceBandwidthWeighting1.Type;

export const HostTenancy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("dedicated"), Literal("host")]).annotate({
    identifier: "HostTenancy",
  }),
);

export type HostTenancy = typeof HostTenancy.Type;

export const Affinity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("host")]).annotate({
    identifier: "Affinity",
  }),
);

export type Affinity = typeof Affinity.Type;

export const RemoveIpamOperatingRegion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: optionalKey(Schema_String),
  }).annotate({ identifier: "RemoveIpamOperatingRegion" }),
);

export type RemoveIpamOperatingRegion = typeof RemoveIpamOperatingRegion.Type;

export const IpamPolicyAllocationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceIpamPoolId: optionalKey(Schema_String),
    }).annotate({ identifier: "IpamPolicyAllocationRuleRequest" }),
);

export type IpamPolicyAllocationRuleRequest =
  typeof IpamPolicyAllocationRuleRequest.Type;

export const AddIpamOrganizationalUnitExclusion =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationsEntityPath: optionalKey(Schema_String),
    }).annotate({ identifier: "AddIpamOrganizationalUnitExclusion" }),
  );

export type AddIpamOrganizationalUnitExclusion =
  typeof AddIpamOrganizationalUnitExclusion.Type;

export const RemoveIpamOrganizationalUnitExclusion =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationsEntityPath: optionalKey(Schema_String),
    }).annotate({ identifier: "RemoveIpamOrganizationalUnitExclusion" }),
  );

export type RemoveIpamOrganizationalUnitExclusion =
  typeof RemoveIpamOrganizationalUnitExclusion.Type;

export const RemovePrefixListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: Schema_String,
  }).annotate({ identifier: "RemovePrefixListEntry" }),
);

export type RemovePrefixListEntry = typeof RemovePrefixListEntry.Type;

export const ManagedResourceDefaultVisibility1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("hidden"), Literal("visible")]).annotate({
      identifier: "ManagedResourceDefaultVisibility",
    }),
  );

export type ManagedResourceDefaultVisibility1 =
  typeof ManagedResourceDefaultVisibility1.Type;

export const NetworkInterfaceAttachmentChanges =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DefaultEnaQueueCount: optionalKey(Schema_Boolean),
      EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      AttachmentId: optionalKey(Schema_String),
      DeleteOnTermination: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "NetworkInterfaceAttachmentChanges" }),
  );

export type NetworkInterfaceAttachmentChanges =
  typeof NetworkInterfaceAttachmentChanges.Type;

export const HostnameType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ip-name"), Literal("resource-name")]).annotate({
    identifier: "HostnameType",
  }),
);

export type HostnameType1 = typeof HostnameType1.Type;

export const PublicIpDnsOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("public-dual-stack-dns-name"),
    Literal("public-ipv4-dns-name"),
    Literal("public-ipv6-dns-name"),
  ]).annotate({ identifier: "PublicIpDnsOption" }),
);

export type PublicIpDnsOption = typeof PublicIpDnsOption.Type;

export const TargetStorageTier = /* @__PURE__ */ initializeSchema(() =>
  Literal("archive").annotate({ identifier: "TargetStorageTier" }),
);

export type TargetStorageTier = typeof TargetStorageTier.Type;

export const ExcessCapacityTerminationPolicy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("noTermination"), Literal("default")]).annotate({
      identifier: "ExcessCapacityTerminationPolicy",
    }),
  );

export type ExcessCapacityTerminationPolicy1 =
  typeof ExcessCapacityTerminationPolicy1.Type;

export const TrafficMirrorNetworkService1 = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("amazon-dns").annotate({
      identifier: "TrafficMirrorNetworkService",
    }),
);

export type TrafficMirrorNetworkService1 =
  typeof TrafficMirrorNetworkService1.Type;

export const TrafficMirrorFilterRuleField = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("destination-port-range"),
      Literal("source-port-range"),
      Literal("protocol"),
      Literal("description"),
    ]).annotate({ identifier: "TrafficMirrorFilterRuleField" }),
);

export type TrafficMirrorFilterRuleField =
  typeof TrafficMirrorFilterRuleField.Type;

export const TrafficMirrorSessionField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("packet-length"),
    Literal("description"),
    Literal("virtual-network-id"),
  ]).annotate({ identifier: "TrafficMirrorSessionField" }),
);

export type TrafficMirrorSessionField = typeof TrafficMirrorSessionField.Type;

export const TransitGatewayAttachmentNatGatewaySupportValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "TransitGatewayAttachmentNatGatewaySupportValue",
    }),
  );

export type TransitGatewayAttachmentNatGatewaySupportValue =
  typeof TransitGatewayAttachmentNatGatewaySupportValue.Type;

export const TransitGatewayAttachmentNatSystemRouteSupportValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "TransitGatewayAttachmentNatSystemRouteSupportValue",
    }),
  );

export type TransitGatewayAttachmentNatSystemRouteSupportValue1 =
  typeof TransitGatewayAttachmentNatSystemRouteSupportValue1.Type;

export const TransitGatewayNatRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      MatchSourceCidr: optionalKey(Schema_String),
      NatCidr: optionalKey(Schema_String),
    }).annotate({ identifier: "TransitGatewayNatRuleRequest" }),
);

export type TransitGatewayNatRuleRequest =
  typeof TransitGatewayNatRuleRequest.Type;

export const ModifyVerifiedAccessEndpointRdsOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetIds: optionalKey(Schema_Array(Schema_String)),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      RdsEndpoint: optionalKey(Schema_String),
    })
      .annotate({ identifier: "ModifyVerifiedAccessEndpointRdsOptions" })
      .pipe(
        encodeKeys({
          SubnetIds: "SubnetId",
        }),
      ),
  );

export type ModifyVerifiedAccessEndpointRdsOptions =
  typeof ModifyVerifiedAccessEndpointRdsOptions.Type;

export const ModifyVerifiedAccessTrustProviderOidcOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Issuer: optionalKey(Schema_String),
      AuthorizationEndpoint: optionalKey(Schema_String),
      TokenEndpoint: optionalKey(Schema_String),
      UserInfoEndpoint: optionalKey(Schema_String),
      ClientId: optionalKey(Schema_String),
      ClientSecret: optionalKey(Schema_String.annotate({ format: "password" })),
      Scope: optionalKey(Schema_String),
    }).annotate({ identifier: "ModifyVerifiedAccessTrustProviderOidcOptions" }),
  );

export type ModifyVerifiedAccessTrustProviderOidcOptions =
  typeof ModifyVerifiedAccessTrustProviderOidcOptions.Type;

export const ModifyVerifiedAccessTrustProviderDeviceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PublicSigningKeyUrl: optionalKey(Schema_String),
    }).annotate({
      identifier: "ModifyVerifiedAccessTrustProviderDeviceOptions",
    }),
  );

export type ModifyVerifiedAccessTrustProviderDeviceOptions =
  typeof ModifyVerifiedAccessTrustProviderDeviceOptions.Type;

export const ModifyVerifiedAccessNativeApplicationOidcOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PublicSigningKeyEndpoint: optionalKey(Schema_String),
      Issuer: optionalKey(Schema_String),
      AuthorizationEndpoint: optionalKey(Schema_String),
      TokenEndpoint: optionalKey(Schema_String),
      UserInfoEndpoint: optionalKey(Schema_String),
      ClientId: optionalKey(Schema_String),
      ClientSecret: optionalKey(Schema_String.annotate({ format: "password" })),
      Scope: optionalKey(Schema_String),
    }).annotate({
      identifier: "ModifyVerifiedAccessNativeApplicationOidcOptions",
    }),
  );

export type ModifyVerifiedAccessNativeApplicationOidcOptions =
  typeof ModifyVerifiedAccessNativeApplicationOidcOptions.Type;

export const InternetGatewayBlockMode1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("off"),
    Literal("block-bidirectional"),
    Literal("block-ingress"),
  ]).annotate({ identifier: "InternetGatewayBlockMode" }),
);

export type InternetGatewayBlockMode1 = typeof InternetGatewayBlockMode1.Type;

export const VpcEncryptionControlMode1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("monitor"), Literal("enforce")]).annotate({
    identifier: "VpcEncryptionControlMode",
  }),
);

export type VpcEncryptionControlMode1 = typeof VpcEncryptionControlMode1.Type;

export const PayerResponsibilityType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc-endpoint-account"),
    Literal("resource-gateway-account"),
    Literal("vpc-endpoint-service-account"),
  ]).annotate({ identifier: "PayerResponsibilityType" }),
);

export type PayerResponsibilityType1 = typeof PayerResponsibilityType1.Type;

export const PayerResponsibilityScope1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc-endpoint-charges"),
    Literal("resource-gateway-charges"),
  ]).annotate({ identifier: "PayerResponsibilityScope" }),
);

export type PayerResponsibilityScope1 = typeof PayerResponsibilityScope1.Type;

export const PayerResponsibility1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("ServiceOwner").annotate({ identifier: "PayerResponsibility" }),
);

export type PayerResponsibility1 = typeof PayerResponsibility1.Type;

export const PermissionType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc-endpoint"),
    Literal("transit-gateway-attachment"),
  ]).annotate({ identifier: "PermissionType" }),
);

export type PermissionType1 = typeof PermissionType1.Type;

export const VpcTenancy = /* @__PURE__ */ initializeSchema(() =>
  Literal("default").annotate({ identifier: "VpcTenancy" }),
);

export type VpcTenancy = typeof VpcTenancy.Type;

export const VpnTunnelBandwidth1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("standard"), Literal("large")]).annotate({
    identifier: "VpnTunnelBandwidth",
  }),
);

export type VpnTunnelBandwidth1 = typeof VpnTunnelBandwidth1.Type;

export const CidrAuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Signature: Schema_String,
  }).annotate({ identifier: "CidrAuthorizationContext" }),
);

export type CidrAuthorizationContext = typeof CidrAuthorizationContext.Type;

export const AsnAuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Signature: Schema_String,
  }).annotate({ identifier: "AsnAuthorizationContext" }),
);

export type AsnAuthorizationContext = typeof AsnAuthorizationContext.Type;

export const IpamCidrAuthorizationContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
      Signature: optionalKey(Schema_String),
    }).annotate({ identifier: "IpamCidrAuthorizationContext" }),
);

export type IpamCidrAuthorizationContext =
  typeof IpamCidrAuthorizationContext.Type;

export const VerificationMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("remarks-x509"), Literal("dns-token")]).annotate({
    identifier: "VerificationMethod",
  }),
);

export type VerificationMethod = typeof VerificationMethod.Type;

export const CurrencyCodeValues1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("USD").annotate({ identifier: "CurrencyCodeValues" }),
);

export type CurrencyCodeValues1 = typeof CurrencyCodeValues1.Type;

export const PurchaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceCount: Schema_Number.check(Schema_isFinite()),
    PurchaseToken: Schema_String,
  }).annotate({ identifier: "PurchaseRequest" }),
);

export type PurchaseRequest = typeof PurchaseRequest.Type;

export const TpmSupportValues1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("v2.0").annotate({ identifier: "TpmSupportValues" }),
);

export type TpmSupportValues1 = typeof TpmSupportValues1.Type;

export const ImdsSupportValues1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("v2.0").annotate({ identifier: "ImdsSupportValues" }),
);

export type ImdsSupportValues1 = typeof ImdsSupportValues1.Type;

export const ArchitectureValues1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("i386"),
    Literal("x86_64"),
    Literal("arm64"),
    Literal("x86_64_mac"),
    Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureValues" }),
);

export type ArchitectureValues1 = typeof ArchitectureValues1.Type;

export const RegisterInstanceTagAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IncludeAllTagsOfInstance: optionalKey(Schema_Boolean),
      InstanceTagKeys: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "RegisterInstanceTagAttributeRequest" })
      .pipe(
        encodeKeys({
          InstanceTagKeys: "InstanceTagKey",
        }),
      ),
  );

export type RegisterInstanceTagAttributeRequest =
  typeof RegisterInstanceTagAttributeRequest.Type;

export const InstanceTypeSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SupportedInstanceTypes: optionalKey(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(24)),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
      UnsupportedInstanceTypes: optionalKey(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(24)),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
    })
      .annotate({ identifier: "InstanceTypeSpecificationRequest" })
      .pipe(
        encodeKeys({
          SupportedInstanceTypes: "SupportedInstanceType",
          UnsupportedInstanceTypes: "UnsupportedInstanceType",
        }),
      ),
  );

export type InstanceTypeSpecificationRequest =
  typeof InstanceTypeSpecificationRequest.Type;

export const ReportStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ok"), Literal("impaired")]).annotate({
    identifier: "ReportStatusType",
  }),
);

export type ReportStatusType = typeof ReportStatusType.Type;

export const ReportInstanceReasonCodes = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instance-stuck-in-state"),
    Literal("unresponsive"),
    Literal("not-accepting-credentials"),
    Literal("password-not-available"),
    Literal("performance-network"),
    Literal("performance-instance-store"),
    Literal("performance-ebs-volume"),
    Literal("performance-other"),
    Literal("other"),
  ]).annotate({ identifier: "ReportInstanceReasonCodes" }),
);

export type ReportInstanceReasonCodes = typeof ReportInstanceReasonCodes.Type;

export const InstanceInterruptionBehavior1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("hibernate"),
      Literal("stop"),
      Literal("terminate"),
    ]).annotate({ identifier: "InstanceInterruptionBehavior" }),
);

export type InstanceInterruptionBehavior1 =
  typeof InstanceInterruptionBehavior1.Type;

export const SpotInstanceType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("one-time"), Literal("persistent")]).annotate({
    identifier: "SpotInstanceType",
  }),
);

export type SpotInstanceType1 = typeof SpotInstanceType1.Type;

export const ResetFpgaImageAttributeName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("loadPermission").annotate({
      identifier: "ResetFpgaImageAttributeName",
    }),
);

export type ResetFpgaImageAttributeName =
  typeof ResetFpgaImageAttributeName.Type;

export const ResetImageAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Literal("launchPermission").annotate({
    identifier: "ResetImageAttributeName",
  }),
);

export type ResetImageAttributeName = typeof ResetImageAttributeName.Type;

export const SecurityGroupAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Literal("maxRules").annotate({ identifier: "SecurityGroupAttributeName" }),
);

export type SecurityGroupAttributeName = typeof SecurityGroupAttributeName.Type;

export const RunInstancesMonitoringEnabled1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricCategoryIds: optionalKey(Schema_Array(Schema_String)),
      Enabled: Schema_Boolean,
    })
      .annotate({ identifier: "RunInstancesMonitoringEnabled" })
      .pipe(
        encodeKeys({
          MetricCategoryIds: "MetricCategoryId",
        }),
      ),
);

export type RunInstancesMonitoringEnabled1 =
  typeof RunInstancesMonitoringEnabled1.Type;

export const ElasticGpuSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: Schema_String,
  }).annotate({ identifier: "ElasticGpuSpecification" }),
);

export type ElasticGpuSpecification = typeof ElasticGpuSpecification.Type;

export const ElasticInferenceAccelerator = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: Schema_String,
      Count: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "ElasticInferenceAccelerator" }),
);

export type ElasticInferenceAccelerator =
  typeof ElasticInferenceAccelerator.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(Schema_String),
      Version: optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const CreditSpecificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CpuCredits: Schema_String,
  }).annotate({ identifier: "CreditSpecificationRequest" }),
);

export type CreditSpecificationRequest = typeof CreditSpecificationRequest.Type;

export const HibernationOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Configured: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "HibernationOptionsRequest" }),
);

export type HibernationOptionsRequest = typeof HibernationOptionsRequest.Type;

export const LicenseConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseConfigurationArn: optionalKey(Schema_String),
    }).annotate({ identifier: "LicenseConfigurationRequest" }),
);

export type LicenseConfigurationRequest =
  typeof LicenseConfigurationRequest.Type;

export const ShutdownBehavior1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("stop"), Literal("terminate")]).annotate({
    identifier: "ShutdownBehavior",
  }),
);

export type ShutdownBehavior1 = typeof ShutdownBehavior1.Type;

export const SecurityGroupRuleDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityGroupRuleId: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
    }).annotate({ identifier: "SecurityGroupRuleDescription" }),
);

export type SecurityGroupRuleDescription =
  typeof SecurityGroupRuleDescription.Type;

export const ResourceType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("capacity-reservation"),
    Literal("client-vpn-endpoint"),
    Literal("customer-gateway"),
    Literal("carrier-gateway"),
    Literal("coip-pool"),
    Literal("declarative-policies-report"),
    Literal("dedicated-host"),
    Literal("dhcp-options"),
    Literal("egress-only-internet-gateway"),
    Literal("elastic-ip"),
    Literal("elastic-gpu"),
    Literal("export-image-task"),
    Literal("export-instance-task"),
    Literal("fca-policy"),
    Literal("fleet"),
    Literal("fpga-image"),
    Literal("host-reservation"),
    Literal("image"),
    Literal("image-usage-report"),
    Literal("import-image-task"),
    Literal("import-snapshot-task"),
    Literal("instance"),
    Literal("instance-event-window"),
    Literal("internet-gateway"),
    Literal("ipam"),
    Literal("ipam-pool"),
    Literal("ipam-scope"),
    Literal("ipv4pool-ec2"),
    Literal("ipv6pool-ec2"),
    Literal("key-pair"),
    Literal("launch-template"),
    Literal("local-gateway"),
    Literal("local-gateway-route-table"),
    Literal("local-gateway-virtual-interface"),
    Literal("local-gateway-virtual-interface-group"),
    Literal("local-gateway-route-table-vpc-association"),
    Literal("local-gateway-route-table-virtual-interface-group-association"),
    Literal("natgateway"),
    Literal("network-acl"),
    Literal("network-interface"),
    Literal("network-insights-analysis"),
    Literal("network-insights-path"),
    Literal("network-insights-access-scope"),
    Literal("network-insights-access-scope-analysis"),
    Literal("outpost-lag"),
    Literal("placement-group"),
    Literal("prefix-list"),
    Literal("replace-root-volume-task"),
    Literal("reserved-instances"),
    Literal("route-table"),
    Literal("security-group"),
    Literal("security-group-rule"),
    Literal("service-link-virtual-interface"),
    Literal("snapshot"),
    Literal("spot-fleet-request"),
    Literal("spot-instances-request"),
    Literal("subnet"),
    Literal("subnet-cidr-reservation"),
    Literal("traffic-mirror-filter"),
    Literal("traffic-mirror-session"),
    Literal("traffic-mirror-target"),
    Literal("transit-gateway"),
    Literal("transit-gateway-attachment"),
    Literal("transit-gateway-connect-peer"),
    Literal("transit-gateway-multicast-domain"),
    Literal("transit-gateway-policy-table"),
    Literal("transit-gateway-metering-policy"),
    Literal("transit-gateway-route-table"),
    Literal("transit-gateway-route-table-announcement"),
    Literal("volume"),
    Literal("vpc"),
    Literal("vpc-endpoint"),
    Literal("vpc-endpoint-connection"),
    Literal("vpc-endpoint-service"),
    Literal("vpc-endpoint-service-permission"),
    Literal("vpc-peering-connection"),
    Literal("vpn-connection"),
    Literal("vpn-gateway"),
    Literal("vpc-flow-log"),
    Literal("capacity-reservation-fleet"),
    Literal("traffic-mirror-filter-rule"),
    Literal("vpc-endpoint-connection-device-type"),
    Literal("verified-access-instance"),
    Literal("verified-access-group"),
    Literal("verified-access-endpoint"),
    Literal("verified-access-policy"),
    Literal("verified-access-trust-provider"),
    Literal("vpn-connection-device-type"),
    Literal("vpc-block-public-access-exclusion"),
    Literal("vpc-encryption-control"),
    Literal("route-server"),
    Literal("route-server-endpoint"),
    Literal("route-server-peer"),
    Literal("ipam-resource-discovery"),
    Literal("ipam-resource-discovery-association"),
    Literal("instance-connect-endpoint"),
    Literal("verified-access-endpoint-target"),
    Literal("ipam-external-resource-verification-token"),
    Literal("capacity-block"),
    Literal("mac-modification-task"),
    Literal("ipam-prefix-list-resolver"),
    Literal("ipam-policy"),
    Literal("ipam-prefix-list-resolver-target"),
    Literal("ipam-internet-registry-association"),
    Literal("secondary-interface"),
    Literal("secondary-network"),
    Literal("secondary-subnet"),
    Literal("capacity-manager-data-export"),
    Literal("vpn-concentrator"),
    Literal("ipam-pool-allocation"),
    Literal("capacity-reservation-cancellation-quote"),
    Literal("application-status-check"),
    Literal("capacity-reservation-modification-quote"),
    Literal("secondary-network-acl"),
    Literal("secondary-network-acl-association"),
    Literal("metric-category"),
    Literal("virtual-edge-network-gateway"),
    Literal("virtual-edge-network-gateway-route-table"),
    Literal("virtual-edge-network-gateway-route-table-association"),
    Literal("virtual-edge-network-route-server-peer"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType1 = typeof ResourceType1.Type;

export const AmdSevSnp1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "AmdSevSnp",
  }),
);

export type AmdSevSnp1 = typeof AmdSevSnp1.Type;

export const FlexCostAllocationNetworkResourceScopeType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("account"), Literal("vpc"), Literal("subnet")]).annotate({
      identifier: "FlexCostAllocationNetworkResourceScopeType",
    }),
  );

export type FlexCostAllocationNetworkResourceScopeType =
  typeof FlexCostAllocationNetworkResourceScopeType.Type;

export const EnaSrdUdpSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnaSrdUdpEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EnaSrdUdpSpecification" }),
);

export type EnaSrdUdpSpecification = typeof EnaSrdUdpSpecification.Type;

export const UserIdGroupPair1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    UserId: optionalKey(Schema_String),
    GroupName: optionalKey(Schema_String),
    GroupId: optionalKey(Schema_String),
    VpcId: optionalKey(Schema_String),
    VpcPeeringConnectionId: optionalKey(Schema_String),
    PeeringStatus: optionalKey(Schema_String),
  }).annotate({ identifier: "UserIdGroupPair" }),
);

export type UserIdGroupPair1 = typeof UserIdGroupPair1.Type;

export const IpRange1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    CidrIp: optionalKey(Schema_String),
  }).annotate({ identifier: "IpRange" }),
);

export type IpRange1 = typeof IpRange1.Type;

export const Ipv6Range1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    CidrIpv6: optionalKey(Schema_String),
  }).annotate({ identifier: "Ipv6Range" }),
);

export type Ipv6Range1 = typeof Ipv6Range1.Type;

export const PrefixListId1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    PrefixListId: optionalKey(Schema_String),
  }).annotate({ identifier: "PrefixListId" }),
);

export type PrefixListId1 = typeof PrefixListId1.Type;

export const S3Storage1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AWSAccessKeyId: optionalKey(Schema_String),
    Bucket: optionalKey(Schema_String),
    Prefix: optionalKey(Schema_String),
    UploadPolicy: optionalKey(Schema_String),
    UploadPolicySignature: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "S3Storage" }),
);

export type S3Storage1 = typeof S3Storage1.Type;

export const HealthCheckPathSourceRequestObject =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetId: optionalKey(Schema_String),
      SecurityGroupId: optionalKey(Schema_String),
    }).annotate({ identifier: "HealthCheckPathSourceRequestObject" }),
  );

export type HealthCheckPathSourceRequestObject =
  typeof HealthCheckPathSourceRequestObject.Type;

export const HealthCheckPathDestinationRequestObject =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetId: optionalKey(Schema_String),
      SecurityGroupId: optionalKey(Schema_String),
    }).annotate({ identifier: "HealthCheckPathDestinationRequestObject" }),
  );

export type HealthCheckPathDestinationRequestObject =
  typeof HealthCheckPathDestinationRequestObject.Type;

export const VCpuCountRangeRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: Schema_Number.check(Schema_isFinite()),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "VCpuCountRangeRequest" }),
);

export type VCpuCountRangeRequest1 = typeof VCpuCountRangeRequest1.Type;

export const MemoryMiBRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: Schema_Number.check(Schema_isFinite()),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest1 = typeof MemoryMiBRequest1.Type;

export const CpuManufacturer1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("intel"),
    Literal("amd"),
    Literal("amazon-web-services"),
    Literal("apple"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer1 = typeof CpuManufacturer1.Type;

export const MemoryGiBPerVCpuRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
);

export type MemoryGiBPerVCpuRequest1 = typeof MemoryGiBPerVCpuRequest1.Type;

export const InstanceGeneration1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("current"), Literal("previous")]).annotate({
    identifier: "InstanceGeneration",
  }),
);

export type InstanceGeneration1 = typeof InstanceGeneration1.Type;

export const BareMetal1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal1 = typeof BareMetal1.Type;

export const BurstablePerformance1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance1 = typeof BurstablePerformance1.Type;

export const NetworkInterfaceCountRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Min: optionalKey(Schema_Number.check(Schema_isFinite())),
      Max: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
);

export type NetworkInterfaceCountRequest1 =
  typeof NetworkInterfaceCountRequest1.Type;

export const LocalStorage1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage1 = typeof LocalStorage1.Type;

export const LocalStorageType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("hdd"), Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType1 = typeof LocalStorageType1.Type;

export const TotalLocalStorageGBRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Min: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Max: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
);

export type TotalLocalStorageGBRequest1 =
  typeof TotalLocalStorageGBRequest1.Type;

export const BaselineEbsBandwidthMbpsRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Min: optionalKey(Schema_Number.check(Schema_isFinite())),
      Max: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
  );

export type BaselineEbsBandwidthMbpsRequest1 =
  typeof BaselineEbsBandwidthMbpsRequest1.Type;

export const AcceleratorType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("gpu"),
    Literal("fpga"),
    Literal("inference"),
    Literal("media"),
  ]).annotate({ identifier: "AcceleratorType" }),
);

export type AcceleratorType1 = typeof AcceleratorType1.Type;

export const AcceleratorCountRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(Schema_Number.check(Schema_isFinite())),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "AcceleratorCountRequest" }),
);

export type AcceleratorCountRequest1 = typeof AcceleratorCountRequest1.Type;

export const AcceleratorManufacturer1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("amazon-web-services"),
    Literal("amd"),
    Literal("nvidia"),
    Literal("xilinx"),
    Literal("habana"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer1 = typeof AcceleratorManufacturer1.Type;

export const AcceleratorName1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("a100"),
    Literal("inferentia"),
    Literal("k520"),
    Literal("k80"),
    Literal("m60"),
    Literal("radeon-pro-v520"),
    Literal("t4"),
    Literal("vu9p"),
    Literal("v100"),
    Literal("a10g"),
    Literal("h100"),
    Literal("t4g"),
    Literal("l40s"),
    Literal("l4"),
    Literal("gaudi-hl-205"),
    Literal("inferentia2"),
    Literal("trainium"),
    Literal("trainium2"),
    Literal("u30"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName1 = typeof AcceleratorName1.Type;

export const AcceleratorTotalMemoryMiBRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Min: optionalKey(Schema_Number.check(Schema_isFinite())),
      Max: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
  );

export type AcceleratorTotalMemoryMiBRequest1 =
  typeof AcceleratorTotalMemoryMiBRequest1.Type;

export const NetworkBandwidthGbpsRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Min: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Max: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "NetworkBandwidthGbpsRequest" }),
);

export type NetworkBandwidthGbpsRequest1 =
  typeof NetworkBandwidthGbpsRequest1.Type;

export const ClientVpnAuthenticationType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("certificate-authentication"),
      Literal("directory-service-authentication"),
      Literal("federated-authentication"),
    ]).annotate({ identifier: "ClientVpnAuthenticationType" }),
);

export type ClientVpnAuthenticationType1 =
  typeof ClientVpnAuthenticationType1.Type;

export const DirectoryServiceAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryId: optionalKey(Schema_String),
    }).annotate({ identifier: "DirectoryServiceAuthenticationRequest" }),
  );

export type DirectoryServiceAuthenticationRequest =
  typeof DirectoryServiceAuthenticationRequest.Type;

export const CertificateAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRootCertificateChainArn: optionalKey(Schema_String),
    }).annotate({ identifier: "CertificateAuthenticationRequest" }),
  );

export type CertificateAuthenticationRequest =
  typeof CertificateAuthenticationRequest.Type;

export const FederatedAuthenticationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SAMLProviderArn: optionalKey(Schema_String),
      SelfServiceSAMLProviderArn: optionalKey(Schema_String),
    }).annotate({ identifier: "FederatedAuthenticationRequest" }),
);

export type FederatedAuthenticationRequest =
  typeof FederatedAuthenticationRequest.Type;

export const SpotAllocationStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("lowest-price"),
    Literal("diversified"),
    Literal("capacity-optimized"),
    Literal("capacity-optimized-prioritized"),
    Literal("price-capacity-optimized"),
  ]).annotate({ identifier: "SpotAllocationStrategy" }),
);

export type SpotAllocationStrategy1 = typeof SpotAllocationStrategy1.Type;

export const SpotInstanceInterruptionBehavior1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("hibernate"),
      Literal("stop"),
      Literal("terminate"),
    ]).annotate({ identifier: "SpotInstanceInterruptionBehavior" }),
  );

export type SpotInstanceInterruptionBehavior1 =
  typeof SpotInstanceInterruptionBehavior1.Type;

export const FleetOnDemandAllocationStrategy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("lowest-price"), Literal("prioritized")]).annotate({
      identifier: "FleetOnDemandAllocationStrategy",
    }),
  );

export type FleetOnDemandAllocationStrategy1 =
  typeof FleetOnDemandAllocationStrategy1.Type;

export const ReservedCapacityAllocationStrategy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("prioritized").annotate({
      identifier: "ReservedCapacityAllocationStrategy",
    }),
  );

export type ReservedCapacityAllocationStrategy1 =
  typeof ReservedCapacityAllocationStrategy1.Type;

export const FleetReservationType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("on-demand-capacity-reservation"),
    Literal("capacity-block"),
    Literal("interruptible-capacity-reservation"),
  ]).annotate({ identifier: "FleetReservationType" }),
);

export type FleetReservationType1 = typeof FleetReservationType1.Type;

export const FleetCapacityReservationTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationIds: optionalKey(Schema_Array(Schema_String)),
      CapacityReservationResourceGroupArns: optionalKey(
        Schema_Array(Schema_String),
      ),
    })
      .annotate({ identifier: "FleetCapacityReservationTargetRequest" })
      .pipe(
        encodeKeys({
          CapacityReservationIds: "CapacityReservationId",
          CapacityReservationResourceGroupArns:
            "CapacityReservationResourceGroupArn",
        }),
      ),
  );

export type FleetCapacityReservationTargetRequest =
  typeof FleetCapacityReservationTargetRequest.Type;

export const FleetLaunchTemplateSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
      Version: optionalKey(Schema_String),
      LaunchTemplateSpecificationUserData: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
    }).annotate({ identifier: "FleetLaunchTemplateSpecificationRequest" }),
  );

export type FleetLaunchTemplateSpecificationRequest =
  typeof FleetLaunchTemplateSpecificationRequest.Type;

export const DefaultTargetCapacityType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spot"),
    Literal("on-demand"),
    Literal("capacity-block"),
    Literal("reserved-capacity"),
  ]).annotate({ identifier: "DefaultTargetCapacityType" }),
);

export type DefaultTargetCapacityType1 = typeof DefaultTargetCapacityType1.Type;

export const DestinationFileFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("plain-text"), Literal("parquet")]).annotate({
    identifier: "DestinationFileFormat",
  }),
);

export type DestinationFileFormat1 = typeof DestinationFileFormat1.Type;

export const TaggableResourceType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("network-interface"),
    Literal("instance"),
    Literal("auto-scaling-group"),
  ]).annotate({ identifier: "TaggableResourceType" }),
);

export type TaggableResourceType1 = typeof TaggableResourceType1.Type;

export const ImageUsageResourceTypeOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OptionName: optionalKey(Schema_String),
      OptionValues: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "ImageUsageResourceTypeOptionRequest" })
      .pipe(
        encodeKeys({
          OptionValues: "OptionValue",
        }),
      ),
  );

export type ImageUsageResourceTypeOptionRequest =
  typeof ImageUsageResourceTypeOptionRequest.Type;

export const WeekDay1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("sunday"),
    Literal("monday"),
    Literal("tuesday"),
    Literal("wednesday"),
    Literal("thursday"),
    Literal("friday"),
    Literal("saturday"),
  ]).annotate({ identifier: "WeekDay" }),
);

export type WeekDay1 = typeof WeekDay1.Type;

export const ContainerFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("ova").annotate({ identifier: "ContainerFormat" }),
);

export type ContainerFormat1 = typeof ContainerFormat1.Type;

export const IpamPoolSourceResourceType1 = /* @__PURE__ */ initializeSchema(
  () => Literal("vpc").annotate({ identifier: "IpamPoolSourceResourceType" }),
);

export type IpamPoolSourceResourceType1 =
  typeof IpamPoolSourceResourceType1.Type;

export const IpamPrefixListResolverRuleType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("static-cidr"),
      Literal("ipam-resource-cidr"),
      Literal("ipam-pool-cidr"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleType" }),
);

export type IpamPrefixListResolverRuleType1 =
  typeof IpamPrefixListResolverRuleType1.Type;

export const IpamScopeExternalAuthorityType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("infoblox").annotate({
      identifier: "IpamScopeExternalAuthorityType",
    }),
);

export type IpamScopeExternalAuthorityType1 =
  typeof IpamScopeExternalAuthorityType1.Type;

export const LaunchTemplateIamInstanceProfileSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(Schema_String),
      Name: optionalKey(Schema_String),
    }).annotate({
      identifier: "LaunchTemplateIamInstanceProfileSpecificationRequest",
    }),
  );

export type LaunchTemplateIamInstanceProfileSpecificationRequest =
  typeof LaunchTemplateIamInstanceProfileSpecificationRequest.Type;

export const LaunchTemplatesMonitoringRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(Schema_Boolean),
      MetricCategoryIds: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "LaunchTemplatesMonitoringRequest" })
      .pipe(
        encodeKeys({
          MetricCategoryIds: "MetricCategoryId",
        }),
      ),
  );

export type LaunchTemplatesMonitoringRequest =
  typeof LaunchTemplatesMonitoringRequest.Type;

export const LaunchTemplateElasticInferenceAccelerator =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: Schema_String,
      Count: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "LaunchTemplateElasticInferenceAccelerator" }),
  );

export type LaunchTemplateElasticInferenceAccelerator =
  typeof LaunchTemplateElasticInferenceAccelerator.Type;

export const LaunchTemplateLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArn: optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchTemplateLicenseConfigurationRequest" }),
  );

export type LaunchTemplateLicenseConfigurationRequest =
  typeof LaunchTemplateLicenseConfigurationRequest.Type;

export const LaunchTemplateHibernationOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Configured: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LaunchTemplateHibernationOptionsRequest" }),
  );

export type LaunchTemplateHibernationOptionsRequest =
  typeof LaunchTemplateHibernationOptionsRequest.Type;

export const LaunchTemplateEnclaveOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LaunchTemplateEnclaveOptionsRequest" }),
  );

export type LaunchTemplateEnclaveOptionsRequest =
  typeof LaunchTemplateEnclaveOptionsRequest.Type;

export const RequestFilterPortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromPort: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    ToPort: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "RequestFilterPortRange" }),
);

export type RequestFilterPortRange = typeof RequestFilterPortRange.Type;

export const FlexCostAllocationReportingGranularity1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("eni"),
      Literal("ec2"),
      Literal("subnet"),
      Literal("vpc"),
      Literal("account"),
      Literal("peering-id"),
      Literal("cidr"),
    ]).annotate({ identifier: "FlexCostAllocationReportingGranularity" }),
  );

export type FlexCostAllocationReportingGranularity1 =
  typeof FlexCostAllocationReportingGranularity1.Type;

export const FlexCostAllocationCostDimension1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("data-transfer"), Literal("data-processing")]).annotate({
      identifier: "FlexCostAllocationCostDimension",
    }),
  );

export type FlexCostAllocationCostDimension1 =
  typeof FlexCostAllocationCostDimension1.Type;

export const RouteServerPeerLivenessMode1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("bfd"), Literal("bgp-keepalive")]).annotate({
      identifier: "RouteServerPeerLivenessMode",
    }),
);

export type RouteServerPeerLivenessMode1 =
  typeof RouteServerPeerLivenessMode1.Type;

export const SecondaryNetworkAclEntryAction1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("allow"), Literal("deny")]).annotate({
      identifier: "SecondaryNetworkAclEntryAction",
    }),
);

export type SecondaryNetworkAclEntryAction1 =
  typeof SecondaryNetworkAclEntryAction1.Type;

export const SecondaryNetworkAclEntryDirection1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ingress"), Literal("egress")]).annotate({
      identifier: "SecondaryNetworkAclEntryDirection",
    }),
  );

export type SecondaryNetworkAclEntryDirection1 =
  typeof SecondaryNetworkAclEntryDirection1.Type;

export const SecondaryNetworkAclEntryIcmpTypeCodeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: optionalKey(Schema_Number.check(Schema_isFinite())),
      Type: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "SecondaryNetworkAclEntryIcmpTypeCodeRequest" }),
  );

export type SecondaryNetworkAclEntryIcmpTypeCodeRequest =
  typeof SecondaryNetworkAclEntryIcmpTypeCodeRequest.Type;

export const SecondaryNetworkAclEntryPortRangeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      From: optionalKey(Schema_Number.check(Schema_isFinite())),
      To: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "SecondaryNetworkAclEntryPortRangeRequest" }),
  );

export type SecondaryNetworkAclEntryPortRangeRequest =
  typeof SecondaryNetworkAclEntryPortRangeRequest.Type;

export const AutoAcceptSharedAttachmentsValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "AutoAcceptSharedAttachmentsValue",
    }),
  );

export type AutoAcceptSharedAttachmentsValue1 =
  typeof AutoAcceptSharedAttachmentsValue1.Type;

export const DefaultRouteTableAssociationValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "DefaultRouteTableAssociationValue",
    }),
  );

export type DefaultRouteTableAssociationValue1 =
  typeof DefaultRouteTableAssociationValue1.Type;

export const DefaultRouteTablePropagationValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "DefaultRouteTablePropagationValue",
    }),
  );

export type DefaultRouteTablePropagationValue1 =
  typeof DefaultRouteTablePropagationValue1.Type;

export const VpnEcmpSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "VpnEcmpSupportValue",
  }),
);

export type VpnEcmpSupportValue1 = typeof VpnEcmpSupportValue1.Type;

export const DnsSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "DnsSupportValue",
  }),
);

export type DnsSupportValue1 = typeof DnsSupportValue1.Type;

export const SecurityGroupReferencingSupportValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "SecurityGroupReferencingSupportValue",
    }),
  );

export type SecurityGroupReferencingSupportValue1 =
  typeof SecurityGroupReferencingSupportValue1.Type;

export const MulticastSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "MulticastSupportValue",
  }),
);

export type MulticastSupportValue1 = typeof MulticastSupportValue1.Type;

export const ProtocolValue1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("gre").annotate({ identifier: "ProtocolValue" }),
);

export type ProtocolValue1 = typeof ProtocolValue1.Type;

export const Igmpv2SupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "Igmpv2SupportValue",
  }),
);

export type Igmpv2SupportValue1 = typeof Igmpv2SupportValue1.Type;

export const StaticSourcesSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "StaticSourcesSupportValue",
  }),
);

export type StaticSourcesSupportValue1 = typeof StaticSourcesSupportValue1.Type;

export const AutoAcceptSharedAssociationsValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "AutoAcceptSharedAssociationsValue",
    }),
  );

export type AutoAcceptSharedAssociationsValue1 =
  typeof AutoAcceptSharedAssociationsValue1.Type;

export const DynamicRoutingValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "DynamicRoutingValue",
  }),
);

export type DynamicRoutingValue1 = typeof DynamicRoutingValue1.Type;

export const TransitGatewayPeeringAttachmentMultipathResilienceMode1 =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("always-on").annotate({
      identifier: "TransitGatewayPeeringAttachmentMultipathResilienceMode",
    }),
  );

export type TransitGatewayPeeringAttachmentMultipathResilienceMode1 =
  typeof TransitGatewayPeeringAttachmentMultipathResilienceMode1.Type;

export const TransitGatewayRequestPolicyRuleMetaData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetaDataKey: optionalKey(Schema_String),
      MetaDataValue: optionalKey(Schema_String),
    }).annotate({ identifier: "TransitGatewayRequestPolicyRuleMetaData" }),
  );

export type TransitGatewayRequestPolicyRuleMetaData =
  typeof TransitGatewayRequestPolicyRuleMetaData.Type;

export const Ipv6SupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "Ipv6SupportValue",
  }),
);

export type Ipv6SupportValue1 = typeof Ipv6SupportValue1.Type;

export const ApplianceModeSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "ApplianceModeSupportValue",
  }),
);

export type ApplianceModeSupportValue1 = typeof ApplianceModeSupportValue1.Type;

export const VerifiedAccessEndpointProtocol1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("http"), Literal("https"), Literal("tcp")]).annotate({
      identifier: "VerifiedAccessEndpointProtocol",
    }),
);

export type VerifiedAccessEndpointProtocol1 =
  typeof VerifiedAccessEndpointProtocol1.Type;

export const CreateVerifiedAccessEndpointPortRange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FromPort: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ToPort: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "CreateVerifiedAccessEndpointPortRange" }),
  );

export type CreateVerifiedAccessEndpointPortRange =
  typeof CreateVerifiedAccessEndpointPortRange.Type;

export const VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxPrefixLength: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({
      identifier:
        "VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest =
  typeof VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest.Type;

export const VirtualEdgeNetworkGatewayRouteTargetType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("blackhole"),
      Literal("internet"),
      Literal("subnet"),
    ]).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteTargetType" }),
  );

export type VirtualEdgeNetworkGatewayRouteTargetType1 =
  typeof VirtualEdgeNetworkGatewayRouteTargetType1.Type;

export const VirtualEdgeNetworkGatewayRouteTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecondarySubnetId: optionalKey(Schema_String),
      SecondaryInterfaceId: optionalKey(Schema_String),
      Ipv4Address: optionalKey(Schema_String),
      Ipv6Address: optionalKey(Schema_String),
      Weight: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteTargetRequest" }),
  );

export type VirtualEdgeNetworkGatewayRouteTargetRequest =
  typeof VirtualEdgeNetworkGatewayRouteTargetRequest.Type;

export const VirtualEdgeNetworkGatewayRouteReachabilityScope1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("internet"), Literal("aws-global-network")]).annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteReachabilityScope",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteReachabilityScope1 =
  typeof VirtualEdgeNetworkGatewayRouteReachabilityScope1.Type;

export const VirtualEdgeNetworkRouteServerPeerLivenessDetection1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("bgp-keepalive"), Literal("bfd")]).annotate({
      identifier: "VirtualEdgeNetworkRouteServerPeerLivenessDetection",
    }),
  );

export type VirtualEdgeNetworkRouteServerPeerLivenessDetection1 =
  typeof VirtualEdgeNetworkRouteServerPeerLivenessDetection1.Type;

export const VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      Multiplier: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({
      identifier: "VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest",
    }),
  );

export type VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest =
  typeof VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest.Type;

export const MultiAzConfigurationType1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("multi-az-1").annotate({ identifier: "MultiAzConfigurationType" }),
);

export type MultiAzConfigurationType1 = typeof MultiAzConfigurationType1.Type;

export const StandbyVolumeAvailabilityZoneRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
    }).annotate({ identifier: "StandbyVolumeAvailabilityZoneRequest" }),
  );

export type StandbyVolumeAvailabilityZoneRequest =
  typeof StandbyVolumeAvailabilityZoneRequest.Type;

export const DnsRecordIpType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ipv4"),
    Literal("dualstack"),
    Literal("ipv6"),
    Literal("service-defined"),
  ]).annotate({ identifier: "DnsRecordIpType" }),
);

export type DnsRecordIpType1 = typeof DnsRecordIpType1.Type;

export const MultipathResilienceMode1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("always-on").annotate({ identifier: "MultipathResilienceMode" }),
);

export type MultipathResilienceMode1 = typeof MultipathResilienceMode1.Type;

export const TunnelInsideIpVersion1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "TunnelInsideIpVersion",
  }),
);

export type TunnelInsideIpVersion1 = typeof TunnelInsideIpVersion1.Type;

export const ImageReferenceResourceType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ec2:Instance"),
      Literal("ec2:LaunchTemplate"),
      Literal("ssm:Parameter"),
      Literal("imagebuilder:ImageRecipe"),
      Literal("imagebuilder:ContainerRecipe"),
    ]).annotate({ identifier: "ImageReferenceResourceType" }),
);

export type ImageReferenceResourceType1 =
  typeof ImageReferenceResourceType1.Type;

export const PeriodType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("five-minutes"),
    Literal("fifteen-minutes"),
    Literal("one-hour"),
    Literal("three-hours"),
    Literal("one-day"),
    Literal("one-week"),
  ]).annotate({ identifier: "PeriodType" }),
);

export type PeriodType1 = typeof PeriodType1.Type;

export const UserBucket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Bucket: optionalKey(Schema_String),
    S3Key: optionalKey(Schema_String),
  }).annotate({ identifier: "UserBucket" }),
);

export type UserBucket = typeof UserBucket.Type;

export const UserData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Data: optionalKey(Schema_String),
  }).annotate({ identifier: "UserData", format: "password" }),
);

export type UserData = typeof UserData.Type;

export const EbsInstanceBlockDeviceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VolumeId: optionalKey(Schema_String),
      DeleteOnTermination: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "EbsInstanceBlockDeviceSpecification" }),
  );

export type EbsInstanceBlockDeviceSpecification =
  typeof EbsInstanceBlockDeviceSpecification.Type;

export const CapacityReservationPreference1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("capacity-reservations-only"),
      Literal("open"),
      Literal("none"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference1 =
  typeof CapacityReservationPreference1.Type;

export const CapacityReservationTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapacityReservationId: optionalKey(Schema_String),
    CapacityReservationResourceGroupArn: optionalKey(Schema_String),
  }).annotate({ identifier: "CapacityReservationTarget" }),
);

export type CapacityReservationTarget = typeof CapacityReservationTarget.Type;

export const Scope1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Availability Zone"), Literal("Region")]).annotate({
    identifier: "scope",
  }),
);

export type Scope1 = typeof Scope1.Type;

export const SecurityGroupRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpProtocol: optionalKey(Schema_String),
    FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
    ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
    CidrIpv4: optionalKey(Schema_String),
    CidrIpv6: optionalKey(Schema_String),
    PrefixListId: optionalKey(Schema_String),
    ReferencedGroupId: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
  }).annotate({ identifier: "SecurityGroupRuleRequest" }),
);

export type SecurityGroupRuleRequest = typeof SecurityGroupRuleRequest.Type;

export const FleetLaunchTemplateSpecification1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
      Version: optionalKey(Schema_String),
    }).annotate({ identifier: "FleetLaunchTemplateSpecification" }),
  );

export type FleetLaunchTemplateSpecification1 =
  typeof FleetLaunchTemplateSpecification1.Type;

export const EncryptionSupportOptionValue = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "EncryptionSupportOptionValue",
    }),
);

export type EncryptionSupportOptionValue =
  typeof EncryptionSupportOptionValue.Type;

export const ModifyVerifiedAccessEndpointPortRange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FromPort: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ToPort: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "ModifyVerifiedAccessEndpointPortRange" }),
  );

export type ModifyVerifiedAccessEndpointPortRange =
  typeof ModifyVerifiedAccessEndpointPortRange.Type;

export const VerifiedAccessLogS3DestinationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean,
      BucketName: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
      BucketOwner: optionalKey(Schema_String),
    }).annotate({ identifier: "VerifiedAccessLogS3DestinationOptions" }),
  );

export type VerifiedAccessLogS3DestinationOptions =
  typeof VerifiedAccessLogS3DestinationOptions.Type;

export const VerifiedAccessLogCloudWatchLogsDestinationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean,
      LogGroup: optionalKey(Schema_String),
    }).annotate({
      identifier: "VerifiedAccessLogCloudWatchLogsDestinationOptions",
    }),
  );

export type VerifiedAccessLogCloudWatchLogsDestinationOptions =
  typeof VerifiedAccessLogCloudWatchLogsDestinationOptions.Type;

export const VerifiedAccessLogKinesisDataFirehoseDestinationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean,
      DeliveryStream: optionalKey(Schema_String),
    }).annotate({
      identifier: "VerifiedAccessLogKinesisDataFirehoseDestinationOptions",
    }),
  );

export type VerifiedAccessLogKinesisDataFirehoseDestinationOptions =
  typeof VerifiedAccessLogKinesisDataFirehoseDestinationOptions.Type;

export const Phase1EncryptionAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "Phase1EncryptionAlgorithmsRequestListValue" }),
  );

export type Phase1EncryptionAlgorithmsRequestListValue =
  typeof Phase1EncryptionAlgorithmsRequestListValue.Type;

export const Phase2EncryptionAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "Phase2EncryptionAlgorithmsRequestListValue" }),
  );

export type Phase2EncryptionAlgorithmsRequestListValue =
  typeof Phase2EncryptionAlgorithmsRequestListValue.Type;

export const Phase1IntegrityAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "Phase1IntegrityAlgorithmsRequestListValue" }),
  );

export type Phase1IntegrityAlgorithmsRequestListValue =
  typeof Phase1IntegrityAlgorithmsRequestListValue.Type;

export const Phase2IntegrityAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "Phase2IntegrityAlgorithmsRequestListValue" }),
  );

export type Phase2IntegrityAlgorithmsRequestListValue =
  typeof Phase2IntegrityAlgorithmsRequestListValue.Type;

export const Phase1DHGroupNumbersRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Phase1DHGroupNumbersRequestListValue" }),
  );

export type Phase1DHGroupNumbersRequestListValue =
  typeof Phase1DHGroupNumbersRequestListValue.Type;

export const Phase2DHGroupNumbersRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Phase2DHGroupNumbersRequestListValue" }),
  );

export type Phase2DHGroupNumbersRequestListValue =
  typeof Phase2DHGroupNumbersRequestListValue.Type;

export const IKEVersionsRequestListValue = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "IKEVersionsRequestListValue" }),
);

export type IKEVersionsRequestListValue =
  typeof IKEVersionsRequestListValue.Type;

export const DeprecationTimeConditionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaximumDaysSinceDeprecated: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "DeprecationTimeConditionRequest" }),
);

export type DeprecationTimeConditionRequest =
  typeof DeprecationTimeConditionRequest.Type;

export const CreationDateConditionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaximumDaysSinceCreated: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "CreationDateConditionRequest" }),
);

export type CreationDateConditionRequest =
  typeof CreationDateConditionRequest.Type;

export const ImageWatermarkFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WatermarkKey: optionalKey(Schema_String),
      SourceImageRegion: optionalKey(Schema_String),
      MaximumDaysSinceSourceImageCreated: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MaximumDaysSinceWatermarkCreated: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ImageWatermarkFilterRequest" }),
);

export type ImageWatermarkFilterRequest =
  typeof ImageWatermarkFilterRequest.Type;

export const AllocationStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("lowestPrice"),
    Literal("diversified"),
    Literal("capacityOptimized"),
    Literal("capacityOptimizedPrioritized"),
    Literal("priceCapacityOptimized"),
  ]).annotate({ identifier: "AllocationStrategy" }),
);

export type AllocationStrategy1 = typeof AllocationStrategy1.Type;

export const OnDemandAllocationStrategy1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("lowestPrice"), Literal("prioritized")]).annotate({
      identifier: "OnDemandAllocationStrategy",
    }),
);

export type OnDemandAllocationStrategy1 =
  typeof OnDemandAllocationStrategy1.Type;

export const MarketType1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spot"),
    Literal("capacity-block"),
    Literal("interruptible-capacity-reservation"),
    Literal("on-demand"),
  ]).annotate({ identifier: "MarketType" }),
);

export type MarketType1 = typeof MarketType1.Type;

export const AmdSevSnpSpecification1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "AmdSevSnpSpecification",
  }),
);

export type AmdSevSnpSpecification1 = typeof AmdSevSnpSpecification1.Type;

export const InstanceSecondaryInterfacePrivateIpAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrivateIpAddress: Schema_String,
    }).annotate({
      identifier: "InstanceSecondaryInterfacePrivateIpAddressRequest",
    }),
  );

export type InstanceSecondaryInterfacePrivateIpAddressRequest =
  typeof InstanceSecondaryInterfacePrivateIpAddressRequest.Type;

export const InstanceSecondaryInterfaceIpv6AddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Ipv6Address: optionalKey(Schema_String),
    }).annotate({ identifier: "InstanceSecondaryInterfaceIpv6AddressRequest" }),
  );

export type InstanceSecondaryInterfaceIpv6AddressRequest =
  typeof InstanceSecondaryInterfaceIpv6AddressRequest.Type;

export const SecondaryInterfaceType1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("secondary").annotate({ identifier: "SecondaryInterfaceType" }),
);

export type SecondaryInterfaceType1 = typeof SecondaryInterfaceType1.Type;

export const SecondaryInterfaceVlanMode1 = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("access").annotate({ identifier: "SecondaryInterfaceVlanMode" }),
);

export type SecondaryInterfaceVlanMode1 =
  typeof SecondaryInterfaceVlanMode1.Type;

export const ScheduledInstancesIamInstanceProfile =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(Schema_String),
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "ScheduledInstancesIamInstanceProfile" }),
  );

export type ScheduledInstancesIamInstanceProfile =
  typeof ScheduledInstancesIamInstanceProfile.Type;

export const ScheduledInstancesMonitoring = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ScheduledInstancesMonitoring" }),
);

export type ScheduledInstancesMonitoring =
  typeof ScheduledInstancesMonitoring.Type;

export const ScheduledInstancesPlacement = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AvailabilityZone: optionalKey(Schema_String),
      GroupName: optionalKey(Schema_String),
    }).annotate({ identifier: "ScheduledInstancesPlacement" }),
);

export type ScheduledInstancesPlacement =
  typeof ScheduledInstancesPlacement.Type;

export const ClientVpnDeviceTrustProviderType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("crowdstrike"),
      Literal("jamf"),
      Literal("jumpcloud"),
    ]).annotate({ identifier: "ClientVpnDeviceTrustProviderType" }),
  );

export type ClientVpnDeviceTrustProviderType1 =
  typeof ClientVpnDeviceTrustProviderType1.Type;

export const FleetCapacityReservationUsageStrategy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("use-capacity-reservations-first").annotate({
      identifier: "FleetCapacityReservationUsageStrategy",
    }),
  );

export type FleetCapacityReservationUsageStrategy1 =
  typeof FleetCapacityReservationUsageStrategy1.Type;

export const ReservedCapacityFallbackMarketType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("on-demand").annotate({
      identifier: "ReservedCapacityFallbackMarketType",
    }),
  );

export type ReservedCapacityFallbackMarketType1 =
  typeof ReservedCapacityFallbackMarketType1.Type;

export const FleetIamInstanceProfileSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(Schema_String),
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "FleetIamInstanceProfileSpecificationRequest" }),
  );

export type FleetIamInstanceProfileSpecificationRequest =
  typeof FleetIamInstanceProfileSpecificationRequest.Type;

export const IpamPrefixListResolverRuleConditionOperation1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("equals"),
      Literal("not-equals"),
      Literal("subnet-of"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleConditionOperation" }),
  );

export type IpamPrefixListResolverRuleConditionOperation1 =
  typeof IpamPrefixListResolverRuleConditionOperation1.Type;

export const InstanceIpv6AddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ipv6Address: optionalKey(Schema_String),
  }).annotate({ identifier: "InstanceIpv6AddressRequest" }),
);

export type InstanceIpv6AddressRequest = typeof InstanceIpv6AddressRequest.Type;

export const LaunchTemplateHttpTokensState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("optional"), Literal("required")]).annotate({
      identifier: "LaunchTemplateHttpTokensState",
    }),
);

export type LaunchTemplateHttpTokensState1 =
  typeof LaunchTemplateHttpTokensState1.Type;

export const LaunchTemplateInstanceMetadataEndpointState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "LaunchTemplateInstanceMetadataEndpointState",
    }),
  );

export type LaunchTemplateInstanceMetadataEndpointState1 =
  typeof LaunchTemplateInstanceMetadataEndpointState1.Type;

export const LaunchTemplateInstanceMetadataProtocolIpv61 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "LaunchTemplateInstanceMetadataProtocolIpv6",
    }),
  );

export type LaunchTemplateInstanceMetadataProtocolIpv61 =
  typeof LaunchTemplateInstanceMetadataProtocolIpv61.Type;

export const LaunchTemplateInstanceMetadataTagsState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "LaunchTemplateInstanceMetadataTagsState",
    }),
  );

export type LaunchTemplateInstanceMetadataTagsState1 =
  typeof LaunchTemplateInstanceMetadataTagsState1.Type;

export const LaunchTemplateAutoRecoveryState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("default"), Literal("disabled")]).annotate({
      identifier: "LaunchTemplateAutoRecoveryState",
    }),
  );

export type LaunchTemplateAutoRecoveryState1 =
  typeof LaunchTemplateAutoRecoveryState1.Type;

export const SecondaryInterfacePrivateIpAddressSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrivateIpAddress: optionalKey(Schema_String),
    }).annotate({
      identifier: "SecondaryInterfacePrivateIpAddressSpecificationRequest",
    }),
  );

export type SecondaryInterfacePrivateIpAddressSpecificationRequest =
  typeof SecondaryInterfacePrivateIpAddressSpecificationRequest.Type;

export const LaunchTemplateSecondaryInterfaceIpv6AddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Ipv6Address: optionalKey(Schema_String),
    }).annotate({
      identifier: "LaunchTemplateSecondaryInterfaceIpv6AddressRequest",
    }),
  );

export type LaunchTemplateSecondaryInterfaceIpv6AddressRequest =
  typeof LaunchTemplateSecondaryInterfaceIpv6AddressRequest.Type;

export const ResourceStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resources: optionalKey(Schema_Array(Schema_String)),
    ResourceTypes: optionalKey(Schema_Array(Schema_String)),
  })
    .annotate({ identifier: "ResourceStatementRequest" })
    .pipe(
      encodeKeys({
        Resources: "Resource",
        ResourceTypes: "ResourceType",
      }),
    ),
);

export type ResourceStatementRequest = typeof ResourceStatementRequest.Type;

export const FlexCostAllocationCidrMapping1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CidrRange: Schema_String.check(isMinLength(1), isMaxCodePoints(43)),
      CidrLabel: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "FlexCostAllocationCidrMapping" }),
);

export type FlexCostAllocationCidrMapping1 =
  typeof FlexCostAllocationCidrMapping1.Type;

export const ImageReferenceOptionName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("state-name"), Literal("version-depth")]).annotate({
    identifier: "ImageReferenceOptionName",
  }),
);

export type ImageReferenceOptionName = typeof ImageReferenceOptionName.Type;

export const FilterByDimension = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("resource-region"),
    Literal("availability-zone-id"),
    Literal("account-id"),
    Literal("account-name"),
    Literal("instance-family"),
    Literal("instance-type"),
    Literal("instance-platform"),
    Literal("reservation-arn"),
    Literal("reservation-id"),
    Literal("reservation-type"),
    Literal("reservation-create-timestamp"),
    Literal("reservation-start-timestamp"),
    Literal("reservation-end-timestamp"),
    Literal("reservation-end-date-type"),
    Literal("tenancy"),
    Literal("reservation-state"),
    Literal("reservation-instance-match-criteria"),
    Literal("reservation-unused-financial-owner"),
  ]).annotate({ identifier: "FilterByDimension" }),
);

export type FilterByDimension = typeof FilterByDimension.Type;

export const Comparison = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("equals"), Literal("in")]).annotate({
    identifier: "Comparison",
  }),
);

export type Comparison = typeof Comparison.Type;

export const PartitionLoadFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("none"),
    Literal("daily"),
    Literal("weekly"),
    Literal("monthly"),
  ]).annotate({ identifier: "PartitionLoadFrequency" }),
);

export type PartitionLoadFrequency = typeof PartitionLoadFrequency.Type;

export const PermissionGroup1 = /* @__PURE__ */ initializeSchema(() =>
  Literal("all").annotate({ identifier: "PermissionGroup" }),
);

export type PermissionGroup1 = typeof PermissionGroup1.Type;

export const CloudWatchLogOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogEnabled: optionalKey(Schema_Boolean),
      LogGroupArn: optionalKey(Schema_String),
      LogOutputFormat: optionalKey(Schema_String),
      BgpLogEnabled: optionalKey(Schema_Boolean),
      BgpLogGroupArn: optionalKey(Schema_String),
      BgpLogOutputFormat: optionalKey(Schema_String),
    }).annotate({ identifier: "CloudWatchLogOptionsSpecification" }),
  );

export type CloudWatchLogOptionsSpecification =
  typeof CloudWatchLogOptionsSpecification.Type;

export const AdditionalKeyExchangeMethodsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "AdditionalKeyExchangeMethodsRequestListValue" }),
  );

export type AdditionalKeyExchangeMethodsRequestListValue =
  typeof AdditionalKeyExchangeMethodsRequestListValue.Type;

export const AdditionalKeyExchangeRequirement1 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("required"), Literal("optional")]).annotate({
      identifier: "AdditionalKeyExchangeRequirement",
    }),
  );

export type AdditionalKeyExchangeRequirement1 =
  typeof AdditionalKeyExchangeRequirement1.Type;

export const SeverityLabel1 = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("informational"),
    Literal("low"),
    Literal("medium"),
    Literal("high"),
    Literal("critical"),
  ]).annotate({ identifier: "SeverityLabel" }),
);

export type SeverityLabel1 = typeof SeverityLabel1.Type;

export const SpotFleetMonitoring1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SpotFleetMonitoring" }),
);

export type SpotFleetMonitoring1 = typeof SpotFleetMonitoring1.Type;

export const GroupIdentifier1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupId: optionalKey(Schema_String),
    GroupName: optionalKey(Schema_String),
  }).annotate({ identifier: "GroupIdentifier" }),
);

export type GroupIdentifier1 = typeof GroupIdentifier1.Type;

export const EnaSrdUdpSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnaSrdUdpEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "EnaSrdUdpSpecificationRequest" }),
);

export type EnaSrdUdpSpecificationRequest1 =
  typeof EnaSrdUdpSpecificationRequest1.Type;

export const ScheduledInstancesEbs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeleteOnTermination: optionalKey(Schema_Boolean),
    Encrypted: optionalKey(Schema_Boolean),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnapshotId: optionalKey(Schema_String),
    VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    VolumeType: optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledInstancesEbs" }),
);

export type ScheduledInstancesEbs = typeof ScheduledInstancesEbs.Type;

export const ScheduledInstancesIpv6Address = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv6Address: optionalKey(Schema_String),
    }).annotate({ identifier: "ScheduledInstancesIpv6Address" }),
);

export type ScheduledInstancesIpv6Address =
  typeof ScheduledInstancesIpv6Address.Type;

export const ScheduledInstancesPrivateIpAddressConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Primary: optionalKey(Schema_Boolean),
      PrivateIpAddress: optionalKey(Schema_String),
    }).annotate({ identifier: "ScheduledInstancesPrivateIpAddressConfig" }),
  );

export type ScheduledInstancesPrivateIpAddressConfig =
  typeof ScheduledInstancesPrivateIpAddressConfig.Type;

export const PerformanceFactorReferenceRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceFamily: optionalKey(Schema_String),
    }).annotate({ identifier: "PerformanceFactorReferenceRequest" }),
  );

export type PerformanceFactorReferenceRequest1 =
  typeof PerformanceFactorReferenceRequest1.Type;

export const FleetReplacementStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("launch"), Literal("launch-before-terminate")]).annotate({
    identifier: "FleetReplacementStrategy",
  }),
);

export type FleetReplacementStrategy1 = typeof FleetReplacementStrategy1.Type;

export const FleetHttpTokensState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("optional"), Literal("required")]).annotate({
    identifier: "FleetHttpTokensState",
  }),
);

export type FleetHttpTokensState = typeof FleetHttpTokensState.Type;

export const FleetInstanceMetadataEndpointState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "FleetInstanceMetadataEndpointState",
    }),
  );

export type FleetInstanceMetadataEndpointState =
  typeof FleetInstanceMetadataEndpointState.Type;

export const StandbyVolumeAvailabilityZone1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
    }).annotate({ identifier: "StandbyVolumeAvailabilityZone" }),
);

export type StandbyVolumeAvailabilityZone1 =
  typeof StandbyVolumeAvailabilityZone1.Type;

export const VCpuCountRange1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(Schema_Number.check(Schema_isFinite())),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "VCpuCountRange" }),
);

export type VCpuCountRange1 = typeof VCpuCountRange1.Type;

export const MemoryMiB1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(Schema_Number.check(Schema_isFinite())),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "MemoryMiB" }),
);

export type MemoryMiB1 = typeof MemoryMiB1.Type;

export const MemoryGiBPerVCpu1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MemoryGiBPerVCpu" }),
);

export type MemoryGiBPerVCpu1 = typeof MemoryGiBPerVCpu1.Type;

export const NetworkInterfaceCount1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(Schema_Number.check(Schema_isFinite())),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "NetworkInterfaceCount" }),
);

export type NetworkInterfaceCount1 = typeof NetworkInterfaceCount1.Type;

export const TotalLocalStorageGB1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TotalLocalStorageGB" }),
);

export type TotalLocalStorageGB1 = typeof TotalLocalStorageGB1.Type;

export const BaselineEbsBandwidthMbps1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(Schema_Number.check(Schema_isFinite())),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "BaselineEbsBandwidthMbps" }),
);

export type BaselineEbsBandwidthMbps1 = typeof BaselineEbsBandwidthMbps1.Type;

export const AcceleratorCount1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(Schema_Number.check(Schema_isFinite())),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "AcceleratorCount" }),
);

export type AcceleratorCount1 = typeof AcceleratorCount1.Type;

export const AcceleratorTotalMemoryMiB1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(Schema_Number.check(Schema_isFinite())),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "AcceleratorTotalMemoryMiB" }),
);

export type AcceleratorTotalMemoryMiB1 = typeof AcceleratorTotalMemoryMiB1.Type;

export const NetworkBandwidthGbps1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "NetworkBandwidthGbps" }),
);

export type NetworkBandwidthGbps1 = typeof NetworkBandwidthGbps1.Type;

export const ReplacementStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("launch"), Literal("launch-before-terminate")]).annotate({
    identifier: "ReplacementStrategy",
  }),
);

export type ReplacementStrategy1 = typeof ReplacementStrategy1.Type;

export const ClassicLoadBalancer1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
  }).annotate({ identifier: "ClassicLoadBalancer" }),
);

export type ClassicLoadBalancer1 = typeof ClassicLoadBalancer1.Type;

export const TargetGroup1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Schema_String),
  }).annotate({ identifier: "TargetGroup" }),
);

export type TargetGroup1 = typeof TargetGroup1.Type;

export const PerformanceFactorReference1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceFamily: optionalKey(Schema_String),
    }).annotate({ identifier: "PerformanceFactorReference" }),
);

export type PerformanceFactorReference1 =
  typeof PerformanceFactorReference1.Type;

export const MacSystemIntegrityProtectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppleInternal: optionalKey(MacSystemIntegrityProtectionSettingStatus1),
      BaseSystem: optionalKey(MacSystemIntegrityProtectionSettingStatus1),
      DebuggingRestrictions: optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      DTraceRestrictions: optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      FilesystemProtections: optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      KextSigning: optionalKey(MacSystemIntegrityProtectionSettingStatus1),
      NvramProtections: optionalKey(MacSystemIntegrityProtectionSettingStatus1),
    }).annotate({
      identifier: "MacSystemIntegrityProtectionConfigurationRequest",
    }),
  );

export type MacSystemIntegrityProtectionConfigurationRequest =
  typeof MacSystemIntegrityProtectionConfigurationRequest.Type;

export const PacketHeaderStatementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceAddresses: optionalKey(Schema_Array(Schema_String)),
      DestinationAddresses: optionalKey(Schema_Array(Schema_String)),
      SourcePorts: optionalKey(Schema_Array(Schema_String)),
      DestinationPorts: optionalKey(Schema_Array(Schema_String)),
      SourcePrefixLists: optionalKey(Schema_Array(Schema_String)),
      DestinationPrefixLists: optionalKey(Schema_Array(Schema_String)),
      Protocols: optionalKey(Schema_Array(Protocol1)),
    })
      .annotate({ identifier: "PacketHeaderStatementRequest" })
      .pipe(
        encodeKeys({
          SourceAddresses: "SourceAddress",
          DestinationAddresses: "DestinationAddress",
          SourcePorts: "SourcePort",
          DestinationPorts: "DestinationPort",
          SourcePrefixLists: "SourcePrefixList",
          DestinationPrefixLists: "DestinationPrefixList",
          Protocols: "Protocol",
        }),
      ),
);

export type PacketHeaderStatementRequest =
  typeof PacketHeaderStatementRequest.Type;

export const InstanceEventWindowAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      InstanceTags: optionalKey(Schema_Array(Tag1)),
      DedicatedHostIds: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "InstanceEventWindowAssociationRequest" })
      .pipe(
        encodeKeys({
          InstanceIds: "InstanceId",
          InstanceTags: "InstanceTag",
          DedicatedHostIds: "DedicatedHostId",
        }),
      ),
  );

export type InstanceEventWindowAssociationRequest =
  typeof InstanceEventWindowAssociationRequest.Type;

export const InstanceEventWindowDisassociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      InstanceTags: optionalKey(Schema_Array(Tag1)),
      DedicatedHostIds: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "InstanceEventWindowDisassociationRequest" })
      .pipe(
        encodeKeys({
          InstanceIds: "InstanceId",
          InstanceTags: "InstanceTag",
          DedicatedHostIds: "DedicatedHostId",
        }),
      ),
  );

export type InstanceEventWindowDisassociationRequest =
  typeof InstanceEventWindowDisassociationRequest.Type;

export const Placement1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZoneId: optionalKey(Schema_String),
    Affinity: optionalKey(Schema_String),
    GroupName: optionalKey(Schema_String),
    PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
    HostId: optionalKey(Schema_String),
    Tenancy: optionalKey(Tenancy1),
    SpreadDomain: optionalKey(Schema_String),
    HostResourceGroupArn: optionalKey(Schema_String),
    GroupId: optionalKey(Schema_String),
    AvailabilityZone: optionalKey(Schema_String),
  }).annotate({ identifier: "Placement" }),
);

export type Placement1 = typeof Placement1.Type;

export const LaunchTemplatePlacementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      Affinity: optionalKey(Schema_String),
      GroupName: optionalKey(Schema_String),
      HostId: optionalKey(Schema_String),
      Tenancy: optionalKey(Tenancy1),
      SpreadDomain: optionalKey(Schema_String),
      HostResourceGroupArn: optionalKey(Schema_String),
      PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      GroupId: optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchTemplatePlacementRequest" }),
);

export type LaunchTemplatePlacementRequest =
  typeof LaunchTemplatePlacementRequest.Type;

export const SpotPlacement1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZone: optionalKey(Schema_String),
    GroupName: optionalKey(Schema_String),
    Tenancy: optionalKey(Tenancy1),
    AvailabilityZoneId: optionalKey(Schema_String),
  }).annotate({ identifier: "SpotPlacement" }),
);

export type SpotPlacement1 = typeof SpotPlacement1.Type;

export const ReservationFleetInstanceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceType: optionalKey(InstanceType1),
      InstancePlatform: optionalKey(CapacityReservationInstancePlatform1),
      Weight: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.001).annotate({
            expected: "a value greater than or equal to 0.001",
          }),
          isLessThanOrEqualTo(99.999).annotate({
            expected: "a value less than or equal to 99.999",
          }),
        ),
      ),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      EbsOptimized: optionalKey(Schema_Boolean),
      Priority: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ReservationFleetInstanceSpecification" }),
  );

export type ReservationFleetInstanceSpecification =
  typeof ReservationFleetInstanceSpecification.Type;

export const DiskImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Format: DiskImageFormat1,
    Bytes: Schema_Number.check(Schema_isFinite()),
    ImportManifestUrl: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "DiskImageDetail" }),
);

export type DiskImageDetail = typeof DiskImageDetail.Type;

export const InstanceMaintenanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoRecovery: optionalKey(InstanceAutoRecoveryState1),
    }).annotate({ identifier: "InstanceMaintenanceOptionsRequest" }),
  );

export type InstanceMaintenanceOptionsRequest =
  typeof InstanceMaintenanceOptionsRequest.Type;

export const InstanceMetadataOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HttpTokens: optionalKey(HttpTokensState1),
      HttpPutResponseHopLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      HttpEndpoint: optionalKey(InstanceMetadataEndpointState1),
      HttpProtocolIpv6: optionalKey(InstanceMetadataProtocolState1),
      InstanceMetadataTags: optionalKey(InstanceMetadataTagsState1),
    }).annotate({ identifier: "InstanceMetadataOptionsRequest" }),
);

export type InstanceMetadataOptionsRequest =
  typeof InstanceMetadataOptionsRequest.Type;

export const InstanceNetworkPerformanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BandwidthWeighting: optionalKey(InstanceBandwidthWeighting1),
    }).annotate({ identifier: "InstanceNetworkPerformanceOptionsRequest" }),
  );

export type InstanceNetworkPerformanceOptionsRequest =
  typeof InstanceNetworkPerformanceOptionsRequest.Type;

export const LaunchTemplateNetworkPerformanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BandwidthWeighting: optionalKey(InstanceBandwidthWeighting1),
    }).annotate({
      identifier: "LaunchTemplateNetworkPerformanceOptionsRequest",
    }),
  );

export type LaunchTemplateNetworkPerformanceOptionsRequest =
  typeof LaunchTemplateNetworkPerformanceOptionsRequest.Type;

export const PrivateDnsNameOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostnameType: optionalKey(HostnameType1),
      EnableResourceNameDnsARecord: optionalKey(Schema_Boolean),
      EnableResourceNameDnsAAAARecord: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "PrivateDnsNameOptionsRequest" }),
);

export type PrivateDnsNameOptionsRequest =
  typeof PrivateDnsNameOptionsRequest.Type;

export const LaunchTemplatePrivateDnsNameOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostnameType: optionalKey(HostnameType1),
      EnableResourceNameDnsARecord: optionalKey(Schema_Boolean),
      EnableResourceNameDnsAAAARecord: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LaunchTemplatePrivateDnsNameOptionsRequest" }),
  );

export type LaunchTemplatePrivateDnsNameOptionsRequest =
  typeof LaunchTemplatePrivateDnsNameOptionsRequest.Type;

export const VpcEncryptionControlConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Mode: VpcEncryptionControlMode1,
      InternetGatewayExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      EgressOnlyInternetGatewayExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      NatGatewayExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      VirtualPrivateGatewayExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VpcPeeringExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      LambdaExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      VpcLatticeExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      ElasticFileSystemExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      GlobalAcceleratorExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      ApiGatewayV2Exclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
    }).annotate({ identifier: "VpcEncryptionControlConfiguration" }),
  );

export type VpcEncryptionControlConfiguration =
  typeof VpcEncryptionControlConfiguration.Type;

export const PriceScheduleSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Term: optionalKey(Schema_Number.check(Schema_isFinite())),
    Price: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CurrencyCode: optionalKey(CurrencyCodeValues1),
  }).annotate({ identifier: "PriceScheduleSpecification" }),
);

export type PriceScheduleSpecification = typeof PriceScheduleSpecification.Type;

export const ReservedInstanceLimitPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CurrencyCode: optionalKey(CurrencyCodeValues1),
  }).annotate({ identifier: "ReservedInstanceLimitPrice" }),
);

export type ReservedInstanceLimitPrice = typeof ReservedInstanceLimitPrice.Type;

export const SpotMarketOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxPrice: optionalKey(Schema_String),
    SpotInstanceType: optionalKey(SpotInstanceType1),
    BlockDurationMinutes: optionalKey(Schema_Number.check(Schema_isFinite())),
    ValidUntil: optionalKey(Schema_String.annotate({ format: "date-time" })),
    InstanceInterruptionBehavior: optionalKey(InstanceInterruptionBehavior1),
  }).annotate({ identifier: "SpotMarketOptions" }),
);

export type SpotMarketOptions = typeof SpotMarketOptions.Type;

export const LaunchTemplateSpotMarketOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxPrice: optionalKey(Schema_String),
      SpotInstanceType: optionalKey(SpotInstanceType1),
      BlockDurationMinutes: optionalKey(Schema_Number.check(Schema_isFinite())),
      ValidUntil: optionalKey(Schema_String.annotate({ format: "date-time" })),
      InstanceInterruptionBehavior: optionalKey(InstanceInterruptionBehavior1),
    }).annotate({ identifier: "LaunchTemplateSpotMarketOptionsRequest" }),
  );

export type LaunchTemplateSpotMarketOptionsRequest =
  typeof LaunchTemplateSpotMarketOptionsRequest.Type;

export const TagSpecification1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(ResourceType1),
    Tags: optionalKey(Schema_Array(Tag1)),
  })
    .annotate({ identifier: "TagSpecification" })
    .pipe(
      encodeKeys({
        Tags: "Tag",
      }),
    ),
);

export type TagSpecification1 = typeof TagSpecification1.Type;

export const LaunchTemplateTagSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceType: optionalKey(ResourceType1),
      Tags: optionalKey(Schema_Array(Tag1)),
    })
      .annotate({ identifier: "LaunchTemplateTagSpecificationRequest" })
      .pipe(
        encodeKeys({
          Tags: "Tag",
        }),
      ),
  );

export type LaunchTemplateTagSpecificationRequest =
  typeof LaunchTemplateTagSpecificationRequest.Type;

export const SpotFleetTagSpecification1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(ResourceType1),
    Tags: optionalKey(Schema_Array(Tag1)),
  })
    .annotate({ identifier: "SpotFleetTagSpecification" })
    .pipe(
      encodeKeys({
        Tags: "Tag",
      }),
    ),
);

export type SpotFleetTagSpecification1 = typeof SpotFleetTagSpecification1.Type;

export const HostCpuOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AmdSevSnp: optionalKey(AmdSevSnp1),
  }).annotate({ identifier: "HostCpuOptionsRequest" }),
);

export type HostCpuOptionsRequest = typeof HostCpuOptionsRequest.Type;

export const FlexCostAllocationNetworkResourceScope =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceType: FlexCostAllocationNetworkResourceScopeType,
      ResourceIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }).annotate({ identifier: "FlexCostAllocationNetworkResourceScope" }),
  );

export type FlexCostAllocationNetworkResourceScope =
  typeof FlexCostAllocationNetworkResourceScope.Type;

export const EnaSrdSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnaSrdEnabled: optionalKey(Schema_Boolean),
    EnaSrdUdpSpecification: optionalKey(EnaSrdUdpSpecification),
  }).annotate({ identifier: "EnaSrdSpecification" }),
);

export type EnaSrdSpecification = typeof EnaSrdSpecification.Type;

export const IpPermission1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpProtocol: optionalKey(Schema_String),
    FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
    ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
    UserIdGroupPairs: optionalKey(Schema_Array(UserIdGroupPair1)),
    IpRanges: optionalKey(Schema_Array(IpRange1)),
    Ipv6Ranges: optionalKey(Schema_Array(Ipv6Range1)),
    PrefixListIds: optionalKey(Schema_Array(PrefixListId1)),
  })
    .annotate({ identifier: "IpPermission" })
    .pipe(
      encodeKeys({
        UserIdGroupPairs: "Groups",
      }),
    ),
);

export type IpPermission1 = typeof IpPermission1.Type;

export const Storage1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3: optionalKey(S3Storage1),
  }).annotate({ identifier: "Storage" }),
);

export type Storage1 = typeof Storage1.Type;

export const HealthCheckPathRequestObject = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Source: optionalKey(HealthCheckPathSourceRequestObject),
      Destinations: optionalKey(
        Schema_Array(HealthCheckPathDestinationRequestObject),
      ),
    })
      .annotate({ identifier: "HealthCheckPathRequestObject" })
      .pipe(
        encodeKeys({
          Destinations: "Destination",
        }),
      ),
);

export type HealthCheckPathRequestObject =
  typeof HealthCheckPathRequestObject.Type;

export const ClientVpnAuthenticationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(ClientVpnAuthenticationType1),
      ActiveDirectory: optionalKey(DirectoryServiceAuthenticationRequest),
      MutualAuthentication: optionalKey(CertificateAuthenticationRequest),
      FederatedAuthentication: optionalKey(FederatedAuthenticationRequest),
    }).annotate({ identifier: "ClientVpnAuthenticationRequest" }),
);

export type ClientVpnAuthenticationRequest =
  typeof ClientVpnAuthenticationRequest.Type;

export const TargetCapacitySpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TotalTargetCapacity: Schema_Number.check(Schema_isFinite()),
      OnDemandTargetCapacity: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SpotTargetCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      DefaultTargetCapacityType: optionalKey(DefaultTargetCapacityType1),
      TargetCapacityUnitType: optionalKey(TargetCapacityUnitType1),
    }).annotate({ identifier: "TargetCapacitySpecificationRequest" }),
  );

export type TargetCapacitySpecificationRequest =
  typeof TargetCapacitySpecificationRequest.Type;

export const DestinationOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileFormat: optionalKey(DestinationFileFormat1),
    HiveCompatiblePartitions: optionalKey(Schema_Boolean),
    PerHourPartition: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DestinationOptionsRequest" }),
);

export type DestinationOptionsRequest = typeof DestinationOptionsRequest.Type;

export const TagFieldSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: optionalKey(TaggableResourceType1),
      TagKeys: optionalKey(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(1), isMaxLength(2)),
      ),
    })
      .annotate({ identifier: "TagFieldSpecificationRequest" })
      .pipe(
        encodeKeys({
          TagKeys: "TagKey",
        }),
      ),
);

export type TagFieldSpecificationRequest =
  typeof TagFieldSpecificationRequest.Type;

export const ImageUsageResourceTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: optionalKey(Schema_String),
      ResourceTypeOptions: optionalKey(
        Schema_Array(ImageUsageResourceTypeOptionRequest),
      ),
    })
      .annotate({ identifier: "ImageUsageResourceTypeRequest" })
      .pipe(
        encodeKeys({
          ResourceTypeOptions: "ResourceTypeOption",
        }),
      ),
);

export type ImageUsageResourceTypeRequest =
  typeof ImageUsageResourceTypeRequest.Type;

export const InstanceEventWindowTimeRangeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StartWeekDay: optionalKey(WeekDay1),
      StartHour: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      EndWeekDay: optionalKey(WeekDay1),
      EndHour: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
    }).annotate({ identifier: "InstanceEventWindowTimeRangeRequest" }),
  );

export type InstanceEventWindowTimeRangeRequest =
  typeof InstanceEventWindowTimeRangeRequest.Type;

export const ExportToS3TaskSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DiskImageFormat: optionalKey(DiskImageFormat1),
      ContainerFormat: optionalKey(ContainerFormat1),
      S3Bucket: optionalKey(Schema_String),
      S3Prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "ExportToS3TaskSpecification" }),
);

export type ExportToS3TaskSpecification =
  typeof ExportToS3TaskSpecification.Type;

export const IpamPoolSourceResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: optionalKey(Schema_String),
      ResourceType: optionalKey(IpamPoolSourceResourceType1),
      ResourceRegion: optionalKey(Schema_String),
      ResourceOwner: optionalKey(Schema_String),
    }).annotate({ identifier: "IpamPoolSourceResourceRequest" }),
);

export type IpamPoolSourceResourceRequest =
  typeof IpamPoolSourceResourceRequest.Type;

export const ExternalAuthorityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(IpamScopeExternalAuthorityType1),
      ExternalResourceIdentifier: optionalKey(Schema_String),
    }).annotate({ identifier: "ExternalAuthorityConfiguration" }),
);

export type ExternalAuthorityConfiguration =
  typeof ExternalAuthorityConfiguration.Type;

export const PathRequestFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceAddress: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(15),
        schemaPattern_7,
      ),
    ),
    SourcePortRange: optionalKey(RequestFilterPortRange),
    DestinationAddress: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(15),
        schemaPattern_7,
      ),
    ),
    DestinationPortRange: optionalKey(RequestFilterPortRange),
  }).annotate({ identifier: "PathRequestFilter" }),
);

export type PathRequestFilter = typeof PathRequestFilter.Type;

export const RouteServerBgpOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PeerAsn: Schema_Number.check(Schema_isFinite()),
      PeerLivenessDetection: optionalKey(RouteServerPeerLivenessMode1),
    }).annotate({ identifier: "RouteServerBgpOptionsRequest" }),
);

export type RouteServerBgpOptionsRequest =
  typeof RouteServerBgpOptionsRequest.Type;

export const SecondaryNetworkAclEntryKeyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Direction: optionalKey(SecondaryNetworkAclEntryDirection1),
      RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "SecondaryNetworkAclEntryKeyRequest" }),
  );

export type SecondaryNetworkAclEntryKeyRequest =
  typeof SecondaryNetworkAclEntryKeyRequest.Type;

export const SecondaryNetworkAclEntryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Action: optionalKey(SecondaryNetworkAclEntryAction1),
      Direction: optionalKey(SecondaryNetworkAclEntryDirection1),
      IcmpTypeCode: optionalKey(SecondaryNetworkAclEntryIcmpTypeCodeRequest),
      Ipv4CidrBlock: optionalKey(Schema_String),
      Ipv6CidrBlock: optionalKey(Schema_String),
      PortRange: optionalKey(SecondaryNetworkAclEntryPortRangeRequest),
      Protocol: optionalKey(Schema_Number.check(Schema_isFinite())),
      RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "SecondaryNetworkAclEntryRequest" }),
);

export type SecondaryNetworkAclEntryRequest =
  typeof SecondaryNetworkAclEntryRequest.Type;

export const TransitGatewayRequestOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AmazonSideAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
      AutoAcceptSharedAttachments: optionalKey(
        AutoAcceptSharedAttachmentsValue1,
      ),
      DefaultRouteTableAssociation: optionalKey(
        DefaultRouteTableAssociationValue1,
      ),
      DefaultRouteTablePropagation: optionalKey(
        DefaultRouteTablePropagationValue1,
      ),
      VpnEcmpSupport: optionalKey(VpnEcmpSupportValue1),
      DnsSupport: optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      MulticastSupport: optionalKey(MulticastSupportValue1),
      TransitGatewayCidrBlocks: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "TransitGatewayRequestOptions" }),
);

export type TransitGatewayRequestOptions =
  typeof TransitGatewayRequestOptions.Type;

export const CreateTransitGatewayConnectRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Protocol: ProtocolValue1,
    }).annotate({ identifier: "CreateTransitGatewayConnectRequestOptions" }),
  );

export type CreateTransitGatewayConnectRequestOptions =
  typeof CreateTransitGatewayConnectRequestOptions.Type;

export const CreateTransitGatewayMulticastDomainRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Igmpv2Support: optionalKey(Igmpv2SupportValue1),
      StaticSourcesSupport: optionalKey(StaticSourcesSupportValue1),
      AutoAcceptSharedAssociations: optionalKey(
        AutoAcceptSharedAssociationsValue1,
      ),
    }).annotate({
      identifier: "CreateTransitGatewayMulticastDomainRequestOptions",
    }),
  );

export type CreateTransitGatewayMulticastDomainRequestOptions =
  typeof CreateTransitGatewayMulticastDomainRequestOptions.Type;

export const CreateTransitGatewayPeeringAttachmentRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DynamicRouting: optionalKey(DynamicRoutingValue1),
      AllowMultipathResilience: optionalKey(Schema_Boolean),
      MultipathResilienceMode: optionalKey(
        TransitGatewayPeeringAttachmentMultipathResilienceMode1,
      ),
    }).annotate({
      identifier: "CreateTransitGatewayPeeringAttachmentRequestOptions",
    }),
  );

export type CreateTransitGatewayPeeringAttachmentRequestOptions =
  typeof CreateTransitGatewayPeeringAttachmentRequestOptions.Type;

export const ModifyTransitGatewayPeeringAttachmentRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllowMultipathResilience: optionalKey(Schema_Boolean),
      MultipathResilienceMode: optionalKey(
        TransitGatewayPeeringAttachmentMultipathResilienceMode1,
      ),
    }).annotate({
      identifier: "ModifyTransitGatewayPeeringAttachmentRequestOptions",
    }),
  );

export type ModifyTransitGatewayPeeringAttachmentRequestOptions =
  typeof ModifyTransitGatewayPeeringAttachmentRequestOptions.Type;

export const TransitGatewayRequestPolicyRule = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceCidrBlock: optionalKey(Schema_String),
      SourcePortRange: optionalKey(Schema_String),
      DestinationCidrBlock: optionalKey(Schema_String),
      DestinationPortRange: optionalKey(Schema_String),
      Protocol: optionalKey(Schema_String),
      MetaData: optionalKey(TransitGatewayRequestPolicyRuleMetaData),
    }).annotate({ identifier: "TransitGatewayRequestPolicyRule" }),
);

export type TransitGatewayRequestPolicyRule =
  typeof TransitGatewayRequestPolicyRule.Type;

export const CreateTransitGatewayVpcAttachmentRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DnsSupport: optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      Ipv6Support: optionalKey(Ipv6SupportValue1),
      ApplianceModeSupport: optionalKey(ApplianceModeSupportValue1),
    }).annotate({
      identifier: "CreateTransitGatewayVpcAttachmentRequestOptions",
    }),
  );

export type CreateTransitGatewayVpcAttachmentRequestOptions =
  typeof CreateTransitGatewayVpcAttachmentRequestOptions.Type;

export const ModifyTransitGatewayVpcAttachmentRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DnsSupport: optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      Ipv6Support: optionalKey(Ipv6SupportValue1),
      ApplianceModeSupport: optionalKey(ApplianceModeSupportValue1),
    }).annotate({
      identifier: "ModifyTransitGatewayVpcAttachmentRequestOptions",
    }),
  );

export type ModifyTransitGatewayVpcAttachmentRequestOptions =
  typeof ModifyTransitGatewayVpcAttachmentRequestOptions.Type;

export const CreateVerifiedAccessEndpointRdsOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Protocol: optionalKey(VerifiedAccessEndpointProtocol1),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      RdsDbInstanceArn: optionalKey(Schema_String),
      RdsDbClusterArn: optionalKey(Schema_String),
      RdsDbProxyArn: optionalKey(Schema_String),
      RdsEndpoint: optionalKey(Schema_String),
      SubnetIds: optionalKey(Schema_Array(Schema_String)),
    })
      .annotate({ identifier: "CreateVerifiedAccessEndpointRdsOptions" })
      .pipe(
        encodeKeys({
          SubnetIds: "SubnetId",
        }),
      ),
  );

export type CreateVerifiedAccessEndpointRdsOptions =
  typeof CreateVerifiedAccessEndpointRdsOptions.Type;

export const CreateVerifiedAccessEndpointLoadBalancerOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Protocol: optionalKey(VerifiedAccessEndpointProtocol1),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      LoadBalancerArn: optionalKey(Schema_String),
      SubnetIds: optionalKey(Schema_Array(Schema_String)),
      PortRanges: optionalKey(
        Schema_Array(CreateVerifiedAccessEndpointPortRange),
      ),
    })
      .annotate({
        identifier: "CreateVerifiedAccessEndpointLoadBalancerOptions",
      })
      .pipe(
        encodeKeys({
          SubnetIds: "SubnetId",
          PortRanges: "PortRange",
        }),
      ),
  );

export type CreateVerifiedAccessEndpointLoadBalancerOptions =
  typeof CreateVerifiedAccessEndpointLoadBalancerOptions.Type;

export const CreateVerifiedAccessEndpointEniOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfaceId: optionalKey(Schema_String),
      Protocol: optionalKey(VerifiedAccessEndpointProtocol1),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      PortRanges: optionalKey(
        Schema_Array(CreateVerifiedAccessEndpointPortRange),
      ),
    })
      .annotate({ identifier: "CreateVerifiedAccessEndpointEniOptions" })
      .pipe(
        encodeKeys({
          PortRanges: "PortRange",
        }),
      ),
  );

export type CreateVerifiedAccessEndpointEniOptions =
  typeof CreateVerifiedAccessEndpointEniOptions.Type;

export const CreateVerifiedAccessEndpointCidrOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Protocol: optionalKey(VerifiedAccessEndpointProtocol1),
      SubnetIds: optionalKey(Schema_Array(Schema_String)),
      Cidr: optionalKey(Schema_String),
      PortRanges: optionalKey(
        Schema_Array(CreateVerifiedAccessEndpointPortRange),
      ),
    })
      .annotate({ identifier: "CreateVerifiedAccessEndpointCidrOptions" })
      .pipe(
        encodeKeys({
          SubnetIds: "SubnetId",
          PortRanges: "PortRange",
        }),
      ),
  );

export type CreateVerifiedAccessEndpointCidrOptions =
  typeof CreateVerifiedAccessEndpointCidrOptions.Type;

export const VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoutePropagationEnabled: optionalKey(Schema_Boolean),
      RouteFilter: optionalKey(
        VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilterRequest,
      ),
    }).annotate({
      identifier:
        "VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest =
  typeof VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest.Type;

export const VirtualEdgeNetworkGatewayRouteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Ipv4DestinationCidrBlock: optionalKey(Schema_String),
      Ipv6DestinationCidrBlock: optionalKey(Schema_String),
      TargetType: optionalKey(VirtualEdgeNetworkGatewayRouteTargetType1),
      Targets: optionalKey(
        Schema_Array(VirtualEdgeNetworkGatewayRouteTargetRequest),
      ),
      ReachabilityScopes: optionalKey(
        Schema_Array(VirtualEdgeNetworkGatewayRouteReachabilityScope1),
      ),
      RoutePreference: optionalKey(Schema_Number.check(Schema_isFinite())),
    })
      .annotate({ identifier: "VirtualEdgeNetworkGatewayRouteRequest" })
      .pipe(
        encodeKeys({
          Targets: "Target",
          ReachabilityScopes: "ReachabilityScope",
        }),
      ),
  );

export type VirtualEdgeNetworkGatewayRouteRequest =
  typeof VirtualEdgeNetworkGatewayRouteRequest.Type;

export const VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PeerAsn: Schema_Number.check(Schema_isFinite()),
      PeerLivenessDetection: optionalKey(
        VirtualEdgeNetworkRouteServerPeerLivenessDetection1,
      ),
      BfdConfiguration: optionalKey(
        VirtualEdgeNetworkRouteServerPeerBfdConfigurationRequest,
      ),
    }).annotate({
      identifier: "VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest",
    }),
  );

export type VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest =
  typeof VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest.Type;

export const MultiAvailabilityZoneVolumeConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationType: optionalKey(MultiAzConfigurationType1),
      StandbyAvailabilityZones: optionalKey(
        Schema_Array(StandbyVolumeAvailabilityZoneRequest),
      ),
    })
      .annotate({
        identifier: "MultiAvailabilityZoneVolumeConfigurationRequest",
      })
      .pipe(
        encodeKeys({
          StandbyAvailabilityZones: "StandbyAvailabilityZone",
        }),
      ),
  );

export type MultiAvailabilityZoneVolumeConfigurationRequest =
  typeof MultiAvailabilityZoneVolumeConfigurationRequest.Type;

export const MultiAvailabilityZoneVolumeConfigurationModifyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationType: optionalKey(MultiAzConfigurationType1),
      ForceDetachStandby: optionalKey(Schema_Boolean),
      StandbyAvailabilityZones: optionalKey(
        Schema_Array(StandbyVolumeAvailabilityZoneRequest),
      ),
    })
      .annotate({
        identifier: "MultiAvailabilityZoneVolumeConfigurationModifyRequest",
      })
      .pipe(
        encodeKeys({
          StandbyAvailabilityZones: "StandbyAvailabilityZone",
        }),
      ),
  );

export type MultiAvailabilityZoneVolumeConfigurationModifyRequest =
  typeof MultiAvailabilityZoneVolumeConfigurationModifyRequest.Type;

export const DnsOptionsSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DnsRecordIpType: optionalKey(DnsRecordIpType1),
    PrivateDnsOnlyForInboundResolverEndpoint: optionalKey(Schema_Boolean),
    PrivateDnsPreference: optionalKey(Schema_String),
    PrivateDnsSpecifiedDomains: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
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

export const CreatePeeringConnectionOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllowMultipathResilience: optionalKey(Schema_Boolean),
      MultipathResilienceMode: optionalKey(MultipathResilienceMode1),
    }).annotate({ identifier: "CreatePeeringConnectionOptionsRequest" }),
  );

export type CreatePeeringConnectionOptionsRequest =
  typeof CreatePeeringConnectionOptionsRequest.Type;

export const PeeringConnectionOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllowDnsResolutionFromRemoteVpc: optionalKey(Schema_Boolean),
      AllowEgressFromLocalClassicLinkToRemoteVpc: optionalKey(Schema_Boolean),
      AllowEgressFromLocalVpcToRemoteClassicLink: optionalKey(Schema_Boolean),
      AllowMultipathResilience: optionalKey(Schema_Boolean),
      MultipathResilienceMode: optionalKey(MultipathResilienceMode1),
    }).annotate({ identifier: "PeeringConnectionOptionsRequest" }),
);

export type PeeringConnectionOptionsRequest =
  typeof PeeringConnectionOptionsRequest.Type;

export const DataQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Schema_String),
    Source: optionalKey(Schema_String),
    Destination: optionalKey(Schema_String),
    Metric: optionalKey(MetricType1),
    Statistic: optionalKey(StatisticType1),
    Period: optionalKey(PeriodType1),
  }).annotate({ identifier: "DataQuery" }),
);

export type DataQuery = typeof DataQuery.Type;

export const ImageDiskContainer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    DeviceName: optionalKey(Schema_String),
    Format: optionalKey(Schema_String),
    SnapshotId: optionalKey(Schema_String),
    Url: optionalKey(Schema_String.annotate({ format: "password" })),
    UserBucket: optionalKey(UserBucket),
  }).annotate({ identifier: "ImageDiskContainer" }),
);

export type ImageDiskContainer = typeof ImageDiskContainer.Type;

export const SnapshotDiskContainer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    Format: optionalKey(Schema_String),
    Url: optionalKey(Schema_String.annotate({ format: "password" })),
    UserBucket: optionalKey(UserBucket),
  }).annotate({ identifier: "SnapshotDiskContainer" }),
);

export type SnapshotDiskContainer = typeof SnapshotDiskContainer.Type;

export const InstanceBlockDeviceMappingSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeviceName: optionalKey(Schema_String),
      Ebs: optionalKey(EbsInstanceBlockDeviceSpecification),
      VirtualName: optionalKey(Schema_String),
      NoDevice: optionalKey(Schema_String),
    }).annotate({ identifier: "InstanceBlockDeviceMappingSpecification" }),
  );

export type InstanceBlockDeviceMappingSpecification =
  typeof InstanceBlockDeviceMappingSpecification.Type;

export const CapacityReservationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationPreference: optionalKey(
        CapacityReservationPreference1,
      ),
      CapacityReservationTarget: optionalKey(CapacityReservationTarget),
    }).annotate({ identifier: "CapacityReservationSpecification" }),
  );

export type CapacityReservationSpecification =
  typeof CapacityReservationSpecification.Type;

export const LaunchTemplateCapacityReservationSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationPreference: optionalKey(
        CapacityReservationPreference1,
      ),
      CapacityReservationTarget: optionalKey(CapacityReservationTarget),
    }).annotate({
      identifier: "LaunchTemplateCapacityReservationSpecificationRequest",
    }),
  );

export type LaunchTemplateCapacityReservationSpecificationRequest =
  typeof LaunchTemplateCapacityReservationSpecificationRequest.Type;

export const ReservedInstancesConfiguration1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AvailabilityZone: optionalKey(Schema_String),
      InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      InstanceType: optionalKey(InstanceType1),
      Platform: optionalKey(Schema_String),
      Scope: optionalKey(Scope1),
      AvailabilityZoneId: optionalKey(Schema_String),
    }).annotate({ identifier: "ReservedInstancesConfiguration" }),
);

export type ReservedInstancesConfiguration1 =
  typeof ReservedInstancesConfiguration1.Type;

export const SecurityGroupRuleUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecurityGroupRuleId: Schema_String,
    SecurityGroupRule: optionalKey(SecurityGroupRuleRequest),
  }).annotate({ identifier: "SecurityGroupRuleUpdate" }),
);

export type SecurityGroupRuleUpdate = typeof SecurityGroupRuleUpdate.Type;

export const ModifyTransitGatewayOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddTransitGatewayCidrBlocks: optionalKey(Schema_Array(Schema_String)),
      RemoveTransitGatewayCidrBlocks: optionalKey(Schema_Array(Schema_String)),
      VpnEcmpSupport: optionalKey(VpnEcmpSupportValue1),
      DnsSupport: optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      AutoAcceptSharedAttachments: optionalKey(
        AutoAcceptSharedAttachmentsValue1,
      ),
      DefaultRouteTableAssociation: optionalKey(
        DefaultRouteTableAssociationValue1,
      ),
      AssociationDefaultRouteTableId: optionalKey(Schema_String),
      DefaultRouteTablePropagation: optionalKey(
        DefaultRouteTablePropagationValue1,
      ),
      PropagationDefaultRouteTableId: optionalKey(Schema_String),
      AmazonSideAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
      EncryptionSupport: optionalKey(EncryptionSupportOptionValue),
    }).annotate({ identifier: "ModifyTransitGatewayOptions" }),
);

export type ModifyTransitGatewayOptions =
  typeof ModifyTransitGatewayOptions.Type;

export const ModifyVerifiedAccessEndpointLoadBalancerOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetIds: optionalKey(Schema_Array(Schema_String)),
      Protocol: optionalKey(VerifiedAccessEndpointProtocol1),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      PortRanges: optionalKey(
        Schema_Array(ModifyVerifiedAccessEndpointPortRange),
      ),
    })
      .annotate({
        identifier: "ModifyVerifiedAccessEndpointLoadBalancerOptions",
      })
      .pipe(
        encodeKeys({
          SubnetIds: "SubnetId",
          PortRanges: "PortRange",
        }),
      ),
  );

export type ModifyVerifiedAccessEndpointLoadBalancerOptions =
  typeof ModifyVerifiedAccessEndpointLoadBalancerOptions.Type;

export const ModifyVerifiedAccessEndpointEniOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Protocol: optionalKey(VerifiedAccessEndpointProtocol1),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      PortRanges: optionalKey(
        Schema_Array(ModifyVerifiedAccessEndpointPortRange),
      ),
    })
      .annotate({ identifier: "ModifyVerifiedAccessEndpointEniOptions" })
      .pipe(
        encodeKeys({
          PortRanges: "PortRange",
        }),
      ),
  );

export type ModifyVerifiedAccessEndpointEniOptions =
  typeof ModifyVerifiedAccessEndpointEniOptions.Type;

export const ModifyVerifiedAccessEndpointCidrOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PortRanges: optionalKey(
        Schema_Array(ModifyVerifiedAccessEndpointPortRange),
      ),
    })
      .annotate({ identifier: "ModifyVerifiedAccessEndpointCidrOptions" })
      .pipe(
        encodeKeys({
          PortRanges: "PortRange",
        }),
      ),
  );

export type ModifyVerifiedAccessEndpointCidrOptions =
  typeof ModifyVerifiedAccessEndpointCidrOptions.Type;

export const VerifiedAccessLogOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3: optionalKey(VerifiedAccessLogS3DestinationOptions),
    CloudWatchLogs: optionalKey(
      VerifiedAccessLogCloudWatchLogsDestinationOptions,
    ),
    KinesisDataFirehose: optionalKey(
      VerifiedAccessLogKinesisDataFirehoseDestinationOptions,
    ),
    LogVersion: optionalKey(Schema_String),
    IncludeTrustContext: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "VerifiedAccessLogOptions" }),
);

export type VerifiedAccessLogOptions = typeof VerifiedAccessLogOptions.Type;

export const CpuOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    ThreadsPerCore: optionalKey(Schema_Number.check(Schema_isFinite())),
    AmdSevSnp: optionalKey(AmdSevSnpSpecification1),
    NestedVirtualization: optionalKey(NestedVirtualizationSpecification1),
  }).annotate({ identifier: "CpuOptionsRequest" }),
);

export type CpuOptionsRequest = typeof CpuOptionsRequest.Type;

export const LaunchTemplateCpuOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CoreCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ThreadsPerCore: optionalKey(Schema_Number.check(Schema_isFinite())),
      AmdSevSnp: optionalKey(AmdSevSnpSpecification1),
      NestedVirtualization: optionalKey(NestedVirtualizationSpecification1),
    }).annotate({ identifier: "LaunchTemplateCpuOptionsRequest" }),
);

export type LaunchTemplateCpuOptionsRequest =
  typeof LaunchTemplateCpuOptionsRequest.Type;

export const InstanceSecondaryInterfaceSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeleteOnTermination: optionalKey(Schema_Boolean),
      DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      PrivateIpAddresses: optionalKey(
        Schema_Array(InstanceSecondaryInterfacePrivateIpAddressRequest),
      ),
      PrivateIpAddressCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Ipv6Addresses: optionalKey(
        Schema_Array(InstanceSecondaryInterfaceIpv6AddressRequest),
      ),
      Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      SecondarySubnetId: optionalKey(Schema_String),
      InterfaceType: optionalKey(SecondaryInterfaceType1),
      NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      VlanMode: optionalKey(SecondaryInterfaceVlanMode1),
    })
      .annotate({
        identifier: "InstanceSecondaryInterfaceSpecificationRequest",
      })
      .pipe(
        encodeKeys({
          PrivateIpAddresses: "PrivateIpAddress",
          Ipv6Addresses: "Ipv6Address",
        }),
      ),
  );

export type InstanceSecondaryInterfaceSpecificationRequest =
  typeof InstanceSecondaryInterfaceSpecificationRequest.Type;

export const ClientVpnTrustProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrustProviderType: optionalKey(ClientVpnDeviceTrustProviderType1),
      TenantId: optionalKey(Schema_String),
      PublicSigningKeyUrl: optionalKey(Schema_String),
    }).annotate({ identifier: "ClientVpnTrustProviderRequest" }),
);

export type ClientVpnTrustProviderRequest =
  typeof ClientVpnTrustProviderRequest.Type;

export const CapacityReservationOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UsageStrategy: optionalKey(FleetCapacityReservationUsageStrategy1),
    }).annotate({ identifier: "CapacityReservationOptionsRequest" }),
  );

export type CapacityReservationOptionsRequest =
  typeof CapacityReservationOptionsRequest.Type;

export const ReservedCapacityFallbackOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MarketTypes: optionalKey(
        Schema_Array(ReservedCapacityFallbackMarketType1),
      ),
    })
      .annotate({ identifier: "ReservedCapacityFallbackOptionsRequest" })
      .pipe(
        encodeKeys({
          MarketTypes: "MarketType",
        }),
      ),
  );

export type ReservedCapacityFallbackOptionsRequest =
  typeof ReservedCapacityFallbackOptionsRequest.Type;

export const IpamPrefixListResolverRuleConditionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Operation: IpamPrefixListResolverRuleConditionOperation1,
      IpamPoolId: optionalKey(Schema_String),
      ResourceId: optionalKey(Schema_String),
      ResourceOwner: optionalKey(Schema_String),
      ResourceRegion: optionalKey(Schema_String),
      ResourceTag: optionalKey(RequestIpamResourceTag),
      Cidr: optionalKey(Schema_String),
    }).annotate({ identifier: "IpamPrefixListResolverRuleConditionRequest" }),
  );

export type IpamPrefixListResolverRuleConditionRequest =
  typeof IpamPrefixListResolverRuleConditionRequest.Type;

export const LaunchTemplateInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HttpTokens: optionalKey(LaunchTemplateHttpTokensState1),
      HttpPutResponseHopLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      HttpEndpoint: optionalKey(LaunchTemplateInstanceMetadataEndpointState1),
      HttpProtocolIpv6: optionalKey(
        LaunchTemplateInstanceMetadataProtocolIpv61,
      ),
      InstanceMetadataTags: optionalKey(
        LaunchTemplateInstanceMetadataTagsState1,
      ),
    }).annotate({ identifier: "LaunchTemplateInstanceMetadataOptionsRequest" }),
  );

export type LaunchTemplateInstanceMetadataOptionsRequest =
  typeof LaunchTemplateInstanceMetadataOptionsRequest.Type;

export const LaunchTemplateInstanceMaintenanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoRecovery: optionalKey(LaunchTemplateAutoRecoveryState1),
    }).annotate({
      identifier: "LaunchTemplateInstanceMaintenanceOptionsRequest",
    }),
  );

export type LaunchTemplateInstanceMaintenanceOptionsRequest =
  typeof LaunchTemplateInstanceMaintenanceOptionsRequest.Type;

export const LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeleteOnTermination: optionalKey(Schema_Boolean),
      DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      PrivateIpAddresses: optionalKey(
        Schema_Array(SecondaryInterfacePrivateIpAddressSpecificationRequest),
      ),
      PrivateIpAddressCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SecondarySubnetId: optionalKey(Schema_String),
      InterfaceType: optionalKey(SecondaryInterfaceType1),
      NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6Addresses: optionalKey(
        Schema_Array(LaunchTemplateSecondaryInterfaceIpv6AddressRequest),
      ),
      Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      VlanMode: optionalKey(SecondaryInterfaceVlanMode1),
    })
      .annotate({
        identifier:
          "LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest",
      })
      .pipe(
        encodeKeys({
          PrivateIpAddresses: "PrivateIpAddress",
          Ipv6Addresses: "Ipv6Address",
        }),
      ),
  );

export type LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest =
  typeof LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest.Type;

export const ThroughResourcesStatementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceStatement: optionalKey(ResourceStatementRequest),
    }).annotate({ identifier: "ThroughResourcesStatementRequest" }),
  );

export type ThroughResourcesStatementRequest =
  typeof ThroughResourcesStatementRequest.Type;

export const FlexCostAllocationCidrRangeSpecifications1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrefixesType: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      Prefixes: Schema_Array(FlexCostAllocationCidrMapping1).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }).annotate({ identifier: "FlexCostAllocationCidrRangeSpecifications" }),
  );

export type FlexCostAllocationCidrRangeSpecifications1 =
  typeof FlexCostAllocationCidrRangeSpecifications1.Type;

export const ResourceTypeOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptionName: optionalKey(ImageReferenceOptionName),
    OptionValues: optionalKey(Schema_Array(Schema_String)),
  })
    .annotate({ identifier: "ResourceTypeOption" })
    .pipe(
      encodeKeys({
        OptionValues: "OptionValue",
      }),
    ),
);

export type ResourceTypeOption = typeof ResourceTypeOption.Type;

export const DimensionCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Dimension: optionalKey(FilterByDimension),
    Comparison: optionalKey(Comparison),
    Values: optionalKey(
      Schema_Array(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(300)),
      ).check(isMinLength(0), isMaxLength(10)),
    ),
  })
    .annotate({ identifier: "DimensionCondition" })
    .pipe(
      encodeKeys({
        Values: "Value",
      }),
    ),
);

export type DimensionCondition = typeof DimensionCondition.Type;

export const AthenaIntegration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationResultS3DestinationArn: Schema_String,
    PartitionLoadFrequency: PartitionLoadFrequency,
    PartitionStartDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    PartitionEndDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "AthenaIntegration" }),
);

export type AthenaIntegration = typeof AthenaIntegration.Type;

export const LoadPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Group: optionalKey(PermissionGroup1),
    UserId: optionalKey(Schema_String),
  }).annotate({ identifier: "LoadPermissionRequest" }),
);

export type LoadPermissionRequest = typeof LoadPermissionRequest.Type;

export const LaunchPermission1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OrganizationArn: optionalKey(Schema_String),
    OrganizationalUnitArn: optionalKey(Schema_String),
    UserId: optionalKey(Schema_String),
    Group: optionalKey(PermissionGroup1),
  }).annotate({ identifier: "LaunchPermission" }),
);

export type LaunchPermission1 = typeof LaunchPermission1.Type;

export const CreateVolumePermission1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: optionalKey(Schema_String),
    Group: optionalKey(PermissionGroup1),
  }).annotate({ identifier: "CreateVolumePermission" }),
);

export type CreateVolumePermission1 = typeof CreateVolumePermission1.Type;

export const VpnTunnelLogOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CloudWatchLogOptions: optionalKey(CloudWatchLogOptionsSpecification),
    }).annotate({ identifier: "VpnTunnelLogOptionsSpecification" }),
  );

export type VpnTunnelLogOptionsSpecification =
  typeof VpnTunnelLogOptionsSpecification.Type;

export const VpnAdditionalKeyExchangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdditionalKeyExchangeRound: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(7).annotate({
          expected: "a value less than or equal to 7",
        }),
      ),
      KeyExchangeMethods: optionalKey(
        Schema_Array(AdditionalKeyExchangeMethodsRequestListValue),
      ),
      Requirement: optionalKey(AdditionalKeyExchangeRequirement1),
    })
      .annotate({ identifier: "VpnAdditionalKeyExchangeRequest" })
      .pipe(
        encodeKeys({
          KeyExchangeMethods: "KeyExchangeMethod",
        }),
      ),
);

export type VpnAdditionalKeyExchangeRequest =
  typeof VpnAdditionalKeyExchangeRequest.Type;

export const ScanResultConditionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxDaysSinceLastFindingScan: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaximumSeverityLabel: optionalKey(SeverityLabel1),
    MaxDaysSinceInformationalFixAvailable: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceLowFixAvailable: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceMediumFixAvailable: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceHighFixAvailable: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceCriticalFixAvailable: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "ScanResultConditionRequest" }),
);

export type ScanResultConditionRequest = typeof ScanResultConditionRequest.Type;

export const EnaSrdSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnaSrdEnabled: optionalKey(Schema_Boolean),
      EnaSrdUdpSpecification: optionalKey(EnaSrdUdpSpecificationRequest1),
    }).annotate({ identifier: "EnaSrdSpecificationRequest" }),
);

export type EnaSrdSpecificationRequest1 =
  typeof EnaSrdSpecificationRequest1.Type;

export const ScheduledInstancesBlockDeviceMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeviceName: optionalKey(Schema_String),
      Ebs: optionalKey(ScheduledInstancesEbs),
      NoDevice: optionalKey(Schema_String),
      VirtualName: optionalKey(Schema_String),
    }).annotate({ identifier: "ScheduledInstancesBlockDeviceMapping" }),
  );

export type ScheduledInstancesBlockDeviceMapping =
  typeof ScheduledInstancesBlockDeviceMapping.Type;

export const ScheduledInstancesNetworkInterface =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociatePublicIpAddress: optionalKey(Schema_Boolean),
      DeleteOnTermination: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      Groups: optionalKey(Schema_Array(Schema_String)),
      Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6Addresses: optionalKey(Schema_Array(ScheduledInstancesIpv6Address)),
      NetworkInterfaceId: optionalKey(Schema_String),
      PrivateIpAddress: optionalKey(Schema_String),
      PrivateIpAddressConfigs: optionalKey(
        Schema_Array(ScheduledInstancesPrivateIpAddressConfig),
      ),
      SecondaryPrivateIpAddressCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SubnetId: optionalKey(Schema_String),
    })
      .annotate({ identifier: "ScheduledInstancesNetworkInterface" })
      .pipe(
        encodeKeys({
          Groups: "Group",
          Ipv6Addresses: "Ipv6Address",
          PrivateIpAddressConfigs: "PrivateIpAddressConfig",
        }),
      ),
  );

export type ScheduledInstancesNetworkInterface =
  typeof ScheduledInstancesNetworkInterface.Type;

export const CpuPerformanceFactorRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      References: optionalKey(Schema_Array(PerformanceFactorReferenceRequest1)),
    })
      .annotate({ identifier: "CpuPerformanceFactorRequest" })
      .pipe(
        encodeKeys({
          References: "Reference",
        }),
      ),
);

export type CpuPerformanceFactorRequest1 =
  typeof CpuPerformanceFactorRequest1.Type;

export const FleetSpotCapacityRebalanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplacementStrategy: optionalKey(FleetReplacementStrategy1),
      TerminationDelay: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "FleetSpotCapacityRebalanceRequest" }),
  );

export type FleetSpotCapacityRebalanceRequest =
  typeof FleetSpotCapacityRebalanceRequest.Type;

export const FleetInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HttpTokens: optionalKey(FleetHttpTokensState),
      HttpPutResponseHopLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      HttpEndpoint: optionalKey(FleetInstanceMetadataEndpointState),
    }).annotate({ identifier: "FleetInstanceMetadataOptionsRequest" }),
  );

export type FleetInstanceMetadataOptionsRequest =
  typeof FleetInstanceMetadataOptionsRequest.Type;

export const MultiAvailabilityZoneVolumeConfiguration1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationType: optionalKey(MultiAzConfigurationType1),
      StandbyAvailabilityZones: optionalKey(
        Schema_Array(StandbyVolumeAvailabilityZone1),
      ),
    })
      .annotate({ identifier: "MultiAvailabilityZoneVolumeConfiguration" })
      .pipe(
        encodeKeys({
          StandbyAvailabilityZones: "StandbyAvailabilityZone",
        }),
      ),
  );

export type MultiAvailabilityZoneVolumeConfiguration1 =
  typeof MultiAvailabilityZoneVolumeConfiguration1.Type;

export const SpotCapacityRebalance1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplacementStrategy: optionalKey(ReplacementStrategy1),
    TerminationDelay: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "SpotCapacityRebalance" }),
);

export type SpotCapacityRebalance1 = typeof SpotCapacityRebalance1.Type;

export const ClassicLoadBalancersConfig1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClassicLoadBalancers: optionalKey(
        Schema_Array(ClassicLoadBalancer1).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    }).annotate({ identifier: "ClassicLoadBalancersConfig" }),
);

export type ClassicLoadBalancersConfig1 =
  typeof ClassicLoadBalancersConfig1.Type;

export const TargetGroupsConfig1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetGroups: optionalKey(
      Schema_Array(TargetGroup1).check(isMinLength(1), isMaxLength(5)),
    ),
  }).annotate({ identifier: "TargetGroupsConfig" }),
);

export type TargetGroupsConfig1 = typeof TargetGroupsConfig1.Type;

export const CpuPerformanceFactor1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    References: optionalKey(Schema_Array(PerformanceFactorReference1)),
  })
    .annotate({ identifier: "CpuPerformanceFactor" })
    .pipe(
      encodeKeys({
        References: "ReferenceSet",
      }),
    ),
);

export type CpuPerformanceFactor1 = typeof CpuPerformanceFactor1.Type;

export const PathStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PacketHeaderStatement: optionalKey(PacketHeaderStatementRequest),
    ResourceStatement: optionalKey(ResourceStatementRequest),
  }).annotate({ identifier: "PathStatementRequest" }),
);

export type PathStatementRequest = typeof PathStatementRequest.Type;

export const ImportInstanceLaunchSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Architecture: optionalKey(ArchitectureValues1),
      GroupNames: optionalKey(Schema_Array(Schema_String)),
      GroupIds: optionalKey(Schema_Array(Schema_String)),
      AdditionalInfo: optionalKey(Schema_String),
      UserData: optionalKey(UserData),
      InstanceType: optionalKey(InstanceType1),
      Placement: optionalKey(Placement1),
      Monitoring: optionalKey(Schema_Boolean),
      SubnetId: optionalKey(Schema_String),
      InstanceInitiatedShutdownBehavior: optionalKey(ShutdownBehavior1),
      PrivateIpAddress: optionalKey(Schema_String),
    })
      .annotate({ identifier: "ImportInstanceLaunchSpecification" })
      .pipe(
        encodeKeys({
          GroupNames: "GroupName",
          GroupIds: "GroupId",
        }),
      ),
  );

export type ImportInstanceLaunchSpecification =
  typeof ImportInstanceLaunchSpecification.Type;

export const DiskImage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    Image: optionalKey(DiskImageDetail),
    Volume: optionalKey(VolumeDetail),
  }).annotate({ identifier: "DiskImage" }),
);

export type DiskImage = typeof DiskImage.Type;

export const InstanceMarketOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MarketType: optionalKey(MarketType1),
      SpotOptions: optionalKey(SpotMarketOptions),
    }).annotate({ identifier: "InstanceMarketOptionsRequest" }),
);

export type InstanceMarketOptionsRequest =
  typeof InstanceMarketOptionsRequest.Type;

export const LaunchTemplateInstanceMarketOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MarketType: optionalKey(MarketType1),
      SpotOptions: optionalKey(LaunchTemplateSpotMarketOptionsRequest),
    }).annotate({ identifier: "LaunchTemplateInstanceMarketOptionsRequest" }),
  );

export type LaunchTemplateInstanceMarketOptionsRequest =
  typeof LaunchTemplateInstanceMarketOptionsRequest.Type;

export const LaunchTemplateEbsBlockDeviceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Encrypted: optionalKey(Schema_Boolean),
      DeleteOnTermination: optionalKey(Schema_Boolean),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      KmsKeyId: optionalKey(Schema_String),
      SnapshotId: optionalKey(Schema_String),
      VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      VolumeType: optionalKey(VolumeType1),
      Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      VolumeInitializationRate: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      MultiAvailabilityZoneConfiguration: optionalKey(
        MultiAvailabilityZoneVolumeConfigurationRequest,
      ),
    }).annotate({ identifier: "LaunchTemplateEbsBlockDeviceRequest" }),
  );

export type LaunchTemplateEbsBlockDeviceRequest =
  typeof LaunchTemplateEbsBlockDeviceRequest.Type;

export const FleetEbsBlockDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Encrypted: optionalKey(Schema_Boolean),
    DeleteOnTermination: optionalKey(Schema_Boolean),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    KmsKeyId: optionalKey(Schema_String),
    SnapshotId: optionalKey(Schema_String),
    VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    VolumeType: optionalKey(VolumeType1),
    MultiAvailabilityZoneConfiguration: optionalKey(
      MultiAvailabilityZoneVolumeConfigurationRequest,
    ),
  }).annotate({ identifier: "FleetEbsBlockDeviceRequest" }),
);

export type FleetEbsBlockDeviceRequest = typeof FleetEbsBlockDeviceRequest.Type;

export const DevicePostureOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrustProviders: optionalKey(Schema_Array(ClientVpnTrustProviderRequest)),
    Enabled: optionalKey(Schema_Boolean),
  })
    .annotate({ identifier: "DevicePostureOptions" })
    .pipe(
      encodeKeys({
        TrustProviders: "TrustProvider",
      }),
    ),
);

export type DevicePostureOptions = typeof DevicePostureOptions.Type;

export const OnDemandOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllocationStrategy: optionalKey(FleetOnDemandAllocationStrategy1),
    CapacityReservationOptions: optionalKey(CapacityReservationOptionsRequest),
    SingleInstanceType: optionalKey(Schema_Boolean),
    SingleAvailabilityZone: optionalKey(Schema_Boolean),
    MinTargetCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
    MaxTotalPrice: optionalKey(Schema_String),
  }).annotate({ identifier: "OnDemandOptionsRequest" }),
);

export type OnDemandOptionsRequest = typeof OnDemandOptionsRequest.Type;

export const ReservedCapacityOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllocationStrategy: optionalKey(ReservedCapacityAllocationStrategy1),
      ReservationTypes: optionalKey(Schema_Array(FleetReservationType1)),
      CapacityReservationTarget: optionalKey(
        FleetCapacityReservationTargetRequest,
      ),
      ReservedCapacityFallbackOptions: optionalKey(
        ReservedCapacityFallbackOptionsRequest,
      ),
    })
      .annotate({ identifier: "ReservedCapacityOptionsRequest" })
      .pipe(
        encodeKeys({
          ReservationTypes: "ReservationType",
        }),
      ),
);

export type ReservedCapacityOptionsRequest =
  typeof ReservedCapacityOptionsRequest.Type;

export const IpamPrefixListResolverRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleType: IpamPrefixListResolverRuleType1,
      StaticCidr: optionalKey(Schema_String),
      IpamScopeId: optionalKey(Schema_String),
      ResourceType: optionalKey(IpamResourceType1),
      Conditions: optionalKey(
        Schema_Array(IpamPrefixListResolverRuleConditionRequest),
      ),
    })
      .annotate({ identifier: "IpamPrefixListResolverRuleRequest" })
      .pipe(
        encodeKeys({
          Conditions: "Condition",
        }),
      ),
  );

export type IpamPrefixListResolverRuleRequest =
  typeof IpamPrefixListResolverRuleRequest.Type;

export const NatFlexCostAllocationPolicyDocument1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportingGranularity: Schema_Array(
        FlexCostAllocationReportingGranularity1,
      ).check(isMinLength(1), isMaxLength(1)),
      Dimensions: Schema_Array(FlexCostAllocationCostDimension1).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      CidrRangeSpecifications: optionalKey(
        FlexCostAllocationCidrRangeSpecifications1,
      ),
    }).annotate({ identifier: "NatFlexCostAllocationPolicyDocument" }),
  );

export type NatFlexCostAllocationPolicyDocument1 =
  typeof NatFlexCostAllocationPolicyDocument1.Type;

export const InstanceFlexCostAllocationPolicyDocument1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportingGranularity: Schema_Array(
        FlexCostAllocationReportingGranularity1,
      ).check(isMinLength(1), isMaxLength(1)),
      Dimensions: Schema_Array(FlexCostAllocationCostDimension1).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      CidrRangeSpecifications: optionalKey(
        FlexCostAllocationCidrRangeSpecifications1,
      ),
    }).annotate({ identifier: "InstanceFlexCostAllocationPolicyDocument" }),
  );

export type InstanceFlexCostAllocationPolicyDocument1 =
  typeof InstanceFlexCostAllocationPolicyDocument1.Type;

export const PcxFlexCostAllocationPolicyDocument1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportingGranularity: Schema_Array(
        FlexCostAllocationReportingGranularity1,
      ).check(isMinLength(1), isMaxLength(1)),
      Dimensions: Schema_Array(FlexCostAllocationCostDimension1).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      CidrRangeSpecifications: optionalKey(
        FlexCostAllocationCidrRangeSpecifications1,
      ),
    }).annotate({ identifier: "PcxFlexCostAllocationPolicyDocument" }),
  );

export type PcxFlexCostAllocationPolicyDocument1 =
  typeof PcxFlexCostAllocationPolicyDocument1.Type;

export const ResourceTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(ImageReferenceResourceType1),
    ResourceTypeOptions: optionalKey(Schema_Array(ResourceTypeOption)),
  })
    .annotate({ identifier: "ResourceTypeRequest" })
    .pipe(
      encodeKeys({
        ResourceTypeOptions: "ResourceTypeOption",
      }),
    ),
);

export type ResourceTypeRequest = typeof ResourceTypeRequest.Type;

export const CapacityManagerCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionCondition: optionalKey(DimensionCondition),
  }).annotate({ identifier: "CapacityManagerCondition" }),
);

export type CapacityManagerCondition = typeof CapacityManagerCondition.Type;

export const IntegrateServices = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AthenaIntegrations: optionalKey(
      Schema_Array(AthenaIntegration).check(isMinLength(1), isMaxLength(10)),
    ),
  })
    .annotate({ identifier: "IntegrateServices" })
    .pipe(
      encodeKeys({
        AthenaIntegrations: "AthenaIntegration",
      }),
    ),
);

export type IntegrateServices = typeof IntegrateServices.Type;

export const LoadPermissionModifications = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Add: optionalKey(Schema_Array(LoadPermissionRequest)),
      Remove: optionalKey(Schema_Array(LoadPermissionRequest)),
    }).annotate({ identifier: "LoadPermissionModifications" }),
);

export type LoadPermissionModifications =
  typeof LoadPermissionModifications.Type;

export const LaunchPermissionModifications = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Add: optionalKey(Schema_Array(LaunchPermission1)),
      Remove: optionalKey(Schema_Array(LaunchPermission1)),
    }).annotate({ identifier: "LaunchPermissionModifications" }),
);

export type LaunchPermissionModifications =
  typeof LaunchPermissionModifications.Type;

export const CreateVolumePermissionModifications =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Add: optionalKey(Schema_Array(CreateVolumePermission1)),
      Remove: optionalKey(Schema_Array(CreateVolumePermission1)),
    }).annotate({ identifier: "CreateVolumePermissionModifications" }),
  );

export type CreateVolumePermissionModifications =
  typeof CreateVolumePermissionModifications.Type;

export const ModifyVpnTunnelOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TunnelInsideCidr: optionalKey(Schema_String),
      TunnelInsideIpv6Cidr: optionalKey(Schema_String),
      PreSharedKey: optionalKey(Schema_String.annotate({ format: "password" })),
      Phase1LifetimeSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Phase2LifetimeSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      RekeyMarginTimeSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      RekeyFuzzPercentage: optionalKey(Schema_Number.check(Schema_isFinite())),
      ReplayWindowSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      DPDTimeoutSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      DPDTimeoutAction: optionalKey(Schema_String),
      Phase1EncryptionAlgorithms: optionalKey(
        Schema_Array(Phase1EncryptionAlgorithmsRequestListValue),
      ),
      Phase2EncryptionAlgorithms: optionalKey(
        Schema_Array(Phase2EncryptionAlgorithmsRequestListValue),
      ),
      Phase1IntegrityAlgorithms: optionalKey(
        Schema_Array(Phase1IntegrityAlgorithmsRequestListValue),
      ),
      Phase2IntegrityAlgorithms: optionalKey(
        Schema_Array(Phase2IntegrityAlgorithmsRequestListValue),
      ),
      Phase1DHGroupNumbers: optionalKey(
        Schema_Array(Phase1DHGroupNumbersRequestListValue),
      ),
      Phase2DHGroupNumbers: optionalKey(
        Schema_Array(Phase2DHGroupNumbersRequestListValue),
      ),
      IKEVersions: optionalKey(Schema_Array(IKEVersionsRequestListValue)),
      StartupAction: optionalKey(Schema_String),
      LogOptions: optionalKey(VpnTunnelLogOptionsSpecification),
      EnableTunnelLifecycleControl: optionalKey(Schema_Boolean),
      Phase1AdditionalKeyExchanges: optionalKey(
        Schema_Array(VpnAdditionalKeyExchangeRequest),
      ),
      Phase2AdditionalKeyExchanges: optionalKey(
        Schema_Array(VpnAdditionalKeyExchangeRequest),
      ),
    })
      .annotate({
        identifier: "ModifyVpnTunnelOptionsSpecification",
        format: "password",
      })
      .pipe(
        encodeKeys({
          Phase1EncryptionAlgorithms: "Phase1EncryptionAlgorithm",
          Phase2EncryptionAlgorithms: "Phase2EncryptionAlgorithm",
          Phase1IntegrityAlgorithms: "Phase1IntegrityAlgorithm",
          Phase2IntegrityAlgorithms: "Phase2IntegrityAlgorithm",
          Phase1DHGroupNumbers: "Phase1DHGroupNumber",
          Phase2DHGroupNumbers: "Phase2DHGroupNumber",
          IKEVersions: "IKEVersion",
          Phase1AdditionalKeyExchanges: "Phase1AdditionalKeyExchange",
          Phase2AdditionalKeyExchanges: "Phase2AdditionalKeyExchange",
        }),
      ),
  );

export type ModifyVpnTunnelOptionsSpecification =
  typeof ModifyVpnTunnelOptionsSpecification.Type;

export const VpnTunnelOptionsSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TunnelInsideCidr: optionalKey(Schema_String),
      TunnelInsideIpv6Cidr: optionalKey(Schema_String),
      PreSharedKey: optionalKey(Schema_String.annotate({ format: "password" })),
      Phase1LifetimeSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Phase2LifetimeSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      RekeyMarginTimeSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      RekeyFuzzPercentage: optionalKey(Schema_Number.check(Schema_isFinite())),
      ReplayWindowSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      DPDTimeoutSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      DPDTimeoutAction: optionalKey(Schema_String),
      Phase1EncryptionAlgorithms: optionalKey(
        Schema_Array(Phase1EncryptionAlgorithmsRequestListValue),
      ),
      Phase2EncryptionAlgorithms: optionalKey(
        Schema_Array(Phase2EncryptionAlgorithmsRequestListValue),
      ),
      Phase1IntegrityAlgorithms: optionalKey(
        Schema_Array(Phase1IntegrityAlgorithmsRequestListValue),
      ),
      Phase2IntegrityAlgorithms: optionalKey(
        Schema_Array(Phase2IntegrityAlgorithmsRequestListValue),
      ),
      Phase1DHGroupNumbers: optionalKey(
        Schema_Array(Phase1DHGroupNumbersRequestListValue),
      ),
      Phase2DHGroupNumbers: optionalKey(
        Schema_Array(Phase2DHGroupNumbersRequestListValue),
      ),
      IKEVersions: optionalKey(Schema_Array(IKEVersionsRequestListValue)),
      StartupAction: optionalKey(Schema_String),
      LogOptions: optionalKey(VpnTunnelLogOptionsSpecification),
      EnableTunnelLifecycleControl: optionalKey(Schema_Boolean),
      Phase1AdditionalKeyExchanges: optionalKey(
        Schema_Array(VpnAdditionalKeyExchangeRequest),
      ),
      Phase2AdditionalKeyExchanges: optionalKey(
        Schema_Array(VpnAdditionalKeyExchangeRequest),
      ),
    })
      .annotate({ identifier: "VpnTunnelOptionsSpecification" })
      .pipe(
        encodeKeys({
          Phase1EncryptionAlgorithms: "Phase1EncryptionAlgorithm",
          Phase2EncryptionAlgorithms: "Phase2EncryptionAlgorithm",
          Phase1IntegrityAlgorithms: "Phase1IntegrityAlgorithm",
          Phase2IntegrityAlgorithms: "Phase2IntegrityAlgorithm",
          Phase1DHGroupNumbers: "Phase1DHGroupNumber",
          Phase2DHGroupNumbers: "Phase2DHGroupNumber",
          IKEVersions: "IKEVersion",
          Phase1AdditionalKeyExchanges: "Phase1AdditionalKeyExchange",
          Phase2AdditionalKeyExchanges: "Phase2AdditionalKeyExchange",
        }),
      ),
);

export type VpnTunnelOptionsSpecification =
  typeof VpnTunnelOptionsSpecification.Type;

export const ImageCriterionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageProviders: optionalKey(Schema_Array(Schema_String)),
    MarketplaceProductCodes: optionalKey(Schema_Array(Schema_String)),
    ImageNames: optionalKey(
      Schema_Array(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    ),
    DeprecationTimeCondition: optionalKey(DeprecationTimeConditionRequest),
    CreationDateCondition: optionalKey(CreationDateConditionRequest),
    ImageWatermarks: optionalKey(Schema_Array(ImageWatermarkFilterRequest)),
    ScanResultCondition: optionalKey(ScanResultConditionRequest),
  })
    .annotate({ identifier: "ImageCriterionRequest" })
    .pipe(
      encodeKeys({
        ImageProviders: "ImageProvider",
        MarketplaceProductCodes: "MarketplaceProductCode",
        ImageNames: "ImageName",
        ImageWatermarks: "ImageWatermark",
      }),
    ),
);

export type ImageCriterionRequest = typeof ImageCriterionRequest.Type;

export const InstanceNetworkInterfaceSpecification1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociatePublicIpAddress: optionalKey(Schema_Boolean),
      DeleteOnTermination: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      Groups: optionalKey(Schema_Array(Schema_String)),
      Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6Addresses: optionalKey(Schema_Array(InstanceIpv6Address1)),
      NetworkInterfaceId: optionalKey(Schema_String),
      PrivateIpAddress: optionalKey(Schema_String),
      PrivateIpAddresses: optionalKey(
        Schema_Array(PrivateIpAddressSpecification1),
      ),
      SecondaryPrivateIpAddressCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SubnetId: optionalKey(Schema_String),
      AssociateCarrierIpAddress: optionalKey(Schema_Boolean),
      InterfaceType: optionalKey(Schema_String),
      NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv4Prefixes: optionalKey(Schema_Array(Ipv4PrefixSpecificationRequest1)),
      Ipv4PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6Prefixes: optionalKey(Schema_Array(Ipv6PrefixSpecificationRequest1)),
      Ipv6PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      PrimaryIpv6: optionalKey(Schema_Boolean),
      EnaSrdSpecification: optionalKey(EnaSrdSpecificationRequest1),
      ConnectionTrackingSpecification: optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    })
      .annotate({ identifier: "InstanceNetworkInterfaceSpecification" })
      .pipe(
        encodeKeys({
          Groups: "SecurityGroupId",
          Ipv4Prefixes: "Ipv4Prefix",
          Ipv6Prefixes: "Ipv6Prefix",
        }),
      ),
  );

export type InstanceNetworkInterfaceSpecification1 =
  typeof InstanceNetworkInterfaceSpecification1.Type;

export const LaunchTemplateInstanceNetworkInterfaceSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociateCarrierIpAddress: optionalKey(Schema_Boolean),
      AssociatePublicIpAddress: optionalKey(Schema_Boolean),
      DeleteOnTermination: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      Groups: optionalKey(Schema_Array(Schema_String)),
      InterfaceType: optionalKey(Schema_String),
      Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6Addresses: optionalKey(Schema_Array(InstanceIpv6AddressRequest)),
      NetworkInterfaceId: optionalKey(Schema_String),
      PrivateIpAddress: optionalKey(Schema_String),
      PrivateIpAddresses: optionalKey(
        Schema_Array(PrivateIpAddressSpecification1),
      ),
      SecondaryPrivateIpAddressCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SubnetId: optionalKey(Schema_String),
      NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv4Prefixes: optionalKey(Schema_Array(Ipv4PrefixSpecificationRequest1)),
      Ipv4PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6Prefixes: optionalKey(Schema_Array(Ipv6PrefixSpecificationRequest1)),
      Ipv6PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      PrimaryIpv6: optionalKey(Schema_Boolean),
      EnaSrdSpecification: optionalKey(EnaSrdSpecificationRequest1),
      ConnectionTrackingSpecification: optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    })
      .annotate({
        identifier:
          "LaunchTemplateInstanceNetworkInterfaceSpecificationRequest",
      })
      .pipe(
        encodeKeys({
          Groups: "SecurityGroupId",
          Ipv4Prefixes: "Ipv4Prefix",
          Ipv6Prefixes: "Ipv6Prefix",
        }),
      ),
  );

export type LaunchTemplateInstanceNetworkInterfaceSpecificationRequest =
  typeof LaunchTemplateInstanceNetworkInterfaceSpecificationRequest.Type;

export const ScheduledInstancesLaunchSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BlockDeviceMappings: optionalKey(
        Schema_Array(ScheduledInstancesBlockDeviceMapping),
      ),
      EbsOptimized: optionalKey(Schema_Boolean),
      IamInstanceProfile: optionalKey(ScheduledInstancesIamInstanceProfile),
      ImageId: Schema_String,
      InstanceType: optionalKey(Schema_String),
      KernelId: optionalKey(Schema_String),
      KeyName: optionalKey(Schema_String),
      Monitoring: optionalKey(ScheduledInstancesMonitoring),
      NetworkInterfaces: optionalKey(
        Schema_Array(ScheduledInstancesNetworkInterface),
      ),
      Placement: optionalKey(ScheduledInstancesPlacement),
      RamdiskId: optionalKey(Schema_String),
      SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
      SubnetId: optionalKey(Schema_String),
      UserData: optionalKey(Schema_String),
    })
      .annotate({
        identifier: "ScheduledInstancesLaunchSpecification",
        format: "password",
      })
      .pipe(
        encodeKeys({
          BlockDeviceMappings: "BlockDeviceMapping",
          NetworkInterfaces: "NetworkInterface",
          SecurityGroupIds: "SecurityGroupId",
        }),
      ),
  );

export type ScheduledInstancesLaunchSpecification =
  typeof ScheduledInstancesLaunchSpecification.Type;

export const BaselinePerformanceFactorsRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Cpu: optionalKey(CpuPerformanceFactorRequest1),
    }).annotate({ identifier: "BaselinePerformanceFactorsRequest" }),
  );

export type BaselinePerformanceFactorsRequest1 =
  typeof BaselinePerformanceFactorsRequest1.Type;

export const FleetSpotMaintenanceStrategiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityRebalance: optionalKey(FleetSpotCapacityRebalanceRequest),
    }).annotate({ identifier: "FleetSpotMaintenanceStrategiesRequest" }),
  );

export type FleetSpotMaintenanceStrategiesRequest =
  typeof FleetSpotMaintenanceStrategiesRequest.Type;

export const EbsBlockDevice1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeleteOnTermination: optionalKey(Schema_Boolean),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnapshotId: optionalKey(Schema_String),
    VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    VolumeType: optionalKey(VolumeType1),
    KmsKeyId: optionalKey(Schema_String),
    Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    OutpostArn: optionalKey(Schema_String),
    AvailabilityZone: optionalKey(Schema_String),
    MultiAvailabilityZoneConfiguration: optionalKey(
      MultiAvailabilityZoneVolumeConfiguration1,
    ),
    Encrypted: optionalKey(Schema_Boolean),
    VolumeInitializationRate: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    AvailabilityZoneId: optionalKey(Schema_String),
    EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
    VolumePlacement: optionalKey(VolumePlacement1),
  }).annotate({ identifier: "EbsBlockDevice" }),
);

export type EbsBlockDevice1 = typeof EbsBlockDevice1.Type;

export const SpotMaintenanceStrategies1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapacityRebalance: optionalKey(SpotCapacityRebalance1),
  }).annotate({ identifier: "SpotMaintenanceStrategies" }),
);

export type SpotMaintenanceStrategies1 = typeof SpotMaintenanceStrategies1.Type;

export const LoadBalancersConfig1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClassicLoadBalancersConfig: optionalKey(ClassicLoadBalancersConfig1),
    TargetGroupsConfig: optionalKey(TargetGroupsConfig1),
  }).annotate({ identifier: "LoadBalancersConfig" }),
);

export type LoadBalancersConfig1 = typeof LoadBalancersConfig1.Type;

export const BaselinePerformanceFactors1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Cpu: optionalKey(CpuPerformanceFactor1),
    }).annotate({ identifier: "BaselinePerformanceFactors" }),
);

export type BaselinePerformanceFactors1 =
  typeof BaselinePerformanceFactors1.Type;

export const AccessScopePathRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: optionalKey(PathStatementRequest),
    Destination: optionalKey(PathStatementRequest),
    ThroughResources: optionalKey(
      Schema_Array(ThroughResourcesStatementRequest),
    ),
  })
    .annotate({ identifier: "AccessScopePathRequest" })
    .pipe(
      encodeKeys({
        ThroughResources: "ThroughResource",
      }),
    ),
);

export type AccessScopePathRequest = typeof AccessScopePathRequest.Type;

export const LaunchTemplateBlockDeviceMappingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeviceName: optionalKey(Schema_String),
      VirtualName: optionalKey(Schema_String),
      Ebs: optionalKey(LaunchTemplateEbsBlockDeviceRequest),
      NoDevice: optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchTemplateBlockDeviceMappingRequest" }),
  );

export type LaunchTemplateBlockDeviceMappingRequest =
  typeof LaunchTemplateBlockDeviceMappingRequest.Type;

export const FleetBlockDeviceMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeviceName: optionalKey(Schema_String),
      VirtualName: optionalKey(Schema_String),
      Ebs: optionalKey(FleetEbsBlockDeviceRequest),
      NoDevice: optionalKey(Schema_String),
    }).annotate({ identifier: "FleetBlockDeviceMappingRequest" }),
);

export type FleetBlockDeviceMappingRequest =
  typeof FleetBlockDeviceMappingRequest.Type;

export const VpnConnectionOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableAcceleration: optionalKey(Schema_Boolean),
      TunnelInsideIpVersion: optionalKey(TunnelInsideIpVersion1),
      TunnelOptions: optionalKey(Schema_Array(VpnTunnelOptionsSpecification)),
      LocalIpv4NetworkCidr: optionalKey(Schema_String),
      RemoteIpv4NetworkCidr: optionalKey(Schema_String),
      LocalIpv6NetworkCidr: optionalKey(Schema_String),
      RemoteIpv6NetworkCidr: optionalKey(Schema_String),
      OutsideIpAddressType: optionalKey(Schema_String),
      TransportTransitGatewayAttachmentId: optionalKey(Schema_String),
      TunnelBandwidth: optionalKey(VpnTunnelBandwidth1),
      StaticRoutesOnly: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "VpnConnectionOptionsSpecification" }),
  );

export type VpnConnectionOptionsSpecification =
  typeof VpnConnectionOptionsSpecification.Type;

export const InstanceRequirementsRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VCpuCount: VCpuCountRangeRequest1,
      MemoryMiB: MemoryMiBRequest1,
      CpuManufacturers: optionalKey(Schema_Array(CpuManufacturer1)),
      MemoryGiBPerVCpu: optionalKey(MemoryGiBPerVCpuRequest1),
      ExcludedInstanceTypes: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(30),
            schemaPattern_8,
          ),
        ).check(isMinLength(0), isMaxLength(400)),
      ),
      InstanceGenerations: optionalKey(Schema_Array(InstanceGeneration1)),
      SpotMaxPricePercentageOverLowestPrice: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      OnDemandMaxPricePercentageOverLowestPrice: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      BareMetal: optionalKey(BareMetal1),
      BurstablePerformance: optionalKey(BurstablePerformance1),
      RequireHibernateSupport: optionalKey(Schema_Boolean),
      NetworkInterfaceCount: optionalKey(NetworkInterfaceCountRequest1),
      LocalStorage: optionalKey(LocalStorage1),
      LocalStorageTypes: optionalKey(Schema_Array(LocalStorageType1)),
      TotalLocalStorageGB: optionalKey(TotalLocalStorageGBRequest1),
      BaselineEbsBandwidthMbps: optionalKey(BaselineEbsBandwidthMbpsRequest1),
      AcceleratorTypes: optionalKey(Schema_Array(AcceleratorType1)),
      AcceleratorCount: optionalKey(AcceleratorCountRequest1),
      AcceleratorManufacturers: optionalKey(
        Schema_Array(AcceleratorManufacturer1),
      ),
      AcceleratorNames: optionalKey(Schema_Array(AcceleratorName1)),
      AcceleratorTotalMemoryMiB: optionalKey(AcceleratorTotalMemoryMiBRequest1),
      NetworkBandwidthGbps: optionalKey(NetworkBandwidthGbpsRequest1),
      AllowedInstanceTypes: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(30),
            schemaPattern_8,
          ),
        ).check(isMinLength(0), isMaxLength(400)),
      ),
      MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      BaselinePerformanceFactors: optionalKey(
        BaselinePerformanceFactorsRequest1,
      ),
      RequireEncryptionInTransit: optionalKey(Schema_Boolean),
    })
      .annotate({ identifier: "InstanceRequirementsRequest" })
      .pipe(
        encodeKeys({
          CpuManufacturers: "CpuManufacturer",
          ExcludedInstanceTypes: "ExcludedInstanceType",
          InstanceGenerations: "InstanceGeneration",
          LocalStorageTypes: "LocalStorageType",
          AcceleratorTypes: "AcceleratorType",
          AcceleratorManufacturers: "AcceleratorManufacturer",
          AcceleratorNames: "AcceleratorName",
          AllowedInstanceTypes: "AllowedInstanceType",
        }),
      ),
);

export type InstanceRequirementsRequest1 =
  typeof InstanceRequirementsRequest1.Type;

export const SpotOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllocationStrategy: optionalKey(SpotAllocationStrategy1),
    MaintenanceStrategies: optionalKey(FleetSpotMaintenanceStrategiesRequest),
    InstanceInterruptionBehavior: optionalKey(
      SpotInstanceInterruptionBehavior1,
    ),
    InstancePoolsToUseCount: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    SingleInstanceType: optionalKey(Schema_Boolean),
    SingleAvailabilityZone: optionalKey(Schema_Boolean),
    MinTargetCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
    MaxTotalPrice: optionalKey(Schema_String),
  }).annotate({ identifier: "SpotOptionsRequest" }),
);

export type SpotOptionsRequest = typeof SpotOptionsRequest.Type;

export const BlockDeviceMapping1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ebs: optionalKey(EbsBlockDevice1),
    NoDevice: optionalKey(Schema_String),
    DeviceName: optionalKey(Schema_String),
    VirtualName: optionalKey(Schema_String),
  }).annotate({ identifier: "BlockDeviceMapping" }),
);

export type BlockDeviceMapping1 = typeof BlockDeviceMapping1.Type;

export const InstanceRequirements1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VCpuCount: optionalKey(VCpuCountRange1),
    MemoryMiB: optionalKey(MemoryMiB1),
    CpuManufacturers: optionalKey(Schema_Array(CpuManufacturer1)),
    MemoryGiBPerVCpu: optionalKey(MemoryGiBPerVCpu1),
    ExcludedInstanceTypes: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(30),
          schemaPattern_8,
        ),
      ).check(isMinLength(0), isMaxLength(400)),
    ),
    InstanceGenerations: optionalKey(Schema_Array(InstanceGeneration1)),
    SpotMaxPricePercentageOverLowestPrice: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    BareMetal: optionalKey(BareMetal1),
    BurstablePerformance: optionalKey(BurstablePerformance1),
    RequireHibernateSupport: optionalKey(Schema_Boolean),
    NetworkInterfaceCount: optionalKey(NetworkInterfaceCount1),
    LocalStorage: optionalKey(LocalStorage1),
    LocalStorageTypes: optionalKey(Schema_Array(LocalStorageType1)),
    TotalLocalStorageGB: optionalKey(TotalLocalStorageGB1),
    BaselineEbsBandwidthMbps: optionalKey(BaselineEbsBandwidthMbps1),
    AcceleratorTypes: optionalKey(Schema_Array(AcceleratorType1)),
    AcceleratorCount: optionalKey(AcceleratorCount1),
    AcceleratorManufacturers: optionalKey(
      Schema_Array(AcceleratorManufacturer1),
    ),
    AcceleratorNames: optionalKey(Schema_Array(AcceleratorName1)),
    AcceleratorTotalMemoryMiB: optionalKey(AcceleratorTotalMemoryMiB1),
    NetworkBandwidthGbps: optionalKey(NetworkBandwidthGbps1),
    AllowedInstanceTypes: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(30),
          schemaPattern_8,
        ),
      ).check(isMinLength(0), isMaxLength(400)),
    ),
    MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    BaselinePerformanceFactors: optionalKey(BaselinePerformanceFactors1),
    RequireEncryptionInTransit: optionalKey(Schema_Boolean),
  })
    .annotate({ identifier: "InstanceRequirements" })
    .pipe(
      encodeKeys({
        CpuManufacturers: "CpuManufacturerSet",
        ExcludedInstanceTypes: "ExcludedInstanceTypeSet",
        InstanceGenerations: "InstanceGenerationSet",
        LocalStorageTypes: "LocalStorageTypeSet",
        AcceleratorTypes: "AcceleratorTypeSet",
        AcceleratorManufacturers: "AcceleratorManufacturerSet",
        AcceleratorNames: "AcceleratorNameSet",
        AllowedInstanceTypes: "AllowedInstanceTypeSet",
      }),
    ),
);

export type InstanceRequirements1 = typeof InstanceRequirements1.Type;

export const RequestLaunchTemplateData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KernelId: optionalKey(Schema_String),
    EbsOptimized: optionalKey(Schema_Boolean),
    IamInstanceProfile: optionalKey(
      LaunchTemplateIamInstanceProfileSpecificationRequest,
    ),
    BlockDeviceMappings: optionalKey(
      Schema_Array(LaunchTemplateBlockDeviceMappingRequest),
    ),
    NetworkInterfaces: optionalKey(
      Schema_Array(LaunchTemplateInstanceNetworkInterfaceSpecificationRequest),
    ),
    ImageId: optionalKey(Schema_String),
    InstanceType: optionalKey(InstanceType1),
    KeyName: optionalKey(Schema_String),
    Monitoring: optionalKey(LaunchTemplatesMonitoringRequest),
    Placement: optionalKey(LaunchTemplatePlacementRequest),
    RamDiskId: optionalKey(Schema_String),
    DisableApiTermination: optionalKey(Schema_Boolean),
    InstanceInitiatedShutdownBehavior: optionalKey(ShutdownBehavior1),
    UserData: optionalKey(Schema_String.annotate({ format: "password" })),
    TagSpecifications: optionalKey(
      Schema_Array(LaunchTemplateTagSpecificationRequest),
    ),
    ElasticGpuSpecifications: optionalKey(
      Schema_Array(ElasticGpuSpecification),
    ),
    ElasticInferenceAccelerators: optionalKey(
      Schema_Array(LaunchTemplateElasticInferenceAccelerator),
    ),
    SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    SecurityGroups: optionalKey(Schema_Array(Schema_String)),
    InstanceMarketOptions: optionalKey(
      LaunchTemplateInstanceMarketOptionsRequest,
    ),
    CreditSpecification: optionalKey(CreditSpecificationRequest),
    CpuOptions: optionalKey(LaunchTemplateCpuOptionsRequest),
    CapacityReservationSpecification: optionalKey(
      LaunchTemplateCapacityReservationSpecificationRequest,
    ),
    LicenseSpecifications: optionalKey(
      Schema_Array(LaunchTemplateLicenseConfigurationRequest),
    ),
    HibernationOptions: optionalKey(LaunchTemplateHibernationOptionsRequest),
    MetadataOptions: optionalKey(LaunchTemplateInstanceMetadataOptionsRequest),
    EnclaveOptions: optionalKey(LaunchTemplateEnclaveOptionsRequest),
    InstanceRequirements: optionalKey(InstanceRequirementsRequest1),
    PrivateDnsNameOptions: optionalKey(
      LaunchTemplatePrivateDnsNameOptionsRequest,
    ),
    MaintenanceOptions: optionalKey(
      LaunchTemplateInstanceMaintenanceOptionsRequest,
    ),
    DisableApiStop: optionalKey(Schema_Boolean),
    Operator: optionalKey(OperatorRequest),
    NetworkPerformanceOptions: optionalKey(
      LaunchTemplateNetworkPerformanceOptionsRequest,
    ),
    SecondaryInterfaces: optionalKey(
      Schema_Array(
        LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest,
      ),
    ),
  })
    .annotate({ identifier: "RequestLaunchTemplateData" })
    .pipe(
      encodeKeys({
        BlockDeviceMappings: "BlockDeviceMapping",
        NetworkInterfaces: "NetworkInterface",
        TagSpecifications: "TagSpecification",
        ElasticGpuSpecifications: "ElasticGpuSpecification",
        ElasticInferenceAccelerators: "ElasticInferenceAccelerator",
        SecurityGroupIds: "SecurityGroupId",
        SecurityGroups: "SecurityGroup",
        LicenseSpecifications: "LicenseSpecification",
        SecondaryInterfaces: "SecondaryInterface",
      }),
    ),
);

export type RequestLaunchTemplateData = typeof RequestLaunchTemplateData.Type;

export const InstanceRequirementsWithMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ArchitectureTypes: optionalKey(
        Schema_Array(ArchitectureType1).check(isMinLength(0), isMaxLength(3)),
      ),
      VirtualizationTypes: optionalKey(
        Schema_Array(VirtualizationType1).check(isMinLength(0), isMaxLength(2)),
      ),
      InstanceRequirements: optionalKey(InstanceRequirementsRequest1),
    })
      .annotate({ identifier: "InstanceRequirementsWithMetadataRequest" })
      .pipe(
        encodeKeys({
          ArchitectureTypes: "ArchitectureType",
          VirtualizationTypes: "VirtualizationType",
        }),
      ),
  );

export type InstanceRequirementsWithMetadataRequest =
  typeof InstanceRequirementsWithMetadataRequest.Type;

export const FleetLaunchTemplateOverridesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceType: optionalKey(InstanceType1),
      MaxPrice: optionalKey(Schema_String),
      SubnetId: optionalKey(Schema_String),
      AvailabilityZone: optionalKey(Schema_String),
      WeightedCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Placement: optionalKey(Placement1),
      KeyName: optionalKey(Schema_String),
      BlockDeviceMappings: optionalKey(
        Schema_Array(FleetBlockDeviceMappingRequest),
      ),
      IamInstanceProfile: optionalKey(
        FleetIamInstanceProfileSpecificationRequest,
      ),
      MetadataOptions: optionalKey(FleetInstanceMetadataOptionsRequest),
      InstanceRequirements: optionalKey(InstanceRequirementsRequest1),
      ImageId: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
    })
      .annotate({ identifier: "FleetLaunchTemplateOverridesRequest" })
      .pipe(
        encodeKeys({
          BlockDeviceMappings: "BlockDeviceMapping",
        }),
      ),
  );

export type FleetLaunchTemplateOverridesRequest =
  typeof FleetLaunchTemplateOverridesRequest.Type;

export const RequestSpotLaunchSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
      SecurityGroups: optionalKey(Schema_Array(Schema_String)),
      AddressingType: optionalKey(Schema_String),
      BlockDeviceMappings: optionalKey(Schema_Array(BlockDeviceMapping1)),
      EbsOptimized: optionalKey(Schema_Boolean),
      IamInstanceProfile: optionalKey(IamInstanceProfileSpecification1),
      ImageId: optionalKey(Schema_String),
      InstanceType: optionalKey(InstanceType1),
      KernelId: optionalKey(Schema_String),
      KeyName: optionalKey(Schema_String),
      Monitoring: optionalKey(RunInstancesMonitoringEnabled1),
      NetworkInterfaces: optionalKey(
        Schema_Array(InstanceNetworkInterfaceSpecification1),
      ),
      Placement: optionalKey(SpotPlacement1),
      RamdiskId: optionalKey(Schema_String),
      SubnetId: optionalKey(Schema_String),
      UserData: optionalKey(Schema_String.annotate({ format: "password" })),
    })
      .annotate({ identifier: "RequestSpotLaunchSpecification" })
      .pipe(
        encodeKeys({
          SecurityGroupIds: "SecurityGroupId",
          SecurityGroups: "SecurityGroup",
          BlockDeviceMappings: "BlockDeviceMapping",
          NetworkInterfaces: "NetworkInterface",
        }),
      ),
);

export type RequestSpotLaunchSpecification =
  typeof RequestSpotLaunchSpecification.Type;

export const LaunchTemplateOverrides1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceType: optionalKey(InstanceType1),
    SpotPrice: optionalKey(Schema_String),
    SubnetId: optionalKey(Schema_String),
    AvailabilityZone: optionalKey(Schema_String),
    WeightedCapacity: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InstanceRequirements: optionalKey(InstanceRequirements1),
    AvailabilityZoneId: optionalKey(Schema_String),
  }).annotate({ identifier: "LaunchTemplateOverrides" }),
);

export type LaunchTemplateOverrides1 = typeof LaunchTemplateOverrides1.Type;

export const SpotFleetLaunchSpecification1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddressingType: optionalKey(Schema_String),
      BlockDeviceMappings: optionalKey(Schema_Array(BlockDeviceMapping1)),
      EbsOptimized: optionalKey(Schema_Boolean),
      IamInstanceProfile: optionalKey(IamInstanceProfileSpecification1),
      ImageId: optionalKey(Schema_String),
      InstanceType: optionalKey(InstanceType1),
      KernelId: optionalKey(Schema_String),
      KeyName: optionalKey(Schema_String),
      Monitoring: optionalKey(SpotFleetMonitoring1),
      NetworkInterfaces: optionalKey(
        Schema_Array(InstanceNetworkInterfaceSpecification1),
      ),
      Placement: optionalKey(SpotPlacement1),
      RamdiskId: optionalKey(Schema_String),
      SpotPrice: optionalKey(Schema_String),
      SubnetId: optionalKey(Schema_String),
      UserData: optionalKey(Schema_String.annotate({ format: "password" })),
      WeightedCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TagSpecifications: optionalKey(Schema_Array(SpotFleetTagSpecification1)),
      InstanceRequirements: optionalKey(InstanceRequirements1),
      SecurityGroups: optionalKey(Schema_Array(GroupIdentifier1)),
    })
      .annotate({ identifier: "SpotFleetLaunchSpecification" })
      .pipe(
        encodeKeys({
          BlockDeviceMappings: "BlockDeviceMapping",
          NetworkInterfaces: "NetworkInterfaceSet",
          TagSpecifications: "TagSpecificationSet",
          SecurityGroups: "GroupSet",
        }),
      ),
);

export type SpotFleetLaunchSpecification1 =
  typeof SpotFleetLaunchSpecification1.Type;

export const FleetLaunchTemplateConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LaunchTemplateSpecification: optionalKey(
        FleetLaunchTemplateSpecificationRequest,
      ),
      Overrides: optionalKey(Schema_Array(FleetLaunchTemplateOverridesRequest)),
    }).annotate({ identifier: "FleetLaunchTemplateConfigRequest" }),
  );

export type FleetLaunchTemplateConfigRequest =
  typeof FleetLaunchTemplateConfigRequest.Type;

export const LaunchTemplateConfig1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LaunchTemplateSpecification: optionalKey(FleetLaunchTemplateSpecification1),
    Overrides: optionalKey(Schema_Array(LaunchTemplateOverrides1)),
  }).annotate({ identifier: "LaunchTemplateConfig" }),
);

export type LaunchTemplateConfig1 = typeof LaunchTemplateConfig1.Type;

export const SpotFleetRequestConfigData1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllocationStrategy: optionalKey(AllocationStrategy1),
      OnDemandAllocationStrategy: optionalKey(OnDemandAllocationStrategy1),
      SpotMaintenanceStrategies: optionalKey(SpotMaintenanceStrategies1),
      ClientToken: optionalKey(Schema_String),
      ExcessCapacityTerminationPolicy: optionalKey(
        ExcessCapacityTerminationPolicy1,
      ),
      FulfilledCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OnDemandFulfilledCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IamFleetRole: Schema_String,
      LaunchSpecifications: optionalKey(
        Schema_Array(SpotFleetLaunchSpecification1),
      ),
      LaunchTemplateConfigs: optionalKey(Schema_Array(LaunchTemplateConfig1)),
      SpotPrice: optionalKey(Schema_String),
      TargetCapacity: Schema_Number.check(Schema_isFinite()),
      OnDemandTargetCapacity: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      OnDemandMaxTotalPrice: optionalKey(Schema_String),
      SpotMaxTotalPrice: optionalKey(Schema_String),
      TerminateInstancesWithExpiration: optionalKey(Schema_Boolean),
      Type: optionalKey(FleetType1),
      ValidFrom: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ValidUntil: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ReplaceUnhealthyInstances: optionalKey(Schema_Boolean),
      InstanceInterruptionBehavior: optionalKey(InstanceInterruptionBehavior1),
      LoadBalancersConfig: optionalKey(LoadBalancersConfig1),
      InstancePoolsToUseCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Context: optionalKey(Schema_String),
      TargetCapacityUnitType: optionalKey(TargetCapacityUnitType1),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    })
      .annotate({ identifier: "SpotFleetRequestConfigData" })
      .pipe(
        encodeKeys({
          TagSpecifications: "TagSpecification",
        }),
      ),
);

export type SpotFleetRequestConfigData1 =
  typeof SpotFleetRequestConfigData1.Type;
