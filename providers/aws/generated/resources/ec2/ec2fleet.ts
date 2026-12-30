// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\(\\)\\.\\-/_]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\.\\*]+", "u"),
);

const TargetCapacitySpecificationRequest = Schema.Struct({
  DefaultTargetCapacityType: Schema.optionalKey(
    Schema.Literals([
      "on-demand",
      "spot",
      "capacity-block",
      "reserved-capacity",
    ]),
  ),
  TotalTargetCapacity: Schema.Int,
  OnDemandTargetCapacity: Schema.optionalKey(Schema.Int),
  SpotTargetCapacity: Schema.optionalKey(Schema.Int),
  TargetCapacityUnitType: Schema.optionalKey(
    Schema.Literals(["vcpu", "memory-mib", "units"]),
  ),
}).annotate({ identifier: "TargetCapacitySpecificationRequest" });

const CapacityReservationOptionsRequest = Schema.Struct({
  UsageStrategy: Schema.optionalKey(
    Schema.Literal("use-capacity-reservations-first"),
  ),
}).annotate({ identifier: "CapacityReservationOptionsRequest" });

const OnDemandOptionsRequest = Schema.Struct({
  SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
  AllocationStrategy: Schema.optionalKey(Schema.String),
  SingleInstanceType: Schema.optionalKey(Schema.Boolean),
  MinTargetCapacity: Schema.optionalKey(Schema.Int),
  MaxTotalPrice: Schema.optionalKey(Schema.String),
  CapacityReservationOptions: Schema.optionalKey(
    CapacityReservationOptionsRequest,
  ),
}).annotate({ identifier: "OnDemandOptionsRequest" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const TagSpecification = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.Literals([
      "client-vpn-endpoint",
      "customer-gateway",
      "dedicated-host",
      "dhcp-options",
      "egress-only-internet-gateway",
      "elastic-gpu",
      "elastic-ip",
      "export-image-task",
      "export-instance-task",
      "fleet",
      "fpga-image",
      "host-reservation",
      "image",
      "import-image-task",
      "import-snapshot-task",
      "instance",
      "internet-gateway",
      "key-pair",
      "launch-template",
      "local-gateway-route-table-vpc-association",
      "natgateway",
      "network-acl",
      "network-insights-analysis",
      "network-insights-path",
      "network-interface",
      "placement-group",
      "reserved-instances",
      "route-table",
      "security-group",
      "snapshot",
      "spot-fleet-request",
      "spot-instances-request",
      "subnet",
      "traffic-mirror-filter",
      "traffic-mirror-session",
      "traffic-mirror-target",
      "transit-gateway",
      "transit-gateway-attachment",
      "transit-gateway-connect-peer",
      "transit-gateway-multicast-domain",
      "transit-gateway-route-table",
      "volume",
      "vpc",
      "vpc-flow-log",
      "vpc-peering-connection",
      "vpn-connection",
      "vpn-gateway",
    ]),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "TagSpecification" });

const CapacityRebalance = Schema.Struct({
  TerminationDelay: Schema.optionalKey(Schema.Int),
  ReplacementStrategy: Schema.optionalKey(
    Schema.Literals(["launch", "launch-before-terminate"]),
  ),
}).annotate({ identifier: "CapacityRebalance" });

const MaintenanceStrategies = Schema.Struct({
  CapacityRebalance: Schema.optionalKey(CapacityRebalance),
}).annotate({ identifier: "MaintenanceStrategies" });

