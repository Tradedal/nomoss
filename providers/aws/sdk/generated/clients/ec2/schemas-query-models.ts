// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import * as Schema from "effect/Schema";
import { encodeKeys } from "effect/Schema";
import {
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const TargetConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    OfferingId: Schema.String,
  }).annotate({ identifier: "TargetConfigurationRequest" }),
);

export type TargetConfigurationRequest = typeof TargetConfigurationRequest.Type;

export const DomainType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("vpc"), Schema.Literal("standard")]).annotate({
    identifier: "DomainType",
  }),
);

export type DomainType1 = typeof DomainType1.Type;

export const HostRecovery1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
    identifier: "HostRecovery",
  }),
);

export type HostRecovery1 = typeof HostRecovery1.Type;

export const HostMaintenance1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
    identifier: "HostMaintenance",
  }),
);

export type HostMaintenance1 = typeof HostMaintenance1.Type;

export const AutoPlacement1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
    identifier: "AutoPlacement",
  }),
);

export type AutoPlacement1 = typeof AutoPlacement1.Type;

export const CustomTagKeyValueRequestPair = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CustomTagKeyValueRequestPair" }),
);

export type CustomTagKeyValueRequestPair =
  typeof CustomTagKeyValueRequestPair.Type;

export const IamInstanceProfileSpecification1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IamInstanceProfileSpecification" }),
  );

export type IamInstanceProfileSpecification1 =
  typeof IamInstanceProfileSpecification1.Type;

export const ApplyCancellationCharges1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("commitment-wind-down").annotate({
    identifier: "ApplyCancellationCharges",
  }),
);

export type ApplyCancellationCharges1 = typeof ApplyCancellationCharges1.Type;

export const VolumeType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("standard"),
    Schema.Literal("io1"),
    Schema.Literal("io2"),
    Schema.Literal("gp2"),
    Schema.Literal("sc1"),
    Schema.Literal("st1"),
    Schema.Literal("gp3"),
  ]).annotate({ identifier: "VolumeType" }),
);

export type VolumeType1 = typeof VolumeType1.Type;

export const AggregationStatusEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "AggregationStatusEnum" }),
);

export type AggregationStatusEnum1 = typeof AggregationStatusEnum1.Type;

export const NetworkProtocolEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("http"), Schema.Literal("https")]).annotate({
    identifier: "NetworkProtocolEnum",
  }),
);

export type NetworkProtocolEnum1 = typeof NetworkProtocolEnum1.Type;

export const IpVersionEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "IpVersionEnum",
  }),
);

export type IpVersionEnum1 = typeof IpVersionEnum1.Type;

export const IpScopeEnum1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("private").annotate({ identifier: "IpScopeEnum" }),
);

export type IpScopeEnum1 = typeof IpScopeEnum1.Type;

export const Schedule1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("hourly").annotate({ identifier: "Schedule" }),
);

export type Schedule1 = typeof Schedule1.Type;

export const OutputFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("csv"), Schema.Literal("parquet")]).annotate({
    identifier: "OutputFormat",
  }),
);

export type OutputFormat1 = typeof OutputFormat1.Type;

export const CapacityReservationInstancePlatform1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("Linux/UNIX"),
      Schema.Literal("Red Hat Enterprise Linux"),
      Schema.Literal("SUSE Linux"),
      Schema.Literal("Windows"),
      Schema.Literal("Windows with SQL Server"),
      Schema.Literal("Windows with SQL Server Enterprise"),
      Schema.Literal("Windows with SQL Server Standard"),
      Schema.Literal("Windows with SQL Server Web"),
      Schema.Literal("Linux with SQL Server Standard"),
      Schema.Literal("Linux with SQL Server Web"),
      Schema.Literal("Linux with SQL Server Enterprise"),
      Schema.Literal("RHEL with SQL Server Standard"),
      Schema.Literal("RHEL with SQL Server Enterprise"),
      Schema.Literal("RHEL with SQL Server Web"),
      Schema.Literal("RHEL with HA"),
      Schema.Literal("RHEL with HA and SQL Server Standard"),
      Schema.Literal("RHEL with HA and SQL Server Enterprise"),
      Schema.Literal("Ubuntu Pro"),
    ]).annotate({ identifier: "CapacityReservationInstancePlatform" }),
  );

export type CapacityReservationInstancePlatform1 =
  typeof CapacityReservationInstancePlatform1.Type;

export const CapacityReservationTenancy1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("default"),
      Schema.Literal("dedicated"),
    ]).annotate({ identifier: "CapacityReservationTenancy" }),
);

export type CapacityReservationTenancy1 =
  typeof CapacityReservationTenancy1.Type;

export const EndDateType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unlimited"),
    Schema.Literal("limited"),
  ]).annotate({ identifier: "EndDateType" }),
);

export type EndDateType1 = typeof EndDateType1.Type;

export const InstanceMatchCriteria1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("open"), Schema.Literal("targeted")]).annotate({
    identifier: "InstanceMatchCriteria",
  }),
);

export type InstanceMatchCriteria1 = typeof InstanceMatchCriteria1.Type;

export const CapacityReservationDeliveryPreference1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("fixed"),
      Schema.Literal("incremental"),
    ]).annotate({ identifier: "CapacityReservationDeliveryPreference" }),
  );

export type CapacityReservationDeliveryPreference1 =
  typeof CapacityReservationDeliveryPreference1.Type;

export const FleetCapacityReservationTenancy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("default").annotate({
      identifier: "FleetCapacityReservationTenancy",
    }),
  );

export type FleetCapacityReservationTenancy1 =
  typeof FleetCapacityReservationTenancy1.Type;

export const FleetInstanceMatchCriteria1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("open").annotate({
      identifier: "FleetInstanceMatchCriteria",
    }),
);

export type FleetInstanceMatchCriteria1 =
  typeof FleetInstanceMatchCriteria1.Type;

export const ConnectionLogOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
    CloudwatchLogGroup: Schema.optionalKey(Schema.String),
    CloudwatchLogStream: Schema.optionalKey(Schema.String),
    IncludeAuthorizationPolicyContext: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "ConnectionLogOptions" }),
);

export type ConnectionLogOptions = typeof ConnectionLogOptions.Type;

export const TransportProtocol1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("tcp"), Schema.Literal("udp")]).annotate({
    identifier: "TransportProtocol",
  }),
);

export type TransportProtocol1 = typeof TransportProtocol1.Type;

export const SelfServicePortal = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "SelfServicePortal" }),
);

export type SelfServicePortal = typeof SelfServicePortal.Type;

export const ClientConnectOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
    LambdaFunctionArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ClientConnectOptions" }),
);

export type ClientConnectOptions = typeof ClientConnectOptions.Type;

export const ClientLoginBannerOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
    BannerText: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ClientLoginBannerOptions" }),
);

export type ClientLoginBannerOptions = typeof ClientLoginBannerOptions.Type;

export const ClientRouteEnforcementOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Enforced: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ClientRouteEnforcementOptions" }),
);

export type ClientRouteEnforcementOptions =
  typeof ClientRouteEnforcementOptions.Type;

export const EndpointIpAddressType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("ipv6"),
    Schema.Literal("dual-stack"),
  ]).annotate({ identifier: "EndpointIpAddressType" }),
);

export type EndpointIpAddressType1 = typeof EndpointIpAddressType1.Type;

export const TrafficIpAddressType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("ipv6"),
    Schema.Literal("dual-stack"),
  ]).annotate({ identifier: "TrafficIpAddressType" }),
);

export type TrafficIpAddressType1 = typeof TrafficIpAddressType1.Type;

export const TransitGatewayConfigurationInputStructure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayId: Schema.optionalKey(Schema.String),
      AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
      AvailabilityZoneIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Schema.Literal("ipsec.1").annotate({ identifier: "GatewayType" }),
);

export type GatewayType1 = typeof GatewayType1.Type;

export const NewDhcpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Values: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Union([
      Schema.Literal("no-termination"),
      Schema.Literal("termination"),
    ]).annotate({ identifier: "FleetExcessCapacityTerminationPolicy" }),
  );

export type FleetExcessCapacityTerminationPolicy1 =
  typeof FleetExcessCapacityTerminationPolicy1.Type;

export const FleetType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("request"),
    Schema.Literal("maintain"),
    Schema.Literal("instant"),
  ]).annotate({ identifier: "FleetType" }),
);

export type FleetType1 = typeof FleetType1.Type;

export const FlowLogsResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("VPC"),
    Schema.Literal("Subnet"),
    Schema.Literal("NetworkInterface"),
    Schema.Literal("TransitGateway"),
    Schema.Literal("TransitGatewayAttachment"),
    Schema.Literal("RegionalNatGateway"),
  ]).annotate({ identifier: "FlowLogsResourceType" }),
);

export type FlowLogsResourceType = typeof FlowLogsResourceType.Type;

export const TrafficType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCEPT"),
    Schema.Literal("REJECT"),
    Schema.Literal("ALL"),
  ]).annotate({ identifier: "TrafficType" }),
);

export type TrafficType1 = typeof TrafficType1.Type;

export const LogDestinationType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cloud-watch-logs"),
    Schema.Literal("s3"),
    Schema.Literal("kinesis-data-firehose"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType1 = typeof LogDestinationType1.Type;

export const StorageLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.optionalKey(Schema.String),
    Key: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "StorageLocation" }),
);

export type StorageLocation = typeof StorageLocation.Type;

export const SnapshotLocationEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("regional"), Schema.Literal("local")]).annotate({
    identifier: "SnapshotLocationEnum",
  }),
);

export type SnapshotLocationEnum = typeof SnapshotLocationEnum.Type;

export const BootModeOverrideValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("uefi").annotate({ identifier: "BootModeOverrideValues" }),
);

export type BootModeOverrideValues = typeof BootModeOverrideValues.Type;

export const IpAddressType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("ipv6"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType1 = typeof IpAddressType1.Type;

export const ExportEnvironment1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("citrix"),
    Schema.Literal("vmware"),
    Schema.Literal("microsoft"),
  ]).annotate({ identifier: "ExportEnvironment" }),
);

export type ExportEnvironment1 = typeof ExportEnvironment1.Type;

export const ZeroSizePreference1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("retain"), Schema.Literal("default")]).annotate({
    identifier: "ZeroSizePreference",
  }),
);

export type ZeroSizePreference1 = typeof ZeroSizePreference1.Type;

export const AddIpamOperatingRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AddIpamOperatingRegion" }),
);

export type AddIpamOperatingRegion = typeof AddIpamOperatingRegion.Type;

export const IpamTier1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("free"), Schema.Literal("advanced")]).annotate({
    identifier: "IpamTier",
  }),
);

export type IpamTier1 = typeof IpamTier1.Type;

export const IpamMeteredAccount1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipam-owner"),
    Schema.Literal("resource-owner"),
  ]).annotate({ identifier: "IpamMeteredAccount" }),
);

export type IpamMeteredAccount1 = typeof IpamMeteredAccount1.Type;

export const Rir1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ripe"),
    Schema.Literal("apnic"),
    Schema.Literal("arin"),
    Schema.Literal("lacnic"),
    Schema.Literal("nicbr"),
  ]).annotate({ identifier: "Rir" }),
);

export type Rir1 = typeof Rir1.Type;

export const AddressFamily1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "AddressFamily",
  }),
);

export type AddressFamily1 = typeof AddressFamily1.Type;

export const RequestIpamResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RequestIpamResourceTag" }),
);

export type RequestIpamResourceTag = typeof RequestIpamResourceTag.Type;

export const IpamPoolAwsService1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ec2"),
    Schema.Literal("global-services"),
  ]).annotate({ identifier: "IpamPoolAwsService" }),
);

export type IpamPoolAwsService1 = typeof IpamPoolAwsService1.Type;

export const IpamPoolPublicIpSource1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("amazon"), Schema.Literal("byoip")]).annotate({
    identifier: "IpamPoolPublicIpSource",
  }),
);

export type IpamPoolPublicIpSource1 = typeof IpamPoolPublicIpSource1.Type;

export const KeyType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("rsa"), Schema.Literal("ed25519")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType1 = typeof KeyType1.Type;

export const KeyFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("pem"), Schema.Literal("ppk")]).annotate({
    identifier: "KeyFormat",
  }),
);

export type KeyFormat = typeof KeyFormat.Type;

export const OperatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Principal: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OperatorRequest" }),
);

export type OperatorRequest = typeof OperatorRequest.Type;

export const LocalGatewayRouteTableMode1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("direct-vpc-routing"),
      Schema.Literal("coip"),
    ]).annotate({ identifier: "LocalGatewayRouteTableMode" }),
);

export type LocalGatewayRouteTableMode1 =
  typeof LocalGatewayRouteTableMode1.Type;

export const MacSystemIntegrityProtectionSettingStatus1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "MacSystemIntegrityProtectionSettingStatus" }),
  );

export type MacSystemIntegrityProtectionSettingStatus1 =
  typeof MacSystemIntegrityProtectionSettingStatus1.Type;

export const AddPrefixListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Cidr: Schema.String,
    Description: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AddPrefixListEntry" }),
);

export type AddPrefixListEntry = typeof AddPrefixListEntry.Type;

export const AvailabilityMode1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("zonal"), Schema.Literal("regional")]).annotate({
    identifier: "AvailabilityMode",
  }),
);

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

export const ConnectivityType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("private"), Schema.Literal("public")]).annotate({
    identifier: "ConnectivityType",
  }),
);

export type ConnectivityType1 = typeof ConnectivityType1.Type;

export const RuleAction1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("allow"), Schema.Literal("deny")]).annotate({
    identifier: "RuleAction",
  }),
);

export type RuleAction1 = typeof RuleAction1.Type;

export const IcmpTypeCode1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Code: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Type: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "IcmpTypeCode" }),
);

export type IcmpTypeCode1 = typeof IcmpTypeCode1.Type;

export const PortRange1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    From: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    To: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange1 = typeof PortRange1.Type;

export const Protocol1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("tcp"), Schema.Literal("udp")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol1 = typeof Protocol1.Type;

export const Ipv4PrefixSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv4Prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Ipv4PrefixSpecificationRequest" }),
);

export type Ipv4PrefixSpecificationRequest1 =
  typeof Ipv4PrefixSpecificationRequest1.Type;

export const Ipv6PrefixSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv6Prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Ipv6PrefixSpecificationRequest" }),
);

export type Ipv6PrefixSpecificationRequest1 =
  typeof Ipv6PrefixSpecificationRequest1.Type;

export const NetworkInterfaceCreationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("efa"),
      Schema.Literal("efa-only"),
      Schema.Literal("branch"),
      Schema.Literal("trunk"),
    ]).annotate({ identifier: "NetworkInterfaceCreationType" }),
);

export type NetworkInterfaceCreationType =
  typeof NetworkInterfaceCreationType.Type;

export const ConnectionTrackingSpecificationRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TcpEstablishedTimeout: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      UdpStreamTimeout: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      UdpTimeout: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "ConnectionTrackingSpecificationRequest" }),
  );

export type ConnectionTrackingSpecificationRequest1 =
  typeof ConnectionTrackingSpecificationRequest1.Type;

export const PrivateIpAddressSpecification1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Primary: Schema.optionalKey(Schema.Boolean),
      PrivateIpAddress: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PrivateIpAddressSpecification" }),
);

export type PrivateIpAddressSpecification1 =
  typeof PrivateIpAddressSpecification1.Type;

export const InstanceIpv6Address1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Ipv6Address: Schema.optionalKey(Schema.String),
    IsPrimaryIpv6: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "InstanceIpv6Address" }),
);

export type InstanceIpv6Address1 = typeof InstanceIpv6Address1.Type;

export const InterfacePermissionType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INSTANCE-ATTACH"),
    Schema.Literal("EIP-ASSOCIATE"),
  ]).annotate({ identifier: "InterfacePermissionType" }),
);

export type InterfacePermissionType1 = typeof InterfacePermissionType1.Type;

export const SpreadLevel1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("host"), Schema.Literal("rack")]).annotate({
    identifier: "SpreadLevel",
  }),
);

export type SpreadLevel1 = typeof SpreadLevel1.Type;

export const PlacementStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cluster"),
    Schema.Literal("spread"),
    Schema.Literal("partition"),
    Schema.Literal("precision-time"),
  ]).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy1 = typeof PlacementStrategy1.Type;

export const RouteServerPersistRoutesAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
      Schema.Literal("reset"),
    ]).annotate({ identifier: "RouteServerPersistRoutesAction" }),
);

export type RouteServerPersistRoutesAction =
  typeof RouteServerPersistRoutesAction.Type;

export const SecondaryNetworkType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("rdma").annotate({ identifier: "SecondaryNetworkType" }),
);

export type SecondaryNetworkType1 = typeof SecondaryNetworkType1.Type;

export const InstanceSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: Schema.String,
    ExcludeBootVolume: Schema.optionalKey(Schema.Boolean),
    ExcludeDataVolumeIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Schema.Literal("volume").annotate({ identifier: "CopyTagsFromSource" }),
);

export type CopyTagsFromSource = typeof CopyTagsFromSource.Type;

export const S3ObjectTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "S3ObjectTag" }),
);

export type S3ObjectTag = typeof S3ObjectTag.Type;

export const SubnetCidrReservationType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("prefix"), Schema.Literal("explicit")]).annotate(
    { identifier: "SubnetCidrReservationType" },
  ),
);

export type SubnetCidrReservationType1 = typeof SubnetCidrReservationType1.Type;

export const Tag1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag1 = typeof Tag1.Type;

export const TrafficDirection1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ingress"), Schema.Literal("egress")]).annotate({
    identifier: "TrafficDirection",
  }),
);

export type TrafficDirection1 = typeof TrafficDirection1.Type;

export const TrafficMirrorRuleAction1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("accept"), Schema.Literal("reject")]).annotate({
    identifier: "TrafficMirrorRuleAction",
  }),
);

export type TrafficMirrorRuleAction1 = typeof TrafficMirrorRuleAction1.Type;

export const TrafficMirrorPortRangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "TrafficMirrorPortRangeRequest" }),
);

export type TrafficMirrorPortRangeRequest =
  typeof TrafficMirrorPortRangeRequest.Type;

export const TransitGatewayConnectRequestBgpOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PeerAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "TransitGatewayConnectRequestBgpOptions" }),
  );

export type TransitGatewayConnectRequestBgpOptions =
  typeof TransitGatewayConnectRequestBgpOptions.Type;

export const TransitGatewayAttachmentResourceType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("vpc"),
      Schema.Literal("vpn"),
      Schema.Literal("vpn-concentrator"),
      Schema.Literal("direct-connect-gateway"),
      Schema.Literal("connect"),
      Schema.Literal("peering"),
      Schema.Literal("tgw-peering"),
      Schema.Literal("network-function"),
      Schema.Literal("client-vpn"),
    ]).annotate({ identifier: "TransitGatewayAttachmentResourceType" }),
  );

export type TransitGatewayAttachmentResourceType1 =
  typeof TransitGatewayAttachmentResourceType1.Type;

export const TransitGatewayMeteringPayerType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("source-attachment-owner"),
      Schema.Literal("destination-attachment-owner"),
      Schema.Literal("transit-gateway-owner"),
    ]).annotate({ identifier: "TransitGatewayMeteringPayerType" }),
  );

export type TransitGatewayMeteringPayerType1 =
  typeof TransitGatewayMeteringPayerType1.Type;

export const VerifiedAccessEndpointType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("load-balancer"),
      Schema.Literal("network-interface"),
      Schema.Literal("rds"),
      Schema.Literal("cidr"),
    ]).annotate({ identifier: "VerifiedAccessEndpointType" }),
);

export type VerifiedAccessEndpointType1 =
  typeof VerifiedAccessEndpointType1.Type;

export const VerifiedAccessEndpointAttachmentType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("vpc").annotate({
      identifier: "VerifiedAccessEndpointAttachmentType",
    }),
  );

export type VerifiedAccessEndpointAttachmentType1 =
  typeof VerifiedAccessEndpointAttachmentType1.Type;

export const VerifiedAccessSseSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CustomerManagedKeyEnabled: Schema.optionalKey(Schema.Boolean),
      KmsKeyArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "VerifiedAccessSseSpecificationRequest" }),
  );

export type VerifiedAccessSseSpecificationRequest =
  typeof VerifiedAccessSseSpecificationRequest.Type;

export const TrustProviderType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("user"), Schema.Literal("device")]).annotate({
    identifier: "TrustProviderType",
  }),
);

export type TrustProviderType1 = typeof TrustProviderType1.Type;

export const UserTrustProviderType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("iam-identity-center"),
    Schema.Literal("oidc"),
  ]).annotate({ identifier: "UserTrustProviderType" }),
);

export type UserTrustProviderType1 = typeof UserTrustProviderType1.Type;

export const DeviceTrustProviderType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("jamf"),
    Schema.Literal("crowdstrike"),
    Schema.Literal("jumpcloud"),
  ]).annotate({ identifier: "DeviceTrustProviderType" }),
);

export type DeviceTrustProviderType1 = typeof DeviceTrustProviderType1.Type;

export const CreateVerifiedAccessTrustProviderOidcOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Issuer: Schema.optionalKey(Schema.String),
      AuthorizationEndpoint: Schema.optionalKey(Schema.String),
      TokenEndpoint: Schema.optionalKey(Schema.String),
      UserInfoEndpoint: Schema.optionalKey(Schema.String),
      ClientId: Schema.optionalKey(Schema.String),
      ClientSecret: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Scope: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CreateVerifiedAccessTrustProviderOidcOptions" }),
  );

export type CreateVerifiedAccessTrustProviderOidcOptions =
  typeof CreateVerifiedAccessTrustProviderOidcOptions.Type;

export const CreateVerifiedAccessTrustProviderDeviceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TenantId: Schema.optionalKey(Schema.String),
      PublicSigningKeyUrl: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "CreateVerifiedAccessTrustProviderDeviceOptions",
    }),
  );

export type CreateVerifiedAccessTrustProviderDeviceOptions =
  typeof CreateVerifiedAccessTrustProviderDeviceOptions.Type;

export const CreateVerifiedAccessNativeApplicationOidcOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PublicSigningKeyEndpoint: Schema.optionalKey(Schema.String),
      Issuer: Schema.optionalKey(Schema.String),
      AuthorizationEndpoint: Schema.optionalKey(Schema.String),
      TokenEndpoint: Schema.optionalKey(Schema.String),
      UserInfoEndpoint: Schema.optionalKey(Schema.String),
      ClientId: Schema.optionalKey(Schema.String),
      ClientSecret: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Scope: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "CreateVerifiedAccessNativeApplicationOidcOptions",
    }),
  );

export type CreateVerifiedAccessNativeApplicationOidcOptions =
  typeof CreateVerifiedAccessNativeApplicationOidcOptions.Type;

export const Tenancy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("dedicated"),
    Schema.Literal("host"),
  ]).annotate({ identifier: "Tenancy" }),
);

export type Tenancy1 = typeof Tenancy1.Type;

export const InternetGatewayExclusionMode1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("allow-bidirectional"),
      Schema.Literal("allow-egress"),
    ]).annotate({ identifier: "InternetGatewayExclusionMode" }),
);

export type InternetGatewayExclusionMode1 =
  typeof InternetGatewayExclusionMode1.Type;

export const VpcEndpointType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Interface"),
    Schema.Literal("Gateway"),
    Schema.Literal("GatewayLoadBalancer"),
    Schema.Literal("Resource"),
    Schema.Literal("ServiceNetwork"),
    Schema.Literal("Tunnel"),
  ]).annotate({ identifier: "VpcEndpointType" }),
);

export type VpcEndpointType1 = typeof VpcEndpointType1.Type;

export const SubnetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetId: Schema.optionalKey(Schema.String),
    Ipv4: Schema.optionalKey(Schema.String),
    Ipv6: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SubnetConfiguration" }),
);

export type SubnetConfiguration = typeof SubnetConfiguration.Type;

export const VpnConcentratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ipsec.1").annotate({ identifier: "VpnConcentratorType" }),
);

export type VpnConcentratorType = typeof VpnConcentratorType.Type;

export const DeregisterInstanceTagAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IncludeAllTagsOfInstance: Schema.optionalKey(Schema.Boolean),
      InstanceTagKeys: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Schema.Union([
    Schema.Literal("supported-platforms"),
    Schema.Literal("default-vpc"),
  ]).annotate({ identifier: "AccountAttributeName" }),
);

export type AccountAttributeName = typeof AccountAttributeName.Type;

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

export const AddressAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("domain-name").annotate({
    identifier: "AddressAttributeName",
  }),
);

export type AddressAttributeName = typeof AddressAttributeName.Type;

export const CallerRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("odcr-owner"),
    Schema.Literal("unused-reservation-billing-owner"),
  ]).annotate({ identifier: "CallerRole" }),
);

export type CallerRole = typeof CallerRole.Type;

export const FleetEventType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("instance-change"),
    Schema.Literal("fleet-change"),
    Schema.Literal("service-error"),
  ]).annotate({ identifier: "FleetEventType" }),
);

export type FleetEventType1 = typeof FleetEventType1.Type;

export const FpgaImageAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("description"),
    Schema.Literal("name"),
    Schema.Literal("loadPermission"),
    Schema.Literal("productCodes"),
  ]).annotate({ identifier: "FpgaImageAttributeName" }),
);

export type FpgaImageAttributeName = typeof FpgaImageAttributeName.Type;

export const ImageAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("description"),
    Schema.Literal("kernel"),
    Schema.Literal("ramdisk"),
    Schema.Literal("launchPermission"),
    Schema.Literal("productCodes"),
    Schema.Literal("blockDeviceMapping"),
    Schema.Literal("sriovNetSupport"),
    Schema.Literal("bootMode"),
    Schema.Literal("tpmSupport"),
    Schema.Literal("uefiData"),
    Schema.Literal("lastLaunchedTime"),
    Schema.Literal("imdsSupport"),
    Schema.Literal("deregistrationProtection"),
  ]).annotate({ identifier: "ImageAttributeName" }),
);

export type ImageAttributeName = typeof ImageAttributeName.Type;

export const InstanceAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("instanceType"),
    Schema.Literal("kernel"),
    Schema.Literal("ramdisk"),
    Schema.Literal("userData"),
    Schema.Literal("disableApiTermination"),
    Schema.Literal("instanceInitiatedShutdownBehavior"),
    Schema.Literal("rootDeviceName"),
    Schema.Literal("blockDeviceMapping"),
    Schema.Literal("productCodes"),
    Schema.Literal("sourceDestCheck"),
    Schema.Literal("groupSet"),
    Schema.Literal("ebsOptimized"),
    Schema.Literal("sriovNetSupport"),
    Schema.Literal("enaSupport"),
    Schema.Literal("enclaveOptions"),
    Schema.Literal("disableApiStop"),
  ]).annotate({ identifier: "InstanceAttributeName" }),
);

export type InstanceAttributeName = typeof InstanceAttributeName.Type;

export const LocationType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("region"),
    Schema.Literal("availability-zone"),
    Schema.Literal("availability-zone-id"),
    Schema.Literal("outpost"),
  ]).annotate({ identifier: "LocationType" }),
);

export type LocationType1 = typeof LocationType1.Type;

