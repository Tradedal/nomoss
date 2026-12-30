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

const ManagedScaling = Schema.Struct({
  Status: Schema.optionalKey(Schema.Literals(["DISABLED", "ENABLED"])),
  MinimumScalingStepSize: Schema.optionalKey(Schema.Int),
  InstanceWarmupPeriod: Schema.optionalKey(Schema.Int),
  TargetCapacity: Schema.optionalKey(Schema.Int),
  MaximumScalingStepSize: Schema.optionalKey(Schema.Int),
}).annotate({
  description:
    "The managed scaling settings for the Auto Scaling group capacity provider.",
  identifier: "ManagedScaling",
});

const ResourceInputAlternatives = Schema.Literals(["DISABLED", "ENABLED"]);

const ResourceInputAlternatives_1 = Schema.Literals(["DISABLED", "ENABLED"]);

const AutoScalingGroupProvider = Schema.Struct({
  ManagedScaling: Schema.optionalKey(ManagedScaling),
  AutoScalingGroupArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("autoscaling"),
          resource: Schema.Literal("autoscalinggroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["AutoScalingGroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  ManagedTerminationProtection: Schema.optionalKey(ResourceInputAlternatives),
  ManagedDraining: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({ identifier: "AutoScalingGroupProvider" });

const Tag = Schema.Struct({
  Value: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

const AutoRepairConfiguration = Schema.Struct({
  ActionsStatus: Schema.optionalKey(Schema.Literals(["ENABLED", "DISABLED"])),
}).annotate({ identifier: "AutoRepairConfiguration" });

const ManagedInstancesStorageConfiguration = Schema.Struct({
  StorageSizeGiB: Schema.Int,
}).annotate({ identifier: "ManagedInstancesStorageConfiguration" });

const ManagedInstancesNetworkConfiguration = Schema.Struct({
  SecurityGroups: Schema.Array(Schema.String),
  Subnets: Schema.Array(Schema.String),
}).annotate({ identifier: "ManagedInstancesNetworkConfiguration" });

const NetworkInterfaceCountRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "NetworkInterfaceCountRequest" });

const MemoryGiBPerVCpuRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "MemoryGiBPerVCpuRequest" });

const VCpuCountRangeRequest = Schema.Struct({
  Min: Schema.Int,
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VCpuCountRangeRequest" });

const NetworkBandwidthGbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NetworkBandwidthGbpsRequest" });

const AcceleratorCountRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AcceleratorCountRequest" });

const BaselineEbsBandwidthMbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" });

const AcceleratorTotalMemoryMiBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Int),
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" });

const MemoryMiBRequest = Schema.Struct({
  Min: Schema.Int,
  Max: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "MemoryMiBRequest" });

const TotalLocalStorageGBRequest = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TotalLocalStorageGBRequest" });

const InstanceRequirementsRequest = Schema.Struct({
  LocalStorageTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["hdd", "ssd"])),
  ),
  InstanceGenerations: Schema.optionalKey(
    Schema.Array(Schema.Literals(["current", "previous"])),
  ),
  NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
  MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
  AcceleratorTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["gpu", "fpga", "inference"])),
  ),
  VCpuCount: VCpuCountRangeRequest,
  ExcludedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_1,
      ),
    ),
  ),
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
  AllowedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_1,
      ),
    ),
  ),
  LocalStorage: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  CpuManufacturers: Schema.optionalKey(
    Schema.Array(Schema.Literals(["intel", "amd", "amazon-web-services"])),
  ),
  NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
  AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
  BareMetal: Schema.optionalKey(
    Schema.Literals(["included", "required", "excluded"]),
  ),
  RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
    Schema.Int,
  ),
  SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(Schema.Int),
  BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbpsRequest),
  OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(Schema.Int),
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
  MemoryMiB: MemoryMiBRequest,
  TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
}).annotate({ identifier: "InstanceRequirementsRequest" });

const CapacityReservationRequest = Schema.Struct({
  ReservationGroupArn: Schema.optionalKey(Schema.String),
  ReservationPreference: Schema.optionalKey(
    Schema.Literals([
      "RESERVATIONS_ONLY",
      "RESERVATIONS_FIRST",
      "RESERVATIONS_EXCLUDED",
    ]),
  ),
}).annotate({ identifier: "CapacityReservationRequest" });