const SpotOptionsRequest = Schema.Struct({
  SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
  AllocationStrategy: Schema.optionalKey(
    Schema.Literals([
      "lowest-price",
      "lowestPrice",
      "diversified",
      "capacityOptimized",
      "capacity-optimized",
      "capacityOptimizedPrioritized",
      "capacity-optimized-prioritized",
      "priceCapacityOptimized",
      "price-capacity-optimized",
    ]),
  ),
  SingleInstanceType: Schema.optionalKey(Schema.Boolean),
  MinTargetCapacity: Schema.optionalKey(Schema.Int),
  MaxTotalPrice: Schema.optionalKey(Schema.String),
  MaintenanceStrategies: Schema.optionalKey(MaintenanceStrategies),
  InstanceInterruptionBehavior: Schema.optionalKey(
    Schema.Literals(["hibernate", "stop", "terminate"]),
  ),
  InstancePoolsToUseCount: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SpotOptionsRequest" });

const FleetLaunchTemplateSpecificationRequest = Schema.Struct({
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  Version: Schema.String,
  LaunchTemplateId: Schema.optionalKey(Schema.String),
  LaunchTemplateSpecificationUserData: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
}).annotate({ identifier: "FleetLaunchTemplateSpecificationRequest" });

const InstanceMetadataOptionsRequest = Schema.Struct({
  HttpPutResponseHopLimit: Schema.optionalKey(Schema.Int),
  HttpTokens: Schema.optionalKey(Schema.Literals(["optional", "required"])),
  HttpEndpoint: Schema.optionalKey(Schema.Literals(["disabled", "enabled"])),
}).annotate({ identifier: "InstanceMetadataOptionsRequest" });

const EbsBlockDevice = Schema.Struct({
  SnapshotId: Schema.optionalKey(Schema.String),
  VolumeType: Schema.optionalKey(
    Schema.Literals(["gp2", "gp3", "io1", "io2", "sc1", "st1", "standard"]),
  ),
  KmsKeyId: Schema.optionalKey(Schema.String),
  Encrypted: Schema.optionalKey(Schema.Boolean),
  Iops: Schema.optionalKey(Schema.Int),
  VolumeSize: Schema.optionalKey(Schema.Int),
  DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EbsBlockDevice" });

const BlockDeviceMapping = Schema.Struct({
  Ebs: Schema.optionalKey(EbsBlockDevice),
  NoDevice: Schema.optionalKey(Schema.String),
  VirtualName: Schema.optionalKey(Schema.String),
  DeviceName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BlockDeviceMapping" });

const IamInstanceProfileSpecification = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IamInstanceProfileSpecification" });

const Placement = Schema.Struct({
  GroupName: Schema.optionalKey(Schema.String),
  Tenancy: Schema.optionalKey(Schema.String),
  SpreadDomain: Schema.optionalKey(Schema.String),
  PartitionNumber: Schema.optionalKey(Schema.Int),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  Affinity: Schema.optionalKey(Schema.String),
  HostId: Schema.optionalKey(Schema.String),
  HostResourceGroupArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Placement" });

const PrivateIpAddressSpecificationRequest = Schema.Struct({
  PrivateIpAddress: Schema.optionalKey(Schema.String),
  Primary: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PrivateIpAddressSpecificationRequest" });

const Ipv6AddressRequest = Schema.Struct({
  Ipv6Address: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Ipv6AddressRequest" });

const NetworkInterfaceSpecificationRequest = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  PrivateIpAddress: Schema.optionalKey(Schema.String),
  PrivateIpAddresses: Schema.optionalKey(
    Schema.Array(PrivateIpAddressSpecificationRequest),
  ),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(Schema.Int),
  DeviceIndex: Schema.optionalKey(Schema.Int),
  Ipv6Addresses: Schema.optionalKey(Schema.Array(Ipv6AddressRequest)),
  SubnetId: Schema.optionalKey(Schema.String),
  AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
  NetworkCardIndex: Schema.optionalKey(Schema.Int),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  InterfaceType: Schema.optionalKey(Schema.String),
  Groups: Schema.optionalKey(Schema.Array(Schema.String)),
  Ipv6AddressCount: Schema.optionalKey(Schema.Int),
  DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "NetworkInterfaceSpecificationRequest" });

const MemoryGiBPerVCpuRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "MemoryGiBPerVCpuRequest" });

const VCpuCountRangeRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VCpuCountRangeRequest" });

const MemoryMiBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "MemoryMiBRequest" });

const NetworkInterfaceCountRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "NetworkInterfaceCountRequest" });

const NetworkBandwidthGbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NetworkBandwidthGbpsRequest" });

const AcceleratorCountRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AcceleratorCountRequest" });

const PerformanceFactorReferenceRequest = Schema.Struct({
  InstanceFamily: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PerformanceFactorReferenceRequest" });

const CpuPerformanceFactorRequest = Schema.Struct({
  References: Schema.optionalKey(
    Schema.Array(PerformanceFactorReferenceRequest),
  ),
}).annotate({ identifier: "CpuPerformanceFactorRequest" });

const BaselinePerformanceFactorsRequest = Schema.Struct({
  Cpu: Schema.optionalKey(CpuPerformanceFactorRequest),
}).annotate({ identifier: "BaselinePerformanceFactorsRequest" });

const BaselineEbsBandwidthMbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" });

const AcceleratorTotalMemoryMiBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" });

const TotalLocalStorageGBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TotalLocalStorageGBRequest" });

const InstanceRequirementsRequest = Schema.Struct({
  InstanceGenerations: Schema.optionalKey(
    Schema.Array(Schema.Literals(["current", "previous"])),
  ),
  RequireEncryptionInTransit: Schema.optionalKey(Schema.Boolean),
  MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
  AcceleratorTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["gpu", "fpga", "inference", "media"])),
  ),
  VCpuCount: Schema.optionalKey(VCpuCountRangeRequest),
  AcceleratorManufacturers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "amazon-web-services",
        "amd",
        "habana",
        "nvidia",
        "xilinx",
      ]),
    ),
  ),
  LocalStorage: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  CpuManufacturers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(["intel", "amd", "amazon-web-services", "apple"]),
    ),
  ),
  BareMetal: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
    Schema.Int,
  ),
  OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(Schema.Int),
  MemoryMiB: Schema.optionalKey(MemoryMiBRequest),
  LocalStorageTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["hdd", "ssd"])),
  ),
  NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
  ExcludedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_2,
      ),
    ),
  ),
  AllowedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_2,
      ),
    ),
  ),
  NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
  AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
  BaselinePerformanceFactors: Schema.optionalKey(
    BaselinePerformanceFactorsRequest,
  ),
  SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(Schema.Int),
  BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbpsRequest),
  AcceleratorNames: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "a10g",
        "a100",
        "h100",
        "inferentia",
        "k520",
        "k80",
        "m60",
        "radeon-pro-v520",
        "t4",
        "t4g",
        "vu9p",
        "v100",
        "l40s",
        "l4",
        "gaudi-hl-205",
        "inferentia2",
        "trainium",
        "trainium2",
        "u30",
      ]),
    ),
  ),
  AcceleratorTotalMemoryMiB: Schema.optionalKey(
    AcceleratorTotalMemoryMiBRequest,
  ),
  BurstablePerformance: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
}).annotate({ identifier: "InstanceRequirementsRequest" });