export const InstanceType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("a1.medium"),
    Schema.Literal("a1.large"),
    Schema.Literal("a1.xlarge"),
    Schema.Literal("a1.2xlarge"),
    Schema.Literal("a1.4xlarge"),
    Schema.Literal("a1.metal"),
    Schema.Literal("c1.medium"),
    Schema.Literal("c1.xlarge"),
    Schema.Literal("c3.large"),
    Schema.Literal("c3.xlarge"),
    Schema.Literal("c3.2xlarge"),
    Schema.Literal("c3.4xlarge"),
    Schema.Literal("c3.8xlarge"),
    Schema.Literal("c4.large"),
    Schema.Literal("c4.xlarge"),
    Schema.Literal("c4.2xlarge"),
    Schema.Literal("c4.4xlarge"),
    Schema.Literal("c4.8xlarge"),
    Schema.Literal("c5.large"),
    Schema.Literal("c5.xlarge"),
    Schema.Literal("c5.2xlarge"),
    Schema.Literal("c5.4xlarge"),
    Schema.Literal("c5.9xlarge"),
    Schema.Literal("c5.12xlarge"),
    Schema.Literal("c5.18xlarge"),
    Schema.Literal("c5.24xlarge"),
    Schema.Literal("c5.metal"),
    Schema.Literal("c5a.large"),
    Schema.Literal("c5a.xlarge"),
    Schema.Literal("c5a.2xlarge"),
    Schema.Literal("c5a.4xlarge"),
    Schema.Literal("c5a.8xlarge"),
    Schema.Literal("c5a.12xlarge"),
    Schema.Literal("c5a.16xlarge"),
    Schema.Literal("c5a.24xlarge"),
    Schema.Literal("c5ad.large"),
    Schema.Literal("c5ad.xlarge"),
    Schema.Literal("c5ad.2xlarge"),
    Schema.Literal("c5ad.4xlarge"),
    Schema.Literal("c5ad.8xlarge"),
    Schema.Literal("c5ad.12xlarge"),
    Schema.Literal("c5ad.16xlarge"),
    Schema.Literal("c5ad.24xlarge"),
    Schema.Literal("c5d.large"),
    Schema.Literal("c5d.xlarge"),
    Schema.Literal("c5d.2xlarge"),
    Schema.Literal("c5d.4xlarge"),
    Schema.Literal("c5d.9xlarge"),
    Schema.Literal("c5d.12xlarge"),
    Schema.Literal("c5d.18xlarge"),
    Schema.Literal("c5d.24xlarge"),
    Schema.Literal("c5d.metal"),
    Schema.Literal("c5n.large"),
    Schema.Literal("c5n.xlarge"),
    Schema.Literal("c5n.2xlarge"),
    Schema.Literal("c5n.4xlarge"),
    Schema.Literal("c5n.9xlarge"),
    Schema.Literal("c5n.18xlarge"),
    Schema.Literal("c5n.metal"),
    Schema.Literal("c6g.medium"),
    Schema.Literal("c6g.large"),
    Schema.Literal("c6g.xlarge"),
    Schema.Literal("c6g.2xlarge"),
    Schema.Literal("c6g.4xlarge"),
    Schema.Literal("c6g.8xlarge"),
    Schema.Literal("c6g.12xlarge"),
    Schema.Literal("c6g.16xlarge"),
    Schema.Literal("c6g.metal"),
    Schema.Literal("c6gd.medium"),
    Schema.Literal("c6gd.large"),
    Schema.Literal("c6gd.xlarge"),
    Schema.Literal("c6gd.2xlarge"),
    Schema.Literal("c6gd.4xlarge"),
    Schema.Literal("c6gd.8xlarge"),
    Schema.Literal("c6gd.12xlarge"),
    Schema.Literal("c6gd.16xlarge"),
    Schema.Literal("c6gd.metal"),
    Schema.Literal("c6gn.medium"),
    Schema.Literal("c6gn.large"),
    Schema.Literal("c6gn.xlarge"),
    Schema.Literal("c6gn.2xlarge"),
    Schema.Literal("c6gn.4xlarge"),
    Schema.Literal("c6gn.8xlarge"),
    Schema.Literal("c6gn.12xlarge"),
    Schema.Literal("c6gn.16xlarge"),
    Schema.Literal("c6i.large"),
    Schema.Literal("c6i.xlarge"),
    Schema.Literal("c6i.2xlarge"),
    Schema.Literal("c6i.4xlarge"),
    Schema.Literal("c6i.8xlarge"),
    Schema.Literal("c6i.12xlarge"),
    Schema.Literal("c6i.16xlarge"),
    Schema.Literal("c6i.24xlarge"),
    Schema.Literal("c6i.32xlarge"),
    Schema.Literal("c6i.metal"),
    Schema.Literal("cc1.4xlarge"),
    Schema.Literal("cc2.8xlarge"),
    Schema.Literal("cg1.4xlarge"),
    Schema.Literal("cr1.8xlarge"),
    Schema.Literal("d2.xlarge"),
    Schema.Literal("d2.2xlarge"),
    Schema.Literal("d2.4xlarge"),
    Schema.Literal("d2.8xlarge"),
    Schema.Literal("d3.xlarge"),
    Schema.Literal("d3.2xlarge"),
    Schema.Literal("d3.4xlarge"),
    Schema.Literal("d3.8xlarge"),
    Schema.Literal("d3en.xlarge"),
    Schema.Literal("d3en.2xlarge"),
    Schema.Literal("d3en.4xlarge"),
    Schema.Literal("d3en.6xlarge"),
    Schema.Literal("d3en.8xlarge"),
    Schema.Literal("d3en.12xlarge"),
    Schema.Literal("dl1.24xlarge"),
    Schema.Literal("f1.2xlarge"),
    Schema.Literal("f1.4xlarge"),
    Schema.Literal("f1.16xlarge"),
    Schema.Literal("g2.2xlarge"),
    Schema.Literal("g2.8xlarge"),
    Schema.Literal("g3.4xlarge"),
    Schema.Literal("g3.8xlarge"),
    Schema.Literal("g3.16xlarge"),
    Schema.Literal("g3s.xlarge"),
    Schema.Literal("g4ad.xlarge"),
    Schema.Literal("g4ad.2xlarge"),
    Schema.Literal("g4ad.4xlarge"),
    Schema.Literal("g4ad.8xlarge"),
    Schema.Literal("g4ad.16xlarge"),
    Schema.Literal("g4dn.xlarge"),
    Schema.Literal("g4dn.2xlarge"),
    Schema.Literal("g4dn.4xlarge"),
    Schema.Literal("g4dn.8xlarge"),
    Schema.Literal("g4dn.12xlarge"),
    Schema.Literal("g4dn.16xlarge"),
    Schema.Literal("g4dn.metal"),
    Schema.Literal("g5.xlarge"),
    Schema.Literal("g5.2xlarge"),
    Schema.Literal("g5.4xlarge"),
    Schema.Literal("g5.8xlarge"),
    Schema.Literal("g5.12xlarge"),
    Schema.Literal("g5.16xlarge"),
    Schema.Literal("g5.24xlarge"),
    Schema.Literal("g5.48xlarge"),
    Schema.Literal("g5g.xlarge"),
    Schema.Literal("g5g.2xlarge"),
    Schema.Literal("g5g.4xlarge"),
    Schema.Literal("g5g.8xlarge"),
    Schema.Literal("g5g.16xlarge"),
    Schema.Literal("g5g.metal"),
    Schema.Literal("hi1.4xlarge"),
    Schema.Literal("hpc6a.48xlarge"),
    Schema.Literal("hs1.8xlarge"),
    Schema.Literal("h1.2xlarge"),
    Schema.Literal("h1.4xlarge"),
    Schema.Literal("h1.8xlarge"),
    Schema.Literal("h1.16xlarge"),
    Schema.Literal("i2.xlarge"),
    Schema.Literal("i2.2xlarge"),
    Schema.Literal("i2.4xlarge"),
    Schema.Literal("i2.8xlarge"),
    Schema.Literal("i3.large"),
    Schema.Literal("i3.xlarge"),
    Schema.Literal("i3.2xlarge"),
    Schema.Literal("i3.4xlarge"),
    Schema.Literal("i3.8xlarge"),
    Schema.Literal("i3.16xlarge"),
    Schema.Literal("i3.metal"),
    Schema.Literal("i3en.large"),
    Schema.Literal("i3en.xlarge"),
    Schema.Literal("i3en.2xlarge"),
    Schema.Literal("i3en.3xlarge"),
    Schema.Literal("i3en.6xlarge"),
    Schema.Literal("i3en.12xlarge"),
    Schema.Literal("i3en.24xlarge"),
    Schema.Literal("i3en.metal"),
    Schema.Literal("im4gn.large"),
    Schema.Literal("im4gn.xlarge"),
    Schema.Literal("im4gn.2xlarge"),
    Schema.Literal("im4gn.4xlarge"),
    Schema.Literal("im4gn.8xlarge"),
    Schema.Literal("im4gn.16xlarge"),
    Schema.Literal("inf1.xlarge"),
    Schema.Literal("inf1.2xlarge"),
    Schema.Literal("inf1.6xlarge"),
    Schema.Literal("inf1.24xlarge"),
    Schema.Literal("is4gen.medium"),
    Schema.Literal("is4gen.large"),
    Schema.Literal("is4gen.xlarge"),
    Schema.Literal("is4gen.2xlarge"),
    Schema.Literal("is4gen.4xlarge"),
    Schema.Literal("is4gen.8xlarge"),
    Schema.Literal("m1.small"),
    Schema.Literal("m1.medium"),
    Schema.Literal("m1.large"),
    Schema.Literal("m1.xlarge"),
    Schema.Literal("m2.xlarge"),
    Schema.Literal("m2.2xlarge"),
    Schema.Literal("m2.4xlarge"),
    Schema.Literal("m3.medium"),
    Schema.Literal("m3.large"),
    Schema.Literal("m3.xlarge"),
    Schema.Literal("m3.2xlarge"),
    Schema.Literal("m4.large"),
    Schema.Literal("m4.xlarge"),
    Schema.Literal("m4.2xlarge"),
    Schema.Literal("m4.4xlarge"),
    Schema.Literal("m4.10xlarge"),
    Schema.Literal("m4.16xlarge"),
    Schema.Literal("m5.large"),
    Schema.Literal("m5.xlarge"),
    Schema.Literal("m5.2xlarge"),
    Schema.Literal("m5.4xlarge"),
    Schema.Literal("m5.8xlarge"),
    Schema.Literal("m5.12xlarge"),
    Schema.Literal("m5.16xlarge"),
    Schema.Literal("m5.24xlarge"),
    Schema.Literal("m5.metal"),
    Schema.Literal("m5a.large"),
    Schema.Literal("m5a.xlarge"),
    Schema.Literal("m5a.2xlarge"),
    Schema.Literal("m5a.4xlarge"),
    Schema.Literal("m5a.8xlarge"),
    Schema.Literal("m5a.12xlarge"),
    Schema.Literal("m5a.16xlarge"),
    Schema.Literal("m5a.24xlarge"),
    Schema.Literal("m5ad.large"),
    Schema.Literal("m5ad.xlarge"),
    Schema.Literal("m5ad.2xlarge"),
    Schema.Literal("m5ad.4xlarge"),
    Schema.Literal("m5ad.8xlarge"),
    Schema.Literal("m5ad.12xlarge"),
    Schema.Literal("m5ad.16xlarge"),
    Schema.Literal("m5ad.24xlarge"),
    Schema.Literal("m5d.large"),
    Schema.Literal("m5d.xlarge"),
    Schema.Literal("m5d.2xlarge"),
    Schema.Literal("m5d.4xlarge"),
    Schema.Literal("m5d.8xlarge"),
    Schema.Literal("m5d.12xlarge"),
    Schema.Literal("m5d.16xlarge"),
    Schema.Literal("m5d.24xlarge"),
    Schema.Literal("m5d.metal"),
    Schema.Literal("m5dn.large"),
    Schema.Literal("m5dn.xlarge"),
    Schema.Literal("m5dn.2xlarge"),
    Schema.Literal("m5dn.4xlarge"),
    Schema.Literal("m5dn.8xlarge"),
    Schema.Literal("m5dn.12xlarge"),
    Schema.Literal("m5dn.16xlarge"),
    Schema.Literal("m5dn.24xlarge"),
    Schema.Literal("m5dn.metal"),
    Schema.Literal("m5n.large"),
    Schema.Literal("m5n.xlarge"),
    Schema.Literal("m5n.2xlarge"),
    Schema.Literal("m5n.4xlarge"),
    Schema.Literal("m5n.8xlarge"),
    Schema.Literal("m5n.12xlarge"),
    Schema.Literal("m5n.16xlarge"),
    Schema.Literal("m5n.24xlarge"),
    Schema.Literal("m5n.metal"),
    Schema.Literal("m5zn.large"),
    Schema.Literal("m5zn.xlarge"),
    Schema.Literal("m5zn.2xlarge"),
    Schema.Literal("m5zn.3xlarge"),
    Schema.Literal("m5zn.6xlarge"),
    Schema.Literal("m5zn.12xlarge"),
    Schema.Literal("m5zn.metal"),
    Schema.Literal("m6a.large"),
    Schema.Literal("m6a.xlarge"),
    Schema.Literal("m6a.2xlarge"),
    Schema.Literal("m6a.4xlarge"),
    Schema.Literal("m6a.8xlarge"),
    Schema.Literal("m6a.12xlarge"),
    Schema.Literal("m6a.16xlarge"),
    Schema.Literal("m6a.24xlarge"),
    Schema.Literal("m6a.32xlarge"),
    Schema.Literal("m6a.48xlarge"),
    Schema.Literal("m6g.metal"),
    Schema.Literal("m6g.medium"),
    Schema.Literal("m6g.large"),
    Schema.Literal("m6g.xlarge"),
    Schema.Literal("m6g.2xlarge"),
    Schema.Literal("m6g.4xlarge"),
    Schema.Literal("m6g.8xlarge"),
    Schema.Literal("m6g.12xlarge"),
    Schema.Literal("m6g.16xlarge"),
    Schema.Literal("m6gd.metal"),
    Schema.Literal("m6gd.medium"),
    Schema.Literal("m6gd.large"),
    Schema.Literal("m6gd.xlarge"),
    Schema.Literal("m6gd.2xlarge"),
    Schema.Literal("m6gd.4xlarge"),
    Schema.Literal("m6gd.8xlarge"),
    Schema.Literal("m6gd.12xlarge"),
    Schema.Literal("m6gd.16xlarge"),
    Schema.Literal("m6i.large"),
    Schema.Literal("m6i.xlarge"),
    Schema.Literal("m6i.2xlarge"),
    Schema.Literal("m6i.4xlarge"),
    Schema.Literal("m6i.8xlarge"),
    Schema.Literal("m6i.12xlarge"),
    Schema.Literal("m6i.16xlarge"),
    Schema.Literal("m6i.24xlarge"),
    Schema.Literal("m6i.32xlarge"),
    Schema.Literal("m6i.metal"),
    Schema.Literal("mac1.metal"),
    Schema.Literal("p2.xlarge"),
    Schema.Literal("p2.8xlarge"),
    Schema.Literal("p2.16xlarge"),
    Schema.Literal("p3.2xlarge"),
    Schema.Literal("p3.8xlarge"),
    Schema.Literal("p3.16xlarge"),
    Schema.Literal("p3dn.24xlarge"),
    Schema.Literal("p4d.24xlarge"),
    Schema.Literal("r3.large"),
    Schema.Literal("r3.xlarge"),
    Schema.Literal("r3.2xlarge"),
    Schema.Literal("r3.4xlarge"),
    Schema.Literal("r3.8xlarge"),
    Schema.Literal("r4.large"),
    Schema.Literal("r4.xlarge"),
    Schema.Literal("r4.2xlarge"),
    Schema.Literal("r4.4xlarge"),
    Schema.Literal("r4.8xlarge"),
    Schema.Literal("r4.16xlarge"),
    Schema.Literal("r5.large"),
    Schema.Literal("r5.xlarge"),
    Schema.Literal("r5.2xlarge"),
    Schema.Literal("r5.4xlarge"),
    Schema.Literal("r5.8xlarge"),
    Schema.Literal("r5.12xlarge"),
    Schema.Literal("r5.16xlarge"),
    Schema.Literal("r5.24xlarge"),
    Schema.Literal("r5.metal"),
    Schema.Literal("r5a.large"),
    Schema.Literal("r5a.xlarge"),
    Schema.Literal("r5a.2xlarge"),
    Schema.Literal("r5a.4xlarge"),
    Schema.Literal("r5a.8xlarge"),
    Schema.Literal("r5a.12xlarge"),
    Schema.Literal("r5a.16xlarge"),
    Schema.Literal("r5a.24xlarge"),
    Schema.Literal("r5ad.large"),
    Schema.Literal("r5ad.xlarge"),
    Schema.Literal("r5ad.2xlarge"),
    Schema.Literal("r5ad.4xlarge"),
    Schema.Literal("r5ad.8xlarge"),
    Schema.Literal("r5ad.12xlarge"),
    Schema.Literal("r5ad.16xlarge"),
    Schema.Literal("r5ad.24xlarge"),
    Schema.Literal("r5b.large"),
    Schema.Literal("r5b.xlarge"),
    Schema.Literal("r5b.2xlarge"),
    Schema.Literal("r5b.4xlarge"),
    Schema.Literal("r5b.8xlarge"),
    Schema.Literal("r5b.12xlarge"),
    Schema.Literal("r5b.16xlarge"),
    Schema.Literal("r5b.24xlarge"),
    Schema.Literal("r5b.metal"),
    Schema.Literal("r5d.large"),
    Schema.Literal("r5d.xlarge"),
    Schema.Literal("r5d.2xlarge"),
    Schema.Literal("r5d.4xlarge"),
    Schema.Literal("r5d.8xlarge"),
    Schema.Literal("r5d.12xlarge"),
    Schema.Literal("r5d.16xlarge"),
    Schema.Literal("r5d.24xlarge"),
    Schema.Literal("r5d.metal"),
    Schema.Literal("r5dn.large"),
    Schema.Literal("r5dn.xlarge"),
    Schema.Literal("r5dn.2xlarge"),
    Schema.Literal("r5dn.4xlarge"),
    Schema.Literal("r5dn.8xlarge"),
    Schema.Literal("r5dn.12xlarge"),
    Schema.Literal("r5dn.16xlarge"),
    Schema.Literal("r5dn.24xlarge"),
    Schema.Literal("r5dn.metal"),
    Schema.Literal("r5n.large"),
    Schema.Literal("r5n.xlarge"),
    Schema.Literal("r5n.2xlarge"),
    Schema.Literal("r5n.4xlarge"),
    Schema.Literal("r5n.8xlarge"),
    Schema.Literal("r5n.12xlarge"),
    Schema.Literal("r5n.16xlarge"),
    Schema.Literal("r5n.24xlarge"),
    Schema.Literal("r5n.metal"),
    Schema.Literal("r6g.medium"),
    Schema.Literal("r6g.large"),
    Schema.Literal("r6g.xlarge"),
    Schema.Literal("r6g.2xlarge"),
    Schema.Literal("r6g.4xlarge"),
    Schema.Literal("r6g.8xlarge"),
    Schema.Literal("r6g.12xlarge"),
    Schema.Literal("r6g.16xlarge"),
    Schema.Literal("r6g.metal"),
    Schema.Literal("r6gd.medium"),
    Schema.Literal("r6gd.large"),
    Schema.Literal("r6gd.xlarge"),
    Schema.Literal("r6gd.2xlarge"),
    Schema.Literal("r6gd.4xlarge"),
    Schema.Literal("r6gd.8xlarge"),
    Schema.Literal("r6gd.12xlarge"),
    Schema.Literal("r6gd.16xlarge"),
    Schema.Literal("r6gd.metal"),
    Schema.Literal("r6i.large"),
    Schema.Literal("r6i.xlarge"),
    Schema.Literal("r6i.2xlarge"),
    Schema.Literal("r6i.4xlarge"),
    Schema.Literal("r6i.8xlarge"),
    Schema.Literal("r6i.12xlarge"),
    Schema.Literal("r6i.16xlarge"),
    Schema.Literal("r6i.24xlarge"),
    Schema.Literal("r6i.32xlarge"),
    Schema.Literal("r6i.metal"),
    Schema.Literal("t1.micro"),
    Schema.Literal("t2.nano"),
    Schema.Literal("t2.micro"),
    Schema.Literal("t2.small"),
    Schema.Literal("t2.medium"),
    Schema.Literal("t2.large"),
    Schema.Literal("t2.xlarge"),
    Schema.Literal("t2.2xlarge"),
    Schema.Literal("t3.nano"),
    Schema.Literal("t3.micro"),
    Schema.Literal("t3.small"),
    Schema.Literal("t3.medium"),
    Schema.Literal("t3.large"),
    Schema.Literal("t3.xlarge"),
    Schema.Literal("t3.2xlarge"),
    Schema.Literal("t3a.nano"),
    Schema.Literal("t3a.micro"),
    Schema.Literal("t3a.small"),
    Schema.Literal("t3a.medium"),
    Schema.Literal("t3a.large"),
    Schema.Literal("t3a.xlarge"),
    Schema.Literal("t3a.2xlarge"),
    Schema.Literal("t4g.nano"),
    Schema.Literal("t4g.micro"),
    Schema.Literal("t4g.small"),
    Schema.Literal("t4g.medium"),
    Schema.Literal("t4g.large"),
    Schema.Literal("t4g.xlarge"),
    Schema.Literal("t4g.2xlarge"),
    Schema.Literal("u-6tb1.56xlarge"),
    Schema.Literal("u-6tb1.112xlarge"),
    Schema.Literal("u-9tb1.112xlarge"),
    Schema.Literal("u-12tb1.112xlarge"),
    Schema.Literal("u-6tb1.metal"),
    Schema.Literal("u-9tb1.metal"),
    Schema.Literal("u-12tb1.metal"),
    Schema.Literal("u-18tb1.metal"),
    Schema.Literal("u-24tb1.metal"),
    Schema.Literal("vt1.3xlarge"),
    Schema.Literal("vt1.6xlarge"),
    Schema.Literal("vt1.24xlarge"),
    Schema.Literal("x1.16xlarge"),
    Schema.Literal("x1.32xlarge"),
    Schema.Literal("x1e.xlarge"),
    Schema.Literal("x1e.2xlarge"),
    Schema.Literal("x1e.4xlarge"),
    Schema.Literal("x1e.8xlarge"),
    Schema.Literal("x1e.16xlarge"),
    Schema.Literal("x1e.32xlarge"),
    Schema.Literal("x2iezn.2xlarge"),
    Schema.Literal("x2iezn.4xlarge"),
    Schema.Literal("x2iezn.6xlarge"),
    Schema.Literal("x2iezn.8xlarge"),
    Schema.Literal("x2iezn.12xlarge"),
    Schema.Literal("x2iezn.metal"),
    Schema.Literal("x2gd.medium"),
    Schema.Literal("x2gd.large"),
    Schema.Literal("x2gd.xlarge"),
    Schema.Literal("x2gd.2xlarge"),
    Schema.Literal("x2gd.4xlarge"),
    Schema.Literal("x2gd.8xlarge"),
    Schema.Literal("x2gd.12xlarge"),
    Schema.Literal("x2gd.16xlarge"),
    Schema.Literal("x2gd.metal"),
    Schema.Literal("z1d.large"),
    Schema.Literal("z1d.xlarge"),
    Schema.Literal("z1d.2xlarge"),
    Schema.Literal("z1d.3xlarge"),
    Schema.Literal("z1d.6xlarge"),
    Schema.Literal("z1d.12xlarge"),
    Schema.Literal("z1d.metal"),
    Schema.Literal("x2idn.16xlarge"),
    Schema.Literal("x2idn.24xlarge"),
    Schema.Literal("x2idn.32xlarge"),
    Schema.Literal("x2iedn.xlarge"),
    Schema.Literal("x2iedn.2xlarge"),
    Schema.Literal("x2iedn.4xlarge"),
    Schema.Literal("x2iedn.8xlarge"),
    Schema.Literal("x2iedn.16xlarge"),
    Schema.Literal("x2iedn.24xlarge"),
    Schema.Literal("x2iedn.32xlarge"),
    Schema.Literal("c6a.large"),
    Schema.Literal("c6a.xlarge"),
    Schema.Literal("c6a.2xlarge"),
    Schema.Literal("c6a.4xlarge"),
    Schema.Literal("c6a.8xlarge"),
    Schema.Literal("c6a.12xlarge"),
    Schema.Literal("c6a.16xlarge"),
    Schema.Literal("c6a.24xlarge"),
    Schema.Literal("c6a.32xlarge"),
    Schema.Literal("c6a.48xlarge"),
    Schema.Literal("c6a.metal"),
    Schema.Literal("m6a.metal"),
    Schema.Literal("i4i.large"),
    Schema.Literal("i4i.xlarge"),
    Schema.Literal("i4i.2xlarge"),
    Schema.Literal("i4i.4xlarge"),
    Schema.Literal("i4i.8xlarge"),
    Schema.Literal("i4i.16xlarge"),
    Schema.Literal("i4i.32xlarge"),
    Schema.Literal("i4i.metal"),
    Schema.Literal("x2idn.metal"),
    Schema.Literal("x2iedn.metal"),
    Schema.Literal("c7g.medium"),
    Schema.Literal("c7g.large"),
    Schema.Literal("c7g.xlarge"),
    Schema.Literal("c7g.2xlarge"),
    Schema.Literal("c7g.4xlarge"),
    Schema.Literal("c7g.8xlarge"),
    Schema.Literal("c7g.12xlarge"),
    Schema.Literal("c7g.16xlarge"),
    Schema.Literal("mac2.metal"),
    Schema.Literal("c6id.large"),
    Schema.Literal("c6id.xlarge"),
    Schema.Literal("c6id.2xlarge"),
    Schema.Literal("c6id.4xlarge"),
    Schema.Literal("c6id.8xlarge"),
    Schema.Literal("c6id.12xlarge"),
    Schema.Literal("c6id.16xlarge"),
    Schema.Literal("c6id.24xlarge"),
    Schema.Literal("c6id.32xlarge"),
    Schema.Literal("c6id.metal"),
    Schema.Literal("m6id.large"),
    Schema.Literal("m6id.xlarge"),
    Schema.Literal("m6id.2xlarge"),
    Schema.Literal("m6id.4xlarge"),
    Schema.Literal("m6id.8xlarge"),
    Schema.Literal("m6id.12xlarge"),
    Schema.Literal("m6id.16xlarge"),
    Schema.Literal("m6id.24xlarge"),
    Schema.Literal("m6id.32xlarge"),
    Schema.Literal("m6id.metal"),
    Schema.Literal("r6id.large"),
    Schema.Literal("r6id.xlarge"),
    Schema.Literal("r6id.2xlarge"),
    Schema.Literal("r6id.4xlarge"),
    Schema.Literal("r6id.8xlarge"),
    Schema.Literal("r6id.12xlarge"),
    Schema.Literal("r6id.16xlarge"),
    Schema.Literal("r6id.24xlarge"),
    Schema.Literal("r6id.32xlarge"),
    Schema.Literal("r6id.metal"),
    Schema.Literal("r6a.large"),
    Schema.Literal("r6a.xlarge"),
    Schema.Literal("r6a.2xlarge"),
    Schema.Literal("r6a.4xlarge"),
    Schema.Literal("r6a.8xlarge"),
    Schema.Literal("r6a.12xlarge"),
    Schema.Literal("r6a.16xlarge"),
    Schema.Literal("r6a.24xlarge"),
    Schema.Literal("r6a.32xlarge"),
    Schema.Literal("r6a.48xlarge"),
    Schema.Literal("r6a.metal"),
    Schema.Literal("p4de.24xlarge"),
    Schema.Literal("u-3tb1.56xlarge"),
    Schema.Literal("u-18tb1.112xlarge"),
    Schema.Literal("u-24tb1.112xlarge"),
    Schema.Literal("trn1.2xlarge"),
    Schema.Literal("trn1.32xlarge"),
    Schema.Literal("hpc6id.32xlarge"),
    Schema.Literal("c6in.large"),
    Schema.Literal("c6in.xlarge"),
    Schema.Literal("c6in.2xlarge"),
    Schema.Literal("c6in.4xlarge"),
    Schema.Literal("c6in.8xlarge"),
    Schema.Literal("c6in.12xlarge"),
    Schema.Literal("c6in.16xlarge"),
    Schema.Literal("c6in.24xlarge"),
    Schema.Literal("c6in.32xlarge"),
    Schema.Literal("m6in.large"),
    Schema.Literal("m6in.xlarge"),
    Schema.Literal("m6in.2xlarge"),
    Schema.Literal("m6in.4xlarge"),
    Schema.Literal("m6in.8xlarge"),
    Schema.Literal("m6in.12xlarge"),
    Schema.Literal("m6in.16xlarge"),
    Schema.Literal("m6in.24xlarge"),
    Schema.Literal("m6in.32xlarge"),
    Schema.Literal("m6idn.large"),
    Schema.Literal("m6idn.xlarge"),
    Schema.Literal("m6idn.2xlarge"),
    Schema.Literal("m6idn.4xlarge"),
    Schema.Literal("m6idn.8xlarge"),
    Schema.Literal("m6idn.12xlarge"),
    Schema.Literal("m6idn.16xlarge"),
    Schema.Literal("m6idn.24xlarge"),
    Schema.Literal("m6idn.32xlarge"),
    Schema.Literal("r6in.large"),
    Schema.Literal("r6in.xlarge"),
    Schema.Literal("r6in.2xlarge"),
    Schema.Literal("r6in.4xlarge"),
    Schema.Literal("r6in.8xlarge"),
    Schema.Literal("r6in.12xlarge"),
    Schema.Literal("r6in.16xlarge"),
    Schema.Literal("r6in.24xlarge"),
    Schema.Literal("r6in.32xlarge"),
    Schema.Literal("r6idn.large"),
    Schema.Literal("r6idn.xlarge"),
    Schema.Literal("r6idn.2xlarge"),
    Schema.Literal("r6idn.4xlarge"),
    Schema.Literal("r6idn.8xlarge"),
    Schema.Literal("r6idn.12xlarge"),
    Schema.Literal("r6idn.16xlarge"),
    Schema.Literal("r6idn.24xlarge"),
    Schema.Literal("r6idn.32xlarge"),
    Schema.Literal("c7g.metal"),
    Schema.Literal("m7g.medium"),
    Schema.Literal("m7g.large"),
    Schema.Literal("m7g.xlarge"),
    Schema.Literal("m7g.2xlarge"),
    Schema.Literal("m7g.4xlarge"),
    Schema.Literal("m7g.8xlarge"),
    Schema.Literal("m7g.12xlarge"),
    Schema.Literal("m7g.16xlarge"),
    Schema.Literal("m7g.metal"),
    Schema.Literal("r7g.medium"),
    Schema.Literal("r7g.large"),
    Schema.Literal("r7g.xlarge"),
    Schema.Literal("r7g.2xlarge"),
    Schema.Literal("r7g.4xlarge"),
    Schema.Literal("r7g.8xlarge"),
    Schema.Literal("r7g.12xlarge"),
    Schema.Literal("r7g.16xlarge"),
    Schema.Literal("r7g.metal"),
    Schema.Literal("c6in.metal"),
    Schema.Literal("m6in.metal"),
    Schema.Literal("m6idn.metal"),
    Schema.Literal("r6in.metal"),
    Schema.Literal("r6idn.metal"),
    Schema.Literal("inf2.xlarge"),
    Schema.Literal("inf2.8xlarge"),
    Schema.Literal("inf2.24xlarge"),
    Schema.Literal("inf2.48xlarge"),
    Schema.Literal("trn1n.32xlarge"),
    Schema.Literal("i4g.large"),
    Schema.Literal("i4g.xlarge"),
    Schema.Literal("i4g.2xlarge"),
    Schema.Literal("i4g.4xlarge"),
    Schema.Literal("i4g.8xlarge"),
    Schema.Literal("i4g.16xlarge"),
    Schema.Literal("hpc7g.4xlarge"),
    Schema.Literal("hpc7g.8xlarge"),
    Schema.Literal("hpc7g.16xlarge"),
    Schema.Literal("c7gn.medium"),
    Schema.Literal("c7gn.large"),
    Schema.Literal("c7gn.xlarge"),
    Schema.Literal("c7gn.2xlarge"),
    Schema.Literal("c7gn.4xlarge"),
    Schema.Literal("c7gn.8xlarge"),
    Schema.Literal("c7gn.12xlarge"),
    Schema.Literal("c7gn.16xlarge"),
    Schema.Literal("p5.48xlarge"),
    Schema.Literal("m7i.large"),
    Schema.Literal("m7i.xlarge"),
    Schema.Literal("m7i.2xlarge"),
    Schema.Literal("m7i.4xlarge"),
    Schema.Literal("m7i.8xlarge"),
    Schema.Literal("m7i.12xlarge"),
    Schema.Literal("m7i.16xlarge"),
    Schema.Literal("m7i.24xlarge"),
    Schema.Literal("m7i.48xlarge"),
    Schema.Literal("m7i-flex.large"),
    Schema.Literal("m7i-flex.xlarge"),
    Schema.Literal("m7i-flex.2xlarge"),
    Schema.Literal("m7i-flex.4xlarge"),
    Schema.Literal("m7i-flex.8xlarge"),
    Schema.Literal("m7a.medium"),
    Schema.Literal("m7a.large"),
    Schema.Literal("m7a.xlarge"),
    Schema.Literal("m7a.2xlarge"),
    Schema.Literal("m7a.4xlarge"),
    Schema.Literal("m7a.8xlarge"),
    Schema.Literal("m7a.12xlarge"),
    Schema.Literal("m7a.16xlarge"),
    Schema.Literal("m7a.24xlarge"),
    Schema.Literal("m7a.32xlarge"),
    Schema.Literal("m7a.48xlarge"),
    Schema.Literal("m7a.metal-48xl"),
    Schema.Literal("hpc7a.12xlarge"),
    Schema.Literal("hpc7a.24xlarge"),
    Schema.Literal("hpc7a.48xlarge"),
    Schema.Literal("hpc7a.96xlarge"),
    Schema.Literal("c7gd.medium"),
    Schema.Literal("c7gd.large"),
    Schema.Literal("c7gd.xlarge"),
    Schema.Literal("c7gd.2xlarge"),
    Schema.Literal("c7gd.4xlarge"),
    Schema.Literal("c7gd.8xlarge"),
    Schema.Literal("c7gd.12xlarge"),
    Schema.Literal("c7gd.16xlarge"),
    Schema.Literal("m7gd.medium"),
    Schema.Literal("m7gd.large"),
    Schema.Literal("m7gd.xlarge"),
    Schema.Literal("m7gd.2xlarge"),
    Schema.Literal("m7gd.4xlarge"),
    Schema.Literal("m7gd.8xlarge"),
    Schema.Literal("m7gd.12xlarge"),
    Schema.Literal("m7gd.16xlarge"),
    Schema.Literal("r7gd.medium"),
    Schema.Literal("r7gd.large"),
    Schema.Literal("r7gd.xlarge"),
    Schema.Literal("r7gd.2xlarge"),
    Schema.Literal("r7gd.4xlarge"),
    Schema.Literal("r7gd.8xlarge"),
    Schema.Literal("r7gd.12xlarge"),
    Schema.Literal("r7gd.16xlarge"),
    Schema.Literal("r7a.medium"),
    Schema.Literal("r7a.large"),
    Schema.Literal("r7a.xlarge"),
    Schema.Literal("r7a.2xlarge"),
    Schema.Literal("r7a.4xlarge"),
    Schema.Literal("r7a.8xlarge"),
    Schema.Literal("r7a.12xlarge"),
    Schema.Literal("r7a.16xlarge"),
    Schema.Literal("r7a.24xlarge"),
    Schema.Literal("r7a.32xlarge"),
    Schema.Literal("r7a.48xlarge"),
    Schema.Literal("c7i.large"),
    Schema.Literal("c7i.xlarge"),
    Schema.Literal("c7i.2xlarge"),
    Schema.Literal("c7i.4xlarge"),
    Schema.Literal("c7i.8xlarge"),
    Schema.Literal("c7i.12xlarge"),
    Schema.Literal("c7i.16xlarge"),
    Schema.Literal("c7i.24xlarge"),
    Schema.Literal("c7i.48xlarge"),
    Schema.Literal("mac2-m2pro.metal"),
    Schema.Literal("r7iz.large"),
    Schema.Literal("r7iz.xlarge"),
    Schema.Literal("r7iz.2xlarge"),
    Schema.Literal("r7iz.4xlarge"),
    Schema.Literal("r7iz.8xlarge"),
    Schema.Literal("r7iz.12xlarge"),
    Schema.Literal("r7iz.16xlarge"),
    Schema.Literal("r7iz.32xlarge"),
    Schema.Literal("c7a.medium"),
    Schema.Literal("c7a.large"),
    Schema.Literal("c7a.xlarge"),
    Schema.Literal("c7a.2xlarge"),
    Schema.Literal("c7a.4xlarge"),
    Schema.Literal("c7a.8xlarge"),
    Schema.Literal("c7a.12xlarge"),
    Schema.Literal("c7a.16xlarge"),
    Schema.Literal("c7a.24xlarge"),
    Schema.Literal("c7a.32xlarge"),
    Schema.Literal("c7a.48xlarge"),
    Schema.Literal("c7a.metal-48xl"),
    Schema.Literal("r7a.metal-48xl"),
    Schema.Literal("r7i.large"),
    Schema.Literal("r7i.xlarge"),
    Schema.Literal("r7i.2xlarge"),
    Schema.Literal("r7i.4xlarge"),
    Schema.Literal("r7i.8xlarge"),
    Schema.Literal("r7i.12xlarge"),
    Schema.Literal("r7i.16xlarge"),
    Schema.Literal("r7i.24xlarge"),
    Schema.Literal("r7i.48xlarge"),
    Schema.Literal("dl2q.24xlarge"),
    Schema.Literal("mac2-m2.metal"),
    Schema.Literal("i4i.12xlarge"),
    Schema.Literal("i4i.24xlarge"),
    Schema.Literal("c7i.metal-24xl"),
    Schema.Literal("c7i.metal-48xl"),
    Schema.Literal("m7i.metal-24xl"),
    Schema.Literal("m7i.metal-48xl"),
    Schema.Literal("r7i.metal-24xl"),
    Schema.Literal("r7i.metal-48xl"),
    Schema.Literal("r7iz.metal-16xl"),
    Schema.Literal("r7iz.metal-32xl"),
    Schema.Literal("c7gd.metal"),
    Schema.Literal("m7gd.metal"),
    Schema.Literal("r7gd.metal"),
    Schema.Literal("g6.xlarge"),
    Schema.Literal("g6.2xlarge"),
    Schema.Literal("g6.4xlarge"),
    Schema.Literal("g6.8xlarge"),
    Schema.Literal("g6.12xlarge"),
    Schema.Literal("g6.16xlarge"),
    Schema.Literal("g6.24xlarge"),
    Schema.Literal("g6.48xlarge"),
    Schema.Literal("gr6.4xlarge"),
    Schema.Literal("gr6.8xlarge"),
    Schema.Literal("c7i-flex.large"),
    Schema.Literal("c7i-flex.xlarge"),
    Schema.Literal("c7i-flex.2xlarge"),
    Schema.Literal("c7i-flex.4xlarge"),
    Schema.Literal("c7i-flex.8xlarge"),
    Schema.Literal("u7i-12tb.224xlarge"),
    Schema.Literal("u7in-16tb.224xlarge"),
    Schema.Literal("u7in-24tb.224xlarge"),
    Schema.Literal("u7in-32tb.224xlarge"),
    Schema.Literal("u7ib-12tb.224xlarge"),
    Schema.Literal("c7gn.metal"),
    Schema.Literal("r8g.medium"),
    Schema.Literal("r8g.large"),
    Schema.Literal("r8g.xlarge"),
    Schema.Literal("r8g.2xlarge"),
    Schema.Literal("r8g.4xlarge"),
    Schema.Literal("r8g.8xlarge"),
    Schema.Literal("r8g.12xlarge"),
    Schema.Literal("r8g.16xlarge"),
    Schema.Literal("r8g.24xlarge"),
    Schema.Literal("r8g.48xlarge"),
    Schema.Literal("r8g.metal-24xl"),
    Schema.Literal("r8g.metal-48xl"),
    Schema.Literal("mac2-m1ultra.metal"),
    Schema.Literal("g6e.xlarge"),
    Schema.Literal("g6e.2xlarge"),
    Schema.Literal("g6e.4xlarge"),
    Schema.Literal("g6e.8xlarge"),
    Schema.Literal("g6e.12xlarge"),
    Schema.Literal("g6e.16xlarge"),
    Schema.Literal("g6e.24xlarge"),
    Schema.Literal("g6e.48xlarge"),
    Schema.Literal("c8g.medium"),
    Schema.Literal("c8g.large"),
    Schema.Literal("c8g.xlarge"),
    Schema.Literal("c8g.2xlarge"),
    Schema.Literal("c8g.4xlarge"),
    Schema.Literal("c8g.8xlarge"),
    Schema.Literal("c8g.12xlarge"),
    Schema.Literal("c8g.16xlarge"),
    Schema.Literal("c8g.24xlarge"),
    Schema.Literal("c8g.48xlarge"),
    Schema.Literal("c8g.metal-24xl"),
    Schema.Literal("c8g.metal-48xl"),
    Schema.Literal("m8g.medium"),
    Schema.Literal("m8g.large"),
    Schema.Literal("m8g.xlarge"),
    Schema.Literal("m8g.2xlarge"),
    Schema.Literal("m8g.4xlarge"),
    Schema.Literal("m8g.8xlarge"),
    Schema.Literal("m8g.12xlarge"),
    Schema.Literal("m8g.16xlarge"),
    Schema.Literal("m8g.24xlarge"),
    Schema.Literal("m8g.48xlarge"),
    Schema.Literal("m8g.metal-24xl"),
    Schema.Literal("m8g.metal-48xl"),
    Schema.Literal("x8g.medium"),
    Schema.Literal("x8g.large"),
    Schema.Literal("x8g.xlarge"),
    Schema.Literal("x8g.2xlarge"),
    Schema.Literal("x8g.4xlarge"),
    Schema.Literal("x8g.8xlarge"),
    Schema.Literal("x8g.12xlarge"),
    Schema.Literal("x8g.16xlarge"),
    Schema.Literal("x8g.24xlarge"),
    Schema.Literal("x8g.48xlarge"),
    Schema.Literal("x8g.metal-24xl"),
    Schema.Literal("x8g.metal-48xl"),
    Schema.Literal("i7ie.large"),
    Schema.Literal("i7ie.xlarge"),
    Schema.Literal("i7ie.2xlarge"),
    Schema.Literal("i7ie.3xlarge"),
    Schema.Literal("i7ie.6xlarge"),
    Schema.Literal("i7ie.12xlarge"),
    Schema.Literal("i7ie.18xlarge"),
    Schema.Literal("i7ie.24xlarge"),
    Schema.Literal("i7ie.48xlarge"),
    Schema.Literal("i8g.large"),
    Schema.Literal("i8g.xlarge"),
    Schema.Literal("i8g.2xlarge"),
    Schema.Literal("i8g.4xlarge"),
    Schema.Literal("i8g.8xlarge"),
    Schema.Literal("i8g.12xlarge"),
    Schema.Literal("i8g.16xlarge"),
    Schema.Literal("i8g.24xlarge"),
    Schema.Literal("i8g.metal-24xl"),
    Schema.Literal("u7i-6tb.112xlarge"),
    Schema.Literal("u7i-8tb.112xlarge"),
    Schema.Literal("u7inh-32tb.480xlarge"),
    Schema.Literal("p5e.48xlarge"),
    Schema.Literal("p5en.48xlarge"),
    Schema.Literal("f2.12xlarge"),
    Schema.Literal("f2.48xlarge"),
    Schema.Literal("trn2.48xlarge"),
    Schema.Literal("c7i-flex.12xlarge"),
    Schema.Literal("c7i-flex.16xlarge"),
    Schema.Literal("m7i-flex.12xlarge"),
    Schema.Literal("m7i-flex.16xlarge"),
    Schema.Literal("i7ie.metal-24xl"),
    Schema.Literal("i7ie.metal-48xl"),
    Schema.Literal("i8g.48xlarge"),
    Schema.Literal("c8gd.medium"),
    Schema.Literal("c8gd.large"),
    Schema.Literal("c8gd.xlarge"),
    Schema.Literal("c8gd.2xlarge"),
    Schema.Literal("c8gd.4xlarge"),
    Schema.Literal("c8gd.8xlarge"),
    Schema.Literal("c8gd.12xlarge"),
    Schema.Literal("c8gd.16xlarge"),
    Schema.Literal("c8gd.24xlarge"),
    Schema.Literal("c8gd.48xlarge"),
    Schema.Literal("c8gd.metal-24xl"),
    Schema.Literal("c8gd.metal-48xl"),
    Schema.Literal("i7i.large"),
    Schema.Literal("i7i.xlarge"),
    Schema.Literal("i7i.2xlarge"),
    Schema.Literal("i7i.4xlarge"),
    Schema.Literal("i7i.8xlarge"),
    Schema.Literal("i7i.12xlarge"),
    Schema.Literal("i7i.16xlarge"),
    Schema.Literal("i7i.24xlarge"),
    Schema.Literal("i7i.48xlarge"),
    Schema.Literal("i7i.metal-24xl"),
    Schema.Literal("i7i.metal-48xl"),
    Schema.Literal("p6-b200.48xlarge"),
    Schema.Literal("m8gd.medium"),
    Schema.Literal("m8gd.large"),
    Schema.Literal("m8gd.xlarge"),
    Schema.Literal("m8gd.2xlarge"),
    Schema.Literal("m8gd.4xlarge"),
    Schema.Literal("m8gd.8xlarge"),
    Schema.Literal("m8gd.12xlarge"),
    Schema.Literal("m8gd.16xlarge"),
    Schema.Literal("m8gd.24xlarge"),
    Schema.Literal("m8gd.48xlarge"),
    Schema.Literal("m8gd.metal-24xl"),
    Schema.Literal("m8gd.metal-48xl"),
    Schema.Literal("r8gd.medium"),
    Schema.Literal("r8gd.large"),
    Schema.Literal("r8gd.xlarge"),
    Schema.Literal("r8gd.2xlarge"),
    Schema.Literal("r8gd.4xlarge"),
    Schema.Literal("r8gd.8xlarge"),
    Schema.Literal("r8gd.12xlarge"),
    Schema.Literal("r8gd.16xlarge"),
    Schema.Literal("r8gd.24xlarge"),
    Schema.Literal("r8gd.48xlarge"),
    Schema.Literal("r8gd.metal-24xl"),
    Schema.Literal("r8gd.metal-48xl"),
    Schema.Literal("c8gn.medium"),
    Schema.Literal("c8gn.large"),
    Schema.Literal("c8gn.xlarge"),
    Schema.Literal("c8gn.2xlarge"),
    Schema.Literal("c8gn.4xlarge"),
    Schema.Literal("c8gn.8xlarge"),
    Schema.Literal("c8gn.12xlarge"),
    Schema.Literal("c8gn.16xlarge"),
    Schema.Literal("c8gn.24xlarge"),
    Schema.Literal("c8gn.48xlarge"),
    Schema.Literal("c8gn.metal-24xl"),
    Schema.Literal("c8gn.metal-48xl"),
    Schema.Literal("f2.6xlarge"),
    Schema.Literal("p6e-gb200.36xlarge"),
    Schema.Literal("g6f.large"),
    Schema.Literal("g6f.xlarge"),
    Schema.Literal("g6f.2xlarge"),
    Schema.Literal("g6f.4xlarge"),
    Schema.Literal("gr6f.4xlarge"),
    Schema.Literal("p5.4xlarge"),
    Schema.Literal("r8i.large"),
    Schema.Literal("r8i.xlarge"),
    Schema.Literal("r8i.2xlarge"),
    Schema.Literal("r8i.4xlarge"),
    Schema.Literal("r8i.8xlarge"),
    Schema.Literal("r8i.12xlarge"),
    Schema.Literal("r8i.16xlarge"),
    Schema.Literal("r8i.24xlarge"),
    Schema.Literal("r8i.32xlarge"),
    Schema.Literal("r8i.48xlarge"),
    Schema.Literal("r8i.96xlarge"),
    Schema.Literal("r8i.metal-48xl"),
    Schema.Literal("r8i.metal-96xl"),
    Schema.Literal("r8i-flex.large"),
    Schema.Literal("r8i-flex.xlarge"),
    Schema.Literal("r8i-flex.2xlarge"),
    Schema.Literal("r8i-flex.4xlarge"),
    Schema.Literal("r8i-flex.8xlarge"),
    Schema.Literal("r8i-flex.12xlarge"),
    Schema.Literal("r8i-flex.16xlarge"),
    Schema.Literal("m8i.large"),
    Schema.Literal("m8i.xlarge"),
    Schema.Literal("m8i.2xlarge"),
    Schema.Literal("m8i.4xlarge"),
    Schema.Literal("m8i.8xlarge"),
    Schema.Literal("m8i.12xlarge"),
    Schema.Literal("m8i.16xlarge"),
    Schema.Literal("m8i.24xlarge"),
    Schema.Literal("m8i.32xlarge"),
    Schema.Literal("m8i.48xlarge"),
    Schema.Literal("m8i.96xlarge"),
    Schema.Literal("m8i.metal-48xl"),
    Schema.Literal("m8i.metal-96xl"),
    Schema.Literal("m8i-flex.large"),
    Schema.Literal("m8i-flex.xlarge"),
    Schema.Literal("m8i-flex.2xlarge"),
    Schema.Literal("m8i-flex.4xlarge"),
    Schema.Literal("m8i-flex.8xlarge"),
    Schema.Literal("m8i-flex.12xlarge"),
    Schema.Literal("m8i-flex.16xlarge"),
    Schema.Literal("i8ge.large"),
    Schema.Literal("i8ge.xlarge"),
    Schema.Literal("i8ge.2xlarge"),
    Schema.Literal("i8ge.3xlarge"),
    Schema.Literal("i8ge.6xlarge"),
    Schema.Literal("i8ge.12xlarge"),
    Schema.Literal("i8ge.18xlarge"),
    Schema.Literal("i8ge.24xlarge"),
    Schema.Literal("i8ge.48xlarge"),
    Schema.Literal("i8ge.metal-24xl"),
    Schema.Literal("i8ge.metal-48xl"),
    Schema.Literal("mac-m4.metal"),
    Schema.Literal("mac-m4pro.metal"),
    Schema.Literal("r8gn.medium"),
    Schema.Literal("r8gn.large"),
    Schema.Literal("r8gn.xlarge"),
    Schema.Literal("r8gn.2xlarge"),
    Schema.Literal("r8gn.4xlarge"),
    Schema.Literal("r8gn.8xlarge"),
    Schema.Literal("r8gn.12xlarge"),
    Schema.Literal("r8gn.16xlarge"),
    Schema.Literal("r8gn.24xlarge"),
    Schema.Literal("r8gn.48xlarge"),
    Schema.Literal("r8gn.metal-24xl"),
    Schema.Literal("r8gn.metal-48xl"),
    Schema.Literal("c8i.large"),
    Schema.Literal("c8i.xlarge"),
    Schema.Literal("c8i.2xlarge"),
    Schema.Literal("c8i.4xlarge"),
    Schema.Literal("c8i.8xlarge"),
    Schema.Literal("c8i.12xlarge"),
    Schema.Literal("c8i.16xlarge"),
    Schema.Literal("c8i.24xlarge"),
    Schema.Literal("c8i.32xlarge"),
    Schema.Literal("c8i.48xlarge"),
    Schema.Literal("c8i.96xlarge"),
    Schema.Literal("c8i.metal-48xl"),
    Schema.Literal("c8i.metal-96xl"),
    Schema.Literal("c8i-flex.large"),
    Schema.Literal("c8i-flex.xlarge"),
    Schema.Literal("c8i-flex.2xlarge"),
    Schema.Literal("c8i-flex.4xlarge"),
    Schema.Literal("c8i-flex.8xlarge"),
    Schema.Literal("c8i-flex.12xlarge"),
    Schema.Literal("c8i-flex.16xlarge"),
    Schema.Literal("r8gb.medium"),
    Schema.Literal("r8gb.large"),
    Schema.Literal("r8gb.xlarge"),
    Schema.Literal("r8gb.2xlarge"),
    Schema.Literal("r8gb.4xlarge"),
    Schema.Literal("r8gb.8xlarge"),
    Schema.Literal("r8gb.12xlarge"),
    Schema.Literal("r8gb.16xlarge"),
    Schema.Literal("r8gb.24xlarge"),
    Schema.Literal("r8gb.metal-24xl"),
    Schema.Literal("m8a.medium"),
    Schema.Literal("m8a.large"),
    Schema.Literal("m8a.xlarge"),
    Schema.Literal("m8a.2xlarge"),
    Schema.Literal("m8a.4xlarge"),
    Schema.Literal("m8a.8xlarge"),
    Schema.Literal("m8a.12xlarge"),
    Schema.Literal("m8a.16xlarge"),
    Schema.Literal("m8a.24xlarge"),
    Schema.Literal("m8a.48xlarge"),
    Schema.Literal("m8a.metal-24xl"),
    Schema.Literal("m8a.metal-48xl"),
    Schema.Literal("trn2.3xlarge"),
    Schema.Literal("r8a.medium"),
    Schema.Literal("r8a.large"),
    Schema.Literal("r8a.xlarge"),
    Schema.Literal("r8a.2xlarge"),
    Schema.Literal("r8a.4xlarge"),
    Schema.Literal("r8a.8xlarge"),
    Schema.Literal("r8a.12xlarge"),
    Schema.Literal("r8a.16xlarge"),
    Schema.Literal("r8a.24xlarge"),
    Schema.Literal("r8a.48xlarge"),
    Schema.Literal("r8a.metal-24xl"),
    Schema.Literal("r8a.metal-48xl"),
    Schema.Literal("p6-b300.48xlarge"),
    Schema.Literal("c8a.medium"),
    Schema.Literal("c8a.large"),
    Schema.Literal("c8a.xlarge"),
    Schema.Literal("c8a.2xlarge"),
    Schema.Literal("c8a.4xlarge"),
    Schema.Literal("c8a.8xlarge"),
    Schema.Literal("c8a.12xlarge"),
    Schema.Literal("c8a.16xlarge"),
    Schema.Literal("c8a.24xlarge"),
    Schema.Literal("c8a.48xlarge"),
    Schema.Literal("c8a.metal-24xl"),
    Schema.Literal("c8a.metal-48xl"),
    Schema.Literal("c8gb.12xlarge"),
    Schema.Literal("c8gb.16xlarge"),
    Schema.Literal("c8gb.24xlarge"),
    Schema.Literal("c8gb.2xlarge"),
    Schema.Literal("c8gb.4xlarge"),
    Schema.Literal("c8gb.8xlarge"),
    Schema.Literal("c8gb.large"),
    Schema.Literal("c8gb.medium"),
    Schema.Literal("c8gb.metal-24xl"),
    Schema.Literal("c8gb.xlarge"),
    Schema.Literal("c8gb.48xlarge"),
    Schema.Literal("c8gb.metal-48xl"),
    Schema.Literal("m8gb.12xlarge"),
    Schema.Literal("m8gb.16xlarge"),
    Schema.Literal("m8gb.24xlarge"),
    Schema.Literal("m8gb.2xlarge"),
    Schema.Literal("m8gb.4xlarge"),
    Schema.Literal("m8gb.8xlarge"),
    Schema.Literal("m8gb.large"),
    Schema.Literal("m8gb.medium"),
    Schema.Literal("m8gb.xlarge"),
    Schema.Literal("m8gb.48xlarge"),
    Schema.Literal("m8gb.metal-24xl"),
    Schema.Literal("m8gb.metal-48xl"),
    Schema.Literal("m8gn.12xlarge"),
    Schema.Literal("m8gn.16xlarge"),
    Schema.Literal("m8gn.24xlarge"),
    Schema.Literal("m8gn.2xlarge"),
    Schema.Literal("m8gn.48xlarge"),
    Schema.Literal("m8gn.4xlarge"),
    Schema.Literal("m8gn.8xlarge"),
    Schema.Literal("m8gn.large"),
    Schema.Literal("m8gn.medium"),
    Schema.Literal("m8gn.xlarge"),
    Schema.Literal("m8gn.metal-24xl"),
    Schema.Literal("m8gn.metal-48xl"),
    Schema.Literal("x8aedz.12xlarge"),
    Schema.Literal("x8aedz.24xlarge"),
    Schema.Literal("x8aedz.3xlarge"),
    Schema.Literal("x8aedz.6xlarge"),
    Schema.Literal("x8aedz.large"),
    Schema.Literal("x8aedz.metal-12xl"),
    Schema.Literal("x8aedz.metal-24xl"),
    Schema.Literal("x8aedz.xlarge"),
    Schema.Literal("m8azn.medium"),
    Schema.Literal("m8azn.large"),
    Schema.Literal("m8azn.xlarge"),
    Schema.Literal("m8azn.3xlarge"),
    Schema.Literal("m8azn.6xlarge"),
    Schema.Literal("m8azn.12xlarge"),
    Schema.Literal("m8azn.24xlarge"),
    Schema.Literal("m8azn.metal-12xl"),
    Schema.Literal("m8azn.metal-24xl"),
    Schema.Literal("x8i.large"),
    Schema.Literal("x8i.xlarge"),
    Schema.Literal("x8i.2xlarge"),
    Schema.Literal("x8i.4xlarge"),
    Schema.Literal("x8i.8xlarge"),
    Schema.Literal("x8i.12xlarge"),
    Schema.Literal("x8i.16xlarge"),
    Schema.Literal("x8i.24xlarge"),
    Schema.Literal("x8i.32xlarge"),
    Schema.Literal("x8i.48xlarge"),
    Schema.Literal("x8i.64xlarge"),
    Schema.Literal("x8i.96xlarge"),
    Schema.Literal("x8i.metal-48xl"),
    Schema.Literal("x8i.metal-96xl"),
    Schema.Literal("mac-m4max.metal"),
    Schema.Literal("g7e.2xlarge"),
    Schema.Literal("g7e.4xlarge"),
    Schema.Literal("g7e.8xlarge"),
    Schema.Literal("g7e.12xlarge"),
    Schema.Literal("g7e.24xlarge"),
    Schema.Literal("g7e.48xlarge"),
    Schema.Literal("r8id.large"),
    Schema.Literal("r8id.xlarge"),
    Schema.Literal("r8id.2xlarge"),
    Schema.Literal("r8id.4xlarge"),
    Schema.Literal("r8id.8xlarge"),
    Schema.Literal("r8id.12xlarge"),
    Schema.Literal("r8id.16xlarge"),
    Schema.Literal("r8id.24xlarge"),
    Schema.Literal("r8id.32xlarge"),
    Schema.Literal("r8id.48xlarge"),
    Schema.Literal("r8id.96xlarge"),
    Schema.Literal("r8id.metal-48xl"),
    Schema.Literal("r8id.metal-96xl"),
    Schema.Literal("c8id.large"),
    Schema.Literal("c8id.xlarge"),
    Schema.Literal("c8id.2xlarge"),
    Schema.Literal("c8id.4xlarge"),
    Schema.Literal("c8id.8xlarge"),
    Schema.Literal("c8id.12xlarge"),
    Schema.Literal("c8id.16xlarge"),
    Schema.Literal("c8id.24xlarge"),
    Schema.Literal("c8id.32xlarge"),
    Schema.Literal("c8id.48xlarge"),
    Schema.Literal("c8id.96xlarge"),
    Schema.Literal("c8id.metal-48xl"),
    Schema.Literal("c8id.metal-96xl"),
    Schema.Literal("m8id.large"),
    Schema.Literal("m8id.xlarge"),
    Schema.Literal("m8id.2xlarge"),
    Schema.Literal("m8id.4xlarge"),
    Schema.Literal("m8id.8xlarge"),
    Schema.Literal("m8id.12xlarge"),
    Schema.Literal("m8id.16xlarge"),
    Schema.Literal("m8id.24xlarge"),
    Schema.Literal("m8id.32xlarge"),
    Schema.Literal("m8id.48xlarge"),
    Schema.Literal("m8id.96xlarge"),
    Schema.Literal("m8id.metal-48xl"),
    Schema.Literal("m8id.metal-96xl"),
    Schema.Literal("hpc8a.96xlarge"),
    Schema.Literal("c8in.large"),
    Schema.Literal("c8in.xlarge"),
    Schema.Literal("c8in.2xlarge"),
    Schema.Literal("c8in.4xlarge"),
    Schema.Literal("c8in.8xlarge"),
    Schema.Literal("c8in.12xlarge"),
    Schema.Literal("c8in.16xlarge"),
    Schema.Literal("c8in.24xlarge"),
    Schema.Literal("c8in.32xlarge"),
    Schema.Literal("c8in.48xlarge"),
    Schema.Literal("c8in.96xlarge"),
    Schema.Literal("c8in.metal-48xl"),
    Schema.Literal("c8in.metal-96xl"),
    Schema.Literal("c8ib.large"),
    Schema.Literal("c8ib.xlarge"),
    Schema.Literal("c8ib.2xlarge"),
    Schema.Literal("c8ib.4xlarge"),
    Schema.Literal("c8ib.8xlarge"),
    Schema.Literal("c8ib.12xlarge"),
    Schema.Literal("c8ib.16xlarge"),
    Schema.Literal("c8ib.24xlarge"),
    Schema.Literal("c8ib.32xlarge"),
    Schema.Literal("c8ib.48xlarge"),
    Schema.Literal("c8ib.96xlarge"),
    Schema.Literal("c8ib.metal-48xl"),
    Schema.Literal("c8ib.metal-96xl"),
    Schema.Literal("r8in.large"),
    Schema.Literal("r8in.xlarge"),
    Schema.Literal("r8in.2xlarge"),
    Schema.Literal("r8in.4xlarge"),
    Schema.Literal("r8in.8xlarge"),
    Schema.Literal("r8in.12xlarge"),
    Schema.Literal("r8in.16xlarge"),
    Schema.Literal("r8in.24xlarge"),
    Schema.Literal("r8in.32xlarge"),
    Schema.Literal("r8in.48xlarge"),
    Schema.Literal("r8in.96xlarge"),
    Schema.Literal("r8ib.large"),
    Schema.Literal("r8ib.xlarge"),
    Schema.Literal("r8ib.2xlarge"),
    Schema.Literal("r8ib.4xlarge"),
    Schema.Literal("r8ib.8xlarge"),
    Schema.Literal("r8ib.12xlarge"),
    Schema.Literal("r8ib.16xlarge"),
    Schema.Literal("r8ib.24xlarge"),
    Schema.Literal("r8ib.32xlarge"),
    Schema.Literal("r8ib.48xlarge"),
    Schema.Literal("r8ib.96xlarge"),
    Schema.Literal("m8in.large"),
    Schema.Literal("m8in.xlarge"),
    Schema.Literal("m8in.2xlarge"),
    Schema.Literal("m8in.4xlarge"),
    Schema.Literal("m8in.8xlarge"),
    Schema.Literal("m8in.12xlarge"),
    Schema.Literal("m8in.16xlarge"),
    Schema.Literal("m8in.24xlarge"),
    Schema.Literal("m8in.32xlarge"),
    Schema.Literal("m8in.48xlarge"),
    Schema.Literal("m8in.96xlarge"),
    Schema.Literal("m8ib.large"),
    Schema.Literal("m8ib.xlarge"),
    Schema.Literal("m8ib.2xlarge"),
    Schema.Literal("m8ib.4xlarge"),
    Schema.Literal("m8ib.8xlarge"),
    Schema.Literal("m8ib.12xlarge"),
    Schema.Literal("m8ib.16xlarge"),
    Schema.Literal("m8ib.24xlarge"),
    Schema.Literal("m8ib.32xlarge"),
    Schema.Literal("m8ib.48xlarge"),
    Schema.Literal("m8ib.96xlarge"),
    Schema.Literal("m8ine.large"),
    Schema.Literal("m8ine.xlarge"),
    Schema.Literal("m8ine.2xlarge"),
    Schema.Literal("m8ine.4xlarge"),
    Schema.Literal("m8ine.8xlarge"),
    Schema.Literal("m8ine.12xlarge"),
    Schema.Literal("c8ine.large"),
    Schema.Literal("c8ine.xlarge"),
    Schema.Literal("c8ine.2xlarge"),
    Schema.Literal("c8ine.4xlarge"),
    Schema.Literal("c8ine.8xlarge"),
    Schema.Literal("c8ine.12xlarge"),
    Schema.Literal("m8idn.large"),
    Schema.Literal("m8idn.xlarge"),
    Schema.Literal("m8idn.2xlarge"),
    Schema.Literal("m8idn.4xlarge"),
    Schema.Literal("m8idn.8xlarge"),
    Schema.Literal("m8idn.12xlarge"),
    Schema.Literal("m8idn.16xlarge"),
    Schema.Literal("m8idn.24xlarge"),
    Schema.Literal("m8idn.32xlarge"),
    Schema.Literal("m8idn.48xlarge"),
    Schema.Literal("m8idn.96xlarge"),
    Schema.Literal("r8idn.large"),
    Schema.Literal("r8idn.xlarge"),
    Schema.Literal("r8idn.2xlarge"),
    Schema.Literal("r8idn.4xlarge"),
    Schema.Literal("r8idn.8xlarge"),
    Schema.Literal("r8idn.12xlarge"),
    Schema.Literal("r8idn.16xlarge"),
    Schema.Literal("r8idn.24xlarge"),
    Schema.Literal("r8idn.32xlarge"),
    Schema.Literal("r8idn.48xlarge"),
    Schema.Literal("r8idn.96xlarge"),
    Schema.Literal("m8idb.large"),
    Schema.Literal("m8idb.xlarge"),
    Schema.Literal("m8idb.2xlarge"),
    Schema.Literal("m8idb.4xlarge"),
    Schema.Literal("m8idb.8xlarge"),
    Schema.Literal("m8idb.12xlarge"),
    Schema.Literal("m8idb.16xlarge"),
    Schema.Literal("m8idb.24xlarge"),
    Schema.Literal("m8idb.32xlarge"),
    Schema.Literal("m8idb.48xlarge"),
    Schema.Literal("m8idb.96xlarge"),
    Schema.Literal("r8idb.large"),
    Schema.Literal("r8idb.xlarge"),
    Schema.Literal("r8idb.2xlarge"),
    Schema.Literal("r8idb.4xlarge"),
    Schema.Literal("r8idb.8xlarge"),
    Schema.Literal("r8idb.12xlarge"),
    Schema.Literal("r8idb.16xlarge"),
    Schema.Literal("r8idb.24xlarge"),
    Schema.Literal("r8idb.32xlarge"),
    Schema.Literal("r8idb.48xlarge"),
    Schema.Literal("r8idb.96xlarge"),
    Schema.Literal("mac-m3ultra.metal"),
    Schema.Literal("m9g.large"),
    Schema.Literal("m9g.xlarge"),
    Schema.Literal("m9g.2xlarge"),
    Schema.Literal("m9g.4xlarge"),
    Schema.Literal("m9g.8xlarge"),
    Schema.Literal("m9g.12xlarge"),
    Schema.Literal("m9g.16xlarge"),
    Schema.Literal("m9g.24xlarge"),
    Schema.Literal("m9g.48xlarge"),
    Schema.Literal("m9g.metal-24xl"),
    Schema.Literal("m9g.metal-48xl"),
    Schema.Literal("m9gd.large"),
    Schema.Literal("m9gd.xlarge"),
    Schema.Literal("m9gd.2xlarge"),
    Schema.Literal("m9gd.4xlarge"),
    Schema.Literal("m9gd.8xlarge"),
    Schema.Literal("m9gd.12xlarge"),
    Schema.Literal("m9gd.16xlarge"),
    Schema.Literal("m9gd.24xlarge"),
    Schema.Literal("m9gd.48xlarge"),
    Schema.Literal("m9gd.metal-24xl"),
    Schema.Literal("m9gd.metal-48xl"),
    Schema.Literal("r8in.metal-48xl"),
    Schema.Literal("r8in.metal-96xl"),
    Schema.Literal("r8ib.metal-48xl"),
    Schema.Literal("r8ib.metal-96xl"),
    Schema.Literal("r8idn.metal-48xl"),
    Schema.Literal("r8idn.metal-96xl"),
    Schema.Literal("r8idb.metal-48xl"),
    Schema.Literal("r8idb.metal-96xl"),
    Schema.Literal("m8in.metal-48xl"),
    Schema.Literal("m8in.metal-96xl"),
    Schema.Literal("m8ib.metal-48xl"),
    Schema.Literal("m8ib.metal-96xl"),
    Schema.Literal("m8idn.metal-48xl"),
    Schema.Literal("m8idn.metal-96xl"),
    Schema.Literal("m8idb.metal-48xl"),
    Schema.Literal("m8idb.metal-96xl"),
    Schema.Literal("g7.2xlarge"),
    Schema.Literal("g7.4xlarge"),
    Schema.Literal("g7.8xlarge"),
    Schema.Literal("g7.12xlarge"),
    Schema.Literal("g7.24xlarge"),
    Schema.Literal("g7.48xlarge"),
    Schema.Literal("c9g.medium"),
    Schema.Literal("c9g.large"),
    Schema.Literal("c9g.xlarge"),
    Schema.Literal("c9g.2xlarge"),
    Schema.Literal("c9g.4xlarge"),
    Schema.Literal("c9g.8xlarge"),
    Schema.Literal("c9g.12xlarge"),
    Schema.Literal("c9g.16xlarge"),
    Schema.Literal("c9g.24xlarge"),
    Schema.Literal("c9g.48xlarge"),
    Schema.Literal("c9g.metal-48xl"),
    Schema.Literal("c9gd.medium"),
    Schema.Literal("c9gd.large"),
    Schema.Literal("c9gd.xlarge"),
    Schema.Literal("c9gd.2xlarge"),
    Schema.Literal("c9gd.4xlarge"),
    Schema.Literal("c9gd.8xlarge"),
    Schema.Literal("c9gd.12xlarge"),
    Schema.Literal("c9gd.16xlarge"),
    Schema.Literal("c9gd.24xlarge"),
    Schema.Literal("c9gd.48xlarge"),
    Schema.Literal("c9gd.metal-48xl"),
    Schema.Literal("r9g.medium"),
    Schema.Literal("r9g.large"),
    Schema.Literal("r9g.xlarge"),
    Schema.Literal("r9g.2xlarge"),
    Schema.Literal("r9g.4xlarge"),
    Schema.Literal("r9g.8xlarge"),
    Schema.Literal("r9g.12xlarge"),
    Schema.Literal("r9g.16xlarge"),
    Schema.Literal("r9g.24xlarge"),
    Schema.Literal("r9g.48xlarge"),
    Schema.Literal("r9g.metal-48xl"),
    Schema.Literal("r9gd.medium"),
    Schema.Literal("r9gd.large"),
    Schema.Literal("r9gd.xlarge"),
    Schema.Literal("r9gd.2xlarge"),
    Schema.Literal("r9gd.4xlarge"),
    Schema.Literal("r9gd.8xlarge"),
    Schema.Literal("r9gd.12xlarge"),
    Schema.Literal("r9gd.16xlarge"),
    Schema.Literal("r9gd.24xlarge"),
    Schema.Literal("r9gd.48xlarge"),
    Schema.Literal("r9gd.metal-48xl"),
    Schema.Literal("m9g.medium"),
    Schema.Literal("t8i.nano"),
    Schema.Literal("t8i.micro"),
    Schema.Literal("t8i.small"),
    Schema.Literal("t8i.medium"),
    Schema.Literal("i8g.metal-48xl"),
    Schema.Literal("r8gb.48xlarge"),
    Schema.Literal("r8gb.metal-48xl"),
    Schema.Literal("m9gd.medium"),
    Schema.Literal("trn2u.48xlarge"),
  ]).annotate({ identifier: "InstanceType" }),
);

