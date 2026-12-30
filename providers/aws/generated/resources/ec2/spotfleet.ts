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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\.\\*]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\(\\)\\.\\-/_]+", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "capacityOptimized",
  "capacityOptimizedPrioritized",
  "diversified",
  "lowestPrice",
  "priceCapacityOptimized",
]);

const ResourceInputAlternatives_1 = Schema.Literals([
  "Default",
  "NoTermination",
  "default",
  "noTermination",
]);

const ResourceInputAlternatives_2 = Schema.Literals([
  "hibernate",
  "stop",
  "terminate",
]);

const EbsBlockDevice = Schema.Struct({
  DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
  Encrypted: Schema.optionalKey(Schema.Boolean),
  Iops: Schema.optionalKey(Schema.Int),
  SnapshotId: Schema.optionalKey(Schema.String),
  VolumeSize: Schema.optionalKey(Schema.Int),
  VolumeType: Schema.optionalKey(
    Schema.Literals(["gp2", "gp3", "io1", "io2", "sc1", "st1", "standard"]),
  ),
}).annotate({ identifier: "EbsBlockDevice" });

const BlockDeviceMapping = Schema.Struct({
  DeviceName: Schema.String,
  Ebs: Schema.optionalKey(EbsBlockDevice),
  NoDevice: Schema.optionalKey(Schema.String),
  VirtualName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BlockDeviceMapping" });

const IamInstanceProfileSpecification = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IamInstanceProfileSpecification" });

const SpotFleetMonitoring = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SpotFleetMonitoring" });

const InstanceIpv6Address = Schema.Struct({
  Ipv6Address: Schema.String,
}).annotate({ identifier: "InstanceIpv6Address" });

const PrivateIpAddressSpecification = Schema.Struct({
  Primary: Schema.optionalKey(Schema.Boolean),
  PrivateIpAddress: Schema.String,
}).annotate({ identifier: "PrivateIpAddressSpecification" });

const InstanceNetworkInterfaceSpecification = Schema.Struct({
  AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
  DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
  Description: Schema.optionalKey(Schema.String),
  DeviceIndex: Schema.optionalKey(Schema.Int),
  Groups: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  Ipv6AddressCount: Schema.optionalKey(Schema.Int),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(InstanceIpv6Address).check(Schema.isUnique()),
  ),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  PrivateIpAddresses: Schema.optionalKey(
    Schema.Array(PrivateIpAddressSpecification).check(Schema.isUnique()),
  ),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(Schema.Int),
  SubnetId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InstanceNetworkInterfaceSpecification" });

const SpotPlacement = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(Schema.String),
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  GroupName: Schema.optionalKey(Schema.String),
  Tenancy: Schema.optionalKey(
    Schema.Literals(["dedicated", "default", "host"]),
  ),
}).annotate({ identifier: "SpotPlacement" });

const GroupIdentifier = Schema.Struct({ GroupId: Schema.String }).annotate({
  identifier: "GroupIdentifier",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const SpotFleetTagSpecification = Schema.Struct({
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
}).annotate({ identifier: "SpotFleetTagSpecification" });

const VCpuCountRangeRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VCpuCountRangeRequest" });

const MemoryMiBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "MemoryMiBRequest" });

const MemoryGiBPerVCpuRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "MemoryGiBPerVCpuRequest" });

const NetworkBandwidthGbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NetworkBandwidthGbpsRequest" });

const NetworkInterfaceCountRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "NetworkInterfaceCountRequest" });

const TotalLocalStorageGBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TotalLocalStorageGBRequest" });

const BaselineEbsBandwidthMbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" });

const AcceleratorCountRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AcceleratorCountRequest" });

const AcceleratorTotalMemoryMiBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" });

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