const FleetLaunchTemplateOverridesRequest = Schema.Struct({
  MetadataOptions: Schema.optionalKey(InstanceMetadataOptionsRequest),
  Priority: Schema.optionalKey(Schema.Finite),
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  BlockDeviceMappings: Schema.optionalKey(
    Schema.Array(BlockDeviceMapping).check(Schema.isUnique()),
  ),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  IamInstanceProfile: Schema.optionalKey(IamInstanceProfileSpecification),
  SubnetId: Schema.optionalKey(Schema.String),
  KeyName: Schema.optionalKey(Schema.String),
  WeightedCapacity: Schema.optionalKey(Schema.Finite),
  Placement: Schema.optionalKey(Placement),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterfaceSpecificationRequest),
  ),
  InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
  InstanceType: Schema.optionalKey(Schema.String),
  MaxPrice: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FleetLaunchTemplateOverridesRequest" });

const FleetLaunchTemplateConfigRequest = Schema.Struct({
  LaunchTemplateSpecification: Schema.optionalKey(
    FleetLaunchTemplateSpecificationRequest,
  ),
  Overrides: Schema.optionalKey(
    Schema.Array(FleetLaunchTemplateOverridesRequest),
  ),
}).annotate({ identifier: "FleetLaunchTemplateConfigRequest" });