export type InstanceType1 = typeof InstanceType1.Type;

export const NetworkInterfaceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("description"),
    Schema.Literal("groupSet"),
    Schema.Literal("sourceDestCheck"),
    Schema.Literal("attachment"),
    Schema.Literal("associatePublicIpAddress"),
  ]).annotate({ identifier: "NetworkInterfaceAttribute" }),
);

export type NetworkInterfaceAttribute = typeof NetworkInterfaceAttribute.Type;

export const OfferingClassType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("standard"),
    Schema.Literal("convertible"),
  ]).annotate({ identifier: "OfferingClassType" }),
);

export type OfferingClassType1 = typeof OfferingClassType1.Type;

export const OfferingTypeValues1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Heavy Utilization"),
    Schema.Literal("Medium Utilization"),
    Schema.Literal("Light Utilization"),
    Schema.Literal("No Upfront"),
    Schema.Literal("Partial Upfront"),
    Schema.Literal("All Upfront"),
  ]).annotate({ identifier: "OfferingTypeValues" }),
);

export type OfferingTypeValues1 = typeof OfferingTypeValues1.Type;

export const RIProductDescription1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Linux/UNIX"),
    Schema.Literal("Linux/UNIX (Amazon VPC)"),
    Schema.Literal("Windows"),
    Schema.Literal("Windows (Amazon VPC)"),
  ]).annotate({ identifier: "RIProductDescription" }),
);