const InstanceRequirementsRequest = Schema.Struct({
  VCpuCount: Schema.optionalKey(VCpuCountRangeRequest),
  MemoryMiB: Schema.optionalKey(MemoryMiBRequest),
  CpuManufacturers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(["intel", "amd", "amazon-web-services", "apple"]),
    ),
  ),
  MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
  AllowedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_1,
      ),
    ),
  ),
  ExcludedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_1,
      ),
    ),
  ),
  InstanceGenerations: Schema.optionalKey(
    Schema.Array(Schema.Literals(["current", "previous"])),
  ),
  SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(Schema.Int),
  OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(Schema.Int),
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
    Schema.Int,
  ),
  BareMetal: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  BurstablePerformance: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
  NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
  NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
  LocalStorage: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  LocalStorageTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["hdd", "ssd"])),
  ),
  TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
  BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbpsRequest),
  AcceleratorTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["gpu", "fpga", "inference", "media"])),
  ),
  AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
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
  BaselinePerformanceFactors: Schema.optionalKey(
    BaselinePerformanceFactorsRequest,
  ),
  RequireEncryptionInTransit: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "InstanceRequirementsRequest" });

const SpotFleetLaunchSpecification = Schema.Struct({
  BlockDeviceMappings: Schema.optionalKey(
    Schema.Array(BlockDeviceMapping).check(Schema.isUnique()),
  ),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
  IamInstanceProfile: Schema.optionalKey(IamInstanceProfileSpecification),
  ImageId: Schema.String,
  InstanceType: Schema.optionalKey(Schema.String),
  KernelId: Schema.optionalKey(Schema.String),
  KeyName: Schema.optionalKey(Schema.String),
  Monitoring: Schema.optionalKey(SpotFleetMonitoring),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(InstanceNetworkInterfaceSpecification).check(
      Schema.isUnique(),
    ),
  ),
  Placement: Schema.optionalKey(SpotPlacement),
  RamdiskId: Schema.optionalKey(Schema.String),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(GroupIdentifier).check(Schema.isUnique()),
  ),
  SpotPrice: Schema.optionalKey(Schema.String),
  SubnetId: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(
    Schema.Array(SpotFleetTagSpecification).check(Schema.isUnique()),
  ),
  UserData: Schema.optionalKey(Schema.String),
  WeightedCapacity: Schema.optionalKey(Schema.Finite),
  InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
}).annotate({ identifier: "SpotFleetLaunchSpecification" });

const ResourceInputItems = Schema.Array(SpotFleetLaunchSpecification).check(
  Schema.isUnique(),
);

const FleetLaunchTemplateSpecification = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("launchtemplate"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LaunchTemplateId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Version: Schema.String,
}).annotate({ identifier: "FleetLaunchTemplateSpecification" });

const LaunchTemplateOverrides = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(Schema.String),
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  InstanceType: Schema.optionalKey(Schema.String),
  SpotPrice: Schema.optionalKey(Schema.String),
  SubnetId: Schema.optionalKey(Schema.String),
  WeightedCapacity: Schema.optionalKey(Schema.Finite),
  InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
  Priority: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "LaunchTemplateOverrides" });

const ResourceInputItems_1 = Schema.Array(LaunchTemplateOverrides).check(
  Schema.isUnique(),
);

const LaunchTemplateConfig = Schema.Struct({
  LaunchTemplateSpecification: Schema.optionalKey(
    FleetLaunchTemplateSpecification,
  ),
  Overrides: Schema.optionalKey(ResourceInputItems_1),
}).annotate({ identifier: "LaunchTemplateConfig" });

const ClassicLoadBalancer = Schema.Struct({ Name: Schema.String }).annotate({
  identifier: "ClassicLoadBalancer",
});

const ClassicLoadBalancersConfig = Schema.Struct({
  ClassicLoadBalancers: Schema.Array(ClassicLoadBalancer).check(
    Schema.isUnique(),
  ),
}).annotate({ identifier: "ClassicLoadBalancersConfig" });

const TargetGroup = Schema.Struct({ Arn: Schema.String }).annotate({
  identifier: "TargetGroup",
});

const TargetGroupsConfig = Schema.Struct({
  TargetGroups: Schema.Array(TargetGroup).check(Schema.isUnique()),
}).annotate({ identifier: "TargetGroupsConfig" });

const LoadBalancersConfig = Schema.Struct({
  ClassicLoadBalancersConfig: Schema.optionalKey(ClassicLoadBalancersConfig),
  TargetGroupsConfig: Schema.optionalKey(TargetGroupsConfig),
}).annotate({ identifier: "LoadBalancersConfig" });