const ReservedCapacityOptionsRequest = Schema.Struct({
  ReservationTypes: Schema.optionalKey(
    Schema.Array(Schema.Literal("interruptible-capacity-reservation")),
  ),
}).annotate({ identifier: "ReservedCapacityOptionsRequest" });

const ResourceInputProperties = Schema.Struct({
  Context: Schema.optionalKey(Schema.String),
  TargetCapacitySpecification: TargetCapacitySpecificationRequest,
  OnDemandOptions: Schema.optionalKey(OnDemandOptionsRequest),
  ExcessCapacityTerminationPolicy: Schema.optionalKey(
    Schema.Literals(["termination", "no-termination"]),
  ),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  SpotOptions: Schema.optionalKey(SpotOptionsRequest),
  LaunchTemplateConfigs: Schema.Array(FleetLaunchTemplateConfigRequest).check(
    Schema.isMaxLength(50),
  ),
  TerminateInstancesWithExpiration: Schema.optionalKey(Schema.Boolean),
  ValidUntil: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.Literals(["maintain", "request", "instant"])),
  ReservedCapacityOptions: Schema.optionalKey(ReservedCapacityOptionsRequest),
  ValidFrom: Schema.optionalKey(Schema.String),
  ReplaceUnhealthyInstances: Schema.optionalKey(Schema.Boolean),
});

export type AWSEC2FleetProps = typeof AWSEC2FleetPropsSchema.Type;

export const AWSEC2FleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "ec2fleet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["LaunchTemplateConfigs"],
      ["OnDemandOptions"],
      ["ReservedCapacityOptions"],
      ["ReplaceUnhealthyInstances"],
      ["SpotOptions"],
      ["TagSpecifications"],
      ["TerminateInstancesWithExpiration"],
      ["Type"],
      ["ValidFrom"],
      ["ValidUntil"],
      ["TargetCapacitySpecification", "TargetCapacityUnitType"],
      ["TargetCapacitySpecification", "DefaultTargetCapacityType"],
    ],
  },
  primaryIdentifier: ["/properties/FleetId"],
});

export const AWSEC2FleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEC2FleetResourceSchema,
);

export type AWSEC2FleetOutputs = typeof AWSEC2FleetOutputsSchema.Type;

export const AWSEC2FleetOutputsSchema = Schema.Struct({
  FleetId: Schema.optionalKey(Schema.String),
});

export type AWSEC2FleetRequest = typeof AWSEC2FleetRequestSchema.Type;

export const AWSEC2FleetRequestSchema = ResourceInputProperties;

/**
 * The AWSEC2FleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEC2FleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ec2fleet"),
});

/**
 * The AWSEC2FleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEC2FleetResource<
  Props = AWSEC2FleetProps,
> extends ResourceDeclaration<
  typeof AWSEC2FleetResourceTypeSchema.Type,
  Props
> {
  /**
   * The FleetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetId() {
    return this.readOutput(
      "FleetId",
      Schema.requiredKey(AWSEC2FleetOutputsSchema.fields.FleetId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEC2FleetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEC2FleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEC2FleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEC2FleetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEC2FleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEC2FleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEC2FleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEC2FleetResource(fields);
}

/**
 * The AWSEC2Fleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEC2Fleet = Effect.fn("AWSEC2Fleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEC2FleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEC2FleetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEC2FleetResourceTypeSchema,
    {
      propsSchema: AWSEC2FleetPropsSchema,
      requestSchema: AWSEC2FleetRequestSchema,
      outputsSchema: AWSEC2FleetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEC2FleetResource = createAWSEC2FleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