export type RIProductDescription1 = typeof RIProductDescription1.Type;

export const SlotDateTimeRangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EarliestTime: Schema.String.annotate({ format: "date-time" }),
    LatestTime: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SlotDateTimeRangeRequest" }),
);

export type SlotDateTimeRangeRequest = typeof SlotDateTimeRangeRequest.Type;

export const ScheduledInstanceRecurrenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Frequency: Schema.optionalKey(Schema.String),
      Interval: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      OccurrenceDays: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isFinite())),
      ),
      OccurrenceRelativeToEnd: Schema.optionalKey(Schema.Boolean),
      OccurrenceUnit: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    EarliestTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LatestTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "SlotStartTimeRangeRequest" }),
);

export type SlotStartTimeRangeRequest = typeof SlotStartTimeRangeRequest.Type;

export const SnapshotAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("productCodes"),
    Schema.Literal("createVolumePermission"),
  ]).annotate({ identifier: "SnapshotAttributeName" }),
);

export type SnapshotAttributeName = typeof SnapshotAttributeName.Type;

export const EventType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("instanceChange"),
    Schema.Literal("fleetRequestChange"),
    Schema.Literal("error"),
    Schema.Literal("information"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType1 = typeof EventType1.Type;

export const VolumeAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("autoEnableIO"),
    Schema.Literal("productCodes"),
  ]).annotate({ identifier: "VolumeAttributeName" }),
);

export type VolumeAttributeName = typeof VolumeAttributeName.Type;

export const VpcAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enableDnsSupport"),
    Schema.Literal("enableDnsHostnames"),
    Schema.Literal("enableNetworkAddressUsageMetrics"),
  ]).annotate({ identifier: "VpcAttributeName" }),
);

export type VpcAttributeName = typeof VpcAttributeName.Type;

export const MetricType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("aggregate-latency").annotate({ identifier: "MetricType" }),
);

export type MetricType1 = typeof MetricType1.Type;

export const StatisticType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("p50").annotate({ identifier: "StatisticType" }),
);

export type StatisticType1 = typeof StatisticType1.Type;

export const AllowedImagesSettingsEnabledState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("audit-mode"),
    ]).annotate({ identifier: "AllowedImagesSettingsEnabledState" }),
  );

export type AllowedImagesSettingsEnabledState1 =
  typeof AllowedImagesSettingsEnabledState1.Type;

export const FastLaunchSnapshotConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TargetResourceCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    }).annotate({ identifier: "FastLaunchSnapshotConfigurationRequest" }),
  );

export type FastLaunchSnapshotConfigurationRequest =
  typeof FastLaunchSnapshotConfigurationRequest.Type;

export const FastLaunchLaunchTemplateSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(Schema.String),
      Version: Schema.String,
    }).annotate({ identifier: "FastLaunchLaunchTemplateSpecificationRequest" }),
  );

export type FastLaunchLaunchTemplateSpecificationRequest =
  typeof FastLaunchLaunchTemplateSpecificationRequest.Type;

export const ImageBlockPublicAccessEnabledState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("block-new-sharing").annotate({
      identifier: "ImageBlockPublicAccessEnabledState",
    }),
  );

export type ImageBlockPublicAccessEnabledState1 =
  typeof ImageBlockPublicAccessEnabledState1.Type;

export const SnapshotBlockPublicAccessState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("block-all-sharing"),
      Schema.Literal("block-new-sharing"),
      Schema.Literal("unblocked"),
    ]).annotate({ identifier: "SnapshotBlockPublicAccessState" }),
);

export type SnapshotBlockPublicAccessState1 =
  typeof SnapshotBlockPublicAccessState1.Type;

export const DiskImageFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("VMDK"),
    Schema.Literal("RAW"),
    Schema.Literal("VHD"),
  ]).annotate({ identifier: "DiskImageFormat" }),
);

export type DiskImageFormat1 = typeof DiskImageFormat1.Type;

export const ExportTaskS3LocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      S3Bucket: Schema.String,
      S3Prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ExportTaskS3LocationRequest" }),
);

export type ExportTaskS3LocationRequest =
  typeof ExportTaskS3LocationRequest.Type;

export const Metric1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("reservation-total-capacity-hrs-vcpu"),
    Schema.Literal("reservation-total-capacity-hrs-inst"),
    Schema.Literal("reservation-max-size-vcpu"),
    Schema.Literal("reservation-max-size-inst"),
    Schema.Literal("reservation-min-size-vcpu"),
    Schema.Literal("reservation-min-size-inst"),
    Schema.Literal("reservation-unused-total-capacity-hrs-vcpu"),
    Schema.Literal("reservation-unused-total-capacity-hrs-inst"),
    Schema.Literal("reservation-unused-total-estimated-cost"),
    Schema.Literal("reservation-max-unused-size-vcpu"),
    Schema.Literal("reservation-max-unused-size-inst"),
    Schema.Literal("reservation-min-unused-size-vcpu"),
    Schema.Literal("reservation-min-unused-size-inst"),
    Schema.Literal("reservation-max-utilization"),
    Schema.Literal("reservation-min-utilization"),
    Schema.Literal("reservation-avg-utilization-vcpu"),
    Schema.Literal("reservation-avg-utilization-inst"),
    Schema.Literal("reservation-total-count"),
    Schema.Literal("reservation-total-estimated-cost"),
    Schema.Literal("reservation-avg-future-size-vcpu"),
    Schema.Literal("reservation-avg-future-size-inst"),
    Schema.Literal("reservation-min-future-size-vcpu"),
    Schema.Literal("reservation-min-future-size-inst"),
    Schema.Literal("reservation-max-future-size-vcpu"),
    Schema.Literal("reservation-max-future-size-inst"),
    Schema.Literal("reservation-avg-committed-size-vcpu"),
    Schema.Literal("reservation-avg-committed-size-inst"),
    Schema.Literal("reservation-max-committed-size-vcpu"),
    Schema.Literal("reservation-max-committed-size-inst"),
    Schema.Literal("reservation-min-committed-size-vcpu"),
    Schema.Literal("reservation-min-committed-size-inst"),
    Schema.Literal("reserved-total-usage-hrs-vcpu"),
    Schema.Literal("reserved-total-usage-hrs-inst"),
    Schema.Literal("reserved-total-estimated-cost"),
    Schema.Literal("unreserved-total-usage-hrs-vcpu"),
    Schema.Literal("unreserved-total-usage-hrs-inst"),
    Schema.Literal("unreserved-total-estimated-cost"),
    Schema.Literal("spot-total-usage-hrs-vcpu"),
    Schema.Literal("spot-total-usage-hrs-inst"),
    Schema.Literal("spot-total-estimated-cost"),
    Schema.Literal("spot-avg-run-time-before-interruption-inst"),
    Schema.Literal("spot-max-run-time-before-interruption-inst"),
    Schema.Literal("spot-min-run-time-before-interruption-inst"),
    Schema.Literal("spot-total-interruptions-inst"),
    Schema.Literal("spot-total-interruptions-vcpu"),
    Schema.Literal("spot-total-count-inst"),
    Schema.Literal("spot-total-count-vcpu"),
    Schema.Literal("spot-interruption-rate-inst"),
    Schema.Literal("spot-interruption-rate-vcpu"),
    Schema.Literal("capacity-total-requested-vcpu"),
    Schema.Literal("capacity-total-fulfilled-vcpu"),
    Schema.Literal("spot-capacity-total-requested-vcpu"),
    Schema.Literal("spot-capacity-total-fulfilled-vcpu"),
    Schema.Literal("capacity-request-fulfillment-rate"),
    Schema.Literal("avg-inst-az-count-per-requested-vcpu"),
    Schema.Literal("inst-az-fulfillment-rate"),
    Schema.Literal("spot-capacity-request-fulfillment-rate"),
    Schema.Literal("spot-avg-inst-az-count-per-requested-vcpu"),
    Schema.Literal("spot-inst-az-fulfillment-rate"),
  ]).annotate({ identifier: "Metric" }),
);

export type Metric1 = typeof Metric1.Type;

export const GroupBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("resource-region"),
    Schema.Literal("availability-zone-id"),
    Schema.Literal("account-id"),
    Schema.Literal("account-name"),
    Schema.Literal("instance-family"),
    Schema.Literal("instance-type"),
    Schema.Literal("instance-platform"),
    Schema.Literal("reservation-arn"),
    Schema.Literal("reservation-id"),
    Schema.Literal("reservation-type"),
    Schema.Literal("reservation-create-timestamp"),
    Schema.Literal("reservation-start-timestamp"),
    Schema.Literal("reservation-end-timestamp"),
    Schema.Literal("reservation-end-date-type"),
    Schema.Literal("tenancy"),
    Schema.Literal("reservation-state"),
    Schema.Literal("reservation-instance-match-criteria"),
    Schema.Literal("reservation-unused-financial-owner"),
  ]).annotate({ identifier: "GroupBy" }),
);

export type GroupBy = typeof GroupBy.Type;

export const SupportabilityMarketType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("on-demand"), Schema.Literal("spot")]).annotate({
    identifier: "SupportabilityMarketType",
  }),
);

export type SupportabilityMarketType = typeof SupportabilityMarketType.Type;

export const CapacityUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("vcpus"), Schema.Literal("instances")]).annotate(
    { identifier: "CapacityUnit" },
  ),
);

export type CapacityUnit = typeof CapacityUnit.Type;

export const UnlimitedSupportedInstanceFamily1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("t2"),
      Schema.Literal("t3"),
      Schema.Literal("t3a"),
      Schema.Literal("t4g"),
      Schema.Literal("t8i"),
    ]).annotate({ identifier: "UnlimitedSupportedInstanceFamily" }),
  );

export type UnlimitedSupportedInstanceFamily1 =
  typeof UnlimitedSupportedInstanceFamily1.Type;

export const EkPubKeyType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("rsa-2048"),
    Schema.Literal("ecc-sec-p384"),
  ]).annotate({ identifier: "EkPubKeyType" }),
);

export type EkPubKeyType1 = typeof EkPubKeyType1.Type;

export const EkPubKeyFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("der"), Schema.Literal("tpmt")]).annotate({
    identifier: "EkPubKeyFormat",
  }),
);

export type EkPubKeyFormat1 = typeof EkPubKeyFormat1.Type;

export const ArchitectureType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("i386"),
    Schema.Literal("x86_64"),
    Schema.Literal("arm64"),
    Schema.Literal("x86_64_mac"),
    Schema.Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureType" }),
);

export type ArchitectureType1 = typeof ArchitectureType1.Type;

export const VirtualizationType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("hvm"), Schema.Literal("paravirtual")]).annotate(
    { identifier: "VirtualizationType" },
  ),
);

export type VirtualizationType1 = typeof VirtualizationType1.Type;

export const IpamPolicyResourceType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("alb"),
    Schema.Literal("eip"),
    Schema.Literal("rds"),
    Schema.Literal("rnat"),
  ]).annotate({ identifier: "IpamPolicyResourceType" }),
);

export type IpamPolicyResourceType1 = typeof IpamPolicyResourceType1.Type;

export const IpamResourceType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc"),
    Schema.Literal("subnet"),
    Schema.Literal("eip"),
    Schema.Literal("public-ipv4-pool"),
    Schema.Literal("ipv6-pool"),
    Schema.Literal("eni"),
    Schema.Literal("anycast-ip-list"),
  ]).annotate({ identifier: "IpamResourceType" }),
);

export type IpamResourceType1 = typeof IpamResourceType1.Type;

export const ChronologicalOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("forward"), Schema.Literal("reverse")]).annotate(
    { identifier: "ChronologicalOrder" },
  ),
);

export type ChronologicalOrder = typeof ChronologicalOrder.Type;

export const TargetCapacityUnitType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vcpu"),
    Schema.Literal("memory-mib"),
    Schema.Literal("units"),
  ]).annotate({ identifier: "TargetCapacityUnitType" }),
);

export type TargetCapacityUnitType1 = typeof TargetCapacityUnitType1.Type;

export const ClientData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Comment: Schema.optionalKey(Schema.String),
    UploadEnd: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    UploadSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    UploadStart: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "ClientData" }),
);

export type ClientData = typeof ClientData.Type;

export const ImportImageLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LicenseConfigurationArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ImportImageLicenseConfigurationRequest" }),
  );

export type ImportImageLicenseConfigurationRequest =
  typeof ImportImageLicenseConfigurationRequest.Type;

export const BootModeValues1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("legacy-bios"),
    Schema.Literal("uefi"),
    Schema.Literal("uefi-preferred"),
  ]).annotate({ identifier: "BootModeValues" }),
);

export type BootModeValues1 = typeof BootModeValues1.Type;

export const PlatformValues1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Windows").annotate({ identifier: "PlatformValues" }),
);

export type PlatformValues1 = typeof PlatformValues1.Type;

export const VolumeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Size: Schema.Number.check(Schema.isFinite()),
  }).annotate({ identifier: "VolumeDetail" }),
);

export type VolumeDetail = typeof VolumeDetail.Type;

export const LockMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("compliance"),
    Schema.Literal("governance"),
  ]).annotate({ identifier: "LockMode" }),
);

export type LockMode = typeof LockMode.Type;

export const AccountVpcEncryptionControlMode1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("unmanaged"),
      Schema.Literal("attempt-monitor"),
      Schema.Literal("attempt-enforce"),
    ]).annotate({ identifier: "AccountVpcEncryptionControlMode" }),
  );

export type AccountVpcEncryptionControlMode1 =
  typeof AccountVpcEncryptionControlMode1.Type;

export const VpcEncryptionControlExclusionStateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "VpcEncryptionControlExclusionStateInput" }),
  );

export type VpcEncryptionControlExclusionStateInput =
  typeof VpcEncryptionControlExclusionStateInput.Type;

export const ModifyAvailabilityZoneOptInStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("opted-in"),
      Schema.Literal("not-opted-in"),
    ]).annotate({ identifier: "ModifyAvailabilityZoneOptInStatus" }),
  );

export type ModifyAvailabilityZoneOptInStatus =
  typeof ModifyAvailabilityZoneOptInStatus.Type;

export const DnsServersOptionsModifyStructure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CustomDnsServers: Schema.optionalKey(Schema.Array(Schema.String)),
      Enabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "DnsServersOptionsModifyStructure" }),
  );

export type DnsServersOptionsModifyStructure =
  typeof DnsServersOptionsModifyStructure.Type;

export const ClientVpnAuthorizationPolicyShadowMode1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "ClientVpnAuthorizationPolicyShadowMode" }),
  );

export type ClientVpnAuthorizationPolicyShadowMode1 =
  typeof ClientVpnAuthorizationPolicyShadowMode1.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("add"), Schema.Literal("remove")]).annotate({
    identifier: "OperationType",
  }),
);

export type OperationType = typeof OperationType.Type;

export const AttributeValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AttributeValue" }),
);

export type AttributeValue1 = typeof AttributeValue1.Type;

export const AttributeBooleanValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "AttributeBooleanValue" }),
);

export type AttributeBooleanValue1 = typeof AttributeBooleanValue1.Type;

export const EnclaveOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "EnclaveOptionsRequest" }),
);

export type EnclaveOptionsRequest = typeof EnclaveOptionsRequest.Type;

export const SecureBlobAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SecureBlobAttributeValue" }),
);

export type SecureBlobAttributeValue = typeof SecureBlobAttributeValue.Type;

export const NestedVirtualizationSpecification1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "NestedVirtualizationSpecification" }),
  );

export type NestedVirtualizationSpecification1 =
  typeof NestedVirtualizationSpecification1.Type;

export const InstanceCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: Schema.String,
      CpuCredits: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "InstanceCreditSpecificationRequest" }),
  );

export type InstanceCreditSpecificationRequest =
  typeof InstanceCreditSpecificationRequest.Type;

export const InstanceAutoRecoveryState1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("disabled"),
    Schema.Literal("default"),
  ]).annotate({ identifier: "InstanceAutoRecoveryState" }),
);

export type InstanceAutoRecoveryState1 = typeof InstanceAutoRecoveryState1.Type;

export const InstanceRebootMigrationState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("default"),
    ]).annotate({ identifier: "InstanceRebootMigrationState" }),
);

export type InstanceRebootMigrationState1 =
  typeof InstanceRebootMigrationState1.Type;

export const MetadataDefaultHttpTokensState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("optional"),
      Schema.Literal("required"),
      Schema.Literal("no-preference"),
    ]).annotate({ identifier: "MetadataDefaultHttpTokensState" }),
);

export type MetadataDefaultHttpTokensState =
  typeof MetadataDefaultHttpTokensState.Type;

export const DefaultInstanceMetadataEndpointState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
      Schema.Literal("no-preference"),
    ]).annotate({ identifier: "DefaultInstanceMetadataEndpointState" }),
  );

export type DefaultInstanceMetadataEndpointState =
  typeof DefaultInstanceMetadataEndpointState.Type;

export const DefaultInstanceMetadataTagsState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
      Schema.Literal("no-preference"),
    ]).annotate({ identifier: "DefaultInstanceMetadataTagsState" }),
  );

export type DefaultInstanceMetadataTagsState =
  typeof DefaultInstanceMetadataTagsState.Type;

export const DefaultHttpTokensEnforcedState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
      Schema.Literal("no-preference"),
    ]).annotate({ identifier: "DefaultHttpTokensEnforcedState" }),
);

export type DefaultHttpTokensEnforcedState =
  typeof DefaultHttpTokensEnforcedState.Type;