const SpotCapacityRebalance = Schema.Struct({
  ReplacementStrategy: Schema.optionalKey(
    Schema.Literals(["launch", "launch-before-terminate"]),
  ),
  TerminationDelay: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SpotCapacityRebalance" });

const SpotMaintenanceStrategies = Schema.Struct({
  CapacityRebalance: Schema.optionalKey(SpotCapacityRebalance),
}).annotate({ identifier: "SpotMaintenanceStrategies" });

const ResourceInputAlternatives_3 = Schema.Literals(["maintain", "request"]);

const ResourceInputItems_2 = Schema.Array(SpotFleetTagSpecification).check(
  Schema.isUnique(),
);

const ResourceInputAlternatives_4 = Schema.Literals([
  "vcpu",
  "memory-mib",
  "units",
]);

const SpotFleetRequestConfigData = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(ResourceInputAlternatives),
  Context: Schema.optionalKey(Schema.String),
  ExcessCapacityTerminationPolicy: Schema.optionalKey(
    ResourceInputAlternatives_1,
  ),
  IamFleetRole: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iam"),
          resource: Schema.Literal("role"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  InstanceInterruptionBehavior: Schema.optionalKey(ResourceInputAlternatives_2),
  InstancePoolsToUseCount: Schema.optionalKey(Schema.Int),
  LaunchSpecifications: Schema.optionalKey(ResourceInputItems),
  LaunchTemplateConfigs: Schema.optionalKey(
    Schema.Array(LaunchTemplateConfig).check(Schema.isUnique()),
  ),
  LoadBalancersConfig: Schema.optionalKey(LoadBalancersConfig),
  OnDemandAllocationStrategy: Schema.optionalKey(Schema.String),
  OnDemandMaxTotalPrice: Schema.optionalKey(Schema.String),
  OnDemandTargetCapacity: Schema.optionalKey(Schema.Int),
  ReplaceUnhealthyInstances: Schema.optionalKey(Schema.Boolean),
  SpotMaintenanceStrategies: Schema.optionalKey(SpotMaintenanceStrategies),
  SpotMaxTotalPrice: Schema.optionalKey(Schema.String),
  SpotPrice: Schema.optionalKey(Schema.String),
  TargetCapacity: Schema.Int,
  TerminateInstancesWithExpiration: Schema.optionalKey(Schema.Boolean),
  Type: Schema.optionalKey(ResourceInputAlternatives_3),
  ValidFrom: Schema.optionalKey(Schema.String),
  ValidUntil: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(ResourceInputItems_2),
  TargetCapacityUnitType: Schema.optionalKey(ResourceInputAlternatives_4),
}).annotate({ identifier: "SpotFleetRequestConfigData" });

const ResourceInputItems_3 = Schema.Array(Tag).annotate({
  description: "The tags to specify in SpotFleetRequestConfigData",
});

const FleetLaunchTemplateSpecification_1 = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(Schema.String),
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Version: Schema.String,
}).annotate({ identifier: "FleetLaunchTemplateSpecification_1" });

const LaunchTemplateConfig_1 = Schema.Struct({
  LaunchTemplateSpecification: Schema.optionalKey(
    FleetLaunchTemplateSpecification_1,
  ),
  Overrides: Schema.optionalKey(ResourceInputItems_1),
}).annotate({ identifier: "LaunchTemplateConfig_1" });