const ManagedInstancesLocalStorageConfiguration = Schema.Struct({
  UseLocalStorage: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ManagedInstancesLocalStorageConfiguration" });

const ManagedInstancesMonitoringOptions = Schema.Literals([
  "BASIC",
  "DETAILED",
]).annotate({ identifier: "ManagedInstancesMonitoringOptions" });

const InstanceLaunchTemplate = Schema.Struct({
  Ec2InstanceProfileArn: Schema.String,
  CapacityOptionType: Schema.optionalKey(
    Schema.Literals(["ON_DEMAND", "SPOT", "RESERVED"]),
  ),
  FipsEnabled: Schema.optionalKey(Schema.Boolean),
  InstanceMetadataTagsPropagation: Schema.optionalKey(Schema.Boolean),
  StorageConfiguration: Schema.optionalKey(
    ManagedInstancesStorageConfiguration,
  ),
  NetworkConfiguration: ManagedInstancesNetworkConfiguration,
  InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
  CapacityReservations: Schema.optionalKey(CapacityReservationRequest),
  LocalStorageConfiguration: Schema.optionalKey(
    ManagedInstancesLocalStorageConfiguration,
  ),
  Monitoring: Schema.optionalKey(ManagedInstancesMonitoringOptions),
}).annotate({ identifier: "InstanceLaunchTemplate" });

const ManagedInstancesProvider = Schema.Struct({
  InfrastructureRoleArn: Schema.String,
  AutoRepairConfiguration: Schema.optionalKey(AutoRepairConfiguration),
  PropagateTags: Schema.optionalKey(
    Schema.Literals(["CAPACITY_PROVIDER", "NONE"]),
  ),
  InfrastructureOptimization: Schema.optionalKey(
    Schema.Struct({
      ScaleInAfter: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "This parameter defines the number of seconds Amazon ECS Managed Instances waits before optimizing EC2 instances that have become idle or underutilized. A longer delay increases the likelihood of placing new tasks on idle instances, reducing startup time. A shorter delay helps reduce infrastructure costs by optimizing idle instances more quickly. Valid values are: Not set (null) - Uses the default optimization behavior, `-1` - Disables automatic infrastructure optimization, `0` to `3600` (inclusive) - Specifies the number of seconds to wait before optimizing instances.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-1),
          Schema.isLessThanOrEqualTo(3600),
        ),
      ),
    }).annotate({
      description:
        "Defines how Amazon ECS Managed Instances optimizes the infrastructure in your capacity provider. Configure it to turn on or off the infrastructure optimization in your capacity provider, and to control the idle EC2 instances optimization delay.",
    }),
  ),
  InstanceLaunchTemplate: InstanceLaunchTemplate,
}).annotate({ identifier: "ManagedInstancesProvider" });

const AutoScalingGroupProvider_1 = Schema.Struct({
  ManagedScaling: Schema.optionalKey(ManagedScaling),
  AutoScalingGroupArn: Schema.String,
  ManagedTerminationProtection: Schema.optionalKey(ResourceInputAlternatives),
  ManagedDraining: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({ identifier: "AutoScalingGroupProvider_1" });

export type AWSCapacityProviderProps =
  typeof AWSCapacityProviderPropsSchema.Type;

export const AWSCapacityProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecs",
    resource: "capacityprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AutoScalingGroupProvider", "AutoScalingGroupArn"],
        ["ManagedInstancesProvider", "InstanceLaunchTemplate", "FipsEnabled"],
        ["Name"],
        ["ClusterName"],
      ],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSCapacityProviderPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AutoScalingGroupProvider: Schema.optionalKey(AutoScalingGroupProvider),
    ClusterName: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(ResourceInputItems),
    Name: Schema.optionalKey(Schema.String),
    ManagedInstancesProvider: Schema.optionalKey(ManagedInstancesProvider),
  }),
  AWSCapacityProviderResourceSchema,
);

export type AWSCapacityProviderOutputs =
  typeof AWSCapacityProviderOutputsSchema.Type;

export const AWSCapacityProviderOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
});

export type AWSCapacityProviderRequest =
  typeof AWSCapacityProviderRequestSchema.Type;

export const AWSCapacityProviderRequestSchema = Schema.Struct({
  AutoScalingGroupProvider: Schema.optionalKey(AutoScalingGroupProvider_1),
  ClusterName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(ResourceInputItems),
  Name: Schema.optionalKey(Schema.String),
  ManagedInstancesProvider: Schema.optionalKey(ManagedInstancesProvider),
});

/**
 * The AWSCapacityProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCapacityProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecs"),
  resource: Schema.tag("capacityprovider"),
});

/**
 * The AWSCapacityProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCapacityProviderResource<
  Props = AWSCapacityProviderProps,
> extends ResourceDeclaration<
  typeof AWSCapacityProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSCapacityProviderOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCapacityProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCapacityProviderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCapacityProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCapacityProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCapacityProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCapacityProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCapacityProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCapacityProviderResource(fields);
}

/**
 * The AWSCapacityProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCapacityProvider = Effect.fn("AWSCapacityProvider")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCapacityProviderProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCapacityProviderPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCapacityProviderResourceTypeSchema,
      {
        propsSchema: AWSCapacityProviderPropsSchema,
        requestSchema: AWSCapacityProviderRequestSchema,
        outputsSchema: AWSCapacityProviderOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCapacityProviderResource =
      createAWSCapacityProviderDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