export const HttpTokensState1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("optional"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "HttpTokensState" }),
);

export type HttpTokensState1 = typeof HttpTokensState1.Type;

export const InstanceMetadataEndpointState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "InstanceMetadataEndpointState" }),
);

export type InstanceMetadataEndpointState1 =
  typeof InstanceMetadataEndpointState1.Type;

export const InstanceMetadataProtocolState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "InstanceMetadataProtocolState" }),
);

export type InstanceMetadataProtocolState1 =
  typeof InstanceMetadataProtocolState1.Type;

export const InstanceMetadataTagsState1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("disabled"),
    Schema.Literal("enabled"),
  ]).annotate({ identifier: "InstanceMetadataTagsState" }),
);

export type InstanceMetadataTagsState1 = typeof InstanceMetadataTagsState1.Type;

export const InstanceBandwidthWeighting1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("default"),
      Schema.Literal("vpc-1"),
      Schema.Literal("ebs-1"),
    ]).annotate({ identifier: "InstanceBandwidthWeighting" }),
);

export type InstanceBandwidthWeighting1 =
  typeof InstanceBandwidthWeighting1.Type;

export const HostTenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("dedicated"),
    Schema.Literal("host"),
  ]).annotate({ identifier: "HostTenancy" }),
);

export type HostTenancy = typeof HostTenancy.Type;

export const Affinity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("default"), Schema.Literal("host")]).annotate({
    identifier: "Affinity",
  }),
);

export type Affinity = typeof Affinity.Type;

export const RemoveIpamOperatingRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RemoveIpamOperatingRegion" }),
);

export type RemoveIpamOperatingRegion = typeof RemoveIpamOperatingRegion.Type;

export const IpamPolicyAllocationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceIpamPoolId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IpamPolicyAllocationRuleRequest" }),
);

export type IpamPolicyAllocationRuleRequest =
  typeof IpamPolicyAllocationRuleRequest.Type;

export const AddIpamOrganizationalUnitExclusion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationsEntityPath: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AddIpamOrganizationalUnitExclusion" }),
  );

export type AddIpamOrganizationalUnitExclusion =
  typeof AddIpamOrganizationalUnitExclusion.Type;

export const RemoveIpamOrganizationalUnitExclusion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationsEntityPath: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "RemoveIpamOrganizationalUnitExclusion" }),
  );

export type RemoveIpamOrganizationalUnitExclusion =
  typeof RemoveIpamOrganizationalUnitExclusion.Type;

export const RemovePrefixListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Cidr: Schema.String,
  }).annotate({ identifier: "RemovePrefixListEntry" }),
);

export type RemovePrefixListEntry = typeof RemovePrefixListEntry.Type;

export const ManagedResourceDefaultVisibility1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("hidden"),
      Schema.Literal("visible"),
    ]).annotate({ identifier: "ManagedResourceDefaultVisibility" }),
  );

export type ManagedResourceDefaultVisibility1 =
  typeof ManagedResourceDefaultVisibility1.Type;

export const NetworkInterfaceAttachmentChanges =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DefaultEnaQueueCount: Schema.optionalKey(Schema.Boolean),
      EnaQueueCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      AttachmentId: Schema.optionalKey(Schema.String),
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "NetworkInterfaceAttachmentChanges" }),
  );

export type NetworkInterfaceAttachmentChanges =
  typeof NetworkInterfaceAttachmentChanges.Type;

export const HostnameType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ip-name"),
    Schema.Literal("resource-name"),
  ]).annotate({ identifier: "HostnameType" }),
);

export type HostnameType1 = typeof HostnameType1.Type;

export const PublicIpDnsOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("public-dual-stack-dns-name"),
    Schema.Literal("public-ipv4-dns-name"),
    Schema.Literal("public-ipv6-dns-name"),
  ]).annotate({ identifier: "PublicIpDnsOption" }),
);

export type PublicIpDnsOption = typeof PublicIpDnsOption.Type;

export const TargetStorageTier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("archive").annotate({ identifier: "TargetStorageTier" }),
);

export type TargetStorageTier = typeof TargetStorageTier.Type;

export const ExcessCapacityTerminationPolicy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("noTermination"),
      Schema.Literal("default"),
    ]).annotate({ identifier: "ExcessCapacityTerminationPolicy" }),
  );

export type ExcessCapacityTerminationPolicy1 =
  typeof ExcessCapacityTerminationPolicy1.Type;

export const TrafficMirrorNetworkService1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("amazon-dns").annotate({
      identifier: "TrafficMirrorNetworkService",
    }),
);

export type TrafficMirrorNetworkService1 =
  typeof TrafficMirrorNetworkService1.Type;

export const TrafficMirrorFilterRuleField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("destination-port-range"),
      Schema.Literal("source-port-range"),
      Schema.Literal("protocol"),
      Schema.Literal("description"),
    ]).annotate({ identifier: "TrafficMirrorFilterRuleField" }),
);

export type TrafficMirrorFilterRuleField =
  typeof TrafficMirrorFilterRuleField.Type;

export const TrafficMirrorSessionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("packet-length"),
    Schema.Literal("description"),
    Schema.Literal("virtual-network-id"),
  ]).annotate({ identifier: "TrafficMirrorSessionField" }),
);

export type TrafficMirrorSessionField = typeof TrafficMirrorSessionField.Type;

export const TransitGatewayAttachmentNatGatewaySupportValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({
      identifier: "TransitGatewayAttachmentNatGatewaySupportValue",
    }),
  );

export type TransitGatewayAttachmentNatGatewaySupportValue =
  typeof TransitGatewayAttachmentNatGatewaySupportValue.Type;

export const TransitGatewayAttachmentNatSystemRouteSupportValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({
      identifier: "TransitGatewayAttachmentNatSystemRouteSupportValue",
    }),
  );

export type TransitGatewayAttachmentNatSystemRouteSupportValue1 =
  typeof TransitGatewayAttachmentNatSystemRouteSupportValue1.Type;

export const TransitGatewayNatRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RuleNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      MatchSourceCidr: Schema.optionalKey(Schema.String),
      NatCidr: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TransitGatewayNatRuleRequest" }),
);

export type TransitGatewayNatRuleRequest =
  typeof TransitGatewayNatRuleRequest.Type;

export const ModifyVerifiedAccessEndpointRdsOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      RdsEndpoint: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Issuer: Schema.optionalKey(Schema.String),
      AuthorizationEndpoint: Schema.optionalKey(Schema.String),
      TokenEndpoint: Schema.optionalKey(Schema.String),
      UserInfoEndpoint: Schema.optionalKey(Schema.String),
      ClientId: Schema.optionalKey(Schema.String),
      ClientSecret: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Scope: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ModifyVerifiedAccessTrustProviderOidcOptions" }),
  );

export type ModifyVerifiedAccessTrustProviderOidcOptions =
  typeof ModifyVerifiedAccessTrustProviderOidcOptions.Type;

export const ModifyVerifiedAccessTrustProviderDeviceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PublicSigningKeyUrl: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "ModifyVerifiedAccessTrustProviderDeviceOptions",
    }),
  );

export type ModifyVerifiedAccessTrustProviderDeviceOptions =
  typeof ModifyVerifiedAccessTrustProviderDeviceOptions.Type;

export const ModifyVerifiedAccessNativeApplicationOidcOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PublicSigningKeyEndpoint: Schema.optionalKey(Schema.String),
      Issuer: Schema.optionalKey(Schema.String),
      AuthorizationEndpoint: Schema.optionalKey(Schema.String),
      TokenEndpoint: Schema.optionalKey(Schema.String),
      UserInfoEndpoint: Schema.optionalKey(Schema.String),
      ClientId: Schema.optionalKey(Schema.String),
      ClientSecret: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Scope: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "ModifyVerifiedAccessNativeApplicationOidcOptions",
    }),
  );

export type ModifyVerifiedAccessNativeApplicationOidcOptions =
  typeof ModifyVerifiedAccessNativeApplicationOidcOptions.Type;

export const InternetGatewayBlockMode1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("off"),
    Schema.Literal("block-bidirectional"),
    Schema.Literal("block-ingress"),
  ]).annotate({ identifier: "InternetGatewayBlockMode" }),
);

export type InternetGatewayBlockMode1 = typeof InternetGatewayBlockMode1.Type;

export const VpcEncryptionControlMode1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("monitor"), Schema.Literal("enforce")]).annotate(
    { identifier: "VpcEncryptionControlMode" },
  ),
);

export type VpcEncryptionControlMode1 = typeof VpcEncryptionControlMode1.Type;

export const PayerResponsibilityType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc-endpoint-account"),
    Schema.Literal("resource-gateway-account"),
    Schema.Literal("vpc-endpoint-service-account"),
  ]).annotate({ identifier: "PayerResponsibilityType" }),
);

export type PayerResponsibilityType1 = typeof PayerResponsibilityType1.Type;

export const PayerResponsibilityScope1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc-endpoint-charges"),
    Schema.Literal("resource-gateway-charges"),
  ]).annotate({ identifier: "PayerResponsibilityScope" }),
);

export type PayerResponsibilityScope1 = typeof PayerResponsibilityScope1.Type;

export const PayerResponsibility1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ServiceOwner").annotate({
    identifier: "PayerResponsibility",
  }),
);

export type PayerResponsibility1 = typeof PayerResponsibility1.Type;

export const PeeringConnectionOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AllowDnsResolutionFromRemoteVpc: Schema.optionalKey(Schema.Boolean),
      AllowEgressFromLocalClassicLinkToRemoteVpc: Schema.optionalKey(
        Schema.Boolean,
      ),
      AllowEgressFromLocalVpcToRemoteClassicLink: Schema.optionalKey(
        Schema.Boolean,
      ),
    }).annotate({ identifier: "PeeringConnectionOptionsRequest" }),
);

export type PeeringConnectionOptionsRequest =
  typeof PeeringConnectionOptionsRequest.Type;

export const VpcTenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("default").annotate({ identifier: "VpcTenancy" }),
);

export type VpcTenancy = typeof VpcTenancy.Type;

export const VpnTunnelBandwidth1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("standard"), Schema.Literal("large")]).annotate({
    identifier: "VpnTunnelBandwidth",
  }),
);

export type VpnTunnelBandwidth1 = typeof VpnTunnelBandwidth1.Type;

export const CidrAuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
    Signature: Schema.String,
  }).annotate({ identifier: "CidrAuthorizationContext" }),
);

export type CidrAuthorizationContext = typeof CidrAuthorizationContext.Type;

export const AsnAuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
    Signature: Schema.String,
  }).annotate({ identifier: "AsnAuthorizationContext" }),
);

export type AsnAuthorizationContext = typeof AsnAuthorizationContext.Type;

export const IpamCidrAuthorizationContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      Signature: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IpamCidrAuthorizationContext" }),
);

export type IpamCidrAuthorizationContext =
  typeof IpamCidrAuthorizationContext.Type;

export const VerificationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("remarks-x509"),
    Schema.Literal("dns-token"),
  ]).annotate({ identifier: "VerificationMethod" }),
);

export type VerificationMethod = typeof VerificationMethod.Type;

export const CurrencyCodeValues1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("USD").annotate({ identifier: "CurrencyCodeValues" }),
);

export type CurrencyCodeValues1 = typeof CurrencyCodeValues1.Type;

export const PurchaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceCount: Schema.Number.check(Schema.isFinite()),
    PurchaseToken: Schema.String,
  }).annotate({ identifier: "PurchaseRequest" }),
);

export type PurchaseRequest = typeof PurchaseRequest.Type;

export const TpmSupportValues1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("v2.0").annotate({ identifier: "TpmSupportValues" }),
);

export type TpmSupportValues1 = typeof TpmSupportValues1.Type;

export const ImdsSupportValues1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("v2.0").annotate({ identifier: "ImdsSupportValues" }),
);

export type ImdsSupportValues1 = typeof ImdsSupportValues1.Type;

export const ArchitectureValues1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("i386"),
    Schema.Literal("x86_64"),
    Schema.Literal("arm64"),
    Schema.Literal("x86_64_mac"),
    Schema.Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureValues" }),
);

export type ArchitectureValues1 = typeof ArchitectureValues1.Type;

export const RegisterInstanceTagAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IncludeAllTagsOfInstance: Schema.optionalKey(Schema.Boolean),
      InstanceTagKeys: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      SupportedInstanceTypes: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(24),
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
      ),
      UnsupportedInstanceTypes: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(24),
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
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
  Schema.Union([Schema.Literal("ok"), Schema.Literal("impaired")]).annotate({
    identifier: "ReportStatusType",
  }),
);

export type ReportStatusType = typeof ReportStatusType.Type;

export const ReportInstanceReasonCodes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("instance-stuck-in-state"),
    Schema.Literal("unresponsive"),
    Schema.Literal("not-accepting-credentials"),
    Schema.Literal("password-not-available"),
    Schema.Literal("performance-network"),
    Schema.Literal("performance-instance-store"),
    Schema.Literal("performance-ebs-volume"),
    Schema.Literal("performance-other"),
    Schema.Literal("other"),
  ]).annotate({ identifier: "ReportInstanceReasonCodes" }),
);

export type ReportInstanceReasonCodes = typeof ReportInstanceReasonCodes.Type;

export const InstanceInterruptionBehavior1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("hibernate"),
      Schema.Literal("stop"),
      Schema.Literal("terminate"),
    ]).annotate({ identifier: "InstanceInterruptionBehavior" }),
);

export type InstanceInterruptionBehavior1 =
  typeof InstanceInterruptionBehavior1.Type;

export const SpotInstanceType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("one-time"),
    Schema.Literal("persistent"),
  ]).annotate({ identifier: "SpotInstanceType" }),
);

export type SpotInstanceType1 = typeof SpotInstanceType1.Type;

export const ResetFpgaImageAttributeName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("loadPermission").annotate({
      identifier: "ResetFpgaImageAttributeName",
    }),
);

export type ResetFpgaImageAttributeName =
  typeof ResetFpgaImageAttributeName.Type;

export const ResetImageAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("launchPermission").annotate({
    identifier: "ResetImageAttributeName",
  }),
);

export type ResetImageAttributeName = typeof ResetImageAttributeName.Type;

export const RunInstancesMonitoringEnabled1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Enabled: Schema.Boolean,
    }).annotate({ identifier: "RunInstancesMonitoringEnabled" }),
);

export type RunInstancesMonitoringEnabled1 =
  typeof RunInstancesMonitoringEnabled1.Type;

export const ElasticGpuSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.String,
  }).annotate({ identifier: "ElasticGpuSpecification" }),
);

export type ElasticGpuSpecification = typeof ElasticGpuSpecification.Type;

export const ElasticInferenceAccelerator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: Schema.String,
      Count: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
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
    Schema.Struct({
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(Schema.String),
      Version: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const CreditSpecificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CpuCredits: Schema.String,
  }).annotate({ identifier: "CreditSpecificationRequest" }),
);

export type CreditSpecificationRequest = typeof CreditSpecificationRequest.Type;

export const HibernationOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Configured: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "HibernationOptionsRequest" }),
);

export type HibernationOptionsRequest = typeof HibernationOptionsRequest.Type;

export const LicenseConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LicenseConfigurationArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LicenseConfigurationRequest" }),
);

export type LicenseConfigurationRequest =
  typeof LicenseConfigurationRequest.Type;

export const ShutdownBehavior1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("stop"), Schema.Literal("terminate")]).annotate({
    identifier: "ShutdownBehavior",
  }),
);

export type ShutdownBehavior1 = typeof ShutdownBehavior1.Type;

export const SecurityGroupRuleDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecurityGroupRuleId: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "SecurityGroupRuleDescription" }),
);

export type SecurityGroupRuleDescription =
  typeof SecurityGroupRuleDescription.Type;

export const ResourceType1 = /* @__PURE__ */ initializeSchema(() =>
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

export type ResourceType1 = typeof ResourceType1.Type;

export const AmdSevSnp1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AmdSevSnp" }),
);

export type AmdSevSnp1 = typeof AmdSevSnp1.Type;

export const EnaSrdUdpSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "EnaSrdUdpSpecification" }),
);

export type EnaSrdUdpSpecification = typeof EnaSrdUdpSpecification.Type;

export const UserIdGroupPair1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    UserId: Schema.optionalKey(Schema.String),
    GroupName: Schema.optionalKey(Schema.String),
    GroupId: Schema.optionalKey(Schema.String),
    VpcId: Schema.optionalKey(Schema.String),
    VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
    PeeringStatus: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "UserIdGroupPair" }),
);

export type UserIdGroupPair1 = typeof UserIdGroupPair1.Type;

export const IpRange1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    CidrIp: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "IpRange" }),
);

export type IpRange1 = typeof IpRange1.Type;

export const Ipv6Range1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    CidrIpv6: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Ipv6Range" }),
);

export type Ipv6Range1 = typeof Ipv6Range1.Type;

export const PrefixListId1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    PrefixListId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PrefixListId" }),
);

export type PrefixListId1 = typeof PrefixListId1.Type;

export const S3Storage1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AWSAccessKeyId: Schema.optionalKey(Schema.String),
    Bucket: Schema.optionalKey(Schema.String),
    Prefix: Schema.optionalKey(Schema.String),
    UploadPolicy: Schema.optionalKey(Schema.String),
    UploadPolicySignature: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "S3Storage" }),
);

export type S3Storage1 = typeof S3Storage1.Type;

export const HealthCheckPathSourceRequestObject =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubnetId: Schema.optionalKey(Schema.String),
      SecurityGroupId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "HealthCheckPathSourceRequestObject" }),
  );

export type HealthCheckPathSourceRequestObject =
  typeof HealthCheckPathSourceRequestObject.Type;

export const HealthCheckPathDestinationRequestObject =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubnetId: Schema.optionalKey(Schema.String),
      SecurityGroupId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "HealthCheckPathDestinationRequestObject" }),
  );

export type HealthCheckPathDestinationRequestObject =
  typeof HealthCheckPathDestinationRequestObject.Type;

export const VCpuCountRangeRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.Number.check(Schema.isFinite()),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "VCpuCountRangeRequest" }),
);

export type VCpuCountRangeRequest1 = typeof VCpuCountRangeRequest1.Type;

export const MemoryMiBRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.Number.check(Schema.isFinite()),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest1 = typeof MemoryMiBRequest1.Type;

export const CpuManufacturer1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("intel"),
    Schema.Literal("amd"),
    Schema.Literal("amazon-web-services"),
    Schema.Literal("apple"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer1 = typeof CpuManufacturer1.Type;

export const MemoryGiBPerVCpuRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
  }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
);

export type MemoryGiBPerVCpuRequest1 = typeof MemoryGiBPerVCpuRequest1.Type;

export const InstanceGeneration1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("current"),
    Schema.Literal("previous"),
  ]).annotate({ identifier: "InstanceGeneration" }),
);

export type InstanceGeneration1 = typeof InstanceGeneration1.Type;

export const BareMetal1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal1 = typeof BareMetal1.Type;

export const BurstablePerformance1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance1 = typeof BurstablePerformance1.Type;

export const NetworkInterfaceCountRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
);

export type NetworkInterfaceCountRequest1 =
  typeof NetworkInterfaceCountRequest1.Type;

export const LocalStorage1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage1 = typeof LocalStorage1.Type;

export const LocalStorageType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("hdd"), Schema.Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType1 = typeof LocalStorageType1.Type;

export const TotalLocalStorageGBRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Min: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
      Max: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
    }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
);

export type TotalLocalStorageGBRequest1 =
  typeof TotalLocalStorageGBRequest1.Type;

export const BaselineEbsBandwidthMbpsRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
  );

export type BaselineEbsBandwidthMbpsRequest1 =
  typeof BaselineEbsBandwidthMbpsRequest1.Type;

export const AcceleratorType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("gpu"),
    Schema.Literal("fpga"),
    Schema.Literal("inference"),
    Schema.Literal("media"),
  ]).annotate({ identifier: "AcceleratorType" }),
);

export type AcceleratorType1 = typeof AcceleratorType1.Type;

export const AcceleratorCountRequest1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "AcceleratorCountRequest" }),
);

export type AcceleratorCountRequest1 = typeof AcceleratorCountRequest1.Type;

export const AcceleratorManufacturer1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("amazon-web-services"),
    Schema.Literal("amd"),
    Schema.Literal("nvidia"),
    Schema.Literal("xilinx"),
    Schema.Literal("habana"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer1 = typeof AcceleratorManufacturer1.Type;

export const AcceleratorName1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("a100"),
    Schema.Literal("inferentia"),
    Schema.Literal("k520"),
    Schema.Literal("k80"),
    Schema.Literal("m60"),
    Schema.Literal("radeon-pro-v520"),
    Schema.Literal("t4"),
    Schema.Literal("vu9p"),
    Schema.Literal("v100"),
    Schema.Literal("a10g"),
    Schema.Literal("h100"),
    Schema.Literal("t4g"),
    Schema.Literal("l40s"),
    Schema.Literal("l4"),
    Schema.Literal("gaudi-hl-205"),
    Schema.Literal("inferentia2"),
    Schema.Literal("trainium"),
    Schema.Literal("trainium2"),
    Schema.Literal("u30"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName1 = typeof AcceleratorName1.Type;

export const AcceleratorTotalMemoryMiBRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
  );

export type AcceleratorTotalMemoryMiBRequest1 =
  typeof AcceleratorTotalMemoryMiBRequest1.Type;

export const NetworkBandwidthGbpsRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Min: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
      Max: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
    }).annotate({ identifier: "NetworkBandwidthGbpsRequest" }),
);

export type NetworkBandwidthGbpsRequest1 =
  typeof NetworkBandwidthGbpsRequest1.Type;

export const ClientVpnAuthenticationType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("certificate-authentication"),
      Schema.Literal("directory-service-authentication"),
      Schema.Literal("federated-authentication"),
    ]).annotate({ identifier: "ClientVpnAuthenticationType" }),
);

export type ClientVpnAuthenticationType1 =
  typeof ClientVpnAuthenticationType1.Type;

export const DirectoryServiceAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DirectoryId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DirectoryServiceAuthenticationRequest" }),
  );

export type DirectoryServiceAuthenticationRequest =
  typeof DirectoryServiceAuthenticationRequest.Type;

export const CertificateAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRootCertificateChainArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CertificateAuthenticationRequest" }),
  );

export type CertificateAuthenticationRequest =
  typeof CertificateAuthenticationRequest.Type;

export const FederatedAuthenticationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SAMLProviderArn: Schema.optionalKey(Schema.String),
      SelfServiceSAMLProviderArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "FederatedAuthenticationRequest" }),
);

export type FederatedAuthenticationRequest =
  typeof FederatedAuthenticationRequest.Type;

export const SpotAllocationStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("lowest-price"),
    Schema.Literal("diversified"),
    Schema.Literal("capacity-optimized"),
    Schema.Literal("capacity-optimized-prioritized"),
    Schema.Literal("price-capacity-optimized"),
  ]).annotate({ identifier: "SpotAllocationStrategy" }),
);

export type SpotAllocationStrategy1 = typeof SpotAllocationStrategy1.Type;

export const SpotInstanceInterruptionBehavior1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("hibernate"),
      Schema.Literal("stop"),
      Schema.Literal("terminate"),
    ]).annotate({ identifier: "SpotInstanceInterruptionBehavior" }),
  );

export type SpotInstanceInterruptionBehavior1 =
  typeof SpotInstanceInterruptionBehavior1.Type;

export const FleetOnDemandAllocationStrategy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("lowest-price"),
      Schema.Literal("prioritized"),
    ]).annotate({ identifier: "FleetOnDemandAllocationStrategy" }),
  );

export type FleetOnDemandAllocationStrategy1 =
  typeof FleetOnDemandAllocationStrategy1.Type;

export const ReservedCapacityAllocationStrategy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("prioritized").annotate({
      identifier: "ReservedCapacityAllocationStrategy",
    }),
  );

export type ReservedCapacityAllocationStrategy1 =
  typeof ReservedCapacityAllocationStrategy1.Type;

export const FleetReservationType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("on-demand-capacity-reservation"),
    Schema.Literal("capacity-block"),
    Schema.Literal("interruptible-capacity-reservation"),
  ]).annotate({ identifier: "FleetReservationType" }),
);

export type FleetReservationType1 = typeof FleetReservationType1.Type;

export const FleetCapacityReservationTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      CapacityReservationResourceGroupArns: Schema.optionalKey(
        Schema.Array(Schema.String),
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
    Schema.Struct({
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
      Version: Schema.optionalKey(Schema.String),
      LaunchTemplateSpecificationUserData: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }).annotate({ identifier: "FleetLaunchTemplateSpecificationRequest" }),
  );

export type FleetLaunchTemplateSpecificationRequest =
  typeof FleetLaunchTemplateSpecificationRequest.Type;

export const DefaultTargetCapacityType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("spot"),
    Schema.Literal("on-demand"),
    Schema.Literal("capacity-block"),
    Schema.Literal("reserved-capacity"),
  ]).annotate({ identifier: "DefaultTargetCapacityType" }),
);

export type DefaultTargetCapacityType1 = typeof DefaultTargetCapacityType1.Type;

export const DestinationFileFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("plain-text"),
    Schema.Literal("parquet"),
  ]).annotate({ identifier: "DestinationFileFormat" }),
);

export type DestinationFileFormat1 = typeof DestinationFileFormat1.Type;

export const TaggableResourceType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("network-interface"),
    Schema.Literal("instance"),
    Schema.Literal("auto-scaling-group"),
  ]).annotate({ identifier: "TaggableResourceType" }),
);

export type TaggableResourceType1 = typeof TaggableResourceType1.Type;

export const ImageUsageResourceTypeOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OptionName: Schema.optionalKey(Schema.String),
      OptionValues: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Schema.Union([
    Schema.Literal("sunday"),
    Schema.Literal("monday"),
    Schema.Literal("tuesday"),
    Schema.Literal("wednesday"),
    Schema.Literal("thursday"),
    Schema.Literal("friday"),
    Schema.Literal("saturday"),
  ]).annotate({ identifier: "WeekDay" }),
);

export type WeekDay1 = typeof WeekDay1.Type;

export const ContainerFormat1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ova").annotate({ identifier: "ContainerFormat" }),
);

export type ContainerFormat1 = typeof ContainerFormat1.Type;

export const IpamPoolSourceResourceType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("vpc").annotate({
      identifier: "IpamPoolSourceResourceType",
    }),
);

export type IpamPoolSourceResourceType1 =
  typeof IpamPoolSourceResourceType1.Type;

export const IpamPrefixListResolverRuleType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("static-cidr"),
      Schema.Literal("ipam-resource-cidr"),
      Schema.Literal("ipam-pool-cidr"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleType" }),
);

export type IpamPrefixListResolverRuleType1 =
  typeof IpamPrefixListResolverRuleType1.Type;

export const IpamScopeExternalAuthorityType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("infoblox").annotate({
      identifier: "IpamScopeExternalAuthorityType",
    }),
);

export type IpamScopeExternalAuthorityType1 =
  typeof IpamScopeExternalAuthorityType1.Type;

export const LaunchTemplateIamInstanceProfileSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "LaunchTemplateIamInstanceProfileSpecificationRequest",
    }),
  );

export type LaunchTemplateIamInstanceProfileSpecificationRequest =
  typeof LaunchTemplateIamInstanceProfileSpecificationRequest.Type;

export const LaunchTemplatesMonitoringRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "LaunchTemplatesMonitoringRequest" }),
  );

export type LaunchTemplatesMonitoringRequest =
  typeof LaunchTemplatesMonitoringRequest.Type;

export const LaunchTemplateElasticInferenceAccelerator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Type: Schema.String,
      Count: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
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
    Schema.Struct({
      LicenseConfigurationArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LaunchTemplateLicenseConfigurationRequest" }),
  );

export type LaunchTemplateLicenseConfigurationRequest =
  typeof LaunchTemplateLicenseConfigurationRequest.Type;

export const LaunchTemplateHibernationOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Configured: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "LaunchTemplateHibernationOptionsRequest" }),
  );

export type LaunchTemplateHibernationOptionsRequest =
  typeof LaunchTemplateHibernationOptionsRequest.Type;

export const LaunchTemplateEnclaveOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "LaunchTemplateEnclaveOptionsRequest" }),
  );

export type LaunchTemplateEnclaveOptionsRequest =
  typeof LaunchTemplateEnclaveOptionsRequest.Type;

export const RequestFilterPortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FromPort: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    ToPort: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "RequestFilterPortRange" }),
);

export type RequestFilterPortRange = typeof RequestFilterPortRange.Type;

export const RouteServerPeerLivenessMode1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("bfd"),
      Schema.Literal("bgp-keepalive"),
    ]).annotate({ identifier: "RouteServerPeerLivenessMode" }),
);

export type RouteServerPeerLivenessMode1 =
  typeof RouteServerPeerLivenessMode1.Type;

export const AutoAcceptSharedAttachmentsValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "AutoAcceptSharedAttachmentsValue" }),
  );

export type AutoAcceptSharedAttachmentsValue1 =
  typeof AutoAcceptSharedAttachmentsValue1.Type;

export const DefaultRouteTableAssociationValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "DefaultRouteTableAssociationValue" }),
  );

export type DefaultRouteTableAssociationValue1 =
  typeof DefaultRouteTableAssociationValue1.Type;

export const DefaultRouteTablePropagationValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "DefaultRouteTablePropagationValue" }),
  );

export type DefaultRouteTablePropagationValue1 =
  typeof DefaultRouteTablePropagationValue1.Type;

export const VpnEcmpSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "VpnEcmpSupportValue",
  }),
);