const SpotFleetRequestConfigData_1 = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(ResourceInputAlternatives),
  Context: Schema.optionalKey(Schema.String),
  ExcessCapacityTerminationPolicy: Schema.optionalKey(
    ResourceInputAlternatives_1,
  ),
  IamFleetRole: Schema.String,
  InstanceInterruptionBehavior: Schema.optionalKey(ResourceInputAlternatives_2),
  InstancePoolsToUseCount: Schema.optionalKey(Schema.Int),
  LaunchSpecifications: Schema.optionalKey(ResourceInputItems),
  LaunchTemplateConfigs: Schema.optionalKey(
    Schema.Array(LaunchTemplateConfig_1).check(Schema.isUnique()),
  ),
  LoadBalancersConfig: Schema.optionalKey(LoadBalancersConfig),
  OnDemandAllocationStrategy: Schema.optionalKey(Schema.String),
  OnDemandMaxTotalPrice: Schema.optionalKey(Schema.String),
  OnDemandTargetCapacity: Schema.optionalKey(Schema.Int),
  ReplaceUnhealthyInstances: Schema.optionalKey(Schema.Boolean),
  SpotMaintenanceStrategies: Schema.optionalKey(SpotMaintenanceStrategies),
  SpotMaxTotalPrice: Schema.optionalKey(Schema.String),
  SpotPrice: Schema.optionalKey(Schema.String),
  TargetCapacity: Schema.Int,
  TerminateInstancesWithExpiration: Schema.optionalKey(Schema.Boolean),
  Type: Schema.optionalKey(ResourceInputAlternatives_3),
  ValidFrom: Schema.optionalKey(Schema.String),
  ValidUntil: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(ResourceInputItems_2),
  TargetCapacityUnitType: Schema.optionalKey(ResourceInputAlternatives_4),
}).annotate({ identifier: "SpotFleetRequestConfigData_1" });

export type AWSSpotFleetProps = typeof AWSSpotFleetPropsSchema.Type;

export const AWSSpotFleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "spotfleet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["SpotFleetRequestConfigData", "AllocationStrategy"],
      ["SpotFleetRequestConfigData", "IamFleetRole"],
      ["SpotFleetRequestConfigData", "InstanceInterruptionBehavior"],
      ["SpotFleetRequestConfigData", "InstancePoolsToUseCount"],
      ["SpotFleetRequestConfigData", "LaunchSpecifications"],
      ["SpotFleetRequestConfigData", "LaunchTemplateConfigs"],
      ["SpotFleetRequestConfigData", "LoadBalancersConfig"],
      ["SpotFleetRequestConfigData", "OnDemandAllocationStrategy"],
      ["SpotFleetRequestConfigData", "OnDemandMaxTotalPrice"],
      ["SpotFleetRequestConfigData", "OnDemandTargetCapacity"],
      ["SpotFleetRequestConfigData", "ReplaceUnhealthyInstances"],
      ["SpotFleetRequestConfigData", "SpotMaintenanceStrategies"],
      ["SpotFleetRequestConfigData", "SpotMaxTotalPrice"],
      ["SpotFleetRequestConfigData", "SpotPrice"],
      ["SpotFleetRequestConfigData", "TagSpecifications"],
      ["SpotFleetRequestConfigData", "TerminateInstancesWithExpiration"],
      ["SpotFleetRequestConfigData", "Type"],
      ["SpotFleetRequestConfigData", "ValidFrom"],
      ["SpotFleetRequestConfigData", "ValidUntil"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSSpotFleetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SpotFleetRequestConfigData: SpotFleetRequestConfigData,
    Tags: Schema.optionalKey(ResourceInputItems_3),
  }),
  AWSSpotFleetResourceSchema,
);

export type AWSSpotFleetOutputs = typeof AWSSpotFleetOutputsSchema.Type;

export const AWSSpotFleetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSpotFleetRequest = typeof AWSSpotFleetRequestSchema.Type;

export const AWSSpotFleetRequestSchema = Schema.Struct({
  SpotFleetRequestConfigData: SpotFleetRequestConfigData_1,
  Tags: Schema.optionalKey(ResourceInputItems_3),
});

/**
 * The AWSSpotFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSpotFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("spotfleet"),
});

/**
 * The AWSSpotFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSpotFleetResource<
  Props = AWSSpotFleetProps,
> extends ResourceDeclaration<
  typeof AWSSpotFleetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSpotFleetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSpotFleetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSpotFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSpotFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSpotFleetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSpotFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSpotFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSpotFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSpotFleetResource(fields);
}

/**
 * The AWSSpotFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSpotFleet = Effect.fn("AWSSpotFleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSpotFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSpotFleetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSpotFleetResourceTypeSchema,
    {
      propsSchema: AWSSpotFleetPropsSchema,
      requestSchema: AWSSpotFleetRequestSchema,
      outputsSchema: AWSSpotFleetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSpotFleetResource = createAWSSpotFleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