export type VpnEcmpSupportValue1 = typeof VpnEcmpSupportValue1.Type;

export const DnsSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "DnsSupportValue",
  }),
);

export type DnsSupportValue1 = typeof DnsSupportValue1.Type;

export const SecurityGroupReferencingSupportValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "SecurityGroupReferencingSupportValue" }),
  );

export type SecurityGroupReferencingSupportValue1 =
  typeof SecurityGroupReferencingSupportValue1.Type;

export const MulticastSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "MulticastSupportValue",
  }),
);

export type MulticastSupportValue1 = typeof MulticastSupportValue1.Type;

export const ProtocolValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("gre").annotate({ identifier: "ProtocolValue" }),
);

export type ProtocolValue1 = typeof ProtocolValue1.Type;

export const Igmpv2SupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "Igmpv2SupportValue",
  }),
);

export type Igmpv2SupportValue1 = typeof Igmpv2SupportValue1.Type;

export const StaticSourcesSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "StaticSourcesSupportValue",
  }),
);

export type StaticSourcesSupportValue1 = typeof StaticSourcesSupportValue1.Type;

export const AutoAcceptSharedAssociationsValue1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "AutoAcceptSharedAssociationsValue" }),
  );

export type AutoAcceptSharedAssociationsValue1 =
  typeof AutoAcceptSharedAssociationsValue1.Type;

export const DynamicRoutingValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "DynamicRoutingValue",
  }),
);

export type DynamicRoutingValue1 = typeof DynamicRoutingValue1.Type;

export const TransitGatewayRequestPolicyRuleMetaData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MetaDataKey: Schema.optionalKey(Schema.String),
      MetaDataValue: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TransitGatewayRequestPolicyRuleMetaData" }),
  );

export type TransitGatewayRequestPolicyRuleMetaData =
  typeof TransitGatewayRequestPolicyRuleMetaData.Type;

export const Ipv6SupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "Ipv6SupportValue",
  }),
);

export type Ipv6SupportValue1 = typeof Ipv6SupportValue1.Type;

export const ApplianceModeSupportValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "ApplianceModeSupportValue",
  }),
);

export type ApplianceModeSupportValue1 = typeof ApplianceModeSupportValue1.Type;

export const VerifiedAccessEndpointProtocol1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("http"),
      Schema.Literal("https"),
      Schema.Literal("tcp"),
    ]).annotate({ identifier: "VerifiedAccessEndpointProtocol" }),
);

export type VerifiedAccessEndpointProtocol1 =
  typeof VerifiedAccessEndpointProtocol1.Type;

export const CreateVerifiedAccessEndpointPortRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FromPort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ToPort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "CreateVerifiedAccessEndpointPortRange" }),
  );

export type CreateVerifiedAccessEndpointPortRange =
  typeof CreateVerifiedAccessEndpointPortRange.Type;

export const DnsRecordIpType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("ipv6"),
    Schema.Literal("service-defined"),
  ]).annotate({ identifier: "DnsRecordIpType" }),
);

export type DnsRecordIpType1 = typeof DnsRecordIpType1.Type;

export const TunnelInsideIpVersion1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "TunnelInsideIpVersion",
  }),
);

export type TunnelInsideIpVersion1 = typeof TunnelInsideIpVersion1.Type;

export const ImageReferenceResourceType1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ec2:Instance"),
      Schema.Literal("ec2:LaunchTemplate"),
      Schema.Literal("ssm:Parameter"),
      Schema.Literal("imagebuilder:ImageRecipe"),
      Schema.Literal("imagebuilder:ContainerRecipe"),
    ]).annotate({ identifier: "ImageReferenceResourceType" }),
);

export type ImageReferenceResourceType1 =
  typeof ImageReferenceResourceType1.Type;

export const PeriodType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("five-minutes"),
    Schema.Literal("fifteen-minutes"),
    Schema.Literal("one-hour"),
    Schema.Literal("three-hours"),
    Schema.Literal("one-day"),
    Schema.Literal("one-week"),
  ]).annotate({ identifier: "PeriodType" }),
);

export type PeriodType1 = typeof PeriodType1.Type;

export const UserBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3Bucket: Schema.optionalKey(Schema.String),
    S3Key: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "UserBucket" }),
);

export type UserBucket = typeof UserBucket.Type;

export const UserData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Data: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "UserData", format: "password" }),
);

export type UserData = typeof UserData.Type;

export const EbsInstanceBlockDeviceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VolumeId: Schema.optionalKey(Schema.String),
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "EbsInstanceBlockDeviceSpecification" }),
  );

export type EbsInstanceBlockDeviceSpecification =
  typeof EbsInstanceBlockDeviceSpecification.Type;

export const CapacityReservationPreference1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("capacity-reservations-only"),
      Schema.Literal("open"),
      Schema.Literal("none"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference1 =
  typeof CapacityReservationPreference1.Type;

export const CapacityReservationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CapacityReservationId: Schema.optionalKey(Schema.String),
    CapacityReservationResourceGroupArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CapacityReservationTarget" }),
);

export type CapacityReservationTarget = typeof CapacityReservationTarget.Type;

export const Scope1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Availability Zone"),
    Schema.Literal("Region"),
  ]).annotate({ identifier: "scope" }),
);

export type Scope1 = typeof Scope1.Type;

export const SecurityGroupRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpProtocol: Schema.optionalKey(Schema.String),
    FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    CidrIpv4: Schema.optionalKey(Schema.String),
    CidrIpv6: Schema.optionalKey(Schema.String),
    PrefixListId: Schema.optionalKey(Schema.String),
    ReferencedGroupId: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SecurityGroupRuleRequest" }),
);

export type SecurityGroupRuleRequest = typeof SecurityGroupRuleRequest.Type;

export const FleetLaunchTemplateSpecification1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
      Version: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "FleetLaunchTemplateSpecification" }),
  );

export type FleetLaunchTemplateSpecification1 =
  typeof FleetLaunchTemplateSpecification1.Type;

export const EncryptionSupportOptionValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "EncryptionSupportOptionValue" }),
);

export type EncryptionSupportOptionValue =
  typeof EncryptionSupportOptionValue.Type;

export const ModifyVerifiedAccessEndpointPortRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FromPort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ToPort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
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
    Schema.Struct({
      Enabled: Schema.Boolean,
      BucketName: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
      BucketOwner: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "VerifiedAccessLogS3DestinationOptions" }),
  );

export type VerifiedAccessLogS3DestinationOptions =
  typeof VerifiedAccessLogS3DestinationOptions.Type;

export const VerifiedAccessLogCloudWatchLogsDestinationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Enabled: Schema.Boolean,
      LogGroup: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "VerifiedAccessLogCloudWatchLogsDestinationOptions",
    }),
  );

export type VerifiedAccessLogCloudWatchLogsDestinationOptions =
  typeof VerifiedAccessLogCloudWatchLogsDestinationOptions.Type;

export const VerifiedAccessLogKinesisDataFirehoseDestinationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Enabled: Schema.Boolean,
      DeliveryStream: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "VerifiedAccessLogKinesisDataFirehoseDestinationOptions",
    }),
  );

export type VerifiedAccessLogKinesisDataFirehoseDestinationOptions =
  typeof VerifiedAccessLogKinesisDataFirehoseDestinationOptions.Type;

export const Phase1EncryptionAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Phase1EncryptionAlgorithmsRequestListValue" }),
  );

export type Phase1EncryptionAlgorithmsRequestListValue =
  typeof Phase1EncryptionAlgorithmsRequestListValue.Type;

export const Phase2EncryptionAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Phase2EncryptionAlgorithmsRequestListValue" }),
  );

export type Phase2EncryptionAlgorithmsRequestListValue =
  typeof Phase2EncryptionAlgorithmsRequestListValue.Type;

export const Phase1IntegrityAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Phase1IntegrityAlgorithmsRequestListValue" }),
  );

export type Phase1IntegrityAlgorithmsRequestListValue =
  typeof Phase1IntegrityAlgorithmsRequestListValue.Type;

export const Phase2IntegrityAlgorithmsRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Phase2IntegrityAlgorithmsRequestListValue" }),
  );

export type Phase2IntegrityAlgorithmsRequestListValue =
  typeof Phase2IntegrityAlgorithmsRequestListValue.Type;

export const Phase1DHGroupNumbersRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "Phase1DHGroupNumbersRequestListValue" }),
  );

export type Phase1DHGroupNumbersRequestListValue =
  typeof Phase1DHGroupNumbersRequestListValue.Type;

export const Phase2DHGroupNumbersRequestListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "Phase2DHGroupNumbersRequestListValue" }),
  );

export type Phase2DHGroupNumbersRequestListValue =
  typeof Phase2DHGroupNumbersRequestListValue.Type;

export const IKEVersionsRequestListValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IKEVersionsRequestListValue" }),
);

export type IKEVersionsRequestListValue =
  typeof IKEVersionsRequestListValue.Type;

export const DeprecationTimeConditionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MaximumDaysSinceDeprecated: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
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
    Schema.Struct({
      MaximumDaysSinceCreated: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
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
    Schema.Struct({
      WatermarkKey: Schema.optionalKey(Schema.String),
      SourceImageRegion: Schema.optionalKey(Schema.String),
      MaximumDaysSinceSourceImageCreated: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      MaximumDaysSinceWatermarkCreated: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    }).annotate({ identifier: "ImageWatermarkFilterRequest" }),
);

export type ImageWatermarkFilterRequest =
  typeof ImageWatermarkFilterRequest.Type;

export const AllocationStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("lowestPrice"),
    Schema.Literal("diversified"),
    Schema.Literal("capacityOptimized"),
    Schema.Literal("capacityOptimizedPrioritized"),
    Schema.Literal("priceCapacityOptimized"),
  ]).annotate({ identifier: "AllocationStrategy" }),
);

export type AllocationStrategy1 = typeof AllocationStrategy1.Type;

export const OnDemandAllocationStrategy1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("lowestPrice"),
      Schema.Literal("prioritized"),
    ]).annotate({ identifier: "OnDemandAllocationStrategy" }),
);

export type OnDemandAllocationStrategy1 =
  typeof OnDemandAllocationStrategy1.Type;

export const MarketType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("spot"),
    Schema.Literal("capacity-block"),
    Schema.Literal("interruptible-capacity-reservation"),
    Schema.Literal("on-demand"),
  ]).annotate({ identifier: "MarketType" }),
);

export type MarketType1 = typeof MarketType1.Type;

export const AmdSevSnpSpecification1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AmdSevSnpSpecification" }),
);

export type AmdSevSnpSpecification1 = typeof AmdSevSnpSpecification1.Type;

export const InstanceSecondaryInterfacePrivateIpAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PrivateIpAddress: Schema.String,
    }).annotate({
      identifier: "InstanceSecondaryInterfacePrivateIpAddressRequest",
    }),
  );

export type InstanceSecondaryInterfacePrivateIpAddressRequest =
  typeof InstanceSecondaryInterfacePrivateIpAddressRequest.Type;

export const SecondaryInterfaceType1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("secondary").annotate({
    identifier: "SecondaryInterfaceType",
  }),
);

export type SecondaryInterfaceType1 = typeof SecondaryInterfaceType1.Type;

export const ScheduledInstancesIamInstanceProfile =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ScheduledInstancesIamInstanceProfile" }),
  );

export type ScheduledInstancesIamInstanceProfile =
  typeof ScheduledInstancesIamInstanceProfile.Type;

export const ScheduledInstancesMonitoring = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ScheduledInstancesMonitoring" }),
);

export type ScheduledInstancesMonitoring =
  typeof ScheduledInstancesMonitoring.Type;

export const ScheduledInstancesPlacement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AvailabilityZone: Schema.optionalKey(Schema.String),
      GroupName: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ScheduledInstancesPlacement" }),
);

export type ScheduledInstancesPlacement =
  typeof ScheduledInstancesPlacement.Type;

export const ClientVpnDeviceTrustProviderType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("crowdstrike"),
      Schema.Literal("jamf"),
      Schema.Literal("jumpcloud"),
    ]).annotate({ identifier: "ClientVpnDeviceTrustProviderType" }),
  );

export type ClientVpnDeviceTrustProviderType1 =
  typeof ClientVpnDeviceTrustProviderType1.Type;

export const FleetCapacityReservationUsageStrategy1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("use-capacity-reservations-first").annotate({
      identifier: "FleetCapacityReservationUsageStrategy",
    }),
  );

export type FleetCapacityReservationUsageStrategy1 =
  typeof FleetCapacityReservationUsageStrategy1.Type;

export const ReservedCapacityFallbackMarketType1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("on-demand").annotate({
      identifier: "ReservedCapacityFallbackMarketType",
    }),
  );

export type ReservedCapacityFallbackMarketType1 =
  typeof ReservedCapacityFallbackMarketType1.Type;

export const FleetIamInstanceProfileSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "FleetIamInstanceProfileSpecificationRequest" }),
  );

export type FleetIamInstanceProfileSpecificationRequest =
  typeof FleetIamInstanceProfileSpecificationRequest.Type;

export const IpamPrefixListResolverRuleConditionOperation1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("equals"),
      Schema.Literal("not-equals"),
      Schema.Literal("subnet-of"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleConditionOperation" }),
  );

export type IpamPrefixListResolverRuleConditionOperation1 =
  typeof IpamPrefixListResolverRuleConditionOperation1.Type;

export const InstanceIpv6AddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Ipv6Address: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "InstanceIpv6AddressRequest" }),
);

export type InstanceIpv6AddressRequest = typeof InstanceIpv6AddressRequest.Type;

export const LaunchTemplateHttpTokensState1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("optional"),
      Schema.Literal("required"),
    ]).annotate({ identifier: "LaunchTemplateHttpTokensState" }),
);

export type LaunchTemplateHttpTokensState1 =
  typeof LaunchTemplateHttpTokensState1.Type;

export const LaunchTemplateInstanceMetadataEndpointState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "LaunchTemplateInstanceMetadataEndpointState" }),
  );

export type LaunchTemplateInstanceMetadataEndpointState1 =
  typeof LaunchTemplateInstanceMetadataEndpointState1.Type;

export const LaunchTemplateInstanceMetadataProtocolIpv61 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "LaunchTemplateInstanceMetadataProtocolIpv6" }),
  );

export type LaunchTemplateInstanceMetadataProtocolIpv61 =
  typeof LaunchTemplateInstanceMetadataProtocolIpv61.Type;

export const LaunchTemplateInstanceMetadataTagsState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "LaunchTemplateInstanceMetadataTagsState" }),
  );

export type LaunchTemplateInstanceMetadataTagsState1 =
  typeof LaunchTemplateInstanceMetadataTagsState1.Type;

export const LaunchTemplateAutoRecoveryState1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("default"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "LaunchTemplateAutoRecoveryState" }),
  );

export type LaunchTemplateAutoRecoveryState1 =
  typeof LaunchTemplateAutoRecoveryState1.Type;

export const SecondaryInterfacePrivateIpAddressSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PrivateIpAddress: Schema.optionalKey(Schema.String),
    }).annotate({
      identifier: "SecondaryInterfacePrivateIpAddressSpecificationRequest",
    }),
  );

export type SecondaryInterfacePrivateIpAddressSpecificationRequest =
  typeof SecondaryInterfacePrivateIpAddressSpecificationRequest.Type;

export const ResourceStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resources: Schema.optionalKey(Schema.Array(Schema.String)),
    ResourceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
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

export const ImageReferenceOptionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("state-name"),
    Schema.Literal("version-depth"),
  ]).annotate({ identifier: "ImageReferenceOptionName" }),
);

export type ImageReferenceOptionName = typeof ImageReferenceOptionName.Type;

export const FilterByDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("resource-region"),
    Schema.Literal("availability-zone-id"),
    Schema.Literal("account-id"),
    Schema.Literal("account-name"),
    Schema.Literal("instance-family"),
    Schema.Literal("instance-type"),
    Schema.Literal("instance-platform"),
    Schema.Literal("reservation-arn"),
    Schema.Literal("reservation-id"),
    Schema.Literal("reservation-type"),
    Schema.Literal("reservation-create-timestamp"),
    Schema.Literal("reservation-start-timestamp"),
    Schema.Literal("reservation-end-timestamp"),
    Schema.Literal("reservation-end-date-type"),
    Schema.Literal("tenancy"),
    Schema.Literal("reservation-state"),
    Schema.Literal("reservation-instance-match-criteria"),
    Schema.Literal("reservation-unused-financial-owner"),
  ]).annotate({ identifier: "FilterByDimension" }),
);

export type FilterByDimension = typeof FilterByDimension.Type;

export const Comparison = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("equals"), Schema.Literal("in")]).annotate({
    identifier: "Comparison",
  }),
);

export type Comparison = typeof Comparison.Type;

export const PartitionLoadFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("none"),
    Schema.Literal("daily"),
    Schema.Literal("weekly"),
    Schema.Literal("monthly"),
  ]).annotate({ identifier: "PartitionLoadFrequency" }),
);

export type PartitionLoadFrequency = typeof PartitionLoadFrequency.Type;

export const PermissionGroup1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("all").annotate({ identifier: "PermissionGroup" }),
);

export type PermissionGroup1 = typeof PermissionGroup1.Type;

export const CloudWatchLogOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LogEnabled: Schema.optionalKey(Schema.Boolean),
      LogGroupArn: Schema.optionalKey(Schema.String),
      LogOutputFormat: Schema.optionalKey(Schema.String),
      BgpLogEnabled: Schema.optionalKey(Schema.Boolean),
      BgpLogGroupArn: Schema.optionalKey(Schema.String),
      BgpLogOutputFormat: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CloudWatchLogOptionsSpecification" }),
  );

export type CloudWatchLogOptionsSpecification =
  typeof CloudWatchLogOptionsSpecification.Type;

export const SeverityLabel1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("informational"),
    Schema.Literal("low"),
    Schema.Literal("medium"),
    Schema.Literal("high"),
    Schema.Literal("critical"),
  ]).annotate({ identifier: "SeverityLabel" }),
);

export type SeverityLabel1 = typeof SeverityLabel1.Type;

export const SpotFleetMonitoring1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "SpotFleetMonitoring" }),
);

export type SpotFleetMonitoring1 = typeof SpotFleetMonitoring1.Type;

export const GroupIdentifier1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupId: Schema.optionalKey(Schema.String),
    GroupName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "GroupIdentifier" }),
);

export type GroupIdentifier1 = typeof GroupIdentifier1.Type;

export const EnaSrdUdpSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "EnaSrdUdpSpecificationRequest" }),
);

export type EnaSrdUdpSpecificationRequest1 =
  typeof EnaSrdUdpSpecificationRequest1.Type;

export const ScheduledInstancesEbs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    SnapshotId: Schema.optionalKey(Schema.String),
    VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    VolumeType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ScheduledInstancesEbs" }),
);

export type ScheduledInstancesEbs = typeof ScheduledInstancesEbs.Type;

export const ScheduledInstancesIpv6Address = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv6Address: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ScheduledInstancesIpv6Address" }),
);

export type ScheduledInstancesIpv6Address =
  typeof ScheduledInstancesIpv6Address.Type;

export const ScheduledInstancesPrivateIpAddressConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Primary: Schema.optionalKey(Schema.Boolean),
      PrivateIpAddress: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ScheduledInstancesPrivateIpAddressConfig" }),
  );

export type ScheduledInstancesPrivateIpAddressConfig =
  typeof ScheduledInstancesPrivateIpAddressConfig.Type;

export const PerformanceFactorReferenceRequest1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceFamily: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PerformanceFactorReferenceRequest" }),
  );

export type PerformanceFactorReferenceRequest1 =
  typeof PerformanceFactorReferenceRequest1.Type;

export const FleetReplacementStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("launch"),
    Schema.Literal("launch-before-terminate"),
  ]).annotate({ identifier: "FleetReplacementStrategy" }),
);

export type FleetReplacementStrategy1 = typeof FleetReplacementStrategy1.Type;

export const FleetHttpTokensState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("optional"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "FleetHttpTokensState" }),
);

export type FleetHttpTokensState = typeof FleetHttpTokensState.Type;

export const FleetInstanceMetadataEndpointState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "FleetInstanceMetadataEndpointState" }),
  );

export type FleetInstanceMetadataEndpointState =
  typeof FleetInstanceMetadataEndpointState.Type;

export const VCpuCountRange1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "VCpuCountRange" }),
);

export type VCpuCountRange1 = typeof VCpuCountRange1.Type;

export const MemoryMiB1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "MemoryMiB" }),
);

export type MemoryMiB1 = typeof MemoryMiB1.Type;

export const MemoryGiBPerVCpu1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
  }).annotate({ identifier: "MemoryGiBPerVCpu" }),
);

export type MemoryGiBPerVCpu1 = typeof MemoryGiBPerVCpu1.Type;

export const NetworkInterfaceCount1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "NetworkInterfaceCount" }),
);

export type NetworkInterfaceCount1 = typeof NetworkInterfaceCount1.Type;

export const TotalLocalStorageGB1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
  }).annotate({ identifier: "TotalLocalStorageGB" }),
);

export type TotalLocalStorageGB1 = typeof TotalLocalStorageGB1.Type;

export const BaselineEbsBandwidthMbps1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "BaselineEbsBandwidthMbps" }),
);

export type BaselineEbsBandwidthMbps1 = typeof BaselineEbsBandwidthMbps1.Type;

export const AcceleratorCount1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "AcceleratorCount" }),
);

export type AcceleratorCount1 = typeof AcceleratorCount1.Type;

export const AcceleratorTotalMemoryMiB1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "AcceleratorTotalMemoryMiB" }),
);

export type AcceleratorTotalMemoryMiB1 = typeof AcceleratorTotalMemoryMiB1.Type;

export const NetworkBandwidthGbps1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
  }).annotate({ identifier: "NetworkBandwidthGbps" }),
);

export type NetworkBandwidthGbps1 = typeof NetworkBandwidthGbps1.Type;

export const ReplacementStrategy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("launch"),
    Schema.Literal("launch-before-terminate"),
  ]).annotate({ identifier: "ReplacementStrategy" }),
);

export type ReplacementStrategy1 = typeof ReplacementStrategy1.Type;

export const ClassicLoadBalancer1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ClassicLoadBalancer" }),
);

export type ClassicLoadBalancer1 = typeof ClassicLoadBalancer1.Type;

export const TargetGroup1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TargetGroup" }),
);

export type TargetGroup1 = typeof TargetGroup1.Type;

export const PerformanceFactorReference1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceFamily: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PerformanceFactorReference" }),
);

export type PerformanceFactorReference1 =
  typeof PerformanceFactorReference1.Type;

export const EbsBlockDevice1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
    Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    SnapshotId: Schema.optionalKey(Schema.String),
    VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    VolumeType: Schema.optionalKey(VolumeType1),
    KmsKeyId: Schema.optionalKey(Schema.String),
    Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    OutpostArn: Schema.optionalKey(Schema.String),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    VolumeInitializationRate: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    EbsCardIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "EbsBlockDevice" }),
);

export type EbsBlockDevice1 = typeof EbsBlockDevice1.Type;

export const LaunchTemplateEbsBlockDeviceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Encrypted: Schema.optionalKey(Schema.Boolean),
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
      Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      KmsKeyId: Schema.optionalKey(Schema.String),
      SnapshotId: Schema.optionalKey(Schema.String),
      VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      VolumeType: Schema.optionalKey(VolumeType1),
      Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      VolumeInitializationRate: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      EbsCardIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "LaunchTemplateEbsBlockDeviceRequest" }),
  );

export type LaunchTemplateEbsBlockDeviceRequest =
  typeof LaunchTemplateEbsBlockDeviceRequest.Type;

export const FleetEbsBlockDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Encrypted: Schema.optionalKey(Schema.Boolean),
    DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
    Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    KmsKeyId: Schema.optionalKey(Schema.String),
    SnapshotId: Schema.optionalKey(Schema.String),
    VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    VolumeType: Schema.optionalKey(VolumeType1),
  }).annotate({ identifier: "FleetEbsBlockDeviceRequest" }),
);

export type FleetEbsBlockDeviceRequest = typeof FleetEbsBlockDeviceRequest.Type;

export const MacSystemIntegrityProtectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AppleInternal: Schema.optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      BaseSystem: Schema.optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      DebuggingRestrictions: Schema.optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      DTraceRestrictions: Schema.optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      FilesystemProtections: Schema.optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      KextSigning: Schema.optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
      NvramProtections: Schema.optionalKey(
        MacSystemIntegrityProtectionSettingStatus1,
      ),
    }).annotate({
      identifier: "MacSystemIntegrityProtectionConfigurationRequest",
    }),
  );

export type MacSystemIntegrityProtectionConfigurationRequest =
  typeof MacSystemIntegrityProtectionConfigurationRequest.Type;

export const PacketHeaderStatementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
      DestinationAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
      SourcePorts: Schema.optionalKey(Schema.Array(Schema.String)),
      DestinationPorts: Schema.optionalKey(Schema.Array(Schema.String)),
      SourcePrefixLists: Schema.optionalKey(Schema.Array(Schema.String)),
      DestinationPrefixLists: Schema.optionalKey(Schema.Array(Schema.String)),
      Protocols: Schema.optionalKey(Schema.Array(Protocol1)),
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
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      InstanceTags: Schema.optionalKey(Schema.Array(Tag1)),
      DedicatedHostIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      InstanceTags: Schema.optionalKey(Schema.Array(Tag1)),
      DedicatedHostIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Schema.Struct({
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    Affinity: Schema.optionalKey(Schema.String),
    GroupName: Schema.optionalKey(Schema.String),
    PartitionNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    HostId: Schema.optionalKey(Schema.String),
    Tenancy: Schema.optionalKey(Tenancy1),
    SpreadDomain: Schema.optionalKey(Schema.String),
    HostResourceGroupArn: Schema.optionalKey(Schema.String),
    GroupId: Schema.optionalKey(Schema.String),
    AvailabilityZone: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Placement" }),
);

export type Placement1 = typeof Placement1.Type;

export const LaunchTemplatePlacementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AvailabilityZone: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      Affinity: Schema.optionalKey(Schema.String),
      GroupName: Schema.optionalKey(Schema.String),
      HostId: Schema.optionalKey(Schema.String),
      Tenancy: Schema.optionalKey(Tenancy1),
      SpreadDomain: Schema.optionalKey(Schema.String),
      HostResourceGroupArn: Schema.optionalKey(Schema.String),
      PartitionNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      GroupId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LaunchTemplatePlacementRequest" }),
);

export type LaunchTemplatePlacementRequest =
  typeof LaunchTemplatePlacementRequest.Type;

export const SpotPlacement1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityZone: Schema.optionalKey(Schema.String),
    GroupName: Schema.optionalKey(Schema.String),
    Tenancy: Schema.optionalKey(Tenancy1),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SpotPlacement" }),
);

export type SpotPlacement1 = typeof SpotPlacement1.Type;

export const ReservationFleetInstanceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceType: Schema.optionalKey(InstanceType1),
      InstancePlatform: Schema.optionalKey(
        CapacityReservationInstancePlatform1,
      ),
      Weight: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0.001).annotate({
            expected: "a value greater than or equal to 0.001",
          }),
          Schema.isLessThanOrEqualTo(99.999).annotate({
            expected: "a value less than or equal to 99.999",
          }),
        ),
      ),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      EbsOptimized: Schema.optionalKey(Schema.Boolean),
      Priority: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ReservationFleetInstanceSpecification" }),
  );

export type ReservationFleetInstanceSpecification =
  typeof ReservationFleetInstanceSpecification.Type;

export const DiskImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Format: DiskImageFormat1,
    Bytes: Schema.Number.check(Schema.isFinite()),
    ImportManifestUrl: Schema.String.annotate({ format: "password" }),
  }).annotate({ identifier: "DiskImageDetail" }),
);

export type DiskImageDetail = typeof DiskImageDetail.Type;

export const InstanceMaintenanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutoRecovery: Schema.optionalKey(InstanceAutoRecoveryState1),
    }).annotate({ identifier: "InstanceMaintenanceOptionsRequest" }),
  );

export type InstanceMaintenanceOptionsRequest =
  typeof InstanceMaintenanceOptionsRequest.Type;

export const InstanceMetadataOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      HttpTokens: Schema.optionalKey(HttpTokensState1),
      HttpPutResponseHopLimit: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      HttpEndpoint: Schema.optionalKey(InstanceMetadataEndpointState1),
      HttpProtocolIpv6: Schema.optionalKey(InstanceMetadataProtocolState1),
      InstanceMetadataTags: Schema.optionalKey(InstanceMetadataTagsState1),
    }).annotate({ identifier: "InstanceMetadataOptionsRequest" }),
);

export type InstanceMetadataOptionsRequest =
  typeof InstanceMetadataOptionsRequest.Type;

export const InstanceNetworkPerformanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BandwidthWeighting: Schema.optionalKey(InstanceBandwidthWeighting1),
    }).annotate({ identifier: "InstanceNetworkPerformanceOptionsRequest" }),
  );

export type InstanceNetworkPerformanceOptionsRequest =
  typeof InstanceNetworkPerformanceOptionsRequest.Type;

export const LaunchTemplateNetworkPerformanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BandwidthWeighting: Schema.optionalKey(InstanceBandwidthWeighting1),
    }).annotate({
      identifier: "LaunchTemplateNetworkPerformanceOptionsRequest",
    }),
  );

export type LaunchTemplateNetworkPerformanceOptionsRequest =
  typeof LaunchTemplateNetworkPerformanceOptionsRequest.Type;

export const PrivateDnsNameOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      HostnameType: Schema.optionalKey(HostnameType1),
      EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
      EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "PrivateDnsNameOptionsRequest" }),
);

export type PrivateDnsNameOptionsRequest =
  typeof PrivateDnsNameOptionsRequest.Type;

export const LaunchTemplatePrivateDnsNameOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HostnameType: Schema.optionalKey(HostnameType1),
      EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
      EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "LaunchTemplatePrivateDnsNameOptionsRequest" }),
  );

export type LaunchTemplatePrivateDnsNameOptionsRequest =
  typeof LaunchTemplatePrivateDnsNameOptionsRequest.Type;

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

export const PriceScheduleSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Term: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Price: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    CurrencyCode: Schema.optionalKey(CurrencyCodeValues1),
  }).annotate({ identifier: "PriceScheduleSpecification" }),
);

export type PriceScheduleSpecification = typeof PriceScheduleSpecification.Type;

export const ReservedInstanceLimitPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    CurrencyCode: Schema.optionalKey(CurrencyCodeValues1),
  }).annotate({ identifier: "ReservedInstanceLimitPrice" }),
);

export type ReservedInstanceLimitPrice = typeof ReservedInstanceLimitPrice.Type;

export const SpotMarketOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxPrice: Schema.optionalKey(Schema.String),
    SpotInstanceType: Schema.optionalKey(SpotInstanceType1),
    BlockDurationMinutes: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    ValidUntil: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    InstanceInterruptionBehavior: Schema.optionalKey(
      InstanceInterruptionBehavior1,
    ),
  }).annotate({ identifier: "SpotMarketOptions" }),
);

export type SpotMarketOptions = typeof SpotMarketOptions.Type;

export const LaunchTemplateSpotMarketOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxPrice: Schema.optionalKey(Schema.String),
      SpotInstanceType: Schema.optionalKey(SpotInstanceType1),
      BlockDurationMinutes: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ValidUntil: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      InstanceInterruptionBehavior: Schema.optionalKey(
        InstanceInterruptionBehavior1,
      ),
    }).annotate({ identifier: "LaunchTemplateSpotMarketOptionsRequest" }),
  );

export type LaunchTemplateSpotMarketOptionsRequest =
  typeof LaunchTemplateSpotMarketOptionsRequest.Type;

export const TagSpecification1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(ResourceType1),
    Tags: Schema.optionalKey(Schema.Array(Tag1)),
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
    Schema.Struct({
      ResourceType: Schema.optionalKey(ResourceType1),
      Tags: Schema.optionalKey(Schema.Array(Tag1)),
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
  Schema.Struct({
    ResourceType: Schema.optionalKey(ResourceType1),
    Tags: Schema.optionalKey(Schema.Array(Tag1)),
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
  Schema.Struct({
    AmdSevSnp: Schema.optionalKey(AmdSevSnp1),
  }).annotate({ identifier: "HostCpuOptionsRequest" }),
);

export type HostCpuOptionsRequest = typeof HostCpuOptionsRequest.Type;

export const EnaSrdSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EnaSrdEnabled: Schema.optionalKey(Schema.Boolean),
    EnaSrdUdpSpecification: Schema.optionalKey(EnaSrdUdpSpecification),
  }).annotate({ identifier: "EnaSrdSpecification" }),
);

export type EnaSrdSpecification = typeof EnaSrdSpecification.Type;

export const IpPermission1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpProtocol: Schema.optionalKey(Schema.String),
    FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    UserIdGroupPairs: Schema.optionalKey(Schema.Array(UserIdGroupPair1)),
    IpRanges: Schema.optionalKey(Schema.Array(IpRange1)),
    Ipv6Ranges: Schema.optionalKey(Schema.Array(Ipv6Range1)),
    PrefixListIds: Schema.optionalKey(Schema.Array(PrefixListId1)),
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
  Schema.Struct({
    S3: Schema.optionalKey(S3Storage1),
  }).annotate({ identifier: "Storage" }),
);

export type Storage1 = typeof Storage1.Type;

export const HealthCheckPathRequestObject = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Source: Schema.optionalKey(HealthCheckPathSourceRequestObject),
      Destinations: Schema.optionalKey(
        Schema.Array(HealthCheckPathDestinationRequestObject),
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
    Schema.Struct({
      Type: Schema.optionalKey(ClientVpnAuthenticationType1),
      ActiveDirectory: Schema.optionalKey(
        DirectoryServiceAuthenticationRequest,
      ),
      MutualAuthentication: Schema.optionalKey(
        CertificateAuthenticationRequest,
      ),
      FederatedAuthentication: Schema.optionalKey(
        FederatedAuthenticationRequest,
      ),
    }).annotate({ identifier: "ClientVpnAuthenticationRequest" }),
);

export type ClientVpnAuthenticationRequest =
  typeof ClientVpnAuthenticationRequest.Type;

export const TargetCapacitySpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TotalTargetCapacity: Schema.Number.check(Schema.isFinite()),
      OnDemandTargetCapacity: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SpotTargetCapacity: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DefaultTargetCapacityType: Schema.optionalKey(DefaultTargetCapacityType1),
      TargetCapacityUnitType: Schema.optionalKey(TargetCapacityUnitType1),
    }).annotate({ identifier: "TargetCapacitySpecificationRequest" }),
  );

export type TargetCapacitySpecificationRequest =
  typeof TargetCapacitySpecificationRequest.Type;

export const DestinationOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileFormat: Schema.optionalKey(DestinationFileFormat1),
    HiveCompatiblePartitions: Schema.optionalKey(Schema.Boolean),
    PerHourPartition: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "DestinationOptionsRequest" }),
);

export type DestinationOptionsRequest = typeof DestinationOptionsRequest.Type;

export const TagFieldSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceType: Schema.optionalKey(TaggableResourceType1),
      TagKeys: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
          ),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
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
    Schema.Struct({
      ResourceType: Schema.optionalKey(Schema.String),
      ResourceTypeOptions: Schema.optionalKey(
        Schema.Array(ImageUsageResourceTypeOptionRequest),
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
    Schema.Struct({
      StartWeekDay: Schema.optionalKey(WeekDay1),
      StartHour: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      EndWeekDay: Schema.optionalKey(WeekDay1),
      EndHour: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(23).annotate({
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
    Schema.Struct({
      DiskImageFormat: Schema.optionalKey(DiskImageFormat1),
      ContainerFormat: Schema.optionalKey(ContainerFormat1),
      S3Bucket: Schema.optionalKey(Schema.String),
      S3Prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ExportToS3TaskSpecification" }),
);

export type ExportToS3TaskSpecification =
  typeof ExportToS3TaskSpecification.Type;

export const IpamPoolSourceResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceId: Schema.optionalKey(Schema.String),
      ResourceType: Schema.optionalKey(IpamPoolSourceResourceType1),
      ResourceRegion: Schema.optionalKey(Schema.String),
      ResourceOwner: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IpamPoolSourceResourceRequest" }),
);

export type IpamPoolSourceResourceRequest =
  typeof IpamPoolSourceResourceRequest.Type;

export const ExternalAuthorityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: Schema.optionalKey(IpamScopeExternalAuthorityType1),
      ExternalResourceIdentifier: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ExternalAuthorityConfiguration" }),
);

export type ExternalAuthorityConfiguration =
  typeof ExternalAuthorityConfiguration.Type;

export const PathRequestFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceAddress: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(15),
        schemaPattern_5,
      ),
    ),
    SourcePortRange: Schema.optionalKey(RequestFilterPortRange),
    DestinationAddress: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(15),
        schemaPattern_5,
      ),
    ),
    DestinationPortRange: Schema.optionalKey(RequestFilterPortRange),
  }).annotate({ identifier: "PathRequestFilter" }),
);

export type PathRequestFilter = typeof PathRequestFilter.Type;

export const RouteServerBgpOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PeerAsn: Schema.Number.check(Schema.isFinite()),
      PeerLivenessDetection: Schema.optionalKey(RouteServerPeerLivenessMode1),
    }).annotate({ identifier: "RouteServerBgpOptionsRequest" }),
);

export type RouteServerBgpOptionsRequest =
  typeof RouteServerBgpOptionsRequest.Type;

export const TransitGatewayRequestOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AmazonSideAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      AutoAcceptSharedAttachments: Schema.optionalKey(
        AutoAcceptSharedAttachmentsValue1,
      ),
      DefaultRouteTableAssociation: Schema.optionalKey(
        DefaultRouteTableAssociationValue1,
      ),
      DefaultRouteTablePropagation: Schema.optionalKey(
        DefaultRouteTablePropagationValue1,
      ),
      VpnEcmpSupport: Schema.optionalKey(VpnEcmpSupportValue1),
      DnsSupport: Schema.optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: Schema.optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      MulticastSupport: Schema.optionalKey(MulticastSupportValue1),
      TransitGatewayCidrBlocks: Schema.optionalKey(Schema.Array(Schema.String)),
    }).annotate({ identifier: "TransitGatewayRequestOptions" }),
);

export type TransitGatewayRequestOptions =
  typeof TransitGatewayRequestOptions.Type;

export const CreateTransitGatewayConnectRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Protocol: ProtocolValue1,
    }).annotate({ identifier: "CreateTransitGatewayConnectRequestOptions" }),
  );

export type CreateTransitGatewayConnectRequestOptions =
  typeof CreateTransitGatewayConnectRequestOptions.Type;

export const CreateTransitGatewayMulticastDomainRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Igmpv2Support: Schema.optionalKey(Igmpv2SupportValue1),
      StaticSourcesSupport: Schema.optionalKey(StaticSourcesSupportValue1),
      AutoAcceptSharedAssociations: Schema.optionalKey(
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
    Schema.Struct({
      DynamicRouting: Schema.optionalKey(DynamicRoutingValue1),
    }).annotate({
      identifier: "CreateTransitGatewayPeeringAttachmentRequestOptions",
    }),
  );

export type CreateTransitGatewayPeeringAttachmentRequestOptions =
  typeof CreateTransitGatewayPeeringAttachmentRequestOptions.Type;

export const TransitGatewayRequestPolicyRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceCidrBlock: Schema.optionalKey(Schema.String),
      SourcePortRange: Schema.optionalKey(Schema.String),
      DestinationCidrBlock: Schema.optionalKey(Schema.String),
      DestinationPortRange: Schema.optionalKey(Schema.String),
      Protocol: Schema.optionalKey(Schema.String),
      MetaData: Schema.optionalKey(TransitGatewayRequestPolicyRuleMetaData),
    }).annotate({ identifier: "TransitGatewayRequestPolicyRule" }),
);

export type TransitGatewayRequestPolicyRule =
  typeof TransitGatewayRequestPolicyRule.Type;

export const CreateTransitGatewayVpcAttachmentRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DnsSupport: Schema.optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: Schema.optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      Ipv6Support: Schema.optionalKey(Ipv6SupportValue1),
      ApplianceModeSupport: Schema.optionalKey(ApplianceModeSupportValue1),
    }).annotate({
      identifier: "CreateTransitGatewayVpcAttachmentRequestOptions",
    }),
  );

export type CreateTransitGatewayVpcAttachmentRequestOptions =
  typeof CreateTransitGatewayVpcAttachmentRequestOptions.Type;

export const ModifyTransitGatewayVpcAttachmentRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DnsSupport: Schema.optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: Schema.optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      Ipv6Support: Schema.optionalKey(Ipv6SupportValue1),
      ApplianceModeSupport: Schema.optionalKey(ApplianceModeSupportValue1),
    }).annotate({
      identifier: "ModifyTransitGatewayVpcAttachmentRequestOptions",
    }),
  );

export type ModifyTransitGatewayVpcAttachmentRequestOptions =
  typeof ModifyTransitGatewayVpcAttachmentRequestOptions.Type;

export const CreateVerifiedAccessEndpointRdsOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol1),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      RdsDbInstanceArn: Schema.optionalKey(Schema.String),
      RdsDbClusterArn: Schema.optionalKey(Schema.String),
      RdsDbProxyArn: Schema.optionalKey(Schema.String),
      RdsEndpoint: Schema.optionalKey(Schema.String),
      SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol1),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      LoadBalancerArn: Schema.optionalKey(Schema.String),
      SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      PortRanges: Schema.optionalKey(
        Schema.Array(CreateVerifiedAccessEndpointPortRange),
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
    Schema.Struct({
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol1),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      PortRanges: Schema.optionalKey(
        Schema.Array(CreateVerifiedAccessEndpointPortRange),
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
    Schema.Struct({
      Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol1),
      SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Cidr: Schema.optionalKey(Schema.String),
      PortRanges: Schema.optionalKey(
        Schema.Array(CreateVerifiedAccessEndpointPortRange),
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

export const DataQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    Source: Schema.optionalKey(Schema.String),
    Destination: Schema.optionalKey(Schema.String),
    Metric: Schema.optionalKey(MetricType1),
    Statistic: Schema.optionalKey(StatisticType1),
    Period: Schema.optionalKey(PeriodType1),
  }).annotate({ identifier: "DataQuery" }),
);

export type DataQuery = typeof DataQuery.Type;

export const ImageDiskContainer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    DeviceName: Schema.optionalKey(Schema.String),
    Format: Schema.optionalKey(Schema.String),
    SnapshotId: Schema.optionalKey(Schema.String),
    Url: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
    UserBucket: Schema.optionalKey(UserBucket),
  }).annotate({ identifier: "ImageDiskContainer" }),
);

export type ImageDiskContainer = typeof ImageDiskContainer.Type;

export const SnapshotDiskContainer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    Format: Schema.optionalKey(Schema.String),
    Url: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
    UserBucket: Schema.optionalKey(UserBucket),
  }).annotate({ identifier: "SnapshotDiskContainer" }),
);

export type SnapshotDiskContainer = typeof SnapshotDiskContainer.Type;

export const InstanceBlockDeviceMappingSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeviceName: Schema.optionalKey(Schema.String),
      Ebs: Schema.optionalKey(EbsInstanceBlockDeviceSpecification),
      VirtualName: Schema.optionalKey(Schema.String),
      NoDevice: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "InstanceBlockDeviceMappingSpecification" }),
  );

export type InstanceBlockDeviceMappingSpecification =
  typeof InstanceBlockDeviceMappingSpecification.Type;

export const CapacityReservationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationPreference: Schema.optionalKey(
        CapacityReservationPreference1,
      ),
      CapacityReservationTarget: Schema.optionalKey(CapacityReservationTarget),
    }).annotate({ identifier: "CapacityReservationSpecification" }),
  );

export type CapacityReservationSpecification =
  typeof CapacityReservationSpecification.Type;

export const LaunchTemplateCapacityReservationSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationPreference: Schema.optionalKey(
        CapacityReservationPreference1,
      ),
      CapacityReservationTarget: Schema.optionalKey(CapacityReservationTarget),
    }).annotate({
      identifier: "LaunchTemplateCapacityReservationSpecificationRequest",
    }),
  );

export type LaunchTemplateCapacityReservationSpecificationRequest =
  typeof LaunchTemplateCapacityReservationSpecificationRequest.Type;

export const ReservedInstancesConfiguration1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AvailabilityZone: Schema.optionalKey(Schema.String),
      InstanceCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      InstanceType: Schema.optionalKey(InstanceType1),
      Platform: Schema.optionalKey(Schema.String),
      Scope: Schema.optionalKey(Scope1),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ReservedInstancesConfiguration" }),
);

export type ReservedInstancesConfiguration1 =
  typeof ReservedInstancesConfiguration1.Type;

export const SecurityGroupRuleUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecurityGroupRuleId: Schema.String,
    SecurityGroupRule: Schema.optionalKey(SecurityGroupRuleRequest),
  }).annotate({ identifier: "SecurityGroupRuleUpdate" }),
);

export type SecurityGroupRuleUpdate = typeof SecurityGroupRuleUpdate.Type;

export const ModifyTransitGatewayOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AddTransitGatewayCidrBlocks: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      RemoveTransitGatewayCidrBlocks: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      VpnEcmpSupport: Schema.optionalKey(VpnEcmpSupportValue1),
      DnsSupport: Schema.optionalKey(DnsSupportValue1),
      SecurityGroupReferencingSupport: Schema.optionalKey(
        SecurityGroupReferencingSupportValue1,
      ),
      AutoAcceptSharedAttachments: Schema.optionalKey(
        AutoAcceptSharedAttachmentsValue1,
      ),
      DefaultRouteTableAssociation: Schema.optionalKey(
        DefaultRouteTableAssociationValue1,
      ),
      AssociationDefaultRouteTableId: Schema.optionalKey(Schema.String),
      DefaultRouteTablePropagation: Schema.optionalKey(
        DefaultRouteTablePropagationValue1,
      ),
      PropagationDefaultRouteTableId: Schema.optionalKey(Schema.String),
      AmazonSideAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      EncryptionSupport: Schema.optionalKey(EncryptionSupportOptionValue),
    }).annotate({ identifier: "ModifyTransitGatewayOptions" }),
);

export type ModifyTransitGatewayOptions =
  typeof ModifyTransitGatewayOptions.Type;

export const ModifyVerifiedAccessEndpointLoadBalancerOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol1),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      PortRanges: Schema.optionalKey(
        Schema.Array(ModifyVerifiedAccessEndpointPortRange),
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
    Schema.Struct({
      Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol1),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      PortRanges: Schema.optionalKey(
        Schema.Array(ModifyVerifiedAccessEndpointPortRange),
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
    Schema.Struct({
      PortRanges: Schema.optionalKey(
        Schema.Array(ModifyVerifiedAccessEndpointPortRange),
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
  Schema.Struct({
    S3: Schema.optionalKey(VerifiedAccessLogS3DestinationOptions),
    CloudWatchLogs: Schema.optionalKey(
      VerifiedAccessLogCloudWatchLogsDestinationOptions,
    ),
    KinesisDataFirehose: Schema.optionalKey(
      VerifiedAccessLogKinesisDataFirehoseDestinationOptions,
    ),
    LogVersion: Schema.optionalKey(Schema.String),
    IncludeTrustContext: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "VerifiedAccessLogOptions" }),
);

export type VerifiedAccessLogOptions = typeof VerifiedAccessLogOptions.Type;

export const CpuOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CoreCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ThreadsPerCore: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    AmdSevSnp: Schema.optionalKey(AmdSevSnpSpecification1),
    NestedVirtualization: Schema.optionalKey(
      NestedVirtualizationSpecification1,
    ),
  }).annotate({ identifier: "CpuOptionsRequest" }),
);

export type CpuOptionsRequest = typeof CpuOptionsRequest.Type;

export const LaunchTemplateCpuOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CoreCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ThreadsPerCore: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      AmdSevSnp: Schema.optionalKey(AmdSevSnpSpecification1),
      NestedVirtualization: Schema.optionalKey(
        NestedVirtualizationSpecification1,
      ),
    }).annotate({ identifier: "LaunchTemplateCpuOptionsRequest" }),
);

export type LaunchTemplateCpuOptionsRequest =
  typeof LaunchTemplateCpuOptionsRequest.Type;

export const InstanceSecondaryInterfaceSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
      DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      PrivateIpAddresses: Schema.optionalKey(
        Schema.Array(InstanceSecondaryInterfacePrivateIpAddressRequest),
      ),
      PrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SecondarySubnetId: Schema.optionalKey(Schema.String),
      InterfaceType: Schema.optionalKey(SecondaryInterfaceType1),
      NetworkCardIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    })
      .annotate({
        identifier: "InstanceSecondaryInterfaceSpecificationRequest",
      })
      .pipe(
        encodeKeys({
          PrivateIpAddresses: "PrivateIpAddress",
        }),
      ),
  );

export type InstanceSecondaryInterfaceSpecificationRequest =
  typeof InstanceSecondaryInterfaceSpecificationRequest.Type;

export const ClientVpnTrustProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrustProviderType: Schema.optionalKey(ClientVpnDeviceTrustProviderType1),
      TenantId: Schema.optionalKey(Schema.String),
      PublicSigningKeyUrl: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ClientVpnTrustProviderRequest" }),
);

export type ClientVpnTrustProviderRequest =
  typeof ClientVpnTrustProviderRequest.Type;

export const CapacityReservationOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UsageStrategy: Schema.optionalKey(FleetCapacityReservationUsageStrategy1),
    }).annotate({ identifier: "CapacityReservationOptionsRequest" }),
  );

export type CapacityReservationOptionsRequest =
  typeof CapacityReservationOptionsRequest.Type;

export const ReservedCapacityFallbackOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MarketTypes: Schema.optionalKey(
        Schema.Array(ReservedCapacityFallbackMarketType1),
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
    Schema.Struct({
      Operation: IpamPrefixListResolverRuleConditionOperation1,
      IpamPoolId: Schema.optionalKey(Schema.String),
      ResourceId: Schema.optionalKey(Schema.String),
      ResourceOwner: Schema.optionalKey(Schema.String),
      ResourceRegion: Schema.optionalKey(Schema.String),
      ResourceTag: Schema.optionalKey(RequestIpamResourceTag),
      Cidr: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IpamPrefixListResolverRuleConditionRequest" }),
  );

export type IpamPrefixListResolverRuleConditionRequest =
  typeof IpamPrefixListResolverRuleConditionRequest.Type;

export const LaunchTemplateInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HttpTokens: Schema.optionalKey(LaunchTemplateHttpTokensState1),
      HttpPutResponseHopLimit: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      HttpEndpoint: Schema.optionalKey(
        LaunchTemplateInstanceMetadataEndpointState1,
      ),
      HttpProtocolIpv6: Schema.optionalKey(
        LaunchTemplateInstanceMetadataProtocolIpv61,
      ),
      InstanceMetadataTags: Schema.optionalKey(
        LaunchTemplateInstanceMetadataTagsState1,
      ),
    }).annotate({ identifier: "LaunchTemplateInstanceMetadataOptionsRequest" }),
  );

export type LaunchTemplateInstanceMetadataOptionsRequest =
  typeof LaunchTemplateInstanceMetadataOptionsRequest.Type;

export const LaunchTemplateInstanceMaintenanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutoRecovery: Schema.optionalKey(LaunchTemplateAutoRecoveryState1),
    }).annotate({
      identifier: "LaunchTemplateInstanceMaintenanceOptionsRequest",
    }),
  );

export type LaunchTemplateInstanceMaintenanceOptionsRequest =
  typeof LaunchTemplateInstanceMaintenanceOptionsRequest.Type;

export const LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
      DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      PrivateIpAddresses: Schema.optionalKey(
        Schema.Array(SecondaryInterfacePrivateIpAddressSpecificationRequest),
      ),
      PrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SecondarySubnetId: Schema.optionalKey(Schema.String),
      InterfaceType: Schema.optionalKey(SecondaryInterfaceType1),
      NetworkCardIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    })
      .annotate({
        identifier:
          "LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest",
      })
      .pipe(
        encodeKeys({
          PrivateIpAddresses: "PrivateIpAddress",
        }),
      ),
  );

export type LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest =
  typeof LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest.Type;

export const ThroughResourcesStatementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceStatement: Schema.optionalKey(ResourceStatementRequest),
    }).annotate({ identifier: "ThroughResourcesStatementRequest" }),
  );

export type ThroughResourcesStatementRequest =
  typeof ThroughResourcesStatementRequest.Type;

export const ResourceTypeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OptionName: Schema.optionalKey(ImageReferenceOptionName),
    OptionValues: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Schema.Struct({
    Dimension: Schema.optionalKey(FilterByDimension),
    Comparison: Schema.optionalKey(Comparison),
    Values: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(300),
        ),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(10)),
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
  Schema.Struct({
    IntegrationResultS3DestinationArn: Schema.String,
    PartitionLoadFrequency: PartitionLoadFrequency,
    PartitionStartDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PartitionEndDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "AthenaIntegration" }),
);

export type AthenaIntegration = typeof AthenaIntegration.Type;

export const LoadPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Group: Schema.optionalKey(PermissionGroup1),
    UserId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LoadPermissionRequest" }),
);

export type LoadPermissionRequest = typeof LoadPermissionRequest.Type;

export const LaunchPermission1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OrganizationArn: Schema.optionalKey(Schema.String),
    OrganizationalUnitArn: Schema.optionalKey(Schema.String),
    UserId: Schema.optionalKey(Schema.String),
    Group: Schema.optionalKey(PermissionGroup1),
  }).annotate({ identifier: "LaunchPermission" }),
);

export type LaunchPermission1 = typeof LaunchPermission1.Type;

export const CreateVolumePermission1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserId: Schema.optionalKey(Schema.String),
    Group: Schema.optionalKey(PermissionGroup1),
  }).annotate({ identifier: "CreateVolumePermission" }),
);

export type CreateVolumePermission1 = typeof CreateVolumePermission1.Type;

export const VpnTunnelLogOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CloudWatchLogOptions: Schema.optionalKey(
        CloudWatchLogOptionsSpecification,
      ),
    }).annotate({ identifier: "VpnTunnelLogOptionsSpecification" }),
  );

export type VpnTunnelLogOptionsSpecification =
  typeof VpnTunnelLogOptionsSpecification.Type;

export const ScanResultConditionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxDaysSinceLastFindingScan: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaximumSeverityLabel: Schema.optionalKey(SeverityLabel1),
    MaxDaysSinceInformationalFixAvailable: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceLowFixAvailable: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceMediumFixAvailable: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceHighFixAvailable: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    MaxDaysSinceCriticalFixAvailable: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "ScanResultConditionRequest" }),
);

export type ScanResultConditionRequest = typeof ScanResultConditionRequest.Type;

export const EnaSrdSpecificationRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EnaSrdEnabled: Schema.optionalKey(Schema.Boolean),
      EnaSrdUdpSpecification: Schema.optionalKey(
        EnaSrdUdpSpecificationRequest1,
      ),
    }).annotate({ identifier: "EnaSrdSpecificationRequest" }),
);

export type EnaSrdSpecificationRequest1 =
  typeof EnaSrdSpecificationRequest1.Type;

export const ScheduledInstancesBlockDeviceMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeviceName: Schema.optionalKey(Schema.String),
      Ebs: Schema.optionalKey(ScheduledInstancesEbs),
      NoDevice: Schema.optionalKey(Schema.String),
      VirtualName: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ScheduledInstancesBlockDeviceMapping" }),
  );

export type ScheduledInstancesBlockDeviceMapping =
  typeof ScheduledInstancesBlockDeviceMapping.Type;

export const ScheduledInstancesNetworkInterface =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Schema.String),
      DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Groups: Schema.optionalKey(Schema.Array(Schema.String)),
      Ipv6AddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6Addresses: Schema.optionalKey(
        Schema.Array(ScheduledInstancesIpv6Address),
      ),
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      PrivateIpAddress: Schema.optionalKey(Schema.String),
      PrivateIpAddressConfigs: Schema.optionalKey(
        Schema.Array(ScheduledInstancesPrivateIpAddressConfig),
      ),
      SecondaryPrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SubnetId: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      References: Schema.optionalKey(
        Schema.Array(PerformanceFactorReferenceRequest1),
      ),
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
    Schema.Struct({
      ReplacementStrategy: Schema.optionalKey(FleetReplacementStrategy1),
      TerminationDelay: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    }).annotate({ identifier: "FleetSpotCapacityRebalanceRequest" }),
  );

export type FleetSpotCapacityRebalanceRequest =
  typeof FleetSpotCapacityRebalanceRequest.Type;

export const FleetInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HttpTokens: Schema.optionalKey(FleetHttpTokensState),
      HttpPutResponseHopLimit: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      HttpEndpoint: Schema.optionalKey(FleetInstanceMetadataEndpointState),
    }).annotate({ identifier: "FleetInstanceMetadataOptionsRequest" }),
  );

export type FleetInstanceMetadataOptionsRequest =
  typeof FleetInstanceMetadataOptionsRequest.Type;

export const SpotCapacityRebalance1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplacementStrategy: Schema.optionalKey(ReplacementStrategy1),
    TerminationDelay: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
  }).annotate({ identifier: "SpotCapacityRebalance" }),
);

export type SpotCapacityRebalance1 = typeof SpotCapacityRebalance1.Type;

export const ClassicLoadBalancersConfig1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClassicLoadBalancers: Schema.optionalKey(
        Schema.Array(ClassicLoadBalancer1).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(5),
        ),
      ),
    }).annotate({ identifier: "ClassicLoadBalancersConfig" }),
);

export type ClassicLoadBalancersConfig1 =
  typeof ClassicLoadBalancersConfig1.Type;

export const TargetGroupsConfig1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetGroups: Schema.optionalKey(
      Schema.Array(TargetGroup1).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "TargetGroupsConfig" }),
);

export type TargetGroupsConfig1 = typeof TargetGroupsConfig1.Type;

export const CpuPerformanceFactor1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    References: Schema.optionalKey(Schema.Array(PerformanceFactorReference1)),
  })
    .annotate({ identifier: "CpuPerformanceFactor" })
    .pipe(
      encodeKeys({
        References: "ReferenceSet",
      }),
    ),
);

export type CpuPerformanceFactor1 = typeof CpuPerformanceFactor1.Type;

export const BlockDeviceMapping1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Ebs: Schema.optionalKey(EbsBlockDevice1),
    NoDevice: Schema.optionalKey(Schema.String),
    DeviceName: Schema.optionalKey(Schema.String),
    VirtualName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "BlockDeviceMapping" }),
);

export type BlockDeviceMapping1 = typeof BlockDeviceMapping1.Type;

export const LaunchTemplateBlockDeviceMappingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeviceName: Schema.optionalKey(Schema.String),
      VirtualName: Schema.optionalKey(Schema.String),
      Ebs: Schema.optionalKey(LaunchTemplateEbsBlockDeviceRequest),
      NoDevice: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LaunchTemplateBlockDeviceMappingRequest" }),
  );

export type LaunchTemplateBlockDeviceMappingRequest =
  typeof LaunchTemplateBlockDeviceMappingRequest.Type;

export const FleetBlockDeviceMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DeviceName: Schema.optionalKey(Schema.String),
      VirtualName: Schema.optionalKey(Schema.String),
      Ebs: Schema.optionalKey(FleetEbsBlockDeviceRequest),
      NoDevice: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "FleetBlockDeviceMappingRequest" }),
);

export type FleetBlockDeviceMappingRequest =
  typeof FleetBlockDeviceMappingRequest.Type;

export const PathStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PacketHeaderStatement: Schema.optionalKey(PacketHeaderStatementRequest),
    ResourceStatement: Schema.optionalKey(ResourceStatementRequest),
  }).annotate({ identifier: "PathStatementRequest" }),
);

export type PathStatementRequest = typeof PathStatementRequest.Type;

export const ImportInstanceLaunchSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Architecture: Schema.optionalKey(ArchitectureValues1),
      GroupNames: Schema.optionalKey(Schema.Array(Schema.String)),
      GroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      AdditionalInfo: Schema.optionalKey(Schema.String),
      UserData: Schema.optionalKey(UserData),
      InstanceType: Schema.optionalKey(InstanceType1),
      Placement: Schema.optionalKey(Placement1),
      Monitoring: Schema.optionalKey(Schema.Boolean),
      SubnetId: Schema.optionalKey(Schema.String),
      InstanceInitiatedShutdownBehavior: Schema.optionalKey(ShutdownBehavior1),
      PrivateIpAddress: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    Image: Schema.optionalKey(DiskImageDetail),
    Volume: Schema.optionalKey(VolumeDetail),
  }).annotate({ identifier: "DiskImage" }),
);

export type DiskImage = typeof DiskImage.Type;

export const InstanceMarketOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MarketType: Schema.optionalKey(MarketType1),
      SpotOptions: Schema.optionalKey(SpotMarketOptions),
    }).annotate({ identifier: "InstanceMarketOptionsRequest" }),
);

export type InstanceMarketOptionsRequest =
  typeof InstanceMarketOptionsRequest.Type;

export const LaunchTemplateInstanceMarketOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MarketType: Schema.optionalKey(MarketType1),
      SpotOptions: Schema.optionalKey(LaunchTemplateSpotMarketOptionsRequest),
    }).annotate({ identifier: "LaunchTemplateInstanceMarketOptionsRequest" }),
  );

export type LaunchTemplateInstanceMarketOptionsRequest =
  typeof LaunchTemplateInstanceMarketOptionsRequest.Type;

export const DevicePostureOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrustProviders: Schema.optionalKey(
      Schema.Array(ClientVpnTrustProviderRequest),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    AllocationStrategy: Schema.optionalKey(FleetOnDemandAllocationStrategy1),
    CapacityReservationOptions: Schema.optionalKey(
      CapacityReservationOptionsRequest,
    ),
    SingleInstanceType: Schema.optionalKey(Schema.Boolean),
    SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
    MinTargetCapacity: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    MaxTotalPrice: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OnDemandOptionsRequest" }),
);

export type OnDemandOptionsRequest = typeof OnDemandOptionsRequest.Type;

export const ReservedCapacityOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AllocationStrategy: Schema.optionalKey(
        ReservedCapacityAllocationStrategy1,
      ),
      ReservationTypes: Schema.optionalKey(Schema.Array(FleetReservationType1)),
      CapacityReservationTarget: Schema.optionalKey(
        FleetCapacityReservationTargetRequest,
      ),
      ReservedCapacityFallbackOptions: Schema.optionalKey(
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
    Schema.Struct({
      RuleType: IpamPrefixListResolverRuleType1,
      StaticCidr: Schema.optionalKey(Schema.String),
      IpamScopeId: Schema.optionalKey(Schema.String),
      ResourceType: Schema.optionalKey(IpamResourceType1),
      Conditions: Schema.optionalKey(
        Schema.Array(IpamPrefixListResolverRuleConditionRequest),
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

export const ResourceTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(ImageReferenceResourceType1),
    ResourceTypeOptions: Schema.optionalKey(Schema.Array(ResourceTypeOption)),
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
  Schema.Struct({
    DimensionCondition: Schema.optionalKey(DimensionCondition),
  }).annotate({ identifier: "CapacityManagerCondition" }),
);

export type CapacityManagerCondition = typeof CapacityManagerCondition.Type;

export const IntegrateServices = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AthenaIntegrations: Schema.optionalKey(
      Schema.Array(AthenaIntegration).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
      ),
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
    Schema.Struct({
      Add: Schema.optionalKey(Schema.Array(LoadPermissionRequest)),
      Remove: Schema.optionalKey(Schema.Array(LoadPermissionRequest)),
    }).annotate({ identifier: "LoadPermissionModifications" }),
);

export type LoadPermissionModifications =
  typeof LoadPermissionModifications.Type;

export const LaunchPermissionModifications = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Add: Schema.optionalKey(Schema.Array(LaunchPermission1)),
      Remove: Schema.optionalKey(Schema.Array(LaunchPermission1)),
    }).annotate({ identifier: "LaunchPermissionModifications" }),
);

export type LaunchPermissionModifications =
  typeof LaunchPermissionModifications.Type;

export const CreateVolumePermissionModifications =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Add: Schema.optionalKey(Schema.Array(CreateVolumePermission1)),
      Remove: Schema.optionalKey(Schema.Array(CreateVolumePermission1)),
    }).annotate({ identifier: "CreateVolumePermissionModifications" }),
  );

export type CreateVolumePermissionModifications =
  typeof CreateVolumePermissionModifications.Type;

export const ModifyVpnTunnelOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TunnelInsideCidr: Schema.optionalKey(Schema.String),
      TunnelInsideIpv6Cidr: Schema.optionalKey(Schema.String),
      PreSharedKey: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Phase1LifetimeSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Phase2LifetimeSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      RekeyMarginTimeSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      RekeyFuzzPercentage: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ReplayWindowSize: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DPDTimeoutSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DPDTimeoutAction: Schema.optionalKey(Schema.String),
      Phase1EncryptionAlgorithms: Schema.optionalKey(
        Schema.Array(Phase1EncryptionAlgorithmsRequestListValue),
      ),
      Phase2EncryptionAlgorithms: Schema.optionalKey(
        Schema.Array(Phase2EncryptionAlgorithmsRequestListValue),
      ),
      Phase1IntegrityAlgorithms: Schema.optionalKey(
        Schema.Array(Phase1IntegrityAlgorithmsRequestListValue),
      ),
      Phase2IntegrityAlgorithms: Schema.optionalKey(
        Schema.Array(Phase2IntegrityAlgorithmsRequestListValue),
      ),
      Phase1DHGroupNumbers: Schema.optionalKey(
        Schema.Array(Phase1DHGroupNumbersRequestListValue),
      ),
      Phase2DHGroupNumbers: Schema.optionalKey(
        Schema.Array(Phase2DHGroupNumbersRequestListValue),
      ),
      IKEVersions: Schema.optionalKey(
        Schema.Array(IKEVersionsRequestListValue),
      ),
      StartupAction: Schema.optionalKey(Schema.String),
      LogOptions: Schema.optionalKey(VpnTunnelLogOptionsSpecification),
      EnableTunnelLifecycleControl: Schema.optionalKey(Schema.Boolean),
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
        }),
      ),
  );

export type ModifyVpnTunnelOptionsSpecification =
  typeof ModifyVpnTunnelOptionsSpecification.Type;

export const VpnTunnelOptionsSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TunnelInsideCidr: Schema.optionalKey(Schema.String),
      TunnelInsideIpv6Cidr: Schema.optionalKey(Schema.String),
      PreSharedKey: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Phase1LifetimeSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Phase2LifetimeSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      RekeyMarginTimeSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      RekeyFuzzPercentage: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ReplayWindowSize: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DPDTimeoutSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DPDTimeoutAction: Schema.optionalKey(Schema.String),
      Phase1EncryptionAlgorithms: Schema.optionalKey(
        Schema.Array(Phase1EncryptionAlgorithmsRequestListValue),
      ),
      Phase2EncryptionAlgorithms: Schema.optionalKey(
        Schema.Array(Phase2EncryptionAlgorithmsRequestListValue),
      ),
      Phase1IntegrityAlgorithms: Schema.optionalKey(
        Schema.Array(Phase1IntegrityAlgorithmsRequestListValue),
      ),
      Phase2IntegrityAlgorithms: Schema.optionalKey(
        Schema.Array(Phase2IntegrityAlgorithmsRequestListValue),
      ),
      Phase1DHGroupNumbers: Schema.optionalKey(
        Schema.Array(Phase1DHGroupNumbersRequestListValue),
      ),
      Phase2DHGroupNumbers: Schema.optionalKey(
        Schema.Array(Phase2DHGroupNumbersRequestListValue),
      ),
      IKEVersions: Schema.optionalKey(
        Schema.Array(IKEVersionsRequestListValue),
      ),
      StartupAction: Schema.optionalKey(Schema.String),
      LogOptions: Schema.optionalKey(VpnTunnelLogOptionsSpecification),
      EnableTunnelLifecycleControl: Schema.optionalKey(Schema.Boolean),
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
        }),
      ),
);

export type VpnTunnelOptionsSpecification =
  typeof VpnTunnelOptionsSpecification.Type;

export const ImageCriterionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImageProviders: Schema.optionalKey(Schema.Array(Schema.String)),
    MarketplaceProductCodes: Schema.optionalKey(Schema.Array(Schema.String)),
    ImageNames: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(128),
        ),
      ),
    ),
    DeprecationTimeCondition: Schema.optionalKey(
      DeprecationTimeConditionRequest,
    ),
    CreationDateCondition: Schema.optionalKey(CreationDateConditionRequest),
    ImageWatermarks: Schema.optionalKey(
      Schema.Array(ImageWatermarkFilterRequest),
    ),
    ScanResultCondition: Schema.optionalKey(ScanResultConditionRequest),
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
    Schema.Struct({
      AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Schema.String),
      DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Groups: Schema.optionalKey(Schema.Array(Schema.String)),
      Ipv6AddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6Addresses: Schema.optionalKey(Schema.Array(InstanceIpv6Address1)),
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      PrivateIpAddress: Schema.optionalKey(Schema.String),
      PrivateIpAddresses: Schema.optionalKey(
        Schema.Array(PrivateIpAddressSpecification1),
      ),
      SecondaryPrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SubnetId: Schema.optionalKey(Schema.String),
      AssociateCarrierIpAddress: Schema.optionalKey(Schema.Boolean),
      InterfaceType: Schema.optionalKey(Schema.String),
      NetworkCardIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv4Prefixes: Schema.optionalKey(
        Schema.Array(Ipv4PrefixSpecificationRequest1),
      ),
      Ipv4PrefixCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6Prefixes: Schema.optionalKey(
        Schema.Array(Ipv6PrefixSpecificationRequest1),
      ),
      Ipv6PrefixCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      PrimaryIpv6: Schema.optionalKey(Schema.Boolean),
      EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecificationRequest1),
      ConnectionTrackingSpecification: Schema.optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      EnaQueueCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.Struct({
      AssociateCarrierIpAddress: Schema.optionalKey(Schema.Boolean),
      AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Schema.String),
      DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Groups: Schema.optionalKey(Schema.Array(Schema.String)),
      InterfaceType: Schema.optionalKey(Schema.String),
      Ipv6AddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6Addresses: Schema.optionalKey(
        Schema.Array(InstanceIpv6AddressRequest),
      ),
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      PrivateIpAddress: Schema.optionalKey(Schema.String),
      PrivateIpAddresses: Schema.optionalKey(
        Schema.Array(PrivateIpAddressSpecification1),
      ),
      SecondaryPrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SubnetId: Schema.optionalKey(Schema.String),
      NetworkCardIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv4Prefixes: Schema.optionalKey(
        Schema.Array(Ipv4PrefixSpecificationRequest1),
      ),
      Ipv4PrefixCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6Prefixes: Schema.optionalKey(
        Schema.Array(Ipv6PrefixSpecificationRequest1),
      ),
      Ipv6PrefixCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      PrimaryIpv6: Schema.optionalKey(Schema.Boolean),
      EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecificationRequest1),
      ConnectionTrackingSpecification: Schema.optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      EnaQueueCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.Struct({
      BlockDeviceMappings: Schema.optionalKey(
        Schema.Array(ScheduledInstancesBlockDeviceMapping),
      ),
      EbsOptimized: Schema.optionalKey(Schema.Boolean),
      IamInstanceProfile: Schema.optionalKey(
        ScheduledInstancesIamInstanceProfile,
      ),
      ImageId: Schema.String,
      InstanceType: Schema.optionalKey(Schema.String),
      KernelId: Schema.optionalKey(Schema.String),
      KeyName: Schema.optionalKey(Schema.String),
      Monitoring: Schema.optionalKey(ScheduledInstancesMonitoring),
      NetworkInterfaces: Schema.optionalKey(
        Schema.Array(ScheduledInstancesNetworkInterface),
      ),
      Placement: Schema.optionalKey(ScheduledInstancesPlacement),
      RamdiskId: Schema.optionalKey(Schema.String),
      SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      SubnetId: Schema.optionalKey(Schema.String),
      UserData: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Cpu: Schema.optionalKey(CpuPerformanceFactorRequest1),
    }).annotate({ identifier: "BaselinePerformanceFactorsRequest" }),
  );

export type BaselinePerformanceFactorsRequest1 =
  typeof BaselinePerformanceFactorsRequest1.Type;

export const FleetSpotMaintenanceStrategiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityRebalance: Schema.optionalKey(FleetSpotCapacityRebalanceRequest),
    }).annotate({ identifier: "FleetSpotMaintenanceStrategiesRequest" }),
  );

export type FleetSpotMaintenanceStrategiesRequest =
  typeof FleetSpotMaintenanceStrategiesRequest.Type;

export const SpotMaintenanceStrategies1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CapacityRebalance: Schema.optionalKey(SpotCapacityRebalance1),
  }).annotate({ identifier: "SpotMaintenanceStrategies" }),
);

export type SpotMaintenanceStrategies1 = typeof SpotMaintenanceStrategies1.Type;

export const LoadBalancersConfig1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClassicLoadBalancersConfig: Schema.optionalKey(ClassicLoadBalancersConfig1),
    TargetGroupsConfig: Schema.optionalKey(TargetGroupsConfig1),
  }).annotate({ identifier: "LoadBalancersConfig" }),
);

export type LoadBalancersConfig1 = typeof LoadBalancersConfig1.Type;

export const BaselinePerformanceFactors1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Cpu: Schema.optionalKey(CpuPerformanceFactor1),
    }).annotate({ identifier: "BaselinePerformanceFactors" }),
);

export type BaselinePerformanceFactors1 =
  typeof BaselinePerformanceFactors1.Type;

export const AccessScopePathRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Source: Schema.optionalKey(PathStatementRequest),
    Destination: Schema.optionalKey(PathStatementRequest),
    ThroughResources: Schema.optionalKey(
      Schema.Array(ThroughResourcesStatementRequest),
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

export const VpnConnectionOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EnableAcceleration: Schema.optionalKey(Schema.Boolean),
      TunnelInsideIpVersion: Schema.optionalKey(TunnelInsideIpVersion1),
      TunnelOptions: Schema.optionalKey(
        Schema.Array(VpnTunnelOptionsSpecification),
      ),
      LocalIpv4NetworkCidr: Schema.optionalKey(Schema.String),
      RemoteIpv4NetworkCidr: Schema.optionalKey(Schema.String),
      LocalIpv6NetworkCidr: Schema.optionalKey(Schema.String),
      RemoteIpv6NetworkCidr: Schema.optionalKey(Schema.String),
      OutsideIpAddressType: Schema.optionalKey(Schema.String),
      TransportTransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
      TunnelBandwidth: Schema.optionalKey(VpnTunnelBandwidth1),
      StaticRoutesOnly: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "VpnConnectionOptionsSpecification" }),
  );

export type VpnConnectionOptionsSpecification =
  typeof VpnConnectionOptionsSpecification.Type;

export const RequestSpotLaunchSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
      AddressingType: Schema.optionalKey(Schema.String),
      BlockDeviceMappings: Schema.optionalKey(
        Schema.Array(BlockDeviceMapping1),
      ),
      EbsOptimized: Schema.optionalKey(Schema.Boolean),
      IamInstanceProfile: Schema.optionalKey(IamInstanceProfileSpecification1),
      ImageId: Schema.optionalKey(Schema.String),
      InstanceType: Schema.optionalKey(InstanceType1),
      KernelId: Schema.optionalKey(Schema.String),
      KeyName: Schema.optionalKey(Schema.String),
      Monitoring: Schema.optionalKey(RunInstancesMonitoringEnabled1),
      NetworkInterfaces: Schema.optionalKey(
        Schema.Array(InstanceNetworkInterfaceSpecification1),
      ),
      Placement: Schema.optionalKey(SpotPlacement1),
      RamdiskId: Schema.optionalKey(Schema.String),
      SubnetId: Schema.optionalKey(Schema.String),
      UserData: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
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

export const InstanceRequirementsRequest1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VCpuCount: VCpuCountRangeRequest1,
      MemoryMiB: MemoryMiBRequest1,
      CpuManufacturers: Schema.optionalKey(Schema.Array(CpuManufacturer1)),
      MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest1),
      ExcludedInstanceTypes: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(30),
            schemaPattern_6,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
      ),
      InstanceGenerations: Schema.optionalKey(
        Schema.Array(InstanceGeneration1),
      ),
      SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      BareMetal: Schema.optionalKey(BareMetal1),
      BurstablePerformance: Schema.optionalKey(BurstablePerformance1),
      RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest1),
      LocalStorage: Schema.optionalKey(LocalStorage1),
      LocalStorageTypes: Schema.optionalKey(Schema.Array(LocalStorageType1)),
      TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest1),
      BaselineEbsBandwidthMbps: Schema.optionalKey(
        BaselineEbsBandwidthMbpsRequest1,
      ),
      AcceleratorTypes: Schema.optionalKey(Schema.Array(AcceleratorType1)),
      AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest1),
      AcceleratorManufacturers: Schema.optionalKey(
        Schema.Array(AcceleratorManufacturer1),
      ),
      AcceleratorNames: Schema.optionalKey(Schema.Array(AcceleratorName1)),
      AcceleratorTotalMemoryMiB: Schema.optionalKey(
        AcceleratorTotalMemoryMiBRequest1,
      ),
      NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest1),
      AllowedInstanceTypes: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(30),
            schemaPattern_6,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
      ),
      MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      BaselinePerformanceFactors: Schema.optionalKey(
        BaselinePerformanceFactorsRequest1,
      ),
      RequireEncryptionInTransit: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    AllocationStrategy: Schema.optionalKey(SpotAllocationStrategy1),
    MaintenanceStrategies: Schema.optionalKey(
      FleetSpotMaintenanceStrategiesRequest,
    ),
    InstanceInterruptionBehavior: Schema.optionalKey(
      SpotInstanceInterruptionBehavior1,
    ),
    InstancePoolsToUseCount: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    SingleInstanceType: Schema.optionalKey(Schema.Boolean),
    SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
    MinTargetCapacity: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    MaxTotalPrice: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SpotOptionsRequest" }),
);

export type SpotOptionsRequest = typeof SpotOptionsRequest.Type;

export const InstanceRequirements1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VCpuCount: Schema.optionalKey(VCpuCountRange1),
    MemoryMiB: Schema.optionalKey(MemoryMiB1),
    CpuManufacturers: Schema.optionalKey(Schema.Array(CpuManufacturer1)),
    MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpu1),
    ExcludedInstanceTypes: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(30),
          schemaPattern_6,
        ),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
    ),
    InstanceGenerations: Schema.optionalKey(Schema.Array(InstanceGeneration1)),
    SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    BareMetal: Schema.optionalKey(BareMetal1),
    BurstablePerformance: Schema.optionalKey(BurstablePerformance1),
    RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
    NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCount1),
    LocalStorage: Schema.optionalKey(LocalStorage1),
    LocalStorageTypes: Schema.optionalKey(Schema.Array(LocalStorageType1)),
    TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGB1),
    BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbps1),
    AcceleratorTypes: Schema.optionalKey(Schema.Array(AcceleratorType1)),
    AcceleratorCount: Schema.optionalKey(AcceleratorCount1),
    AcceleratorManufacturers: Schema.optionalKey(
      Schema.Array(AcceleratorManufacturer1),
    ),
    AcceleratorNames: Schema.optionalKey(Schema.Array(AcceleratorName1)),
    AcceleratorTotalMemoryMiB: Schema.optionalKey(AcceleratorTotalMemoryMiB1),
    NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbps1),
    AllowedInstanceTypes: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(30),
          schemaPattern_6,
        ),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
    ),
    MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    BaselinePerformanceFactors: Schema.optionalKey(BaselinePerformanceFactors1),
    RequireEncryptionInTransit: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    KernelId: Schema.optionalKey(Schema.String),
    EbsOptimized: Schema.optionalKey(Schema.Boolean),
    IamInstanceProfile: Schema.optionalKey(
      LaunchTemplateIamInstanceProfileSpecificationRequest,
    ),
    BlockDeviceMappings: Schema.optionalKey(
      Schema.Array(LaunchTemplateBlockDeviceMappingRequest),
    ),
    NetworkInterfaces: Schema.optionalKey(
      Schema.Array(LaunchTemplateInstanceNetworkInterfaceSpecificationRequest),
    ),
    ImageId: Schema.optionalKey(Schema.String),
    InstanceType: Schema.optionalKey(InstanceType1),
    KeyName: Schema.optionalKey(Schema.String),
    Monitoring: Schema.optionalKey(LaunchTemplatesMonitoringRequest),
    Placement: Schema.optionalKey(LaunchTemplatePlacementRequest),
    RamDiskId: Schema.optionalKey(Schema.String),
    DisableApiTermination: Schema.optionalKey(Schema.Boolean),
    InstanceInitiatedShutdownBehavior: Schema.optionalKey(ShutdownBehavior1),
    UserData: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    TagSpecifications: Schema.optionalKey(
      Schema.Array(LaunchTemplateTagSpecificationRequest),
    ),
    ElasticGpuSpecifications: Schema.optionalKey(
      Schema.Array(ElasticGpuSpecification),
    ),
    ElasticInferenceAccelerators: Schema.optionalKey(
      Schema.Array(LaunchTemplateElasticInferenceAccelerator),
    ),
    SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    InstanceMarketOptions: Schema.optionalKey(
      LaunchTemplateInstanceMarketOptionsRequest,
    ),
    CreditSpecification: Schema.optionalKey(CreditSpecificationRequest),
    CpuOptions: Schema.optionalKey(LaunchTemplateCpuOptionsRequest),
    CapacityReservationSpecification: Schema.optionalKey(
      LaunchTemplateCapacityReservationSpecificationRequest,
    ),
    LicenseSpecifications: Schema.optionalKey(
      Schema.Array(LaunchTemplateLicenseConfigurationRequest),
    ),
    HibernationOptions: Schema.optionalKey(
      LaunchTemplateHibernationOptionsRequest,
    ),
    MetadataOptions: Schema.optionalKey(
      LaunchTemplateInstanceMetadataOptionsRequest,
    ),
    EnclaveOptions: Schema.optionalKey(LaunchTemplateEnclaveOptionsRequest),
    InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest1),
    PrivateDnsNameOptions: Schema.optionalKey(
      LaunchTemplatePrivateDnsNameOptionsRequest,
    ),
    MaintenanceOptions: Schema.optionalKey(
      LaunchTemplateInstanceMaintenanceOptionsRequest,
    ),
    DisableApiStop: Schema.optionalKey(Schema.Boolean),
    Operator: Schema.optionalKey(OperatorRequest),
    NetworkPerformanceOptions: Schema.optionalKey(
      LaunchTemplateNetworkPerformanceOptionsRequest,
    ),
    SecondaryInterfaces: Schema.optionalKey(
      Schema.Array(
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
    Schema.Struct({
      ArchitectureTypes: Schema.optionalKey(
        Schema.Array(ArchitectureType1).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(3),
        ),
      ),
      VirtualizationTypes: Schema.optionalKey(
        Schema.Array(VirtualizationType1).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(2),
        ),
      ),
      InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest1),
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
    Schema.Struct({
      InstanceType: Schema.optionalKey(InstanceType1),
      MaxPrice: Schema.optionalKey(Schema.String),
      SubnetId: Schema.optionalKey(Schema.String),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      WeightedCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
      Placement: Schema.optionalKey(Placement1),
      KeyName: Schema.optionalKey(Schema.String),
      BlockDeviceMappings: Schema.optionalKey(
        Schema.Array(FleetBlockDeviceMappingRequest),
      ),
      IamInstanceProfile: Schema.optionalKey(
        FleetIamInstanceProfileSpecificationRequest,
      ),
      MetadataOptions: Schema.optionalKey(FleetInstanceMetadataOptionsRequest),
      InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest1),
      ImageId: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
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

export const LaunchTemplateOverrides1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceType: Schema.optionalKey(InstanceType1),
    SpotPrice: Schema.optionalKey(Schema.String),
    SubnetId: Schema.optionalKey(Schema.String),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    WeightedCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
    ),
    InstanceRequirements: Schema.optionalKey(InstanceRequirements1),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LaunchTemplateOverrides" }),
);

export type LaunchTemplateOverrides1 = typeof LaunchTemplateOverrides1.Type;

export const SpotFleetLaunchSpecification1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AddressingType: Schema.optionalKey(Schema.String),
      BlockDeviceMappings: Schema.optionalKey(
        Schema.Array(BlockDeviceMapping1),
      ),
      EbsOptimized: Schema.optionalKey(Schema.Boolean),
      IamInstanceProfile: Schema.optionalKey(IamInstanceProfileSpecification1),
      ImageId: Schema.optionalKey(Schema.String),
      InstanceType: Schema.optionalKey(InstanceType1),
      KernelId: Schema.optionalKey(Schema.String),
      KeyName: Schema.optionalKey(Schema.String),
      Monitoring: Schema.optionalKey(SpotFleetMonitoring1),
      NetworkInterfaces: Schema.optionalKey(
        Schema.Array(InstanceNetworkInterfaceSpecification1),
      ),
      Placement: Schema.optionalKey(SpotPlacement1),
      RamdiskId: Schema.optionalKey(Schema.String),
      SpotPrice: Schema.optionalKey(Schema.String),
      SubnetId: Schema.optionalKey(Schema.String),
      UserData: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      WeightedCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
      TagSpecifications: Schema.optionalKey(
        Schema.Array(SpotFleetTagSpecification1),
      ),
      InstanceRequirements: Schema.optionalKey(InstanceRequirements1),
      SecurityGroups: Schema.optionalKey(Schema.Array(GroupIdentifier1)),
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
    Schema.Struct({
      LaunchTemplateSpecification: Schema.optionalKey(
        FleetLaunchTemplateSpecificationRequest,
      ),
      Overrides: Schema.optionalKey(
        Schema.Array(FleetLaunchTemplateOverridesRequest),
      ),
    }).annotate({ identifier: "FleetLaunchTemplateConfigRequest" }),
  );

export type FleetLaunchTemplateConfigRequest =
  typeof FleetLaunchTemplateConfigRequest.Type;

export const LaunchTemplateConfig1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LaunchTemplateSpecification: Schema.optionalKey(
      FleetLaunchTemplateSpecification1,
    ),
    Overrides: Schema.optionalKey(Schema.Array(LaunchTemplateOverrides1)),
  }).annotate({ identifier: "LaunchTemplateConfig" }),
);

export type LaunchTemplateConfig1 = typeof LaunchTemplateConfig1.Type;

export const SpotFleetRequestConfigData1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AllocationStrategy: Schema.optionalKey(AllocationStrategy1),
      OnDemandAllocationStrategy: Schema.optionalKey(
        OnDemandAllocationStrategy1,
      ),
      SpotMaintenanceStrategies: Schema.optionalKey(SpotMaintenanceStrategies1),
      ClientToken: Schema.optionalKey(Schema.String),
      ExcessCapacityTerminationPolicy: Schema.optionalKey(
        ExcessCapacityTerminationPolicy1,
      ),
      FulfilledCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
      OnDemandFulfilledCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
      IamFleetRole: Schema.String,
      LaunchSpecifications: Schema.optionalKey(
        Schema.Array(SpotFleetLaunchSpecification1),
      ),
      LaunchTemplateConfigs: Schema.optionalKey(
        Schema.Array(LaunchTemplateConfig1),
      ),
      SpotPrice: Schema.optionalKey(Schema.String),
      TargetCapacity: Schema.Number.check(Schema.isFinite()),
      OnDemandTargetCapacity: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      OnDemandMaxTotalPrice: Schema.optionalKey(Schema.String),
      SpotMaxTotalPrice: Schema.optionalKey(Schema.String),
      TerminateInstancesWithExpiration: Schema.optionalKey(Schema.Boolean),
      Type: Schema.optionalKey(FleetType1),
      ValidFrom: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ValidUntil: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ReplaceUnhealthyInstances: Schema.optionalKey(Schema.Boolean),
      InstanceInterruptionBehavior: Schema.optionalKey(
        InstanceInterruptionBehavior1,
      ),
      LoadBalancersConfig: Schema.optionalKey(LoadBalancersConfig1),
      InstancePoolsToUseCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Context: Schema.optionalKey(Schema.String),
      TargetCapacityUnitType: Schema.optionalKey(TargetCapacityUnitType1),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
