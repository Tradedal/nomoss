// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export type GatewayClusterAssociationStatus =
  | "ACTIVE"
  | "DISASSOCIATING"
  | "INACTIVE";

export const GatewayClusterAssociationStatus = Schema.Literals([
  "ACTIVE",
  "DISASSOCIATING",
  "INACTIVE",
]).annotate({ identifier: "GatewayClusterAssociationStatus" });

export type DeploymentLifecycleHookAction = "ROLLBACK" | "CONTINUE";

export const DeploymentLifecycleHookAction = Schema.Literals([
  "ROLLBACK",
  "CONTINUE",
]).annotate({ identifier: "DeploymentLifecycleHookAction" });

export type ManagedScalingStatus = "ENABLED" | "DISABLED";

export const ManagedScalingStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ManagedScalingStatus" });

export type ManagedScaling = {
  readonly status?: ManagedScalingStatus;
  readonly targetCapacity?: number;
  readonly minimumScalingStepSize?: number;
  readonly maximumScalingStepSize?: number;
  readonly instanceWarmupPeriod?: number;
};

export const ManagedScaling = Schema.Struct({
  status: Schema.optionalKey(ManagedScalingStatus),
  targetCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  minimumScalingStepSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  maximumScalingStepSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  instanceWarmupPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
}).annotate({ identifier: "ManagedScaling" });

export type ManagedTerminationProtection = "ENABLED" | "DISABLED";

export const ManagedTerminationProtection = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ManagedTerminationProtection" });

export type ManagedDraining = "ENABLED" | "DISABLED";

export const ManagedDraining = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ManagedDraining" });

export type AutoScalingGroupProvider = {
  readonly autoScalingGroupArn: string;
  readonly managedScaling?: ManagedScaling;
  readonly managedTerminationProtection?: ManagedTerminationProtection;
  readonly managedDraining?: ManagedDraining;
};

export const AutoScalingGroupProvider = Schema.Struct({
  autoScalingGroupArn: Schema.String,
  managedScaling: Schema.optionalKey(ManagedScaling),
  managedTerminationProtection: Schema.optionalKey(
    ManagedTerminationProtection,
  ),
  managedDraining: Schema.optionalKey(ManagedDraining),
}).annotate({ identifier: "AutoScalingGroupProvider" });

export type ManagedInstancesNetworkConfiguration = {
  readonly subnets?: globalThis.ReadonlyArray<string>;
  readonly securityGroups?: globalThis.ReadonlyArray<string>;
};

export const ManagedInstancesNetworkConfiguration = Schema.Struct({
  subnets: Schema.optionalKey(Schema.Array(Schema.String)),
  securityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ManagedInstancesNetworkConfiguration" });

export type ManagedInstancesStorageConfiguration = {
  readonly storageSizeGiB?: number;
};

export const ManagedInstancesStorageConfiguration = Schema.Struct({
  storageSizeGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
}).annotate({ identifier: "ManagedInstancesStorageConfiguration" });

export type ManagedInstancesLocalStorageConfiguration = {
  readonly useLocalStorage?: boolean;
};

export const ManagedInstancesLocalStorageConfiguration = Schema.Struct({
  useLocalStorage: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ManagedInstancesLocalStorageConfiguration" });

export type ManagedInstancesMonitoringOptions = "BASIC" | "DETAILED";

export const ManagedInstancesMonitoringOptions = Schema.Literals([
  "BASIC",
  "DETAILED",
]).annotate({ identifier: "ManagedInstancesMonitoringOptions" });

export type CapacityOptionType = "ON_DEMAND" | "SPOT" | "RESERVED";

export const CapacityOptionType = Schema.Literals([
  "ON_DEMAND",
  "SPOT",
  "RESERVED",
]).annotate({ identifier: "CapacityOptionType" });

export type VCpuCountRangeRequest = {
  readonly min: number;
  readonly max?: number;
};

export const VCpuCountRangeRequest = Schema.Struct({
  min: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "VCpuCountRangeRequest" });

export type MemoryMiBRequest = { readonly min: number; readonly max?: number };

export const MemoryMiBRequest = Schema.Struct({
  min: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "MemoryMiBRequest" });

export type CpuManufacturer = "intel" | "amd" | "amazon-web-services";

export const CpuManufacturer = Schema.Literals([
  "intel",
  "amd",
  "amazon-web-services",
]).annotate({ identifier: "CpuManufacturer" });

export type MemoryGiBPerVCpuRequest = {
  readonly min?: number;
  readonly max?: number;
};

export const MemoryGiBPerVCpuRequest = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "MemoryGiBPerVCpuRequest" });

export type InstanceGeneration = "current" | "previous";

export const InstanceGeneration = Schema.Literals([
  "current",
  "previous",
]).annotate({ identifier: "InstanceGeneration" });

export type BareMetal = "included" | "required" | "excluded";

export const BareMetal = Schema.Literals([
  "included",
  "required",
  "excluded",
]).annotate({ identifier: "BareMetal" });

export type BurstablePerformance = "included" | "required" | "excluded";

export const BurstablePerformance = Schema.Literals([
  "included",
  "required",
  "excluded",
]).annotate({ identifier: "BurstablePerformance" });

export type NetworkInterfaceCountRequest = {
  readonly min?: number;
  readonly max?: number;
};

export const NetworkInterfaceCountRequest = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "NetworkInterfaceCountRequest" });

export type LocalStorage = "included" | "required" | "excluded";

export const LocalStorage = Schema.Literals([
  "included",
  "required",
  "excluded",
]).annotate({ identifier: "LocalStorage" });

export type LocalStorageType = "hdd" | "ssd";

export const LocalStorageType = Schema.Literals(["hdd", "ssd"]).annotate({
  identifier: "LocalStorageType",
});

export type TotalLocalStorageGBRequest = {
  readonly min?: number;
  readonly max?: number;
};

export const TotalLocalStorageGBRequest = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TotalLocalStorageGBRequest" });

export type BaselineEbsBandwidthMbpsRequest = {
  readonly min?: number;
  readonly max?: number;
};

export const BaselineEbsBandwidthMbpsRequest = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" });

export type AcceleratorType = "gpu" | "fpga" | "inference";

export const AcceleratorType = Schema.Literals([
  "gpu",
  "fpga",
  "inference",
]).annotate({ identifier: "AcceleratorType" });

export type AcceleratorCountRequest = {
  readonly min?: number;
  readonly max?: number;
};

export const AcceleratorCountRequest = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "AcceleratorCountRequest" });

export type AcceleratorManufacturer =
  | "amazon-web-services"
  | "amd"
  | "nvidia"
  | "xilinx"
  | "habana";

export const AcceleratorManufacturer = Schema.Literals([
  "amazon-web-services",
  "amd",
  "nvidia",
  "xilinx",
  "habana",
]).annotate({ identifier: "AcceleratorManufacturer" });

export type AcceleratorName =
  | "a100"
  | "inferentia"
  | "k520"
  | "k80"
  | "m60"
  | "radeon-pro-v520"
  | "t4"
  | "vu9p"
  | "v100"
  | "a10g"
  | "h100"
  | "t4g";

export const AcceleratorName = Schema.Literals([
  "a100",
  "inferentia",
  "k520",
  "k80",
  "m60",
  "radeon-pro-v520",
  "t4",
  "vu9p",
  "v100",
  "a10g",
  "h100",
  "t4g",
]).annotate({ identifier: "AcceleratorName" });

export type AcceleratorTotalMemoryMiBRequest = {
  readonly min?: number;
  readonly max?: number;
};

export const AcceleratorTotalMemoryMiBRequest = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" });

export type NetworkBandwidthGbpsRequest = {
  readonly min?: number;
  readonly max?: number;
};

export const NetworkBandwidthGbpsRequest = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "NetworkBandwidthGbpsRequest" });

export type InstanceRequirementsRequest = {
  readonly vCpuCount: VCpuCountRangeRequest;
  readonly memoryMiB: MemoryMiBRequest;
  readonly cpuManufacturers?: globalThis.ReadonlyArray<CpuManufacturer>;
  readonly memoryGiBPerVCpu?: MemoryGiBPerVCpuRequest;
  readonly excludedInstanceTypes?: globalThis.ReadonlyArray<string>;
  readonly instanceGenerations?: globalThis.ReadonlyArray<InstanceGeneration>;
  readonly spotMaxPricePercentageOverLowestPrice?: number;
  readonly onDemandMaxPricePercentageOverLowestPrice?: number;
  readonly bareMetal?: BareMetal;
  readonly burstablePerformance?: BurstablePerformance;
  readonly requireHibernateSupport?: boolean;
  readonly networkInterfaceCount?: NetworkInterfaceCountRequest;
  readonly localStorage?: LocalStorage;
  readonly localStorageTypes?: globalThis.ReadonlyArray<LocalStorageType>;
  readonly totalLocalStorageGB?: TotalLocalStorageGBRequest;
  readonly baselineEbsBandwidthMbps?: BaselineEbsBandwidthMbpsRequest;
  readonly acceleratorTypes?: globalThis.ReadonlyArray<AcceleratorType>;
  readonly acceleratorCount?: AcceleratorCountRequest;
  readonly acceleratorManufacturers?: globalThis.ReadonlyArray<AcceleratorManufacturer>;
  readonly acceleratorNames?: globalThis.ReadonlyArray<AcceleratorName>;
  readonly acceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiBRequest;
  readonly networkBandwidthGbps?: NetworkBandwidthGbpsRequest;
  readonly allowedInstanceTypes?: globalThis.ReadonlyArray<string>;
  readonly maxSpotPriceAsPercentageOfOptimalOnDemandPrice?: number;
};

export const InstanceRequirementsRequest = Schema.Struct({
  vCpuCount: VCpuCountRangeRequest,
  memoryMiB: MemoryMiBRequest,
  cpuManufacturers: Schema.optionalKey(Schema.Array(CpuManufacturer)),
  memoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
  excludedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\.\\*\\-]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(400).annotate({
          expected: "a value with a length of at most 400",
        }),
      ),
  ),
  instanceGenerations: Schema.optionalKey(Schema.Array(InstanceGeneration)),
  spotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  onDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  bareMetal: Schema.optionalKey(BareMetal),
  burstablePerformance: Schema.optionalKey(BurstablePerformance),
  requireHibernateSupport: Schema.optionalKey(Schema.Boolean),
  networkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
  localStorage: Schema.optionalKey(LocalStorage),
  localStorageTypes: Schema.optionalKey(Schema.Array(LocalStorageType)),
  totalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
  baselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbpsRequest),
  acceleratorTypes: Schema.optionalKey(Schema.Array(AcceleratorType)),
  acceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
  acceleratorManufacturers: Schema.optionalKey(
    Schema.Array(AcceleratorManufacturer),
  ),
  acceleratorNames: Schema.optionalKey(Schema.Array(AcceleratorName)),
  acceleratorTotalMemoryMiB: Schema.optionalKey(
    AcceleratorTotalMemoryMiBRequest,
  ),
  networkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
  allowedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\.\\*\\-]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(400).annotate({
          expected: "a value with a length of at most 400",
        }),
      ),
  ),
  maxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "InstanceRequirementsRequest" });

export type CapacityReservationPreference =
  | "RESERVATIONS_ONLY"
  | "RESERVATIONS_FIRST"
  | "RESERVATIONS_EXCLUDED";

export const CapacityReservationPreference = Schema.Literals([
  "RESERVATIONS_ONLY",
  "RESERVATIONS_FIRST",
  "RESERVATIONS_EXCLUDED",
]).annotate({ identifier: "CapacityReservationPreference" });

export type CapacityReservationRequest = {
  readonly reservationGroupArn?: string;
  readonly reservationPreference?: CapacityReservationPreference;
};

export const CapacityReservationRequest = Schema.Struct({
  reservationGroupArn: Schema.optionalKey(Schema.String),
  reservationPreference: Schema.optionalKey(CapacityReservationPreference),
}).annotate({ identifier: "CapacityReservationRequest" });

export type InstanceLaunchTemplate = {
  readonly ec2InstanceProfileArn: string;
  readonly networkConfiguration: ManagedInstancesNetworkConfiguration;
  readonly storageConfiguration?: ManagedInstancesStorageConfiguration;
  readonly localStorageConfiguration?: ManagedInstancesLocalStorageConfiguration;
  readonly monitoring?: ManagedInstancesMonitoringOptions;
  readonly capacityOptionType?: CapacityOptionType;
  readonly instanceMetadataTagsPropagation?: boolean;
  readonly instanceRequirements?: InstanceRequirementsRequest;
  readonly fipsEnabled?: boolean;
  readonly capacityReservations?: CapacityReservationRequest;
};

export const InstanceLaunchTemplate = Schema.Struct({
  ec2InstanceProfileArn: Schema.String,
  networkConfiguration: ManagedInstancesNetworkConfiguration,
  storageConfiguration: Schema.optionalKey(
    ManagedInstancesStorageConfiguration,
  ),
  localStorageConfiguration: Schema.optionalKey(
    ManagedInstancesLocalStorageConfiguration,
  ),
  monitoring: Schema.optionalKey(ManagedInstancesMonitoringOptions),
  capacityOptionType: Schema.optionalKey(CapacityOptionType),
  instanceMetadataTagsPropagation: Schema.optionalKey(Schema.Boolean),
  instanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
  fipsEnabled: Schema.optionalKey(Schema.Boolean),
  capacityReservations: Schema.optionalKey(CapacityReservationRequest),
}).annotate({ identifier: "InstanceLaunchTemplate" });

export type PropagateMITags = "CAPACITY_PROVIDER" | "NONE";

export const PropagateMITags = Schema.Literals([
  "CAPACITY_PROVIDER",
  "NONE",
]).annotate({ identifier: "PropagateMITags" });

export type InfrastructureOptimization = { readonly scaleInAfter?: number };

export const InfrastructureOptimization = Schema.Struct({
  scaleInAfter: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "InfrastructureOptimization" });

export type AutoRepairActionsStatus = "ENABLED" | "DISABLED";

export const AutoRepairActionsStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "AutoRepairActionsStatus" });

export type AutoRepairConfiguration = {
  readonly actionsStatus?: AutoRepairActionsStatus;
};

export const AutoRepairConfiguration = Schema.Struct({
  actionsStatus: Schema.optionalKey(AutoRepairActionsStatus),
}).annotate({ identifier: "AutoRepairConfiguration" });

export type CreateManagedInstancesProviderConfiguration = {
  readonly infrastructureRoleArn: string;
  readonly instanceLaunchTemplate: InstanceLaunchTemplate;
  readonly propagateTags?: PropagateMITags;
  readonly infrastructureOptimization?: InfrastructureOptimization;
  readonly autoRepairConfiguration?: AutoRepairConfiguration;
};

export const CreateManagedInstancesProviderConfiguration = Schema.Struct({
  infrastructureRoleArn: Schema.String,
  instanceLaunchTemplate: InstanceLaunchTemplate,
  propagateTags: Schema.optionalKey(PropagateMITags),
  infrastructureOptimization: Schema.optionalKey(InfrastructureOptimization),
  autoRepairConfiguration: Schema.optionalKey(AutoRepairConfiguration),
}).annotate({ identifier: "CreateManagedInstancesProviderConfiguration" });

export type Tag = { readonly key?: string; readonly value?: string };

export const Tag = Schema.Struct({
  key: Schema.optionalKey(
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

export type CapacityProviderStatus =
  | "PROVISIONING"
  | "ACTIVE"
  | "DEPROVISIONING"
  | "INACTIVE";

export const CapacityProviderStatus = Schema.Literals([
  "PROVISIONING",
  "ACTIVE",
  "DEPROVISIONING",
  "INACTIVE",
]).annotate({ identifier: "CapacityProviderStatus" });

export type ManagedInstancesProvider = {
  readonly infrastructureRoleArn?: string;
  readonly instanceLaunchTemplate?: InstanceLaunchTemplate;
  readonly propagateTags?: PropagateMITags;
  readonly infrastructureOptimization?: InfrastructureOptimization;
  readonly autoRepairConfiguration?: AutoRepairConfiguration;
};

export const ManagedInstancesProvider = Schema.Struct({
  infrastructureRoleArn: Schema.optionalKey(Schema.String),
  instanceLaunchTemplate: Schema.optionalKey(InstanceLaunchTemplate),
  propagateTags: Schema.optionalKey(PropagateMITags),
  infrastructureOptimization: Schema.optionalKey(InfrastructureOptimization),
  autoRepairConfiguration: Schema.optionalKey(AutoRepairConfiguration),
}).annotate({ identifier: "ManagedInstancesProvider" });

export type CapacityProviderUpdateStatus =
  | "CREATE_IN_PROGRESS"
  | "CREATE_COMPLETE"
  | "CREATE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "DELETE_COMPLETE"
  | "DELETE_FAILED"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_COMPLETE"
  | "UPDATE_FAILED";

export const CapacityProviderUpdateStatus = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_COMPLETE",
  "CREATE_FAILED",
  "DELETE_IN_PROGRESS",
  "DELETE_COMPLETE",
  "DELETE_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_COMPLETE",
  "UPDATE_FAILED",
]).annotate({ identifier: "CapacityProviderUpdateStatus" });

export type CapacityProviderType =
  | "EC2_AUTOSCALING"
  | "MANAGED_INSTANCES"
  | "FARGATE"
  | "FARGATE_SPOT";

export const CapacityProviderType = Schema.Literals([
  "EC2_AUTOSCALING",
  "MANAGED_INSTANCES",
  "FARGATE",
  "FARGATE_SPOT",
]).annotate({ identifier: "CapacityProviderType" });

export type CapacityProvider = {
  readonly capacityProviderArn?: string;
  readonly name?: string;
  readonly cluster?: string;
  readonly status?: CapacityProviderStatus;
  readonly autoScalingGroupProvider?: AutoScalingGroupProvider;
  readonly managedInstancesProvider?: ManagedInstancesProvider;
  readonly updateStatus?: CapacityProviderUpdateStatus;
  readonly updateStatusReason?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly type?: CapacityProviderType;
};

export const CapacityProvider = Schema.Struct({
  capacityProviderArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(CapacityProviderStatus),
  autoScalingGroupProvider: Schema.optionalKey(AutoScalingGroupProvider),
  managedInstancesProvider: Schema.optionalKey(ManagedInstancesProvider),
  updateStatus: Schema.optionalKey(CapacityProviderUpdateStatus),
  updateStatusReason: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  type: Schema.optionalKey(CapacityProviderType),
}).annotate({ identifier: "CapacityProvider" });

export type ClusterSettingName = "containerInsights";

export const ClusterSettingName = Schema.Literal("containerInsights").annotate({
  identifier: "ClusterSettingName",
});

export type ClusterSetting = {
  readonly name?: ClusterSettingName;
  readonly value?: string;
};

export const ClusterSetting = Schema.Struct({
  name: Schema.optionalKey(ClusterSettingName),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ClusterSetting" });

export type ExecuteCommandLogging = "NONE" | "DEFAULT" | "OVERRIDE";

export const ExecuteCommandLogging = Schema.Literals([
  "NONE",
  "DEFAULT",
  "OVERRIDE",
]).annotate({ identifier: "ExecuteCommandLogging" });

export type ExecuteCommandLogConfiguration = {
  readonly cloudWatchLogGroupName?: string;
  readonly cloudWatchEncryptionEnabled?: boolean;
  readonly s3BucketName?: string;
  readonly s3EncryptionEnabled?: boolean;
  readonly s3KeyPrefix?: string;
};

export const ExecuteCommandLogConfiguration = Schema.Struct({
  cloudWatchLogGroupName: Schema.optionalKey(Schema.String),
  cloudWatchEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  s3BucketName: Schema.optionalKey(Schema.String),
  s3EncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  s3KeyPrefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExecuteCommandLogConfiguration" });

export type ExecuteCommandConfiguration = {
  readonly kmsKeyId?: string;
  readonly logging?: ExecuteCommandLogging;
  readonly logConfiguration?: ExecuteCommandLogConfiguration;
};

export const ExecuteCommandConfiguration = Schema.Struct({
  kmsKeyId: Schema.optionalKey(Schema.String),
  logging: Schema.optionalKey(ExecuteCommandLogging),
  logConfiguration: Schema.optionalKey(ExecuteCommandLogConfiguration),
}).annotate({ identifier: "ExecuteCommandConfiguration" });

export type ManagedStorageConfiguration = {
  readonly kmsKeyId?: string;
  readonly fargateEphemeralStorageKmsKeyId?: string;
};

export const ManagedStorageConfiguration = Schema.Struct({
  kmsKeyId: Schema.optionalKey(Schema.String),
  fargateEphemeralStorageKmsKeyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ManagedStorageConfiguration" });

export type ClusterConfiguration = {
  readonly executeCommandConfiguration?: ExecuteCommandConfiguration;
  readonly managedStorageConfiguration?: ManagedStorageConfiguration;
};

export const ClusterConfiguration = Schema.Struct({
  executeCommandConfiguration: Schema.optionalKey(ExecuteCommandConfiguration),
  managedStorageConfiguration: Schema.optionalKey(ManagedStorageConfiguration),
}).annotate({ identifier: "ClusterConfiguration" });

export type CapacityProviderStrategyItem = {
  readonly capacityProvider: string;
  readonly weight?: number;
  readonly base?: number;
};

export const CapacityProviderStrategyItem = Schema.Struct({
  capacityProvider: Schema.String,
  weight: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  base: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
  ),
}).annotate({ identifier: "CapacityProviderStrategyItem" });

export type ClusterServiceConnectDefaultsRequest = {
  readonly namespace: string;
};

export const ClusterServiceConnectDefaultsRequest = Schema.Struct({
  namespace: Schema.String,
}).annotate({ identifier: "ClusterServiceConnectDefaultsRequest" });

export type KeyValuePair = { readonly name?: string; readonly value?: string };

export const KeyValuePair = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KeyValuePair" });

export type Attachment = {
  readonly id?: string;
  readonly type?: string;
  readonly status?: string;
  readonly details?: globalThis.ReadonlyArray<KeyValuePair>;
};

export const Attachment = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.Array(KeyValuePair)),
}).annotate({ identifier: "Attachment" });

export type ClusterServiceConnectDefaults = { readonly namespace?: string };

export const ClusterServiceConnectDefaults = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ClusterServiceConnectDefaults" });

export type Cluster = {
  readonly clusterArn?: string;
  readonly clusterName?: string;
  readonly configuration?: ClusterConfiguration;
  readonly status?: string;
  readonly registeredContainerInstancesCount?: number;
  readonly runningTasksCount?: number;
  readonly pendingTasksCount?: number;
  readonly activeServicesCount?: number;
  readonly statistics?: globalThis.ReadonlyArray<KeyValuePair>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly settings?: globalThis.ReadonlyArray<ClusterSetting>;
  readonly capacityProviders?: globalThis.ReadonlyArray<string>;
  readonly defaultCapacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly attachments?: globalThis.ReadonlyArray<Attachment>;
  readonly attachmentsStatus?: string;
  readonly serviceConnectDefaults?: ClusterServiceConnectDefaults;
};

export const Cluster = Schema.Struct({
  clusterArn: Schema.optionalKey(Schema.String),
  clusterName: Schema.optionalKey(Schema.String),
  configuration: Schema.optionalKey(ClusterConfiguration),
  status: Schema.optionalKey(Schema.String),
  registeredContainerInstancesCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  runningTasksCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingTasksCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  activeServicesCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  statistics: Schema.optionalKey(Schema.Array(KeyValuePair)),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  settings: Schema.optionalKey(Schema.Array(ClusterSetting)),
  capacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultCapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  attachments: Schema.optionalKey(Schema.Array(Attachment)),
  attachmentsStatus: Schema.optionalKey(Schema.String),
  serviceConnectDefaults: Schema.optionalKey(ClusterServiceConnectDefaults),
}).annotate({ identifier: "Cluster" });

export type DaemonAlarmConfiguration = {
  readonly alarmNames?: globalThis.ReadonlyArray<string>;
  readonly enable?: boolean;
};

export const DaemonAlarmConfiguration = Schema.Struct({
  alarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
  enable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "DaemonAlarmConfiguration" });

export type DaemonDeploymentConfiguration = {
  readonly drainPercent?: number;
  readonly alarms?: DaemonAlarmConfiguration;
  readonly bakeTimeInMinutes?: number;
};

export const DaemonDeploymentConfiguration = Schema.Struct({
  drainPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  alarms: Schema.optionalKey(DaemonAlarmConfiguration),
  bakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DaemonDeploymentConfiguration" });

export type DaemonPropagateTags = "DAEMON" | "NONE";

export const DaemonPropagateTags = Schema.Literals(["DAEMON", "NONE"]).annotate(
  { identifier: "DaemonPropagateTags" },
);

export type DaemonStatus = "ACTIVE" | "DELETE_IN_PROGRESS";

export const DaemonStatus = Schema.Literals([
  "ACTIVE",
  "DELETE_IN_PROGRESS",
]).annotate({ identifier: "DaemonStatus" });

export type ExpressGatewayServiceAwsLogsConfiguration = {
  readonly logGroup: string;
  readonly logStreamPrefix: string;
};

export const ExpressGatewayServiceAwsLogsConfiguration = Schema.Struct({
  logGroup: Schema.String,
  logStreamPrefix: Schema.String,
}).annotate({ identifier: "ExpressGatewayServiceAwsLogsConfiguration" });

export type ExpressGatewayRepositoryCredentials = {
  readonly credentialsParameter?: string;
};

export const ExpressGatewayRepositoryCredentials = Schema.Struct({
  credentialsParameter: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExpressGatewayRepositoryCredentials" });

export type Secret = { readonly name: string; readonly valueFrom: string };

export const Secret = Schema.Struct({
  name: Schema.String,
  valueFrom: Schema.String,
}).annotate({ identifier: "Secret" });

export type ExpressGatewayContainer = {
  readonly image: string;
  readonly containerPort?: number;
  readonly awsLogsConfiguration?: ExpressGatewayServiceAwsLogsConfiguration;
  readonly repositoryCredentials?: ExpressGatewayRepositoryCredentials;
  readonly command?: globalThis.ReadonlyArray<string>;
  readonly environment?: globalThis.ReadonlyArray<KeyValuePair>;
  readonly secrets?: globalThis.ReadonlyArray<Secret>;
};

export const ExpressGatewayContainer = Schema.Struct({
  image: Schema.String,
  containerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  awsLogsConfiguration: Schema.optionalKey(
    ExpressGatewayServiceAwsLogsConfiguration,
  ),
  repositoryCredentials: Schema.optionalKey(
    ExpressGatewayRepositoryCredentials,
  ),
  command: Schema.optionalKey(Schema.Array(Schema.String)),
  environment: Schema.optionalKey(
    Schema.Array(KeyValuePair).annotate({ format: "password" }),
  ),
  secrets: Schema.optionalKey(Schema.Array(Secret)),
}).annotate({ identifier: "ExpressGatewayContainer" });

export type ExpressGatewayServiceNetworkConfiguration = {
  readonly securityGroups?: globalThis.ReadonlyArray<string>;
  readonly subnets?: globalThis.ReadonlyArray<string>;
};

export const ExpressGatewayServiceNetworkConfiguration = Schema.Struct({
  securityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  subnets: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ExpressGatewayServiceNetworkConfiguration" });

export type ExpressCpuArchitecture = "X86_64" | "ARM64";

export const ExpressCpuArchitecture = Schema.Literals([
  "X86_64",
  "ARM64",
]).annotate({ identifier: "ExpressCpuArchitecture" });

export type ExpressGatewayServiceScalingMetric =
  | "AVERAGE_CPU"
  | "AVERAGE_MEMORY"
  | "REQUEST_COUNT_PER_TARGET";

export const ExpressGatewayServiceScalingMetric = Schema.Literals([
  "AVERAGE_CPU",
  "AVERAGE_MEMORY",
  "REQUEST_COUNT_PER_TARGET",
]).annotate({ identifier: "ExpressGatewayServiceScalingMetric" });

export type ExpressGatewayScalingTarget = {
  readonly minTaskCount?: number;
  readonly maxTaskCount?: number;
  readonly autoScalingMetric?: ExpressGatewayServiceScalingMetric;
  readonly autoScalingTargetValue?: number;
};

export const ExpressGatewayScalingTarget = Schema.Struct({
  minTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  maxTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  autoScalingMetric: Schema.optionalKey(ExpressGatewayServiceScalingMetric),
  autoScalingTargetValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ExpressGatewayScalingTarget" });

export type ExpressGatewayServiceStatusCode =
  | "ACTIVE"
  | "DRAINING"
  | "INACTIVE";

export const ExpressGatewayServiceStatusCode = Schema.Literals([
  "ACTIVE",
  "DRAINING",
  "INACTIVE",
]).annotate({ identifier: "ExpressGatewayServiceStatusCode" });

export type ExpressGatewayServiceStatus = {
  readonly statusCode?: ExpressGatewayServiceStatusCode;
  readonly statusReason?: string;
};

export const ExpressGatewayServiceStatus = Schema.Struct({
  statusCode: Schema.optionalKey(ExpressGatewayServiceStatusCode),
  statusReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExpressGatewayServiceStatus" });

export type AccessType = "PUBLIC" | "PRIVATE";

export const AccessType = Schema.Literals(["PUBLIC", "PRIVATE"]).annotate({
  identifier: "AccessType",
});

export type IngressPathSummary = {
  readonly accessType: AccessType;
  readonly endpoint: string;
};

export const IngressPathSummary = Schema.Struct({
  accessType: AccessType,
  endpoint: Schema.String,
}).annotate({ identifier: "IngressPathSummary" });

export type ExpressGatewayServiceConfiguration = {
  readonly serviceRevisionArn?: string;
  readonly executionRoleArn?: string;
  readonly taskRoleArn?: string;
  readonly taskDefinitionArn?: string;
  readonly cpu?: string;
  readonly memory?: string;
  readonly cpuArchitecture?: ExpressCpuArchitecture;
  readonly networkConfiguration?: ExpressGatewayServiceNetworkConfiguration;
  readonly healthCheckPath?: string;
  readonly primaryContainer?: ExpressGatewayContainer;
  readonly scalingTarget?: ExpressGatewayScalingTarget;
  readonly ingressPaths?: globalThis.ReadonlyArray<IngressPathSummary>;
  readonly createdAt?: number;
};

export const ExpressGatewayServiceConfiguration = Schema.Struct({
  serviceRevisionArn: Schema.optionalKey(Schema.String),
  executionRoleArn: Schema.optionalKey(Schema.String),
  taskRoleArn: Schema.optionalKey(Schema.String),
  taskDefinitionArn: Schema.optionalKey(Schema.String),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  cpuArchitecture: Schema.optionalKey(ExpressCpuArchitecture),
  networkConfiguration: Schema.optionalKey(
    ExpressGatewayServiceNetworkConfiguration,
  ),
  healthCheckPath: Schema.optionalKey(Schema.String),
  primaryContainer: Schema.optionalKey(ExpressGatewayContainer),
  scalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
  ingressPaths: Schema.optionalKey(Schema.Array(IngressPathSummary)),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ExpressGatewayServiceConfiguration" });

export type ECSExpressGatewayService = {
  readonly cluster?: string;
  readonly serviceName?: string;
  readonly serviceArn?: string;
  readonly infrastructureRoleArn?: string;
  readonly status?: ExpressGatewayServiceStatus;
  readonly currentDeployment?: string;
  readonly activeConfigurations?: globalThis.ReadonlyArray<ExpressGatewayServiceConfiguration>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly createdAt?: number;
  readonly updatedAt?: number;
};

export const ECSExpressGatewayService = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  serviceName: Schema.optionalKey(Schema.String),
  serviceArn: Schema.optionalKey(Schema.String),
  infrastructureRoleArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ExpressGatewayServiceStatus),
  currentDeployment: Schema.optionalKey(Schema.String),
  activeConfigurations: Schema.optionalKey(
    Schema.Array(ExpressGatewayServiceConfiguration),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ECSExpressGatewayService" });

export type GatewayElbIpAddressType =
  | "ipv4"
  | "dualstack"
  | "dualstack-without-public-ipv4";

export const GatewayElbIpAddressType = Schema.Literals([
  "ipv4",
  "dualstack",
  "dualstack-without-public-ipv4",
]).annotate({ identifier: "GatewayElbIpAddressType" });

export type GatewayElbNetworkConfiguration = {
  readonly inboundSecurityGroup?: string;
  readonly subnets?: globalThis.ReadonlyArray<string>;
  readonly ipAddressType?: GatewayElbIpAddressType;
};

export const GatewayElbNetworkConfiguration = Schema.Struct({
  inboundSecurityGroup: Schema.optionalKey(Schema.String),
  subnets: Schema.optionalKey(Schema.Array(Schema.String)),
  ipAddressType: Schema.optionalKey(GatewayElbIpAddressType),
}).annotate({ identifier: "GatewayElbNetworkConfiguration" });

export type GatewayElbScheme = "internet-facing" | "internal";

export const GatewayElbScheme = Schema.Literals([
  "internet-facing",
  "internal",
]).annotate({ identifier: "GatewayElbScheme" });

export type GatewayElbAccessLogS3Destination = {
  readonly bucket: string;
  readonly prefix?: string;
};

export const GatewayElbAccessLogS3Destination = Schema.Struct({
  bucket: Schema.String,
  prefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayElbAccessLogS3Destination" });

export type GatewayElbAccessLogDestination = {
  readonly s3: GatewayElbAccessLogS3Destination;
};

export const GatewayElbAccessLogDestination = Schema.Union(
  [
    Schema.Struct({ s3: GatewayElbAccessLogS3Destination }).annotate({
      title: "s3",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GatewayElbAccessLogDestination" });

export type GatewayElbAccessLogConfiguration = {
  readonly destination?: GatewayElbAccessLogDestination;
};

export const GatewayElbAccessLogConfiguration = Schema.Struct({
  destination: Schema.optionalKey(GatewayElbAccessLogDestination),
}).annotate({ identifier: "GatewayElbAccessLogConfiguration" });

export type GatewayAlbProtocol = "HTTP" | "HTTPS";

export const GatewayAlbProtocol = Schema.Literals(["HTTP", "HTTPS"]).annotate({
  identifier: "GatewayAlbProtocol",
});

export type GatewayAlbDesyncMitigationMode =
  | "monitor"
  | "defensive"
  | "strictest";

export const GatewayAlbDesyncMitigationMode = Schema.Literals([
  "monitor",
  "defensive",
  "strictest",
]).annotate({ identifier: "GatewayAlbDesyncMitigationMode" });

export type GatewayTestTrafficHeader = {
  readonly name: string;
  readonly values: globalThis.ReadonlyArray<string>;
};

export const GatewayTestTrafficHeader = Schema.Struct({
  name: Schema.String,
  values: Schema.Array(Schema.String),
}).annotate({ identifier: "GatewayTestTrafficHeader" });

export type GatewayAlbTestTrafficRules = {
  readonly header?: GatewayTestTrafficHeader;
};

export const GatewayAlbTestTrafficRules = Schema.Struct({
  header: Schema.optionalKey(GatewayTestTrafficHeader),
}).annotate({ identifier: "GatewayAlbTestTrafficRules" });

export type HostSharedAlbConfiguration = {
  readonly networkConfiguration?: GatewayElbNetworkConfiguration;
  readonly scheme?: GatewayElbScheme;
  readonly webACLArn?: string;
  readonly accessLogs?: GatewayElbAccessLogConfiguration;
  readonly port?: number;
  readonly protocol?: GatewayAlbProtocol;
  readonly maxAlbCount?: number;
  readonly httpDesync?: GatewayAlbDesyncMitigationMode;
  readonly testTrafficRules?: GatewayAlbTestTrafficRules;
};

export const HostSharedAlbConfiguration = Schema.Struct({
  networkConfiguration: Schema.optionalKey(GatewayElbNetworkConfiguration),
  scheme: Schema.optionalKey(GatewayElbScheme),
  webACLArn: Schema.optionalKey(Schema.String),
  accessLogs: Schema.optionalKey(GatewayElbAccessLogConfiguration),
  port: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  protocol: Schema.optionalKey(GatewayAlbProtocol),
  maxAlbCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  httpDesync: Schema.optionalKey(GatewayAlbDesyncMitigationMode),
  testTrafficRules: Schema.optionalKey(GatewayAlbTestTrafficRules),
}).annotate({ identifier: "HostSharedAlbConfiguration" });

export type GatewayConfiguration = {
  readonly hostSharedAlb: HostSharedAlbConfiguration;
};

export const GatewayConfiguration = Schema.Union(
  [
    Schema.Struct({ hostSharedAlb: HostSharedAlbConfiguration }).annotate({
      title: "hostSharedAlb",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GatewayConfiguration" });

export type PropagateGatewayTags = "NONE" | "GATEWAY";

export const PropagateGatewayTags = Schema.Literals([
  "NONE",
  "GATEWAY",
]).annotate({ identifier: "PropagateGatewayTags" });

export type GatewayStatus =
  | "ACTIVE"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_COMPLETE"
  | "UPDATE_FAILED"
  | "DELETED";

export const GatewayStatus = Schema.Literals([
  "ACTIVE",
  "UPDATE_IN_PROGRESS",
  "UPDATE_COMPLETE",
  "UPDATE_FAILED",
  "DELETED",
]).annotate({ identifier: "GatewayStatus" });

export type AvailabilityZoneRebalancing = "ENABLED" | "DISABLED";

export const AvailabilityZoneRebalancing = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "AvailabilityZoneRebalancing" });

export type AdvancedConfiguration = {
  readonly alternateTargetGroupArn?: string;
  readonly productionListenerRule?: string;
  readonly testListenerRule?: string;
  readonly roleArn?: string;
};

export const AdvancedConfiguration = Schema.Struct({
  alternateTargetGroupArn: Schema.optionalKey(Schema.String),
  productionListenerRule: Schema.optionalKey(Schema.String),
  testListenerRule: Schema.optionalKey(Schema.String),
  roleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdvancedConfiguration" });

export type LoadBalancer = {
  readonly targetGroupArn?: string;
  readonly loadBalancerName?: string;
  readonly containerName?: string;
  readonly containerPort?: number;
  readonly advancedConfiguration?: AdvancedConfiguration;
};

export const LoadBalancer = Schema.Struct({
  targetGroupArn: Schema.optionalKey(Schema.String),
  loadBalancerName: Schema.optionalKey(Schema.String),
  containerName: Schema.optionalKey(Schema.String),
  containerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  advancedConfiguration: Schema.optionalKey(AdvancedConfiguration),
}).annotate({ identifier: "LoadBalancer" });

export type ServiceRegistry = {
  readonly registryArn?: string;
  readonly port?: number;
  readonly containerName?: string;
  readonly containerPort?: number;
};

export const ServiceRegistry = Schema.Struct({
  registryArn: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  containerName: Schema.optionalKey(Schema.String),
  containerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ServiceRegistry" });

export type LaunchType = "EC2" | "FARGATE" | "EXTERNAL" | "MANAGED_INSTANCES";

export const LaunchType = Schema.Literals([
  "EC2",
  "FARGATE",
  "EXTERNAL",
  "MANAGED_INSTANCES",
]).annotate({ identifier: "LaunchType" });

export type ThresholdType = "COUNT" | "BOUNDED_PERCENT" | "UNBOUNDED_PERCENT";

export const ThresholdType = Schema.Literals([
  "COUNT",
  "BOUNDED_PERCENT",
  "UNBOUNDED_PERCENT",
]).annotate({ identifier: "ThresholdType" });

export type ThresholdConfiguration = {
  readonly type: ThresholdType;
  readonly value: number;
};

export const ThresholdConfiguration = Schema.Struct({
  type: ThresholdType,
  value: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "ThresholdConfiguration" });

export type DeploymentCircuitBreaker = {
  readonly enable: boolean;
  readonly rollback: boolean;
  readonly resetOnHealthyTask?: boolean;
  readonly thresholdConfiguration?: ThresholdConfiguration;
};

export const DeploymentCircuitBreaker = Schema.Struct({
  enable: Schema.Boolean.annotate({ default: false }),
  rollback: Schema.Boolean.annotate({ default: false }),
  resetOnHealthyTask: Schema.optionalKey(Schema.Boolean),
  thresholdConfiguration: Schema.optionalKey(ThresholdConfiguration),
}).annotate({ identifier: "DeploymentCircuitBreaker" });

export type DeploymentAlarms = {
  readonly alarmNames: globalThis.ReadonlyArray<string>;
  readonly rollback: boolean;
  readonly enable: boolean;
};

export const DeploymentAlarms = Schema.Struct({
  alarmNames: Schema.Array(Schema.String),
  rollback: Schema.Boolean.annotate({ default: false }),
  enable: Schema.Boolean.annotate({ default: false }),
}).annotate({ identifier: "DeploymentAlarms" });

export type DeploymentStrategy = "ROLLING" | "BLUE_GREEN" | "LINEAR" | "CANARY";

export const DeploymentStrategy = Schema.Literals([
  "ROLLING",
  "BLUE_GREEN",
  "LINEAR",
  "CANARY",
]).annotate({ identifier: "DeploymentStrategy" });

export type DeploymentLifecycleHookTargetType = "AWS_LAMBDA" | "PAUSE";

export const DeploymentLifecycleHookTargetType = Schema.Literals([
  "AWS_LAMBDA",
  "PAUSE",
]).annotate({ identifier: "DeploymentLifecycleHookTargetType" });

export type DeploymentLifecycleHookStage =
  | "RECONCILE_SERVICE"
  | "PRE_SCALE_UP"
  | "POST_SCALE_UP"
  | "TEST_TRAFFIC_SHIFT"
  | "POST_TEST_TRAFFIC_SHIFT"
  | "PRE_PRODUCTION_TRAFFIC_SHIFT"
  | "PRODUCTION_TRAFFIC_SHIFT"
  | "POST_PRODUCTION_TRAFFIC_SHIFT";

export const DeploymentLifecycleHookStage = Schema.Literals([
  "RECONCILE_SERVICE",
  "PRE_SCALE_UP",
  "POST_SCALE_UP",
  "TEST_TRAFFIC_SHIFT",
  "POST_TEST_TRAFFIC_SHIFT",
  "PRE_PRODUCTION_TRAFFIC_SHIFT",
  "PRODUCTION_TRAFFIC_SHIFT",
  "POST_PRODUCTION_TRAFFIC_SHIFT",
]).annotate({ identifier: "DeploymentLifecycleHookStage" });

export type DeploymentLifecycleHookTimeoutConfiguration = {
  readonly timeoutInMinutes?: number;
  readonly action?: DeploymentLifecycleHookAction;
};

export const DeploymentLifecycleHookTimeoutConfiguration = Schema.Struct({
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20160).annotate({
          expected: "a value less than or equal to 20160",
        }),
      ),
  ),
  action: Schema.optionalKey(DeploymentLifecycleHookAction),
}).annotate({ identifier: "DeploymentLifecycleHookTimeoutConfiguration" });

export type DeploymentLifecycleHook = {
  readonly targetType?: DeploymentLifecycleHookTargetType;
  readonly hookTargetArn?: string;
  readonly roleArn?: string;
  readonly lifecycleStages?: globalThis.ReadonlyArray<DeploymentLifecycleHookStage>;
  readonly hookDetails?: Schema.Json;
  readonly timeoutConfiguration?: DeploymentLifecycleHookTimeoutConfiguration;
};

export const DeploymentLifecycleHook = Schema.Struct({
  targetType: Schema.optionalKey(DeploymentLifecycleHookTargetType),
  hookTargetArn: Schema.optionalKey(Schema.String),
  roleArn: Schema.optionalKey(Schema.String),
  lifecycleStages: Schema.optionalKey(
    Schema.Array(DeploymentLifecycleHookStage),
  ),
  hookDetails: Schema.optionalKey(
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  timeoutConfiguration: Schema.optionalKey(
    DeploymentLifecycleHookTimeoutConfiguration,
  ),
}).annotate({ identifier: "DeploymentLifecycleHook" });

export type LinearConfiguration = {
  readonly stepPercent?: number;
  readonly stepBakeTimeInMinutes?: number;
};

export const LinearConfiguration = Schema.Struct({
  stepPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  stepBakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "LinearConfiguration" });

export type CanaryConfiguration = {
  readonly canaryPercent?: number;
  readonly canaryBakeTimeInMinutes?: number;
};

export const CanaryConfiguration = Schema.Struct({
  canaryPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  canaryBakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "CanaryConfiguration" });

export type ServiceRevisionCleanup = "BLOCKING" | "DEFERRED";

export const ServiceRevisionCleanup = Schema.Literals([
  "BLOCKING",
  "DEFERRED",
]).annotate({ identifier: "ServiceRevisionCleanup" });

export type DeploymentEarlySuccessCriteria = {
  readonly enable: boolean;
  readonly healthyPercent?: number;
  readonly sourceServiceRevisionCleanup?: ServiceRevisionCleanup;
};

export const DeploymentEarlySuccessCriteria = Schema.Struct({
  enable: Schema.Boolean.annotate({ default: false }),
  healthyPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sourceServiceRevisionCleanup: Schema.optionalKey(ServiceRevisionCleanup),
}).annotate({ identifier: "DeploymentEarlySuccessCriteria" });

export type DeploymentConfiguration = {
  readonly deploymentCircuitBreaker?: DeploymentCircuitBreaker;
  readonly maximumPercent?: number;
  readonly minimumHealthyPercent?: number;
  readonly alarms?: DeploymentAlarms;
  readonly strategy?: DeploymentStrategy;
  readonly bakeTimeInMinutes?: number;
  readonly lifecycleHooks?: globalThis.ReadonlyArray<DeploymentLifecycleHook>;
  readonly linearConfiguration?: LinearConfiguration;
  readonly canaryConfiguration?: CanaryConfiguration;
  readonly earlySuccessCriteria?: DeploymentEarlySuccessCriteria;
};

export const DeploymentConfiguration = Schema.Struct({
  deploymentCircuitBreaker: Schema.optionalKey(DeploymentCircuitBreaker),
  maximumPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  minimumHealthyPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  alarms: Schema.optionalKey(DeploymentAlarms),
  strategy: Schema.optionalKey(DeploymentStrategy),
  bakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  lifecycleHooks: Schema.optionalKey(Schema.Array(DeploymentLifecycleHook)),
  linearConfiguration: Schema.optionalKey(LinearConfiguration),
  canaryConfiguration: Schema.optionalKey(CanaryConfiguration),
  earlySuccessCriteria: Schema.optionalKey(DeploymentEarlySuccessCriteria),
}).annotate({ identifier: "DeploymentConfiguration" });

export type PlacementConstraintType = "distinctInstance" | "memberOf";

export const PlacementConstraintType = Schema.Literals([
  "distinctInstance",
  "memberOf",
]).annotate({ identifier: "PlacementConstraintType" });

export type PlacementConstraint = {
  readonly type?: PlacementConstraintType;
  readonly expression?: string;
};

export const PlacementConstraint = Schema.Struct({
  type: Schema.optionalKey(PlacementConstraintType),
  expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PlacementConstraint" });

export type PlacementStrategyType = "random" | "spread" | "binpack";

export const PlacementStrategyType = Schema.Literals([
  "random",
  "spread",
  "binpack",
]).annotate({ identifier: "PlacementStrategyType" });

export type PlacementStrategy = {
  readonly type?: PlacementStrategyType;
  readonly field?: string;
};

export const PlacementStrategy = Schema.Struct({
  type: Schema.optionalKey(PlacementStrategyType),
  field: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PlacementStrategy" });

export type AssignPublicIp = "ENABLED" | "DISABLED";

export const AssignPublicIp = Schema.Literals(["ENABLED", "DISABLED"]).annotate(
  { identifier: "AssignPublicIp" },
);

export type AwsVpcConfiguration = {
  readonly subnets: globalThis.ReadonlyArray<string>;
  readonly securityGroups?: globalThis.ReadonlyArray<string>;
  readonly assignPublicIp?: AssignPublicIp;
};

export const AwsVpcConfiguration = Schema.Struct({
  subnets: Schema.Array(Schema.String),
  securityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  assignPublicIp: Schema.optionalKey(AssignPublicIp),
}).annotate({ identifier: "AwsVpcConfiguration" });

export type NetworkConfiguration = {
  readonly awsvpcConfiguration?: AwsVpcConfiguration;
};

export const NetworkConfiguration = Schema.Struct({
  awsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({ identifier: "NetworkConfiguration" });

export type SchedulingStrategy = "REPLICA" | "DAEMON";

export const SchedulingStrategy = Schema.Literals([
  "REPLICA",
  "DAEMON",
]).annotate({ identifier: "SchedulingStrategy" });

export type DeploymentControllerType = "ECS" | "CODE_DEPLOY" | "EXTERNAL";

export const DeploymentControllerType = Schema.Literals([
  "ECS",
  "CODE_DEPLOY",
  "EXTERNAL",
]).annotate({ identifier: "DeploymentControllerType" });

export type DeploymentController = { readonly type: DeploymentControllerType };

export const DeploymentController = Schema.Struct({
  type: DeploymentControllerType,
}).annotate({ identifier: "DeploymentController" });

export type PropagateTags = "TASK_DEFINITION" | "SERVICE" | "NONE";

export const PropagateTags = Schema.Literals([
  "TASK_DEFINITION",
  "SERVICE",
  "NONE",
]).annotate({ identifier: "PropagateTags" });

export type ServiceConnectTestTrafficHeaderMatchRules = {
  readonly exact: string;
};

export const ServiceConnectTestTrafficHeaderMatchRules = Schema.Struct({
  exact: Schema.String,
}).annotate({ identifier: "ServiceConnectTestTrafficHeaderMatchRules" });

export type ServiceConnectTestTrafficHeaderRules = {
  readonly name: string;
  readonly value?: ServiceConnectTestTrafficHeaderMatchRules;
};

export const ServiceConnectTestTrafficHeaderRules = Schema.Struct({
  name: Schema.String,
  value: Schema.optionalKey(ServiceConnectTestTrafficHeaderMatchRules),
}).annotate({ identifier: "ServiceConnectTestTrafficHeaderRules" });

export type ServiceConnectTestTrafficRules = {
  readonly header: ServiceConnectTestTrafficHeaderRules;
};

export const ServiceConnectTestTrafficRules = Schema.Struct({
  header: ServiceConnectTestTrafficHeaderRules,
}).annotate({ identifier: "ServiceConnectTestTrafficRules" });

export type ServiceConnectClientAlias = {
  readonly port: number;
  readonly dnsName?: string;
  readonly testTrafficRules?: ServiceConnectTestTrafficRules;
};

export const ServiceConnectClientAlias = Schema.Struct({
  port: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  dnsName: Schema.optionalKey(Schema.String),
  testTrafficRules: Schema.optionalKey(ServiceConnectTestTrafficRules),
}).annotate({ identifier: "ServiceConnectClientAlias" });

export type TimeoutConfiguration = {
  readonly idleTimeoutSeconds?: number;
  readonly perRequestTimeoutSeconds?: number;
};

export const TimeoutConfiguration = Schema.Struct({
  idleTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  perRequestTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
}).annotate({ identifier: "TimeoutConfiguration" });

export type ServiceConnectTlsCertificateAuthority = {
  readonly awsPcaAuthorityArn?: string;
};

export const ServiceConnectTlsCertificateAuthority = Schema.Struct({
  awsPcaAuthorityArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceConnectTlsCertificateAuthority" });

export type ServiceConnectTlsConfiguration = {
  readonly issuerCertificateAuthority: ServiceConnectTlsCertificateAuthority;
  readonly kmsKey?: string;
  readonly roleArn?: string;
};

export const ServiceConnectTlsConfiguration = Schema.Struct({
  issuerCertificateAuthority: ServiceConnectTlsCertificateAuthority,
  kmsKey: Schema.optionalKey(Schema.String),
  roleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceConnectTlsConfiguration" });

export type ServiceConnectService = {
  readonly portName: string;
  readonly discoveryName?: string;
  readonly clientAliases?: globalThis.ReadonlyArray<ServiceConnectClientAlias>;
  readonly ingressPortOverride?: number;
  readonly timeout?: TimeoutConfiguration;
  readonly tls?: ServiceConnectTlsConfiguration;
};

export const ServiceConnectService = Schema.Struct({
  portName: Schema.String,
  discoveryName: Schema.optionalKey(Schema.String),
  clientAliases: Schema.optionalKey(Schema.Array(ServiceConnectClientAlias)),
  ingressPortOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
  ),
  timeout: Schema.optionalKey(TimeoutConfiguration),
  tls: Schema.optionalKey(ServiceConnectTlsConfiguration),
}).annotate({ identifier: "ServiceConnectService" });

export type LogDriver =
  | "json-file"
  | "syslog"
  | "journald"
  | "gelf"
  | "fluentd"
  | "awslogs"
  | "splunk"
  | "awsfirelens";

export const LogDriver = Schema.Literals([
  "json-file",
  "syslog",
  "journald",
  "gelf",
  "fluentd",
  "awslogs",
  "splunk",
  "awsfirelens",
]).annotate({ identifier: "LogDriver" });

export type LogConfigurationOptionsMap = { readonly [x: string]: string };

export const LogConfigurationOptionsMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "LogConfigurationOptionsMap",
  }),
);

export type LogConfiguration = {
  readonly logDriver: LogDriver;
  readonly options?: LogConfigurationOptionsMap;
  readonly secretOptions?: globalThis.ReadonlyArray<Secret>;
};

export const LogConfiguration = Schema.Struct({
  logDriver: LogDriver,
  options: Schema.optionalKey(LogConfigurationOptionsMap),
  secretOptions: Schema.optionalKey(Schema.Array(Secret)),
}).annotate({ identifier: "LogConfiguration" });

export type ServiceConnectAccessLoggingFormat = "TEXT" | "JSON";

export const ServiceConnectAccessLoggingFormat = Schema.Literals([
  "TEXT",
  "JSON",
]).annotate({ identifier: "ServiceConnectAccessLoggingFormat" });

export type ServiceConnectIncludeQueryParameters = "DISABLED" | "ENABLED";

export const ServiceConnectIncludeQueryParameters = Schema.Literals([
  "DISABLED",
  "ENABLED",
]).annotate({ identifier: "ServiceConnectIncludeQueryParameters" });

export type ServiceConnectAccessLogConfiguration = {
  readonly format: ServiceConnectAccessLoggingFormat;
  readonly includeQueryParameters?: ServiceConnectIncludeQueryParameters;
};

export const ServiceConnectAccessLogConfiguration = Schema.Struct({
  format: ServiceConnectAccessLoggingFormat,
  includeQueryParameters: Schema.optionalKey(
    ServiceConnectIncludeQueryParameters,
  ),
}).annotate({ identifier: "ServiceConnectAccessLogConfiguration" });

export type ServiceConnectContainerLogLevel = "debug" | "info";

export const ServiceConnectContainerLogLevel = Schema.Literals([
  "debug",
  "info",
]).annotate({ identifier: "ServiceConnectContainerLogLevel" });

export type ServiceConnectContainerConfiguration = {
  readonly logLevel: ServiceConnectContainerLogLevel;
};

export const ServiceConnectContainerConfiguration = Schema.Union(
  [
    Schema.Struct({ logLevel: ServiceConnectContainerLogLevel }).annotate({
      title: "logLevel",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ServiceConnectContainerConfiguration" });

export type ServiceConnectConfiguration = {
  readonly enabled: boolean;
  readonly namespace?: string;
  readonly services?: globalThis.ReadonlyArray<ServiceConnectService>;
  readonly logConfiguration?: LogConfiguration;
  readonly accessLogConfiguration?: ServiceConnectAccessLogConfiguration;
  readonly containerConfigurations?: globalThis.ReadonlyArray<ServiceConnectContainerConfiguration>;
};

export const ServiceConnectConfiguration = Schema.Struct({
  enabled: Schema.Boolean.annotate({ default: false }),
  namespace: Schema.optionalKey(Schema.String),
  services: Schema.optionalKey(Schema.Array(ServiceConnectService)),
  logConfiguration: Schema.optionalKey(LogConfiguration),
  accessLogConfiguration: Schema.optionalKey(
    ServiceConnectAccessLogConfiguration,
  ),
  containerConfigurations: Schema.optionalKey(
    Schema.Array(ServiceConnectContainerConfiguration)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({ identifier: "ServiceConnectConfiguration" });

export type EBSResourceType = "volume";

export const EBSResourceType = Schema.Literal("volume").annotate({
  identifier: "EBSResourceType",
});

export type EBSTagSpecification = {
  readonly resourceType: EBSResourceType;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly propagateTags?: PropagateTags;
};

export const EBSTagSpecification = Schema.Struct({
  resourceType: EBSResourceType,
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  propagateTags: Schema.optionalKey(PropagateTags),
}).annotate({ identifier: "EBSTagSpecification" });

export type TaskFilesystemType = "ext3" | "ext4" | "xfs" | "ntfs";

export const TaskFilesystemType = Schema.Literals([
  "ext3",
  "ext4",
  "xfs",
  "ntfs",
]).annotate({ identifier: "TaskFilesystemType" });

export type ServiceManagedEBSVolumeConfiguration = {
  readonly encrypted?: boolean;
  readonly kmsKeyId?: string;
  readonly volumeType?: string;
  readonly sizeInGiB?: number;
  readonly snapshotId?: string;
  readonly volumeInitializationRate?: number;
  readonly iops?: number;
  readonly throughput?: number;
  readonly tagSpecifications?: globalThis.ReadonlyArray<EBSTagSpecification>;
  readonly roleArn: string;
  readonly filesystemType?: TaskFilesystemType;
};

export const ServiceManagedEBSVolumeConfiguration = Schema.Struct({
  encrypted: Schema.optionalKey(Schema.Boolean),
  kmsKeyId: Schema.optionalKey(Schema.String),
  volumeType: Schema.optionalKey(Schema.String),
  sizeInGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  snapshotId: Schema.optionalKey(Schema.String),
  volumeInitializationRate: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  iops: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  throughput: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  tagSpecifications: Schema.optionalKey(Schema.Array(EBSTagSpecification)),
  roleArn: Schema.String,
  filesystemType: Schema.optionalKey(TaskFilesystemType),
}).annotate({ identifier: "ServiceManagedEBSVolumeConfiguration" });

export type ServiceVolumeConfiguration = {
  readonly name: string;
  readonly managedEBSVolume?: ServiceManagedEBSVolumeConfiguration;
};

export const ServiceVolumeConfiguration = Schema.Struct({
  name: Schema.String,
  managedEBSVolume: Schema.optionalKey(ServiceManagedEBSVolumeConfiguration),
}).annotate({ identifier: "ServiceVolumeConfiguration" });

export type VpcLatticeAdvancedConfiguration = {
  readonly alternateTargetGroupArn?: string;
  readonly productionListenerRule?: string;
  readonly testListenerRule?: string;
};

export const VpcLatticeAdvancedConfiguration = Schema.Struct({
  alternateTargetGroupArn: Schema.optionalKey(Schema.String),
  productionListenerRule: Schema.optionalKey(Schema.String),
  testListenerRule: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VpcLatticeAdvancedConfiguration" });

export type VpcLatticeConfiguration = {
  readonly roleArn: string;
  readonly targetGroupArn: string;
  readonly portName: string;
  readonly advancedConfiguration?: VpcLatticeAdvancedConfiguration;
};

export const VpcLatticeConfiguration = Schema.Struct({
  roleArn: Schema.String,
  targetGroupArn: Schema.String,
  portName: Schema.String,
  advancedConfiguration: Schema.optionalKey(VpcLatticeAdvancedConfiguration),
}).annotate({ identifier: "VpcLatticeConfiguration" });

export type GatewayConnectorHealthCheckProtocol = "HTTP" | "HTTPS";

export const GatewayConnectorHealthCheckProtocol = Schema.Literals([
  "HTTP",
  "HTTPS",
]).annotate({ identifier: "GatewayConnectorHealthCheckProtocol" });

export type GatewayConnectorHealthCheckMatcher = {
  readonly httpCode?: string;
  readonly grpcCode?: string;
};

export const GatewayConnectorHealthCheckMatcher = Schema.Struct({
  httpCode: Schema.optionalKey(Schema.String),
  grpcCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayConnectorHealthCheckMatcher" });

export type GatewayConnectorHealthCheck = {
  readonly healthCheckProtocol?: GatewayConnectorHealthCheckProtocol;
  readonly healthCheckPort?: number;
  readonly healthCheckPath?: string;
  readonly healthCheckTimeoutSeconds?: number;
  readonly healthCheckIntervalSeconds?: number;
  readonly healthyThresholdCount?: number;
  readonly unhealthyThresholdCount?: number;
  readonly matcher?: GatewayConnectorHealthCheckMatcher;
};

export const GatewayConnectorHealthCheck = Schema.Struct({
  healthCheckProtocol: Schema.optionalKey(GatewayConnectorHealthCheckProtocol),
  healthCheckPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  healthCheckPath: Schema.optionalKey(Schema.String),
  healthCheckTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  healthCheckIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  healthyThresholdCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  unhealthyThresholdCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  matcher: Schema.optionalKey(GatewayConnectorHealthCheckMatcher),
}).annotate({ identifier: "GatewayConnectorHealthCheck" });

export type GatewayConnectorFilters = {
  readonly accessTypes?: globalThis.ReadonlyArray<AccessType>;
};

export const GatewayConnectorFilters = Schema.Struct({
  accessTypes: Schema.optionalKey(
    Schema.Array(AccessType)
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({ identifier: "GatewayConnectorFilters" });

export type GatewayConnector = {
  readonly portName: string;
  readonly healthCheck?: GatewayConnectorHealthCheck;
  readonly filters?: GatewayConnectorFilters;
};

export const GatewayConnector = Schema.Struct({
  portName: Schema.String,
  healthCheck: Schema.optionalKey(GatewayConnectorHealthCheck),
  filters: Schema.optionalKey(GatewayConnectorFilters),
}).annotate({ identifier: "GatewayConnector" });

export type MetricConfiguration = {
  readonly metricNames: globalThis.ReadonlyArray<string>;
  readonly resolutionSeconds: number;
};

export const MetricConfiguration = Schema.Struct({
  metricNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  resolutionSeconds: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(20).annotate({
        expected: "a value greater than or equal to 20",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
}).annotate({ identifier: "MetricConfiguration" });

export type MonitoringConfiguration = {
  readonly metricConfigurations?: globalThis.ReadonlyArray<MetricConfiguration>;
};

export const MonitoringConfiguration = Schema.Struct({
  metricConfigurations: Schema.optionalKey(
    Schema.Array(MetricConfiguration)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
}).annotate({ identifier: "MonitoringConfiguration" });

export type ScaleUnit = "PERCENT";

export const ScaleUnit = Schema.Literal("PERCENT").annotate({
  identifier: "ScaleUnit",
});

export type Scale = { readonly value?: number; readonly unit?: ScaleUnit };

export const Scale = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  unit: Schema.optionalKey(ScaleUnit),
}).annotate({ identifier: "Scale" });

export type StabilityStatus = "STEADY_STATE" | "STABILIZING";

export const StabilityStatus = Schema.Literals([
  "STEADY_STATE",
  "STABILIZING",
]).annotate({ identifier: "StabilityStatus" });

export type DeploymentEphemeralStorage = { readonly kmsKeyId?: string };

export const DeploymentEphemeralStorage = Schema.Struct({
  kmsKeyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DeploymentEphemeralStorage" });

export type TaskSet = {
  readonly id?: string;
  readonly taskSetArn?: string;
  readonly serviceArn?: string;
  readonly clusterArn?: string;
  readonly startedBy?: string;
  readonly externalId?: string;
  readonly status?: string;
  readonly taskDefinition?: string;
  readonly computedDesiredCount?: number;
  readonly pendingCount?: number;
  readonly runningCount?: number;
  readonly createdAt?: number;
  readonly updatedAt?: number;
  readonly launchType?: LaunchType;
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly platformVersion?: string;
  readonly platformFamily?: string;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly loadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly serviceRegistries?: globalThis.ReadonlyArray<ServiceRegistry>;
  readonly scale?: Scale;
  readonly stabilityStatus?: StabilityStatus;
  readonly stabilityStatusAt?: number;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly fargateEphemeralStorage?: DeploymentEphemeralStorage;
};

export const TaskSet = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  taskSetArn: Schema.optionalKey(Schema.String),
  serviceArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  startedBy: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  taskDefinition: Schema.optionalKey(Schema.String),
  computedDesiredCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  runningCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  launchType: Schema.optionalKey(LaunchType),
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  platformVersion: Schema.optionalKey(Schema.String),
  platformFamily: Schema.optionalKey(Schema.String),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
  scale: Schema.optionalKey(Scale),
  stabilityStatus: Schema.optionalKey(StabilityStatus),
  stabilityStatusAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  fargateEphemeralStorage: Schema.optionalKey(DeploymentEphemeralStorage),
}).annotate({ identifier: "TaskSet" });

export type DeploymentRolloutState = "COMPLETED" | "FAILED" | "IN_PROGRESS";

export const DeploymentRolloutState = Schema.Literals([
  "COMPLETED",
  "FAILED",
  "IN_PROGRESS",
]).annotate({ identifier: "DeploymentRolloutState" });

export type ServiceConnectServiceResource = {
  readonly discoveryName?: string;
  readonly discoveryArn?: string;
};

export const ServiceConnectServiceResource = Schema.Struct({
  discoveryName: Schema.optionalKey(Schema.String),
  discoveryArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceConnectServiceResource" });

export type Deployment = {
  readonly id?: string;
  readonly status?: string;
  readonly taskDefinition?: string;
  readonly desiredCount?: number;
  readonly pendingCount?: number;
  readonly runningCount?: number;
  readonly failedTasks?: number;
  readonly createdAt?: number;
  readonly updatedAt?: number;
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly launchType?: LaunchType;
  readonly platformVersion?: string;
  readonly platformFamily?: string;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly rolloutState?: DeploymentRolloutState;
  readonly rolloutStateReason?: string;
  readonly serviceConnectConfiguration?: ServiceConnectConfiguration;
  readonly serviceConnectResources?: globalThis.ReadonlyArray<ServiceConnectServiceResource>;
  readonly volumeConfigurations?: globalThis.ReadonlyArray<ServiceVolumeConfiguration>;
  readonly fargateEphemeralStorage?: DeploymentEphemeralStorage;
  readonly vpcLatticeConfigurations?: globalThis.ReadonlyArray<VpcLatticeConfiguration>;
};

export const Deployment = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  taskDefinition: Schema.optionalKey(Schema.String),
  desiredCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  runningCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  failedTasks: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  launchType: Schema.optionalKey(LaunchType),
  platformVersion: Schema.optionalKey(Schema.String),
  platformFamily: Schema.optionalKey(Schema.String),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  rolloutState: Schema.optionalKey(DeploymentRolloutState),
  rolloutStateReason: Schema.optionalKey(Schema.String),
  serviceConnectConfiguration: Schema.optionalKey(ServiceConnectConfiguration),
  serviceConnectResources: Schema.optionalKey(
    Schema.Array(ServiceConnectServiceResource),
  ),
  volumeConfigurations: Schema.optionalKey(
    Schema.Array(ServiceVolumeConfiguration),
  ),
  fargateEphemeralStorage: Schema.optionalKey(DeploymentEphemeralStorage),
  vpcLatticeConfigurations: Schema.optionalKey(
    Schema.Array(VpcLatticeConfiguration),
  ),
}).annotate({ identifier: "Deployment" });

export type ServiceEvent = {
  readonly id?: string;
  readonly createdAt?: number;
  readonly message?: string;
};

export const ServiceEvent = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceEvent" });

export type ServiceCurrentRevisionSummary = {
  readonly arn?: string;
  readonly requestedTaskCount?: number;
  readonly runningTaskCount?: number;
  readonly pendingTaskCount?: number;
};

export const ServiceCurrentRevisionSummary = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  requestedTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  runningTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ServiceCurrentRevisionSummary" });

export type ResourceManagementType = "CUSTOMER" | "ECS";

export const ResourceManagementType = Schema.Literals([
  "CUSTOMER",
  "ECS",
]).annotate({ identifier: "ResourceManagementType" });

export type Service = {
  readonly serviceArn?: string;
  readonly serviceName?: string;
  readonly clusterArn?: string;
  readonly loadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly serviceRegistries?: globalThis.ReadonlyArray<ServiceRegistry>;
  readonly status?: string;
  readonly desiredCount?: number;
  readonly runningCount?: number;
  readonly pendingCount?: number;
  readonly launchType?: LaunchType;
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly platformVersion?: string;
  readonly platformFamily?: string;
  readonly taskDefinition?: string;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly taskSets?: globalThis.ReadonlyArray<TaskSet>;
  readonly deployments?: globalThis.ReadonlyArray<Deployment>;
  readonly roleArn?: string;
  readonly events?: globalThis.ReadonlyArray<ServiceEvent>;
  readonly createdAt?: number;
  readonly currentServiceDeployment?: string;
  readonly currentServiceRevisions?: globalThis.ReadonlyArray<ServiceCurrentRevisionSummary>;
  readonly placementConstraints?: globalThis.ReadonlyArray<PlacementConstraint>;
  readonly placementStrategy?: globalThis.ReadonlyArray<PlacementStrategy>;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly healthCheckGracePeriodSeconds?: number;
  readonly schedulingStrategy?: SchedulingStrategy;
  readonly deploymentController?: DeploymentController;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly createdBy?: string;
  readonly enableECSManagedTags?: boolean;
  readonly propagateTags?: PropagateTags;
  readonly enableExecuteCommand?: boolean;
  readonly availabilityZoneRebalancing?: AvailabilityZoneRebalancing;
  readonly resourceManagementType?: ResourceManagementType;
};

export const Service = Schema.Struct({
  serviceArn: Schema.optionalKey(Schema.String),
  serviceName: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
  status: Schema.optionalKey(Schema.String),
  desiredCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  runningCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  launchType: Schema.optionalKey(LaunchType),
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  platformVersion: Schema.optionalKey(Schema.String),
  platformFamily: Schema.optionalKey(Schema.String),
  taskDefinition: Schema.optionalKey(Schema.String),
  deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
  taskSets: Schema.optionalKey(Schema.Array(TaskSet)),
  deployments: Schema.optionalKey(Schema.Array(Deployment)),
  roleArn: Schema.optionalKey(Schema.String),
  events: Schema.optionalKey(Schema.Array(ServiceEvent)),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  currentServiceDeployment: Schema.optionalKey(Schema.String),
  currentServiceRevisions: Schema.optionalKey(
    Schema.Array(ServiceCurrentRevisionSummary),
  ),
  placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
  placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  healthCheckGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  schedulingStrategy: Schema.optionalKey(SchedulingStrategy),
  deploymentController: Schema.optionalKey(DeploymentController),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  createdBy: Schema.optionalKey(Schema.String),
  enableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  propagateTags: Schema.optionalKey(PropagateTags),
  enableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  availabilityZoneRebalancing: Schema.optionalKey(AvailabilityZoneRebalancing),
  resourceManagementType: Schema.optionalKey(ResourceManagementType),
}).annotate({ identifier: "Service" });

export type SettingName =
  | "serviceLongArnFormat"
  | "taskLongArnFormat"
  | "containerInstanceLongArnFormat"
  | "awsvpcTrunking"
  | "containerInsights"
  | "fargateFIPSMode"
  | "tagResourceAuthorization"
  | "fargateTaskRetirementWaitPeriod"
  | "guardDutyActivate"
  | "defaultLogDriverMode"
  | "fargateEventWindows";

export const SettingName = Schema.Literals([
  "serviceLongArnFormat",
  "taskLongArnFormat",
  "containerInstanceLongArnFormat",
  "awsvpcTrunking",
  "containerInsights",
  "fargateFIPSMode",
  "tagResourceAuthorization",
  "fargateTaskRetirementWaitPeriod",
  "guardDutyActivate",
  "defaultLogDriverMode",
  "fargateEventWindows",
]).annotate({ identifier: "SettingName" });

export type SettingType = "user" | "aws_managed";

export const SettingType = Schema.Literals(["user", "aws_managed"]).annotate({
  identifier: "SettingType",
});

export type Setting = {
  readonly name?: SettingName;
  readonly value?: string;
  readonly principalArn?: string;
  readonly type?: SettingType;
};

export const Setting = Schema.Struct({
  name: Schema.optionalKey(SettingName),
  value: Schema.optionalKey(Schema.String),
  principalArn: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(SettingType),
}).annotate({ identifier: "Setting" });

export type TargetType = "container-instance";

export const TargetType = Schema.Literal("container-instance").annotate({
  identifier: "TargetType",
});

export type Attribute = {
  readonly name: string;
  readonly value?: string;
  readonly targetType?: TargetType;
  readonly targetId?: string;
};

export const Attribute = Schema.Struct({
  name: Schema.String,
  value: Schema.optionalKey(Schema.String),
  targetType: Schema.optionalKey(TargetType),
  targetId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Attribute" });

export type RepositoryCredentials = { readonly credentialsParameter: string };

export const RepositoryCredentials = Schema.Struct({
  credentialsParameter: Schema.String,
}).annotate({ format: "password", identifier: "RepositoryCredentials" });

export type TransportProtocol = "tcp" | "udp";

export const TransportProtocol = Schema.Literals(["tcp", "udp"]).annotate({
  identifier: "TransportProtocol",
});

export type ApplicationProtocol = "http" | "http2" | "grpc";

export const ApplicationProtocol = Schema.Literals([
  "http",
  "http2",
  "grpc",
]).annotate({ identifier: "ApplicationProtocol" });

export type PortMapping = {
  readonly containerPort?: number;
  readonly hostPort?: number;
  readonly protocol?: TransportProtocol;
  readonly name?: string;
  readonly appProtocol?: ApplicationProtocol;
  readonly containerPortRange?: string;
};

export const PortMapping = Schema.Struct({
  containerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  hostPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  protocol: Schema.optionalKey(TransportProtocol),
  name: Schema.optionalKey(Schema.String),
  appProtocol: Schema.optionalKey(ApplicationProtocol),
  containerPortRange: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PortMapping" });

export type ContainerRestartPolicy = {
  readonly enabled: boolean;
  readonly ignoredExitCodes?: globalThis.ReadonlyArray<number>;
  readonly restartAttemptPeriod?: number;
};

export const ContainerRestartPolicy = Schema.Struct({
  enabled: Schema.Boolean,
  ignoredExitCodes: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  ),
  restartAttemptPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ContainerRestartPolicy" });

export type EnvironmentFileType = "s3";

export const EnvironmentFileType = Schema.Literal("s3").annotate({
  identifier: "EnvironmentFileType",
});

export type EnvironmentFile = {
  readonly value: string;
  readonly type: EnvironmentFileType;
};

export const EnvironmentFile = Schema.Struct({
  value: Schema.String,
  type: EnvironmentFileType,
}).annotate({ identifier: "EnvironmentFile" });

export type MountPoint = {
  readonly sourceVolume?: string;
  readonly containerPath?: string;
  readonly readOnly?: boolean;
};

export const MountPoint = Schema.Struct({
  sourceVolume: Schema.optionalKey(Schema.String),
  containerPath: Schema.optionalKey(Schema.String),
  readOnly: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MountPoint" });

export type VolumeFrom = {
  readonly sourceContainer?: string;
  readonly readOnly?: boolean;
};

export const VolumeFrom = Schema.Struct({
  sourceContainer: Schema.optionalKey(Schema.String),
  readOnly: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "VolumeFrom" });

export type KernelCapabilities = {
  readonly add?: globalThis.ReadonlyArray<string>;
  readonly drop?: globalThis.ReadonlyArray<string>;
};

export const KernelCapabilities = Schema.Struct({
  add: Schema.optionalKey(Schema.Array(Schema.String)),
  drop: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "KernelCapabilities" });

export type DeviceCgroupPermission = "read" | "write" | "mknod";

export const DeviceCgroupPermission = Schema.Literals([
  "read",
  "write",
  "mknod",
]).annotate({ identifier: "DeviceCgroupPermission" });

export type Device = {
  readonly hostPath: string;
  readonly containerPath?: string;
  readonly permissions?: globalThis.ReadonlyArray<DeviceCgroupPermission>;
};

export const Device = Schema.Struct({
  hostPath: Schema.String,
  containerPath: Schema.optionalKey(Schema.String),
  permissions: Schema.optionalKey(Schema.Array(DeviceCgroupPermission)),
}).annotate({ identifier: "Device" });

export type Tmpfs = {
  readonly containerPath: string;
  readonly size: number;
  readonly mountOptions?: globalThis.ReadonlyArray<string>;
};

export const Tmpfs = Schema.Struct({
  containerPath: Schema.String,
  size: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  mountOptions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "Tmpfs" });

export type LinuxParameters = {
  readonly capabilities?: KernelCapabilities;
  readonly devices?: globalThis.ReadonlyArray<Device>;
  readonly initProcessEnabled?: boolean;
  readonly sharedMemorySize?: number;
  readonly tmpfs?: globalThis.ReadonlyArray<Tmpfs>;
  readonly maxSwap?: number;
  readonly swappiness?: number;
};

export const LinuxParameters = Schema.Struct({
  capabilities: Schema.optionalKey(KernelCapabilities),
  devices: Schema.optionalKey(Schema.Array(Device)),
  initProcessEnabled: Schema.optionalKey(Schema.Boolean),
  sharedMemorySize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  tmpfs: Schema.optionalKey(Schema.Array(Tmpfs)),
  maxSwap: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  swappiness: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "LinuxParameters" });

export type ContainerCondition = "START" | "COMPLETE" | "SUCCESS" | "HEALTHY";

export const ContainerCondition = Schema.Literals([
  "START",
  "COMPLETE",
  "SUCCESS",
  "HEALTHY",
]).annotate({ identifier: "ContainerCondition" });

export type ContainerDependency = {
  readonly containerName: string;
  readonly condition: ContainerCondition;
};

export const ContainerDependency = Schema.Struct({
  containerName: Schema.String,
  condition: ContainerCondition,
}).annotate({ identifier: "ContainerDependency" });

export type VersionConsistency = "enabled" | "disabled";

export const VersionConsistency = Schema.Literals([
  "enabled",
  "disabled",
]).annotate({ identifier: "VersionConsistency" });

export type HostEntry = {
  readonly hostname: string;
  readonly ipAddress: string;
};

export const HostEntry = Schema.Struct({
  hostname: Schema.String,
  ipAddress: Schema.String,
}).annotate({ identifier: "HostEntry" });

export type DockerLabelsMap = { readonly [x: string]: string };

export const DockerLabelsMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "DockerLabelsMap",
  }),
);

export type UlimitName =
  | "core"
  | "cpu"
  | "data"
  | "fsize"
  | "locks"
  | "memlock"
  | "msgqueue"
  | "nice"
  | "nofile"
  | "nproc"
  | "rss"
  | "rtprio"
  | "rttime"
  | "sigpending"
  | "stack";

export const UlimitName = Schema.Literals([
  "core",
  "cpu",
  "data",
  "fsize",
  "locks",
  "memlock",
  "msgqueue",
  "nice",
  "nofile",
  "nproc",
  "rss",
  "rtprio",
  "rttime",
  "sigpending",
  "stack",
]).annotate({ identifier: "UlimitName" });

export type Ulimit = {
  readonly name: UlimitName;
  readonly softLimit: number;
  readonly hardLimit: number;
};

export const Ulimit = Schema.Struct({
  name: UlimitName,
  softLimit: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  hardLimit: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "Ulimit" });

export type HealthCheck = {
  readonly command: globalThis.ReadonlyArray<string>;
  readonly interval?: number;
  readonly timeout?: number;
  readonly retries?: number;
  readonly startPeriod?: number;
};

export const HealthCheck = Schema.Struct({
  command: Schema.Array(Schema.String),
  interval: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  retries: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  startPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "HealthCheck" });

export type SystemControl = {
  readonly namespace?: string;
  readonly value?: string;
};

export const SystemControl = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SystemControl" });

export type ResourceType = "GPU" | "InferenceAccelerator" | "NeuronDevice";

export const ResourceType = Schema.Literals([
  "GPU",
  "InferenceAccelerator",
  "NeuronDevice",
]).annotate({ identifier: "ResourceType" });

export type NvidiaMpsAllocation = {
  readonly memory: number;
  readonly maxComputePercent?: number;
};

export const NvidiaMpsAllocation = Schema.Struct({
  memory: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  maxComputePercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
}).annotate({ identifier: "NvidiaMpsAllocation" });

export type SharingStrategy = { readonly nvidiaMps: NvidiaMpsAllocation };

export const SharingStrategy = Schema.Union(
  [
    Schema.Struct({ nvidiaMps: NvidiaMpsAllocation }).annotate({
      title: "nvidiaMps",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SharingStrategy" });

export type ResourceRequirement = {
  readonly value?: string;
  readonly type: ResourceType;
  readonly sharingStrategy?: SharingStrategy;
};

export const ResourceRequirement = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ default: "" })),
  type: ResourceType,
  sharingStrategy: Schema.optionalKey(SharingStrategy),
}).annotate({ identifier: "ResourceRequirement" });

export type FirelensConfigurationType = "fluentd" | "fluentbit";

export const FirelensConfigurationType = Schema.Literals([
  "fluentd",
  "fluentbit",
]).annotate({ identifier: "FirelensConfigurationType" });

export type FirelensConfigurationOptionsMap = { readonly [x: string]: string };

export const FirelensConfigurationOptionsMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "FirelensConfigurationOptionsMap",
  }),
);

export type FirelensConfiguration = {
  readonly type: FirelensConfigurationType;
  readonly options?: FirelensConfigurationOptionsMap;
};

export const FirelensConfiguration = Schema.Struct({
  type: FirelensConfigurationType,
  options: Schema.optionalKey(FirelensConfigurationOptionsMap),
}).annotate({ identifier: "FirelensConfiguration" });

export type ContainerDefinition = {
  readonly name?: string;
  readonly image?: string;
  readonly repositoryCredentials?: RepositoryCredentials;
  readonly cpu?: number;
  readonly memory?: number;
  readonly memoryReservation?: number;
  readonly links?: globalThis.ReadonlyArray<string>;
  readonly portMappings?: globalThis.ReadonlyArray<PortMapping>;
  readonly essential?: boolean;
  readonly restartPolicy?: ContainerRestartPolicy;
  readonly entryPoint?: globalThis.ReadonlyArray<string>;
  readonly command?: globalThis.ReadonlyArray<string>;
  readonly environment?: globalThis.ReadonlyArray<KeyValuePair>;
  readonly environmentFiles?: globalThis.ReadonlyArray<EnvironmentFile>;
  readonly mountPoints?: globalThis.ReadonlyArray<MountPoint>;
  readonly volumesFrom?: globalThis.ReadonlyArray<VolumeFrom>;
  readonly linuxParameters?: LinuxParameters;
  readonly secrets?: globalThis.ReadonlyArray<Secret>;
  readonly dependsOn?: globalThis.ReadonlyArray<ContainerDependency>;
  readonly startTimeout?: number;
  readonly stopTimeout?: number;
  readonly versionConsistency?: VersionConsistency;
  readonly hostname?: string;
  readonly user?: string;
  readonly workingDirectory?: string;
  readonly disableNetworking?: boolean;
  readonly privileged?: boolean;
  readonly readonlyRootFilesystem?: boolean;
  readonly dnsServers?: globalThis.ReadonlyArray<string>;
  readonly dnsSearchDomains?: globalThis.ReadonlyArray<string>;
  readonly extraHosts?: globalThis.ReadonlyArray<HostEntry>;
  readonly dockerSecurityOptions?: globalThis.ReadonlyArray<string>;
  readonly interactive?: boolean;
  readonly pseudoTerminal?: boolean;
  readonly dockerLabels?: DockerLabelsMap;
  readonly ulimits?: globalThis.ReadonlyArray<Ulimit>;
  readonly logConfiguration?: LogConfiguration;
  readonly healthCheck?: HealthCheck;
  readonly systemControls?: globalThis.ReadonlyArray<SystemControl>;
  readonly resourceRequirements?: globalThis.ReadonlyArray<ResourceRequirement>;
  readonly firelensConfiguration?: FirelensConfiguration;
  readonly credentialSpecs?: globalThis.ReadonlyArray<string>;
};

export const ContainerDefinition = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String),
  repositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  cpu: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  memory: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  memoryReservation: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  links: Schema.optionalKey(Schema.Array(Schema.String)),
  portMappings: Schema.optionalKey(Schema.Array(PortMapping)),
  essential: Schema.optionalKey(Schema.Boolean),
  restartPolicy: Schema.optionalKey(ContainerRestartPolicy),
  entryPoint: Schema.optionalKey(Schema.Array(Schema.String)),
  command: Schema.optionalKey(Schema.Array(Schema.String)),
  environment: Schema.optionalKey(
    Schema.Array(KeyValuePair).annotate({ format: "password" }),
  ),
  environmentFiles: Schema.optionalKey(Schema.Array(EnvironmentFile)),
  mountPoints: Schema.optionalKey(Schema.Array(MountPoint)),
  volumesFrom: Schema.optionalKey(Schema.Array(VolumeFrom)),
  linuxParameters: Schema.optionalKey(LinuxParameters),
  secrets: Schema.optionalKey(Schema.Array(Secret)),
  dependsOn: Schema.optionalKey(Schema.Array(ContainerDependency)),
  startTimeout: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  stopTimeout: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  versionConsistency: Schema.optionalKey(VersionConsistency),
  hostname: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
  workingDirectory: Schema.optionalKey(Schema.String),
  disableNetworking: Schema.optionalKey(Schema.Boolean),
  privileged: Schema.optionalKey(Schema.Boolean),
  readonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  dnsServers: Schema.optionalKey(Schema.Array(Schema.String)),
  dnsSearchDomains: Schema.optionalKey(Schema.Array(Schema.String)),
  extraHosts: Schema.optionalKey(Schema.Array(HostEntry)),
  dockerSecurityOptions: Schema.optionalKey(Schema.Array(Schema.String)),
  interactive: Schema.optionalKey(Schema.Boolean),
  pseudoTerminal: Schema.optionalKey(Schema.Boolean),
  dockerLabels: Schema.optionalKey(DockerLabelsMap),
  ulimits: Schema.optionalKey(Schema.Array(Ulimit)),
  logConfiguration: Schema.optionalKey(LogConfiguration),
  healthCheck: Schema.optionalKey(HealthCheck),
  systemControls: Schema.optionalKey(Schema.Array(SystemControl)),
  resourceRequirements: Schema.optionalKey(Schema.Array(ResourceRequirement)),
  firelensConfiguration: Schema.optionalKey(FirelensConfiguration),
  credentialSpecs: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ContainerDefinition" });

export type NetworkMode = "bridge" | "host" | "awsvpc" | "none";

export const NetworkMode = Schema.Literals([
  "bridge",
  "host",
  "awsvpc",
  "none",
]).annotate({ identifier: "NetworkMode" });

export type HostVolumeProperties = { readonly sourcePath?: string };

export const HostVolumeProperties = Schema.Struct({
  sourcePath: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HostVolumeProperties" });

export type Scope = "task" | "shared";

export const Scope = Schema.Literals(["task", "shared"]).annotate({
  identifier: "Scope",
});

export type StringMap = { readonly [x: string]: string };

export const StringMap = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "StringMap",
  }),
);

export type DockerVolumeConfiguration = {
  readonly scope?: Scope;
  readonly autoprovision?: boolean;
  readonly driver?: string;
  readonly driverOpts?: StringMap;
  readonly labels?: StringMap;
};

export const DockerVolumeConfiguration = Schema.Struct({
  scope: Schema.optionalKey(Scope),
  autoprovision: Schema.optionalKey(Schema.Boolean),
  driver: Schema.optionalKey(Schema.String),
  driverOpts: Schema.optionalKey(StringMap),
  labels: Schema.optionalKey(StringMap),
}).annotate({ identifier: "DockerVolumeConfiguration" });

export type EFSTransitEncryption = "ENABLED" | "DISABLED";

export const EFSTransitEncryption = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "EFSTransitEncryption" });

export type EFSAuthorizationConfigIAM = "ENABLED" | "DISABLED";

export const EFSAuthorizationConfigIAM = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "EFSAuthorizationConfigIAM" });

export type EFSAuthorizationConfig = {
  readonly accessPointId?: string;
  readonly iam?: EFSAuthorizationConfigIAM;
};

export const EFSAuthorizationConfig = Schema.Struct({
  accessPointId: Schema.optionalKey(Schema.String),
  iam: Schema.optionalKey(EFSAuthorizationConfigIAM),
}).annotate({ identifier: "EFSAuthorizationConfig" });

export type EFSVolumeConfiguration = {
  readonly fileSystemId: string;
  readonly rootDirectory?: string;
  readonly transitEncryption?: EFSTransitEncryption;
  readonly transitEncryptionPort?: number;
  readonly authorizationConfig?: EFSAuthorizationConfig;
};

export const EFSVolumeConfiguration = Schema.Struct({
  fileSystemId: Schema.String,
  rootDirectory: Schema.optionalKey(Schema.String),
  transitEncryption: Schema.optionalKey(EFSTransitEncryption),
  transitEncryptionPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authorizationConfig: Schema.optionalKey(EFSAuthorizationConfig),
}).annotate({ identifier: "EFSVolumeConfiguration" });

export type S3FilesVolumeConfiguration = {
  readonly fileSystemArn: string;
  readonly rootDirectory?: string;
  readonly transitEncryptionPort?: number;
  readonly accessPointArn?: string;
};

export const S3FilesVolumeConfiguration = Schema.Struct({
  fileSystemArn: Schema.String,
  rootDirectory: Schema.optionalKey(Schema.String),
  transitEncryptionPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  accessPointArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3FilesVolumeConfiguration" });

export type FSxWindowsFileServerAuthorizationConfig = {
  readonly credentialsParameter: string;
  readonly domain: string;
};

export const FSxWindowsFileServerAuthorizationConfig = Schema.Struct({
  credentialsParameter: Schema.String,
  domain: Schema.String,
}).annotate({ identifier: "FSxWindowsFileServerAuthorizationConfig" });

export type FSxWindowsFileServerVolumeConfiguration = {
  readonly fileSystemId: string;
  readonly rootDirectory: string;
  readonly authorizationConfig: FSxWindowsFileServerAuthorizationConfig;
};

export const FSxWindowsFileServerVolumeConfiguration = Schema.Struct({
  fileSystemId: Schema.String,
  rootDirectory: Schema.String,
  authorizationConfig: FSxWindowsFileServerAuthorizationConfig,
}).annotate({ identifier: "FSxWindowsFileServerVolumeConfiguration" });

export type Volume = {
  readonly name?: string;
  readonly host?: HostVolumeProperties;
  readonly dockerVolumeConfiguration?: DockerVolumeConfiguration;
  readonly efsVolumeConfiguration?: EFSVolumeConfiguration;
  readonly s3filesVolumeConfiguration?: S3FilesVolumeConfiguration;
  readonly fsxWindowsFileServerVolumeConfiguration?: FSxWindowsFileServerVolumeConfiguration;
  readonly configuredAtLaunch?: boolean;
};

export const Volume = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(HostVolumeProperties),
  dockerVolumeConfiguration: Schema.optionalKey(DockerVolumeConfiguration),
  efsVolumeConfiguration: Schema.optionalKey(EFSVolumeConfiguration),
  s3filesVolumeConfiguration: Schema.optionalKey(S3FilesVolumeConfiguration),
  fsxWindowsFileServerVolumeConfiguration: Schema.optionalKey(
    FSxWindowsFileServerVolumeConfiguration,
  ),
  configuredAtLaunch: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Volume" });

export type TaskDefinitionStatus = "ACTIVE" | "INACTIVE" | "DELETE_IN_PROGRESS";

export const TaskDefinitionStatus = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
  "DELETE_IN_PROGRESS",
]).annotate({ identifier: "TaskDefinitionStatus" });

export type TaskDefinitionPlacementConstraintType = "memberOf";

export const TaskDefinitionPlacementConstraintType = Schema.Literal(
  "memberOf",
).annotate({ identifier: "TaskDefinitionPlacementConstraintType" });

export type TaskDefinitionPlacementConstraint = {
  readonly type?: TaskDefinitionPlacementConstraintType;
  readonly expression?: string;
};

export const TaskDefinitionPlacementConstraint = Schema.Struct({
  type: Schema.optionalKey(TaskDefinitionPlacementConstraintType),
  expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TaskDefinitionPlacementConstraint" });

export type Compatibility =
  | "EC2"
  | "FARGATE"
  | "EXTERNAL"
  | "MANAGED_INSTANCES";

export const Compatibility = Schema.Literals([
  "EC2",
  "FARGATE",
  "EXTERNAL",
  "MANAGED_INSTANCES",
]).annotate({ identifier: "Compatibility" });

export type CPUArchitecture = "X86_64" | "ARM64";

export const CPUArchitecture = Schema.Literals(["X86_64", "ARM64"]).annotate({
  identifier: "CPUArchitecture",
});

export type OSFamily =
  | "WINDOWS_SERVER_2019_FULL"
  | "WINDOWS_SERVER_2019_CORE"
  | "WINDOWS_SERVER_2016_FULL"
  | "WINDOWS_SERVER_2004_CORE"
  | "WINDOWS_SERVER_2022_CORE"
  | "WINDOWS_SERVER_2022_FULL"
  | "WINDOWS_SERVER_2025_CORE"
  | "WINDOWS_SERVER_2025_FULL"
  | "WINDOWS_SERVER_20H2_CORE"
  | "LINUX";

export const OSFamily = Schema.Literals([
  "WINDOWS_SERVER_2019_FULL",
  "WINDOWS_SERVER_2019_CORE",
  "WINDOWS_SERVER_2016_FULL",
  "WINDOWS_SERVER_2004_CORE",
  "WINDOWS_SERVER_2022_CORE",
  "WINDOWS_SERVER_2022_FULL",
  "WINDOWS_SERVER_2025_CORE",
  "WINDOWS_SERVER_2025_FULL",
  "WINDOWS_SERVER_20H2_CORE",
  "LINUX",
]).annotate({ identifier: "OSFamily" });

export type RuntimePlatform = {
  readonly cpuArchitecture?: CPUArchitecture;
  readonly operatingSystemFamily?: OSFamily;
};

export const RuntimePlatform = Schema.Struct({
  cpuArchitecture: Schema.optionalKey(CPUArchitecture),
  operatingSystemFamily: Schema.optionalKey(OSFamily),
}).annotate({ identifier: "RuntimePlatform" });

export type InferenceAccelerator = {
  readonly deviceName: string;
  readonly deviceType: string;
};

export const InferenceAccelerator = Schema.Struct({
  deviceName: Schema.String,
  deviceType: Schema.String,
}).annotate({ identifier: "InferenceAccelerator" });

export type PidMode = "host" | "task";

export const PidMode = Schema.Literals(["host", "task"]).annotate({
  identifier: "PidMode",
});

export type IpcMode = "host" | "task" | "none";

export const IpcMode = Schema.Literals(["host", "task", "none"]).annotate({
  identifier: "IpcMode",
});

export type ProxyConfigurationType = "APPMESH";

export const ProxyConfigurationType = Schema.Literal("APPMESH").annotate({
  identifier: "ProxyConfigurationType",
});

export type ProxyConfiguration = {
  readonly type?: ProxyConfigurationType;
  readonly containerName: string;
  readonly properties?: globalThis.ReadonlyArray<KeyValuePair>;
};

export const ProxyConfiguration = Schema.Struct({
  type: Schema.optionalKey(ProxyConfigurationType),
  containerName: Schema.String,
  properties: Schema.optionalKey(Schema.Array(KeyValuePair)),
}).annotate({ identifier: "ProxyConfiguration" });

export type EphemeralStorage = { readonly sizeInGiB: number };

export const EphemeralStorage = Schema.Struct({
  sizeInGiB: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "EphemeralStorage" });

export type TaskDefinition = {
  readonly taskDefinitionArn?: string;
  readonly containerDefinitions?: globalThis.ReadonlyArray<ContainerDefinition>;
  readonly family?: string;
  readonly taskRoleArn?: string;
  readonly executionRoleArn?: string;
  readonly networkMode?: NetworkMode;
  readonly revision?: number;
  readonly volumes?: globalThis.ReadonlyArray<Volume>;
  readonly status?: TaskDefinitionStatus;
  readonly requiresAttributes?: globalThis.ReadonlyArray<Attribute>;
  readonly placementConstraints?: globalThis.ReadonlyArray<TaskDefinitionPlacementConstraint>;
  readonly compatibilities?: globalThis.ReadonlyArray<Compatibility>;
  readonly runtimePlatform?: RuntimePlatform;
  readonly requiresCompatibilities?: globalThis.ReadonlyArray<Compatibility>;
  readonly cpu?: string;
  readonly memory?: string;
  readonly inferenceAccelerators?: globalThis.ReadonlyArray<InferenceAccelerator>;
  readonly pidMode?: PidMode;
  readonly ipcMode?: IpcMode;
  readonly proxyConfiguration?: ProxyConfiguration;
  readonly registeredAt?: number;
  readonly deregisteredAt?: number;
  readonly deleteRequestedAt?: number;
  readonly registeredBy?: string;
  readonly ephemeralStorage?: EphemeralStorage;
  readonly enableFaultInjection?: boolean;
};

export const TaskDefinition = Schema.Struct({
  taskDefinitionArn: Schema.optionalKey(Schema.String),
  containerDefinitions: Schema.optionalKey(Schema.Array(ContainerDefinition)),
  family: Schema.optionalKey(Schema.String),
  taskRoleArn: Schema.optionalKey(Schema.String),
  executionRoleArn: Schema.optionalKey(Schema.String),
  networkMode: Schema.optionalKey(NetworkMode),
  revision: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  volumes: Schema.optionalKey(Schema.Array(Volume)),
  status: Schema.optionalKey(TaskDefinitionStatus),
  requiresAttributes: Schema.optionalKey(Schema.Array(Attribute)),
  placementConstraints: Schema.optionalKey(
    Schema.Array(TaskDefinitionPlacementConstraint),
  ),
  compatibilities: Schema.optionalKey(Schema.Array(Compatibility)),
  runtimePlatform: Schema.optionalKey(RuntimePlatform),
  requiresCompatibilities: Schema.optionalKey(Schema.Array(Compatibility)),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  inferenceAccelerators: Schema.optionalKey(Schema.Array(InferenceAccelerator)),
  pidMode: Schema.optionalKey(PidMode),
  ipcMode: Schema.optionalKey(IpcMode),
  proxyConfiguration: Schema.optionalKey(ProxyConfiguration),
  registeredAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deregisteredAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deleteRequestedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  registeredBy: Schema.optionalKey(Schema.String),
  ephemeralStorage: Schema.optionalKey(EphemeralStorage),
  enableFaultInjection: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TaskDefinition" });

export type Failure = {
  readonly arn?: string;
  readonly reason?: string;
  readonly detail?: string;
};

export const Failure = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  detail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Failure" });

export type VersionInfo = {
  readonly agentVersion?: string;
  readonly agentHash?: string;
  readonly dockerVersion?: string;
};

export const VersionInfo = Schema.Struct({
  agentVersion: Schema.optionalKey(Schema.String),
  agentHash: Schema.optionalKey(Schema.String),
  dockerVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VersionInfo" });

export type Resource = {
  readonly name?: string;
  readonly type?: string;
  readonly doubleValue?: number;
  readonly longValue?: number;
  readonly integerValue?: number;
  readonly stringSetValue?: globalThis.ReadonlyArray<string>;
};

export const Resource = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  longValue: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  integerValue: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  stringSetValue: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "Resource" });

export type AgentUpdateStatus =
  | "PENDING"
  | "STAGING"
  | "STAGED"
  | "UPDATING"
  | "UPDATED"
  | "FAILED";

export const AgentUpdateStatus = Schema.Literals([
  "PENDING",
  "STAGING",
  "STAGED",
  "UPDATING",
  "UPDATED",
  "FAILED",
]).annotate({ identifier: "AgentUpdateStatus" });

export type InstanceHealthCheckState =
  | "OK"
  | "IMPAIRED"
  | "INSUFFICIENT_DATA"
  | "INITIALIZING";

export const InstanceHealthCheckState = Schema.Literals([
  "OK",
  "IMPAIRED",
  "INSUFFICIENT_DATA",
  "INITIALIZING",
]).annotate({ identifier: "InstanceHealthCheckState" });

export type InstanceHealthCheckType =
  | "CONTAINER_RUNTIME"
  | "ACCELERATED_COMPUTE"
  | "DAEMON"
  | "AGENT_CONNECTIVITY";

export const InstanceHealthCheckType = Schema.Literals([
  "CONTAINER_RUNTIME",
  "ACCELERATED_COMPUTE",
  "DAEMON",
  "AGENT_CONNECTIVITY",
]).annotate({ identifier: "InstanceHealthCheckType" });

export type InstanceHealthCheckResult = {
  readonly type?: InstanceHealthCheckType;
  readonly status?: InstanceHealthCheckState;
  readonly statusReason?: string;
  readonly lastUpdated?: number;
  readonly lastStatusChange?: number;
};

export const InstanceHealthCheckResult = Schema.Struct({
  type: Schema.optionalKey(InstanceHealthCheckType),
  status: Schema.optionalKey(InstanceHealthCheckState),
  statusReason: Schema.optionalKey(Schema.String),
  lastUpdated: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastStatusChange: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "InstanceHealthCheckResult" });

export type ContainerInstanceHealthStatus = {
  readonly overallStatus?: InstanceHealthCheckState;
  readonly details?: globalThis.ReadonlyArray<InstanceHealthCheckResult>;
};

export const ContainerInstanceHealthStatus = Schema.Struct({
  overallStatus: Schema.optionalKey(InstanceHealthCheckState),
  details: Schema.optionalKey(Schema.Array(InstanceHealthCheckResult)),
}).annotate({ identifier: "ContainerInstanceHealthStatus" });

export type GpuSharingMode = "IDLE" | "NVIDIA_MPS" | "DEDICATED";

export const GpuSharingMode = Schema.Literals([
  "IDLE",
  "NVIDIA_MPS",
  "DEDICATED",
]).annotate({ identifier: "GpuSharingMode" });

export type GpuDevice = {
  readonly gpuId?: string;
  readonly sharingMode?: GpuSharingMode;
  readonly totalMemoryInMiB?: number;
  readonly remainingMemoryInMiB?: number;
  readonly containerCount?: number;
};

export const GpuDevice = Schema.Struct({
  gpuId: Schema.optionalKey(Schema.String),
  sharingMode: Schema.optionalKey(GpuSharingMode),
  totalMemoryInMiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  remainingMemoryInMiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  containerCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "GpuDevice" });

export type ContainerInstance = {
  readonly containerInstanceArn?: string;
  readonly ec2InstanceId?: string;
  readonly capacityProviderName?: string;
  readonly version?: number;
  readonly versionInfo?: VersionInfo;
  readonly remainingResources?: globalThis.ReadonlyArray<Resource>;
  readonly registeredResources?: globalThis.ReadonlyArray<Resource>;
  readonly status?: string;
  readonly statusReason?: string;
  readonly agentConnected?: boolean;
  readonly runningTasksCount?: number;
  readonly pendingTasksCount?: number;
  readonly agentUpdateStatus?: AgentUpdateStatus;
  readonly attributes?: globalThis.ReadonlyArray<Attribute>;
  readonly registeredAt?: number;
  readonly attachments?: globalThis.ReadonlyArray<Attachment>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly healthStatus?: ContainerInstanceHealthStatus;
  readonly gpuDevices?: globalThis.ReadonlyArray<GpuDevice>;
};

export const ContainerInstance = Schema.Struct({
  containerInstanceArn: Schema.optionalKey(Schema.String),
  ec2InstanceId: Schema.optionalKey(Schema.String),
  capacityProviderName: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  versionInfo: Schema.optionalKey(VersionInfo),
  remainingResources: Schema.optionalKey(Schema.Array(Resource)),
  registeredResources: Schema.optionalKey(Schema.Array(Resource)),
  status: Schema.optionalKey(Schema.String),
  statusReason: Schema.optionalKey(Schema.String),
  agentConnected: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  runningTasksCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingTasksCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  agentUpdateStatus: Schema.optionalKey(AgentUpdateStatus),
  attributes: Schema.optionalKey(Schema.Array(Attribute)),
  registeredAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  attachments: Schema.optionalKey(Schema.Array(Attachment)),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  healthStatus: Schema.optionalKey(ContainerInstanceHealthStatus),
  gpuDevices: Schema.optionalKey(Schema.Array(GpuDevice)),
}).annotate({ identifier: "ContainerInstance" });

export type CapacityProviderField = "TAGS";

export const CapacityProviderField = Schema.Literal("TAGS").annotate({
  identifier: "CapacityProviderField",
});

export type ClusterField =
  | "ATTACHMENTS"
  | "CONFIGURATIONS"
  | "SETTINGS"
  | "STATISTICS"
  | "TAGS";

export const ClusterField = Schema.Literals([
  "ATTACHMENTS",
  "CONFIGURATIONS",
  "SETTINGS",
  "STATISTICS",
  "TAGS",
]).annotate({ identifier: "ClusterField" });

export type ContainerInstanceField = "TAGS" | "CONTAINER_INSTANCE_HEALTH";

export const ContainerInstanceField = Schema.Literals([
  "TAGS",
  "CONTAINER_INSTANCE_HEALTH",
]).annotate({ identifier: "ContainerInstanceField" });

export type DaemonCapacityProvider = {
  readonly arn?: string;
  readonly runningCount?: number;
  readonly withoutDaemonCount?: number;
};

export const DaemonCapacityProvider = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  runningCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  withoutDaemonCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DaemonCapacityProvider" });

export type DaemonRevisionDetail = {
  readonly arn?: string;
  readonly capacityProviders?: globalThis.ReadonlyArray<DaemonCapacityProvider>;
  readonly totalRunningCount?: number;
  readonly totalWithoutDaemonCount?: number;
};

export const DaemonRevisionDetail = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  capacityProviders: Schema.optionalKey(Schema.Array(DaemonCapacityProvider)),
  totalRunningCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  totalWithoutDaemonCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DaemonRevisionDetail" });

export type DaemonDetail = {
  readonly daemonArn?: string;
  readonly clusterArn?: string;
  readonly status?: DaemonStatus;
  readonly currentRevisions?: globalThis.ReadonlyArray<DaemonRevisionDetail>;
  readonly deploymentArn?: string;
  readonly createdAt?: number;
  readonly updatedAt?: number;
};

export const DaemonDetail = Schema.Struct({
  daemonArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonStatus),
  currentRevisions: Schema.optionalKey(Schema.Array(DaemonRevisionDetail)),
  deploymentArn: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "DaemonDetail" });

export type DaemonDeploymentStatus =
  | "PENDING"
  | "SUCCESSFUL"
  | "STOPPED"
  | "STOP_REQUESTED"
  | "IN_PROGRESS"
  | "ROLLBACK_IN_PROGRESS"
  | "ROLLBACK_SUCCESSFUL"
  | "ROLLBACK_FAILED";

export const DaemonDeploymentStatus = Schema.Literals([
  "PENDING",
  "SUCCESSFUL",
  "STOPPED",
  "STOP_REQUESTED",
  "IN_PROGRESS",
  "ROLLBACK_IN_PROGRESS",
  "ROLLBACK_SUCCESSFUL",
  "ROLLBACK_FAILED",
]).annotate({ identifier: "DaemonDeploymentStatus" });

export type DaemonDeploymentCapacityProvider = {
  readonly arn?: string;
  readonly runningInstanceCount?: number;
  readonly withoutDaemonInstanceCount?: number;
  readonly drainingInstanceCount?: number;
};

export const DaemonDeploymentCapacityProvider = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  runningInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  withoutDaemonInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  drainingInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DaemonDeploymentCapacityProvider" });

export type DaemonDeploymentRevisionDetail = {
  readonly arn?: string;
  readonly capacityProviders?: globalThis.ReadonlyArray<DaemonDeploymentCapacityProvider>;
  readonly totalRunningInstanceCount?: number;
  readonly totalWithoutDaemonInstanceCount?: number;
  readonly totalDrainingInstanceCount?: number;
};

export const DaemonDeploymentRevisionDetail = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  capacityProviders: Schema.optionalKey(
    Schema.Array(DaemonDeploymentCapacityProvider),
  ),
  totalRunningInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  totalWithoutDaemonInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  totalDrainingInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DaemonDeploymentRevisionDetail" });

export type DaemonDeploymentRollbackMonitorsStatus =
  | "TRIGGERED"
  | "MONITORING"
  | "MONITORING_COMPLETE"
  | "DISABLED";

export const DaemonDeploymentRollbackMonitorsStatus = Schema.Literals([
  "TRIGGERED",
  "MONITORING",
  "MONITORING_COMPLETE",
  "DISABLED",
]).annotate({ identifier: "DaemonDeploymentRollbackMonitorsStatus" });

export type DaemonCircuitBreaker = {
  readonly failureCount?: number;
  readonly status?: DaemonDeploymentRollbackMonitorsStatus;
  readonly threshold?: number;
};

export const DaemonCircuitBreaker = Schema.Struct({
  failureCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  status: Schema.optionalKey(DaemonDeploymentRollbackMonitorsStatus),
  threshold: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DaemonCircuitBreaker" });

export type DaemonDeploymentAlarms = {
  readonly status?: DaemonDeploymentRollbackMonitorsStatus;
  readonly alarmNames?: globalThis.ReadonlyArray<string>;
  readonly triggeredAlarmNames?: globalThis.ReadonlyArray<string>;
};

export const DaemonDeploymentAlarms = Schema.Struct({
  status: Schema.optionalKey(DaemonDeploymentRollbackMonitorsStatus),
  alarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
  triggeredAlarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DaemonDeploymentAlarms" });

export type DaemonRollback = {
  readonly reason?: string;
  readonly startedAt?: number;
  readonly rollbackTargetDaemonRevisionArn?: string;
  readonly rollbackCapacityProviders?: globalThis.ReadonlyArray<string>;
};

export const DaemonRollback = Schema.Struct({
  reason: Schema.optionalKey(Schema.String),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  rollbackTargetDaemonRevisionArn: Schema.optionalKey(Schema.String),
  rollbackCapacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DaemonRollback" });

export type DaemonDeployment = {
  readonly daemonDeploymentArn?: string;
  readonly clusterArn?: string;
  readonly status?: DaemonDeploymentStatus;
  readonly statusReason?: string;
  readonly targetDaemonRevision?: DaemonDeploymentRevisionDetail;
  readonly sourceDaemonRevisions?: globalThis.ReadonlyArray<DaemonDeploymentRevisionDetail>;
  readonly circuitBreaker?: DaemonCircuitBreaker;
  readonly alarms?: DaemonDeploymentAlarms;
  readonly rollback?: DaemonRollback;
  readonly deploymentConfiguration?: DaemonDeploymentConfiguration;
  readonly createdAt?: number;
  readonly startedAt?: number;
  readonly stoppedAt?: number;
  readonly finishedAt?: number;
};

export const DaemonDeployment = Schema.Struct({
  daemonDeploymentArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonDeploymentStatus),
  statusReason: Schema.optionalKey(Schema.String),
  targetDaemonRevision: Schema.optionalKey(DaemonDeploymentRevisionDetail),
  sourceDaemonRevisions: Schema.optionalKey(
    Schema.Array(DaemonDeploymentRevisionDetail),
  ),
  circuitBreaker: Schema.optionalKey(DaemonCircuitBreaker),
  alarms: Schema.optionalKey(DaemonDeploymentAlarms),
  rollback: Schema.optionalKey(DaemonRollback),
  deploymentConfiguration: Schema.optionalKey(DaemonDeploymentConfiguration),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  stoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "DaemonDeployment" });

export type DaemonContainerImage = {
  readonly containerName?: string;
  readonly imageDigest?: string;
  readonly image?: string;
};

export const DaemonContainerImage = Schema.Struct({
  containerName: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DaemonContainerImage" });

export type DaemonRevision = {
  readonly daemonRevisionArn?: string;
  readonly clusterArn?: string;
  readonly daemonArn?: string;
  readonly daemonTaskDefinitionArn?: string;
  readonly createdAt?: number;
  readonly containerImages?: globalThis.ReadonlyArray<DaemonContainerImage>;
  readonly propagateTags?: DaemonPropagateTags;
  readonly enableECSManagedTags?: boolean;
  readonly enableExecuteCommand?: boolean;
  readonly critical?: boolean;
};

export const DaemonRevision = Schema.Struct({
  daemonRevisionArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  daemonArn: Schema.optionalKey(Schema.String),
  daemonTaskDefinitionArn: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  containerImages: Schema.optionalKey(Schema.Array(DaemonContainerImage)),
  propagateTags: Schema.optionalKey(DaemonPropagateTags),
  enableECSManagedTags: Schema.optionalKey(Schema.Boolean),
  enableExecuteCommand: Schema.optionalKey(Schema.Boolean),
  critical: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DaemonRevision" });

export type DaemonLinuxParameters = {
  readonly capabilities?: KernelCapabilities;
  readonly devices?: globalThis.ReadonlyArray<Device>;
  readonly initProcessEnabled?: boolean;
  readonly tmpfs?: globalThis.ReadonlyArray<Tmpfs>;
};

export const DaemonLinuxParameters = Schema.Struct({
  capabilities: Schema.optionalKey(KernelCapabilities),
  devices: Schema.optionalKey(Schema.Array(Device)),
  initProcessEnabled: Schema.optionalKey(Schema.Boolean),
  tmpfs: Schema.optionalKey(Schema.Array(Tmpfs)),
}).annotate({ identifier: "DaemonLinuxParameters" });

export type DaemonContainerDefinition = {
  readonly name?: string;
  readonly image: string;
  readonly memory?: number;
  readonly memoryReservation?: number;
  readonly repositoryCredentials?: RepositoryCredentials;
  readonly healthCheck?: HealthCheck;
  readonly cpu?: number;
  readonly essential?: boolean;
  readonly entryPoint?: globalThis.ReadonlyArray<string>;
  readonly command?: globalThis.ReadonlyArray<string>;
  readonly workingDirectory?: string;
  readonly environmentFiles?: globalThis.ReadonlyArray<EnvironmentFile>;
  readonly environment?: globalThis.ReadonlyArray<KeyValuePair>;
  readonly secrets?: globalThis.ReadonlyArray<Secret>;
  readonly readonlyRootFilesystem?: boolean;
  readonly mountPoints?: globalThis.ReadonlyArray<MountPoint>;
  readonly logConfiguration?: LogConfiguration;
  readonly firelensConfiguration?: FirelensConfiguration;
  readonly privileged?: boolean;
  readonly user?: string;
  readonly ulimits?: globalThis.ReadonlyArray<Ulimit>;
  readonly linuxParameters?: DaemonLinuxParameters;
  readonly dependsOn?: globalThis.ReadonlyArray<ContainerDependency>;
  readonly startTimeout?: number;
  readonly stopTimeout?: number;
  readonly systemControls?: globalThis.ReadonlyArray<SystemControl>;
  readonly interactive?: boolean;
  readonly pseudoTerminal?: boolean;
  readonly restartPolicy?: ContainerRestartPolicy;
};

export const DaemonContainerDefinition = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  image: Schema.String,
  memory: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  memoryReservation: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  repositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  healthCheck: Schema.optionalKey(HealthCheck),
  cpu: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  essential: Schema.optionalKey(Schema.Boolean),
  entryPoint: Schema.optionalKey(Schema.Array(Schema.String)),
  command: Schema.optionalKey(Schema.Array(Schema.String)),
  workingDirectory: Schema.optionalKey(Schema.String),
  environmentFiles: Schema.optionalKey(Schema.Array(EnvironmentFile)),
  environment: Schema.optionalKey(
    Schema.Array(KeyValuePair).annotate({ format: "password" }),
  ),
  secrets: Schema.optionalKey(Schema.Array(Secret)),
  readonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  mountPoints: Schema.optionalKey(Schema.Array(MountPoint)),
  logConfiguration: Schema.optionalKey(LogConfiguration),
  firelensConfiguration: Schema.optionalKey(FirelensConfiguration),
  privileged: Schema.optionalKey(Schema.Boolean),
  user: Schema.optionalKey(Schema.String),
  ulimits: Schema.optionalKey(Schema.Array(Ulimit)),
  linuxParameters: Schema.optionalKey(DaemonLinuxParameters),
  dependsOn: Schema.optionalKey(Schema.Array(ContainerDependency)),
  startTimeout: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  stopTimeout: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  systemControls: Schema.optionalKey(Schema.Array(SystemControl)),
  interactive: Schema.optionalKey(Schema.Boolean),
  pseudoTerminal: Schema.optionalKey(Schema.Boolean),
  restartPolicy: Schema.optionalKey(ContainerRestartPolicy),
}).annotate({ identifier: "DaemonContainerDefinition" });

export type DaemonVolume = {
  readonly name?: string;
  readonly host?: HostVolumeProperties;
};

export const DaemonVolume = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(HostVolumeProperties),
}).annotate({ identifier: "DaemonVolume" });

export type DaemonTaskDefinitionStatus =
  | "ACTIVE"
  | "DELETE_IN_PROGRESS"
  | "DELETED";

export const DaemonTaskDefinitionStatus = Schema.Literals([
  "ACTIVE",
  "DELETE_IN_PROGRESS",
  "DELETED",
]).annotate({ identifier: "DaemonTaskDefinitionStatus" });

export type DaemonPidMode = "none" | "shared";

export const DaemonPidMode = Schema.Literals(["none", "shared"]).annotate({
  identifier: "DaemonPidMode",
});

export type DaemonIpcMode = "none" | "shared";

export const DaemonIpcMode = Schema.Literals(["none", "shared"]).annotate({
  identifier: "DaemonIpcMode",
});

export type DaemonTaskDefinition = {
  readonly daemonTaskDefinitionArn?: string;
  readonly family?: string;
  readonly revision?: number;
  readonly taskRoleArn?: string;
  readonly executionRoleArn?: string;
  readonly containerDefinitions?: globalThis.ReadonlyArray<DaemonContainerDefinition>;
  readonly volumes?: globalThis.ReadonlyArray<DaemonVolume>;
  readonly cpu?: string;
  readonly memory?: string;
  readonly status?: DaemonTaskDefinitionStatus;
  readonly registeredAt?: number;
  readonly deleteRequestedAt?: number;
  readonly registeredBy?: string;
  readonly pidMode?: DaemonPidMode;
  readonly ipcMode?: DaemonIpcMode;
};

export const DaemonTaskDefinition = Schema.Struct({
  daemonTaskDefinitionArn: Schema.optionalKey(Schema.String),
  family: Schema.optionalKey(Schema.String),
  revision: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  taskRoleArn: Schema.optionalKey(Schema.String),
  executionRoleArn: Schema.optionalKey(Schema.String),
  containerDefinitions: Schema.optionalKey(
    Schema.Array(DaemonContainerDefinition),
  ),
  volumes: Schema.optionalKey(Schema.Array(DaemonVolume)),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonTaskDefinitionStatus),
  registeredAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deleteRequestedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  registeredBy: Schema.optionalKey(Schema.String),
  pidMode: Schema.optionalKey(DaemonPidMode),
  ipcMode: Schema.optionalKey(DaemonIpcMode),
}).annotate({ identifier: "DaemonTaskDefinition" });

export type ExpressGatewayServiceInclude = "TAGS";

export const ExpressGatewayServiceInclude = Schema.Literal("TAGS").annotate({
  identifier: "ExpressGatewayServiceInclude",
});

export type GatewayOperationError = {
  readonly operation?: string;
  readonly code?: string;
  readonly message?: string;
};

export const GatewayOperationError = Schema.Struct({
  operation: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayOperationError" });

export type GatewayResourceFailure = {
  readonly arn?: string;
  readonly errors?: globalThis.ReadonlyArray<GatewayOperationError>;
};

export const GatewayResourceFailure = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  errors: Schema.optionalKey(
    Schema.Array(GatewayOperationError).check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  ),
}).annotate({ identifier: "GatewayResourceFailure" });

export type DescribeGatewayAlbConfiguration = {
  readonly networkConfiguration?: GatewayElbNetworkConfiguration;
  readonly scheme?: GatewayElbScheme;
  readonly accessLogs?: GatewayElbAccessLogConfiguration;
  readonly webACLArn?: string;
  readonly port?: number;
  readonly protocol?: GatewayAlbProtocol;
  readonly maxAlbCount?: number;
  readonly currentAlbCount?: number;
  readonly httpDesync?: GatewayAlbDesyncMitigationMode;
  readonly testTrafficRules?: GatewayAlbTestTrafficRules;
};

export const DescribeGatewayAlbConfiguration = Schema.Struct({
  networkConfiguration: Schema.optionalKey(GatewayElbNetworkConfiguration),
  scheme: Schema.optionalKey(GatewayElbScheme),
  accessLogs: Schema.optionalKey(GatewayElbAccessLogConfiguration),
  webACLArn: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  protocol: Schema.optionalKey(GatewayAlbProtocol),
  maxAlbCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  currentAlbCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  httpDesync: Schema.optionalKey(GatewayAlbDesyncMitigationMode),
  testTrafficRules: Schema.optionalKey(GatewayAlbTestTrafficRules),
}).annotate({ identifier: "DescribeGatewayAlbConfiguration" });

export type DescribeGatewayConfiguration = {
  readonly hostSharedAlb: DescribeGatewayAlbConfiguration;
};

export const DescribeGatewayConfiguration = Schema.Union(
  [
    Schema.Struct({ hostSharedAlb: DescribeGatewayAlbConfiguration }).annotate({
      title: "hostSharedAlb",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DescribeGatewayConfiguration" });

export type Gateway = {
  readonly gatewayArn?: string;
  readonly name?: string;
  readonly status?: GatewayStatus;
  readonly statusReason?: string;
  readonly failures?: globalThis.ReadonlyArray<GatewayResourceFailure>;
  readonly infrastructureRoleArn?: string;
  readonly deletionProtection?: boolean;
  readonly configuration?: DescribeGatewayConfiguration;
  readonly accessType?: AccessType;
  readonly propagateTags?: PropagateGatewayTags;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly createdAt?: number;
  readonly updatedAt?: number;
};

export const Gateway = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayStatus),
  statusReason: Schema.optionalKey(Schema.String),
  failures: Schema.optionalKey(
    Schema.Array(GatewayResourceFailure).check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  ),
  infrastructureRoleArn: Schema.optionalKey(Schema.String),
  deletionProtection: Schema.optionalKey(Schema.Boolean),
  configuration: Schema.optionalKey(DescribeGatewayConfiguration),
  accessType: Schema.optionalKey(AccessType),
  propagateTags: Schema.optionalKey(PropagateGatewayTags),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Gateway" });

export type ElbGatewayResources = {
  readonly loadBalancerArn?: string;
  readonly listenerArn?: string;
  readonly securityGroup?: string;
  readonly gatewayRouteArns?: globalThis.ReadonlyArray<string>;
};

export const ElbGatewayResources = Schema.Struct({
  loadBalancerArn: Schema.optionalKey(Schema.String),
  listenerArn: Schema.optionalKey(Schema.String),
  securityGroup: Schema.optionalKey(Schema.String),
  gatewayRouteArns: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ElbGatewayResources" });

export type GatewayInfrastructureResources = {
  readonly hostSharedAlb: globalThis.ReadonlyArray<ElbGatewayResources>;
};

export const GatewayInfrastructureResources = Schema.Union(
  [
    Schema.Struct({
      hostSharedAlb: Schema.Array(ElbGatewayResources).check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    }).annotate({ title: "hostSharedAlb" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GatewayInfrastructureResources" });

export type GatewayResources = {
  readonly gatewayArn?: string;
  readonly resources?: GatewayInfrastructureResources;
};

export const GatewayResources = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  resources: Schema.optionalKey(GatewayInfrastructureResources),
}).annotate({ identifier: "GatewayResources" });

export type GatewayRouteStatus =
  | "ACTIVE"
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "DELETE_FAILED";

export const GatewayRouteStatus = Schema.Literals([
  "ACTIVE",
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
  "DELETE_IN_PROGRESS",
  "DELETE_FAILED",
]).annotate({ identifier: "GatewayRouteStatus" });

export type GatewayRouteLoadBalancerSecurityGroup = {
  readonly arn?: string;
  readonly ruleArns?: globalThis.ReadonlyArray<string>;
};

export const GatewayRouteLoadBalancerSecurityGroup = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  ruleArns: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "GatewayRouteLoadBalancerSecurityGroup" });

export type GatewayRouteAlbResources = {
  readonly acmCertificateArn?: string;
  readonly loadBalancerArn?: string;
  readonly listenerArn?: string;
  readonly listenerRuleArn?: string;
  readonly testListenerRuleArns?: globalThis.ReadonlyArray<string>;
  readonly loadBalancerSecurityGroups?: globalThis.ReadonlyArray<GatewayRouteLoadBalancerSecurityGroup>;
  readonly serviceSecurityGroupArn?: string;
};

export const GatewayRouteAlbResources = Schema.Struct({
  acmCertificateArn: Schema.optionalKey(Schema.String),
  loadBalancerArn: Schema.optionalKey(Schema.String),
  listenerArn: Schema.optionalKey(Schema.String),
  listenerRuleArn: Schema.optionalKey(Schema.String),
  testListenerRuleArns: Schema.optionalKey(Schema.Array(Schema.String)),
  loadBalancerSecurityGroups: Schema.optionalKey(
    Schema.Array(GatewayRouteLoadBalancerSecurityGroup),
  ),
  serviceSecurityGroupArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayRouteAlbResources" });

export type GatewayRouteResources = {
  readonly hostSharedAlb: globalThis.ReadonlyArray<GatewayRouteAlbResources>;
};

export const GatewayRouteResources = Schema.Union(
  [
    Schema.Struct({
      hostSharedAlb: Schema.Array(GatewayRouteAlbResources),
    }).annotate({ title: "hostSharedAlb" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GatewayRouteResources" });

export type GatewayRoute = {
  readonly gatewayRouteArn?: string;
  readonly serviceArn?: string;
  readonly serviceContainerPortName?: string;
  readonly status?: GatewayRouteStatus;
  readonly serviceUrl?: string;
  readonly resources?: GatewayRouteResources;
};

export const GatewayRoute = Schema.Struct({
  gatewayRouteArn: Schema.optionalKey(Schema.String),
  serviceArn: Schema.optionalKey(Schema.String),
  serviceContainerPortName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayRouteStatus),
  serviceUrl: Schema.optionalKey(Schema.String),
  resources: Schema.optionalKey(GatewayRouteResources),
}).annotate({ identifier: "GatewayRoute" });

export type ServiceRevisionSummary = {
  readonly arn?: string;
  readonly requestedTaskCount?: number;
  readonly runningTaskCount?: number;
  readonly pendingTaskCount?: number;
  readonly requestedTestTrafficWeight?: number;
  readonly requestedProductionTrafficWeight?: number;
};

export const ServiceRevisionSummary = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  requestedTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  runningTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingTaskCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  requestedTestTrafficWeight: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  requestedProductionTrafficWeight: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ServiceRevisionSummary" });

export type ServiceDeploymentStatus =
  | "PENDING"
  | "SUCCESSFUL"
  | "STOPPED"
  | "STOP_REQUESTED"
  | "IN_PROGRESS"
  | "ROLLBACK_REQUESTED"
  | "ROLLBACK_IN_PROGRESS"
  | "ROLLBACK_SUCCESSFUL"
  | "ROLLBACK_FAILED";

export const ServiceDeploymentStatus = Schema.Literals([
  "PENDING",
  "SUCCESSFUL",
  "STOPPED",
  "STOP_REQUESTED",
  "IN_PROGRESS",
  "ROLLBACK_REQUESTED",
  "ROLLBACK_IN_PROGRESS",
  "ROLLBACK_SUCCESSFUL",
  "ROLLBACK_FAILED",
]).annotate({ identifier: "ServiceDeploymentStatus" });

export type ServiceDeploymentLifecycleStage =
  | "RECONCILE_SERVICE"
  | "PRE_SCALE_UP"
  | "SCALE_UP"
  | "POST_SCALE_UP"
  | "TEST_TRAFFIC_SHIFT"
  | "POST_TEST_TRAFFIC_SHIFT"
  | "PRODUCTION_TRAFFIC_SHIFT"
  | "POST_PRODUCTION_TRAFFIC_SHIFT"
  | "BAKE_TIME"
  | "CLEAN_UP";

export const ServiceDeploymentLifecycleStage = Schema.Literals([
  "RECONCILE_SERVICE",
  "PRE_SCALE_UP",
  "SCALE_UP",
  "POST_SCALE_UP",
  "TEST_TRAFFIC_SHIFT",
  "POST_TEST_TRAFFIC_SHIFT",
  "PRODUCTION_TRAFFIC_SHIFT",
  "POST_PRODUCTION_TRAFFIC_SHIFT",
  "BAKE_TIME",
  "CLEAN_UP",
]).annotate({ identifier: "ServiceDeploymentLifecycleStage" });

export type DeploymentLifecycleHookStatus =
  | "AWAITING_ACTION"
  | "IN_PROGRESS"
  | "SUCCEEDED"
  | "FAILED"
  | "TIMED_OUT";

export const DeploymentLifecycleHookStatus = Schema.Literals([
  "AWAITING_ACTION",
  "IN_PROGRESS",
  "SUCCEEDED",
  "FAILED",
  "TIMED_OUT",
]).annotate({ identifier: "DeploymentLifecycleHookStatus" });

export type DeploymentLifecycleHookDetail = {
  readonly hookId?: string;
  readonly targetType?: DeploymentLifecycleHookTargetType;
  readonly targetArn?: string;
  readonly status?: DeploymentLifecycleHookStatus;
  readonly expiresAt?: number;
  readonly timeoutAction?: DeploymentLifecycleHookAction;
};

export const DeploymentLifecycleHookDetail = Schema.Struct({
  hookId: Schema.optionalKey(Schema.String),
  targetType: Schema.optionalKey(DeploymentLifecycleHookTargetType),
  targetArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DeploymentLifecycleHookStatus),
  expiresAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  timeoutAction: Schema.optionalKey(DeploymentLifecycleHookAction),
}).annotate({ identifier: "DeploymentLifecycleHookDetail" });

export type Rollback = {
  readonly reason?: string;
  readonly startedAt?: number;
  readonly serviceRevisionArn?: string;
};

export const Rollback = Schema.Struct({
  reason: Schema.optionalKey(Schema.String),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  serviceRevisionArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Rollback" });

export type ServiceDeploymentRollbackMonitorsStatus =
  | "TRIGGERED"
  | "MONITORING"
  | "MONITORING_COMPLETE"
  | "DISABLED";

export const ServiceDeploymentRollbackMonitorsStatus = Schema.Literals([
  "TRIGGERED",
  "MONITORING",
  "MONITORING_COMPLETE",
  "DISABLED",
]).annotate({ identifier: "ServiceDeploymentRollbackMonitorsStatus" });

export type ServiceDeploymentCircuitBreaker = {
  readonly status?: ServiceDeploymentRollbackMonitorsStatus;
  readonly failureCount?: number;
  readonly threshold?: number;
};

export const ServiceDeploymentCircuitBreaker = Schema.Struct({
  status: Schema.optionalKey(ServiceDeploymentRollbackMonitorsStatus),
  failureCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  threshold: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ServiceDeploymentCircuitBreaker" });

export type ServiceDeploymentAlarms = {
  readonly status?: ServiceDeploymentRollbackMonitorsStatus;
  readonly alarmNames?: globalThis.ReadonlyArray<string>;
  readonly triggeredAlarmNames?: globalThis.ReadonlyArray<string>;
};

export const ServiceDeploymentAlarms = Schema.Struct({
  status: Schema.optionalKey(ServiceDeploymentRollbackMonitorsStatus),
  alarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
  triggeredAlarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ServiceDeploymentAlarms" });

export type ServiceDeployment = {
  readonly serviceDeploymentArn?: string;
  readonly serviceArn?: string;
  readonly clusterArn?: string;
  readonly createdAt?: number;
  readonly startedAt?: number;
  readonly finishedAt?: number;
  readonly stoppedAt?: number;
  readonly updatedAt?: number;
  readonly sourceServiceRevisions?: globalThis.ReadonlyArray<ServiceRevisionSummary>;
  readonly targetServiceRevision?: ServiceRevisionSummary;
  readonly status?: ServiceDeploymentStatus;
  readonly statusReason?: string;
  readonly lifecycleStage?: ServiceDeploymentLifecycleStage;
  readonly lifecycleHookDetails?: globalThis.ReadonlyArray<DeploymentLifecycleHookDetail>;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly rollback?: Rollback;
  readonly deploymentCircuitBreaker?: ServiceDeploymentCircuitBreaker;
  readonly alarms?: ServiceDeploymentAlarms;
};

export const ServiceDeployment = Schema.Struct({
  serviceDeploymentArn: Schema.optionalKey(Schema.String),
  serviceArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  stoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  sourceServiceRevisions: Schema.optionalKey(
    Schema.Array(ServiceRevisionSummary),
  ),
  targetServiceRevision: Schema.optionalKey(ServiceRevisionSummary),
  status: Schema.optionalKey(ServiceDeploymentStatus),
  statusReason: Schema.optionalKey(Schema.String),
  lifecycleStage: Schema.optionalKey(ServiceDeploymentLifecycleStage),
  lifecycleHookDetails: Schema.optionalKey(
    Schema.Array(DeploymentLifecycleHookDetail),
  ),
  deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
  rollback: Schema.optionalKey(Rollback),
  deploymentCircuitBreaker: Schema.optionalKey(ServiceDeploymentCircuitBreaker),
  alarms: Schema.optionalKey(ServiceDeploymentAlarms),
}).annotate({ identifier: "ServiceDeployment" });

export type ContainerImage = {
  readonly containerName?: string;
  readonly imageDigest?: string;
  readonly image?: string;
};

export const ContainerImage = Schema.Struct({
  containerName: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ContainerImage" });

export type ServiceRevisionLoadBalancer = {
  readonly targetGroupArn?: string;
  readonly productionListenerRule?: string;
};

export const ServiceRevisionLoadBalancer = Schema.Struct({
  targetGroupArn: Schema.optionalKey(Schema.String),
  productionListenerRule: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceRevisionLoadBalancer" });

export type ServiceRevisionVpcLatticeConfiguration = {
  readonly targetGroupArn?: string;
  readonly productionListenerRule?: string;
};

export const ServiceRevisionVpcLatticeConfiguration = Schema.Struct({
  targetGroupArn: Schema.optionalKey(Schema.String),
  productionListenerRule: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceRevisionVpcLatticeConfiguration" });

export type ResolvedConfiguration = {
  readonly loadBalancers?: globalThis.ReadonlyArray<ServiceRevisionLoadBalancer>;
  readonly vpcLatticeConfigurations?: globalThis.ReadonlyArray<ServiceRevisionVpcLatticeConfiguration>;
};

export const ResolvedConfiguration = Schema.Struct({
  loadBalancers: Schema.optionalKey(Schema.Array(ServiceRevisionLoadBalancer)),
  vpcLatticeConfigurations: Schema.optionalKey(
    Schema.Array(ServiceRevisionVpcLatticeConfiguration),
  ),
}).annotate({ identifier: "ResolvedConfiguration" });

export type ManagedResourceStatus =
  | "PROVISIONING"
  | "ACTIVE"
  | "DEPROVISIONING"
  | "DELETED"
  | "FAILED";

export const ManagedResourceStatus = Schema.Literals([
  "PROVISIONING",
  "ACTIVE",
  "DEPROVISIONING",
  "DELETED",
  "FAILED",
]).annotate({ identifier: "ManagedResourceStatus" });

export type ManagedLoadBalancer = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
  readonly scheme: string;
  readonly subnetIds?: globalThis.ReadonlyArray<string>;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
};

export const ManagedLoadBalancer = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  scheme: Schema.String,
  subnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  securityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ManagedLoadBalancer" });

export type ManagedSecurityGroup = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
};

export const ManagedSecurityGroup = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ManagedSecurityGroup" });

export type ManagedCertificate = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
  readonly domainName: string;
};

export const ManagedCertificate = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  domainName: Schema.String,
}).annotate({ identifier: "ManagedCertificate" });

export type ManagedListener = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
};

export const ManagedListener = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ManagedListener" });

export type ManagedListenerRule = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
};

export const ManagedListenerRule = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ManagedListenerRule" });

export type ManagedTargetGroup = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
  readonly healthCheckPath: string;
  readonly healthCheckPort: number;
  readonly port: number;
};

export const ManagedTargetGroup = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  healthCheckPath: Schema.String,
  healthCheckPort: Schema.Number.annotate({
    default: 0,
    format: "int32",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  port: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "ManagedTargetGroup" });

export type ManagedIngressPath = {
  readonly accessType: AccessType;
  readonly endpoint: string;
  readonly loadBalancer?: ManagedLoadBalancer;
  readonly loadBalancerSecurityGroups?: globalThis.ReadonlyArray<ManagedSecurityGroup>;
  readonly certificate?: ManagedCertificate;
  readonly listener?: ManagedListener;
  readonly rule?: ManagedListenerRule;
  readonly targetGroups?: globalThis.ReadonlyArray<ManagedTargetGroup>;
};

export const ManagedIngressPath = Schema.Struct({
  accessType: AccessType,
  endpoint: Schema.String,
  loadBalancer: Schema.optionalKey(ManagedLoadBalancer),
  loadBalancerSecurityGroups: Schema.optionalKey(
    Schema.Array(ManagedSecurityGroup),
  ),
  certificate: Schema.optionalKey(ManagedCertificate),
  listener: Schema.optionalKey(ManagedListener),
  rule: Schema.optionalKey(ManagedListenerRule),
  targetGroups: Schema.optionalKey(Schema.Array(ManagedTargetGroup)),
}).annotate({ identifier: "ManagedIngressPath" });

export type ManagedScalableTarget = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
  readonly minCapacity: number;
  readonly maxCapacity: number;
};

export const ManagedScalableTarget = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  minCapacity: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  maxCapacity: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "ManagedScalableTarget" });

export type ManagedApplicationAutoScalingPolicy = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
  readonly policyType: string;
  readonly targetValue: number;
  readonly metric: string;
};

export const ManagedApplicationAutoScalingPolicy = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  policyType: Schema.String,
  targetValue: Schema.Number.annotate({ default: 0, format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  metric: Schema.String,
}).annotate({ identifier: "ManagedApplicationAutoScalingPolicy" });

export type ManagedAutoScaling = {
  readonly scalableTarget?: ManagedScalableTarget;
  readonly applicationAutoScalingPolicies?: globalThis.ReadonlyArray<ManagedApplicationAutoScalingPolicy>;
};

export const ManagedAutoScaling = Schema.Struct({
  scalableTarget: Schema.optionalKey(ManagedScalableTarget),
  applicationAutoScalingPolicies: Schema.optionalKey(
    Schema.Array(ManagedApplicationAutoScalingPolicy),
  ),
}).annotate({ identifier: "ManagedAutoScaling" });

export type ManagedMetricAlarm = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
};

export const ManagedMetricAlarm = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ManagedMetricAlarm" });

export type ManagedLogGroup = {
  readonly arn?: string;
  readonly status: ManagedResourceStatus;
  readonly statusReason?: string;
  readonly updatedAt: number;
  readonly logGroupName: string;
};

export const ManagedLogGroup = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  status: ManagedResourceStatus,
  statusReason: Schema.optionalKey(Schema.String),
  updatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  logGroupName: Schema.String,
}).annotate({ identifier: "ManagedLogGroup" });

export type GatewayConnectionAlbResources = {
  readonly acmCertificateArn?: string;
  readonly loadBalancerArn?: string;
  readonly loadBalancerSecurityGroupArns?: globalThis.ReadonlyArray<string>;
  readonly listenerArn?: string;
  readonly listenerRuleArn?: string;
  readonly testListenerRuleArn?: string;
  readonly targetGroupArn?: string;
  readonly alternateTargetGroupArn?: string;
};

export const GatewayConnectionAlbResources = Schema.Struct({
  acmCertificateArn: Schema.optionalKey(Schema.String),
  loadBalancerArn: Schema.optionalKey(Schema.String),
  loadBalancerSecurityGroupArns: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
  listenerArn: Schema.optionalKey(Schema.String),
  listenerRuleArn: Schema.optionalKey(Schema.String),
  testListenerRuleArn: Schema.optionalKey(Schema.String),
  targetGroupArn: Schema.optionalKey(Schema.String),
  alternateTargetGroupArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayConnectionAlbResources" });

export type GatewayConnectionResources = {
  readonly hostSharedAlb: globalThis.ReadonlyArray<GatewayConnectionAlbResources>;
};

export const GatewayConnectionResources = Schema.Union(
  [
    Schema.Struct({
      hostSharedAlb: Schema.Array(GatewayConnectionAlbResources).check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    }).annotate({ title: "hostSharedAlb" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GatewayConnectionResources" });

export type GatewayConnection = {
  readonly gatewayArn?: string;
  readonly gatewayRouteArn?: string;
  readonly portName?: string;
  readonly serviceUrl?: string;
  readonly accessType?: AccessType;
  readonly status?: GatewayRouteStatus;
  readonly resources?: GatewayConnectionResources;
};

export const GatewayConnection = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  gatewayRouteArn: Schema.optionalKey(Schema.String),
  portName: Schema.optionalKey(Schema.String),
  serviceUrl: Schema.optionalKey(Schema.String),
  accessType: Schema.optionalKey(AccessType),
  status: Schema.optionalKey(GatewayRouteStatus),
  resources: Schema.optionalKey(GatewayConnectionResources),
}).annotate({ identifier: "GatewayConnection" });

export type ECSManagedResources = {
  readonly ingressPaths?: globalThis.ReadonlyArray<ManagedIngressPath>;
  readonly autoScaling?: ManagedAutoScaling;
  readonly metricAlarms?: globalThis.ReadonlyArray<ManagedMetricAlarm>;
  readonly serviceSecurityGroups?: globalThis.ReadonlyArray<ManagedSecurityGroup>;
  readonly logGroups?: globalThis.ReadonlyArray<ManagedLogGroup>;
  readonly gatewayConnections?: globalThis.ReadonlyArray<GatewayConnection>;
};

export const ECSManagedResources = Schema.Struct({
  ingressPaths: Schema.optionalKey(Schema.Array(ManagedIngressPath)),
  autoScaling: Schema.optionalKey(ManagedAutoScaling),
  metricAlarms: Schema.optionalKey(Schema.Array(ManagedMetricAlarm)),
  serviceSecurityGroups: Schema.optionalKey(Schema.Array(ManagedSecurityGroup)),
  logGroups: Schema.optionalKey(Schema.Array(ManagedLogGroup)),
  gatewayConnections: Schema.optionalKey(
    Schema.Array(GatewayConnection).check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  ),
}).annotate({ identifier: "ECSManagedResources" });

export type RuntimePlatformOverride = { readonly cpuArchitecture?: string };

export const RuntimePlatformOverride = Schema.Struct({
  cpuArchitecture: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RuntimePlatformOverride" });

export type ServiceRevisionOverrides = {
  readonly runtimePlatform?: RuntimePlatformOverride;
};

export const ServiceRevisionOverrides = Schema.Struct({
  runtimePlatform: Schema.optionalKey(RuntimePlatformOverride),
}).annotate({ identifier: "ServiceRevisionOverrides" });

export type ServiceRevision = {
  readonly serviceRevisionArn?: string;
  readonly serviceArn?: string;
  readonly clusterArn?: string;
  readonly taskDefinition?: string;
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly launchType?: LaunchType;
  readonly platformVersion?: string;
  readonly platformFamily?: string;
  readonly loadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly serviceRegistries?: globalThis.ReadonlyArray<ServiceRegistry>;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly containerImages?: globalThis.ReadonlyArray<ContainerImage>;
  readonly guardDutyEnabled?: boolean;
  readonly serviceConnectConfiguration?: ServiceConnectConfiguration;
  readonly volumeConfigurations?: globalThis.ReadonlyArray<ServiceVolumeConfiguration>;
  readonly fargateEphemeralStorage?: DeploymentEphemeralStorage;
  readonly createdAt?: number;
  readonly vpcLatticeConfigurations?: globalThis.ReadonlyArray<VpcLatticeConfiguration>;
  readonly resolvedConfiguration?: ResolvedConfiguration;
  readonly ecsManagedResources?: ECSManagedResources;
  readonly overrides?: ServiceRevisionOverrides;
  readonly gatewayConnectors?: globalThis.ReadonlyArray<GatewayConnector>;
  readonly monitoring?: MonitoringConfiguration;
};

export const ServiceRevision = Schema.Struct({
  serviceRevisionArn: Schema.optionalKey(Schema.String),
  serviceArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  taskDefinition: Schema.optionalKey(Schema.String),
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  launchType: Schema.optionalKey(LaunchType),
  platformVersion: Schema.optionalKey(Schema.String),
  platformFamily: Schema.optionalKey(Schema.String),
  loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  containerImages: Schema.optionalKey(Schema.Array(ContainerImage)),
  guardDutyEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  serviceConnectConfiguration: Schema.optionalKey(ServiceConnectConfiguration),
  volumeConfigurations: Schema.optionalKey(
    Schema.Array(ServiceVolumeConfiguration),
  ),
  fargateEphemeralStorage: Schema.optionalKey(DeploymentEphemeralStorage),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  vpcLatticeConfigurations: Schema.optionalKey(
    Schema.Array(VpcLatticeConfiguration),
  ),
  resolvedConfiguration: Schema.optionalKey(ResolvedConfiguration),
  ecsManagedResources: Schema.optionalKey(ECSManagedResources),
  overrides: Schema.optionalKey(ServiceRevisionOverrides),
  gatewayConnectors: Schema.optionalKey(
    Schema.Array(GatewayConnector).check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  ),
  monitoring: Schema.optionalKey(MonitoringConfiguration),
}).annotate({ identifier: "ServiceRevision" });

export type ServiceField = "TAGS";

export const ServiceField = Schema.Literal("TAGS").annotate({
  identifier: "ServiceField",
});

export type TaskDefinitionField = "TAGS";

export const TaskDefinitionField = Schema.Literal("TAGS").annotate({
  identifier: "TaskDefinitionField",
});

export type TaskSetField = "TAGS";

export const TaskSetField = Schema.Literal("TAGS").annotate({
  identifier: "TaskSetField",
});

export type TaskField = "TAGS";

export const TaskField = Schema.Literal("TAGS").annotate({
  identifier: "TaskField",
});

export type Connectivity = "CONNECTED" | "DISCONNECTED";

export const Connectivity = Schema.Literals([
  "CONNECTED",
  "DISCONNECTED",
]).annotate({ identifier: "Connectivity" });

export type NetworkBinding = {
  readonly bindIP?: string;
  readonly containerPort?: number;
  readonly hostPort?: number;
  readonly protocol?: TransportProtocol;
  readonly containerPortRange?: string;
  readonly hostPortRange?: string;
};

export const NetworkBinding = Schema.Struct({
  bindIP: Schema.optionalKey(Schema.String),
  containerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  hostPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  protocol: Schema.optionalKey(TransportProtocol),
  containerPortRange: Schema.optionalKey(Schema.String),
  hostPortRange: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NetworkBinding" });

export type NetworkInterface = {
  readonly attachmentId?: string;
  readonly privateIpv4Address?: string;
  readonly ipv6Address?: string;
};

export const NetworkInterface = Schema.Struct({
  attachmentId: Schema.optionalKey(Schema.String),
  privateIpv4Address: Schema.optionalKey(Schema.String),
  ipv6Address: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NetworkInterface" });

export type HealthStatus = "HEALTHY" | "UNHEALTHY" | "UNKNOWN";

export const HealthStatus = Schema.Literals([
  "HEALTHY",
  "UNHEALTHY",
  "UNKNOWN",
]).annotate({ identifier: "HealthStatus" });

export type ManagedAgentName = "ExecuteCommandAgent";

export const ManagedAgentName = Schema.Literal("ExecuteCommandAgent").annotate({
  identifier: "ManagedAgentName",
});

export type ManagedAgent = {
  readonly lastStartedAt?: number;
  readonly name?: ManagedAgentName;
  readonly reason?: string;
  readonly lastStatus?: string;
};

export const ManagedAgent = Schema.Struct({
  lastStartedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  name: Schema.optionalKey(ManagedAgentName),
  reason: Schema.optionalKey(Schema.String),
  lastStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ManagedAgent" });

export type Container = {
  readonly containerArn?: string;
  readonly taskArn?: string;
  readonly name?: string;
  readonly image?: string;
  readonly imageDigest?: string;
  readonly runtimeId?: string;
  readonly lastStatus?: string;
  readonly exitCode?: number;
  readonly reason?: string;
  readonly networkBindings?: globalThis.ReadonlyArray<NetworkBinding>;
  readonly networkInterfaces?: globalThis.ReadonlyArray<NetworkInterface>;
  readonly healthStatus?: HealthStatus;
  readonly managedAgents?: globalThis.ReadonlyArray<ManagedAgent>;
  readonly cpu?: string;
  readonly memory?: string;
  readonly memoryReservation?: string;
  readonly gpuIds?: globalThis.ReadonlyArray<string>;
  readonly neuronDeviceIds?: globalThis.ReadonlyArray<string>;
  readonly gpuSharingStrategy?: SharingStrategy;
};

export const Container = Schema.Struct({
  containerArn: Schema.optionalKey(Schema.String),
  taskArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
  runtimeId: Schema.optionalKey(Schema.String),
  lastStatus: Schema.optionalKey(Schema.String),
  exitCode: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  reason: Schema.optionalKey(Schema.String),
  networkBindings: Schema.optionalKey(Schema.Array(NetworkBinding)),
  networkInterfaces: Schema.optionalKey(Schema.Array(NetworkInterface)),
  healthStatus: Schema.optionalKey(HealthStatus),
  managedAgents: Schema.optionalKey(Schema.Array(ManagedAgent)),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  memoryReservation: Schema.optionalKey(Schema.String),
  gpuIds: Schema.optionalKey(Schema.Array(Schema.String)),
  neuronDeviceIds: Schema.optionalKey(Schema.Array(Schema.String)),
  gpuSharingStrategy: Schema.optionalKey(SharingStrategy),
}).annotate({ identifier: "Container" });

export type ContainerOverride = {
  readonly name?: string;
  readonly command?: globalThis.ReadonlyArray<string>;
  readonly environment?: globalThis.ReadonlyArray<KeyValuePair>;
  readonly environmentFiles?: globalThis.ReadonlyArray<EnvironmentFile>;
  readonly cpu?: number;
  readonly memory?: number;
  readonly memoryReservation?: number;
  readonly resourceRequirements?: globalThis.ReadonlyArray<ResourceRequirement>;
};

export const ContainerOverride = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  command: Schema.optionalKey(Schema.Array(Schema.String)),
  environment: Schema.optionalKey(
    Schema.Array(KeyValuePair).annotate({ format: "password" }),
  ),
  environmentFiles: Schema.optionalKey(Schema.Array(EnvironmentFile)),
  cpu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  memory: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  memoryReservation: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  resourceRequirements: Schema.optionalKey(Schema.Array(ResourceRequirement)),
}).annotate({ identifier: "ContainerOverride" });

export type InferenceAcceleratorOverride = {
  readonly deviceName?: string;
  readonly deviceType?: string;
};

export const InferenceAcceleratorOverride = Schema.Struct({
  deviceName: Schema.optionalKey(Schema.String),
  deviceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InferenceAcceleratorOverride" });

export type TaskOverride = {
  readonly containerOverrides?: globalThis.ReadonlyArray<ContainerOverride>;
  readonly cpu?: string;
  readonly inferenceAcceleratorOverrides?: globalThis.ReadonlyArray<InferenceAcceleratorOverride>;
  readonly executionRoleArn?: string;
  readonly memory?: string;
  readonly taskRoleArn?: string;
  readonly ephemeralStorage?: EphemeralStorage;
};

export const TaskOverride = Schema.Struct({
  containerOverrides: Schema.optionalKey(Schema.Array(ContainerOverride)),
  cpu: Schema.optionalKey(Schema.String),
  inferenceAcceleratorOverrides: Schema.optionalKey(
    Schema.Array(InferenceAcceleratorOverride),
  ),
  executionRoleArn: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  taskRoleArn: Schema.optionalKey(Schema.String),
  ephemeralStorage: Schema.optionalKey(EphemeralStorage),
}).annotate({ identifier: "TaskOverride" });

export type TaskStopCode =
  | "TaskFailedToStart"
  | "EssentialContainerExited"
  | "UserInitiated"
  | "ServiceSchedulerInitiated"
  | "SpotInterruption"
  | "TerminationNotice"
  | "InfrastructureHealth";

export const TaskStopCode = Schema.Literals([
  "TaskFailedToStart",
  "EssentialContainerExited",
  "UserInitiated",
  "ServiceSchedulerInitiated",
  "SpotInterruption",
  "TerminationNotice",
  "InfrastructureHealth",
]).annotate({ identifier: "TaskStopCode" });

export type TaskEphemeralStorage = {
  readonly sizeInGiB?: number;
  readonly kmsKeyId?: string;
};

export const TaskEphemeralStorage = Schema.Struct({
  sizeInGiB: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  kmsKeyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TaskEphemeralStorage" });

export type Task = {
  readonly attachments?: globalThis.ReadonlyArray<Attachment>;
  readonly attributes?: globalThis.ReadonlyArray<Attribute>;
  readonly availabilityZone?: string;
  readonly capacityProviderName?: string;
  readonly clusterArn?: string;
  readonly connectivity?: Connectivity;
  readonly connectivityAt?: number;
  readonly containerInstanceArn?: string;
  readonly containers?: globalThis.ReadonlyArray<Container>;
  readonly cpu?: string;
  readonly createdAt?: number;
  readonly desiredStatus?: string;
  readonly enableExecuteCommand?: boolean;
  readonly executionStoppedAt?: number;
  readonly group?: string;
  readonly healthStatus?: HealthStatus;
  readonly inferenceAccelerators?: globalThis.ReadonlyArray<InferenceAccelerator>;
  readonly lastStatus?: string;
  readonly launchType?: LaunchType;
  readonly memory?: string;
  readonly overrides?: TaskOverride;
  readonly platformVersion?: string;
  readonly platformFamily?: string;
  readonly pullStartedAt?: number;
  readonly pullStoppedAt?: number;
  readonly startedAt?: number;
  readonly startedBy?: string;
  readonly stopCode?: TaskStopCode;
  readonly stoppedAt?: number;
  readonly stoppedReason?: string;
  readonly stoppingAt?: number;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly taskArn?: string;
  readonly taskDefinitionArn?: string;
  readonly version?: number;
  readonly ephemeralStorage?: EphemeralStorage;
  readonly fargateEphemeralStorage?: TaskEphemeralStorage;
};

export const Task = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(Attachment)),
  attributes: Schema.optionalKey(Schema.Array(Attribute)),
  availabilityZone: Schema.optionalKey(Schema.String),
  capacityProviderName: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  connectivity: Schema.optionalKey(Connectivity),
  connectivityAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  containerInstanceArn: Schema.optionalKey(Schema.String),
  containers: Schema.optionalKey(Schema.Array(Container)),
  cpu: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  desiredStatus: Schema.optionalKey(Schema.String),
  enableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  executionStoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  group: Schema.optionalKey(Schema.String),
  healthStatus: Schema.optionalKey(HealthStatus),
  inferenceAccelerators: Schema.optionalKey(Schema.Array(InferenceAccelerator)),
  lastStatus: Schema.optionalKey(Schema.String),
  launchType: Schema.optionalKey(LaunchType),
  memory: Schema.optionalKey(Schema.String),
  overrides: Schema.optionalKey(TaskOverride),
  platformVersion: Schema.optionalKey(Schema.String),
  platformFamily: Schema.optionalKey(Schema.String),
  pullStartedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  pullStoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startedBy: Schema.optionalKey(Schema.String),
  stopCode: Schema.optionalKey(TaskStopCode),
  stoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  stoppedReason: Schema.optionalKey(Schema.String),
  stoppingAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  taskArn: Schema.optionalKey(Schema.String),
  taskDefinitionArn: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ephemeralStorage: Schema.optionalKey(EphemeralStorage),
  fargateEphemeralStorage: Schema.optionalKey(TaskEphemeralStorage),
}).annotate({ identifier: "Task" });

export type Session = {
  readonly sessionId?: string;
  readonly streamUrl?: string;
  readonly tokenValue?: string;
};

export const Session = Schema.Struct({
  sessionId: Schema.optionalKey(Schema.String),
  streamUrl: Schema.optionalKey(Schema.String),
  tokenValue: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
}).annotate({ identifier: "Session" });

export type ProtectedTask = {
  readonly taskArn?: string;
  readonly protectionEnabled?: boolean;
  readonly expirationDate?: number;
};

export const ProtectedTask = Schema.Struct({
  taskArn: Schema.optionalKey(Schema.String),
  protectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ProtectedTask" });

export type ContainerInstanceStatus =
  | "ACTIVE"
  | "DRAINING"
  | "REGISTERING"
  | "DEREGISTERING"
  | "REGISTRATION_FAILED";

export const ContainerInstanceStatus = Schema.Literals([
  "ACTIVE",
  "DRAINING",
  "REGISTERING",
  "DEREGISTERING",
  "REGISTRATION_FAILED",
]).annotate({ identifier: "ContainerInstanceStatus" });

export type CreatedAt = { readonly before?: number; readonly after?: number };

export const CreatedAt = Schema.Struct({
  before: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  after: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "CreatedAt" });

export type DaemonDeploymentSummary = {
  readonly daemonDeploymentArn?: string;
  readonly daemonArn?: string;
  readonly clusterArn?: string;
  readonly status?: DaemonDeploymentStatus;
  readonly statusReason?: string;
  readonly targetDaemonRevisionArn?: string;
  readonly createdAt?: number;
  readonly startedAt?: number;
  readonly stoppedAt?: number;
  readonly finishedAt?: number;
};

export const DaemonDeploymentSummary = Schema.Struct({
  daemonDeploymentArn: Schema.optionalKey(Schema.String),
  daemonArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonDeploymentStatus),
  statusReason: Schema.optionalKey(Schema.String),
  targetDaemonRevisionArn: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  stoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "DaemonDeploymentSummary" });

export type DaemonTaskDefinitionRevisionFilter = "LAST_REGISTERED";

export const DaemonTaskDefinitionRevisionFilter = Schema.Literal(
  "LAST_REGISTERED",
).annotate({ identifier: "DaemonTaskDefinitionRevisionFilter" });

export type DaemonTaskDefinitionStatusFilter =
  | "ACTIVE"
  | "DELETE_IN_PROGRESS"
  | "ALL";

export const DaemonTaskDefinitionStatusFilter = Schema.Literals([
  "ACTIVE",
  "DELETE_IN_PROGRESS",
  "ALL",
]).annotate({ identifier: "DaemonTaskDefinitionStatusFilter" });

export type SortOrder = "ASC" | "DESC";

export const SortOrder = Schema.Literals(["ASC", "DESC"]).annotate({
  identifier: "SortOrder",
});

export type DaemonTaskDefinitionSummary = {
  readonly arn?: string;
  readonly registeredAt?: number;
  readonly registeredBy?: string;
  readonly deleteRequestedAt?: number;
  readonly status?: DaemonTaskDefinitionStatus;
};

export const DaemonTaskDefinitionSummary = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  registeredAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  registeredBy: Schema.optionalKey(Schema.String),
  deleteRequestedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  status: Schema.optionalKey(DaemonTaskDefinitionStatus),
}).annotate({ identifier: "DaemonTaskDefinitionSummary" });

export type DaemonSummary = {
  readonly daemonArn?: string;
  readonly status?: DaemonStatus;
  readonly createdAt?: number;
  readonly updatedAt?: number;
};

export const DaemonSummary = Schema.Struct({
  daemonArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonStatus),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "DaemonSummary" });

export type GatewayClusterAssociationSummary = {
  readonly gatewayArn?: string;
  readonly clusterArn?: string;
  readonly status?: GatewayClusterAssociationStatus;
};

export const GatewayClusterAssociationSummary = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayClusterAssociationStatus),
}).annotate({ identifier: "GatewayClusterAssociationSummary" });

export type GatewayRouteSummary = {
  readonly gatewayRouteArn?: string;
  readonly gatewayArn?: string;
  readonly clusterArn?: string;
  readonly serviceArn?: string;
  readonly serviceContainerPortName?: string;
  readonly status?: GatewayRouteStatus;
};

export const GatewayRouteSummary = Schema.Struct({
  gatewayRouteArn: Schema.optionalKey(Schema.String),
  gatewayArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  serviceArn: Schema.optionalKey(Schema.String),
  serviceContainerPortName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayRouteStatus),
}).annotate({ identifier: "GatewayRouteSummary" });

export type GatewaySummary = {
  readonly gatewayArn?: string;
  readonly name?: string;
  readonly status?: GatewayStatus;
  readonly createdAt?: number;
};

export const GatewaySummary = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayStatus),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "GatewaySummary" });

export type ServiceDeploymentBrief = {
  readonly serviceDeploymentArn?: string;
  readonly serviceArn?: string;
  readonly clusterArn?: string;
  readonly startedAt?: number;
  readonly createdAt?: number;
  readonly finishedAt?: number;
  readonly targetServiceRevisionArn?: string;
  readonly status?: ServiceDeploymentStatus;
  readonly statusReason?: string;
};

export const ServiceDeploymentBrief = Schema.Struct({
  serviceDeploymentArn: Schema.optionalKey(Schema.String),
  serviceArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  targetServiceRevisionArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ServiceDeploymentStatus),
  statusReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceDeploymentBrief" });

export type TaskDefinitionFamilyStatus = "ACTIVE" | "INACTIVE" | "ALL";

export const TaskDefinitionFamilyStatus = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
  "ALL",
]).annotate({ identifier: "TaskDefinitionFamilyStatus" });

export type DesiredStatus = "RUNNING" | "PENDING" | "STOPPED";

export const DesiredStatus = Schema.Literals([
  "RUNNING",
  "PENDING",
  "STOPPED",
]).annotate({ identifier: "DesiredStatus" });

export type PlatformDeviceType = "GPU" | "NEURON_DEVICE";

export const PlatformDeviceType = Schema.Literals([
  "GPU",
  "NEURON_DEVICE",
]).annotate({ identifier: "PlatformDeviceType" });

export type PlatformDevice = {
  readonly id: string;
  readonly type: PlatformDeviceType;
};

export const PlatformDevice = Schema.Struct({
  id: Schema.String,
  type: PlatformDeviceType,
}).annotate({ identifier: "PlatformDevice" });

export type TaskManagedEBSVolumeTerminationPolicy = {
  readonly deleteOnTermination: boolean;
};

export const TaskManagedEBSVolumeTerminationPolicy = Schema.Struct({
  deleteOnTermination: Schema.Boolean,
}).annotate({ identifier: "TaskManagedEBSVolumeTerminationPolicy" });

export type TaskManagedEBSVolumeConfiguration = {
  readonly encrypted?: boolean;
  readonly kmsKeyId?: string;
  readonly volumeType?: string;
  readonly sizeInGiB?: number;
  readonly snapshotId?: string;
  readonly volumeInitializationRate?: number;
  readonly iops?: number;
  readonly throughput?: number;
  readonly tagSpecifications?: globalThis.ReadonlyArray<EBSTagSpecification>;
  readonly roleArn: string;
  readonly terminationPolicy?: TaskManagedEBSVolumeTerminationPolicy;
  readonly filesystemType?: TaskFilesystemType;
};

export const TaskManagedEBSVolumeConfiguration = Schema.Struct({
  encrypted: Schema.optionalKey(Schema.Boolean),
  kmsKeyId: Schema.optionalKey(Schema.String),
  volumeType: Schema.optionalKey(Schema.String),
  sizeInGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  snapshotId: Schema.optionalKey(Schema.String),
  volumeInitializationRate: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  iops: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  throughput: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  tagSpecifications: Schema.optionalKey(Schema.Array(EBSTagSpecification)),
  roleArn: Schema.String,
  terminationPolicy: Schema.optionalKey(TaskManagedEBSVolumeTerminationPolicy),
  filesystemType: Schema.optionalKey(TaskFilesystemType),
}).annotate({ identifier: "TaskManagedEBSVolumeConfiguration" });

export type TaskVolumeConfiguration = {
  readonly name: string;
  readonly managedEBSVolume?: TaskManagedEBSVolumeConfiguration;
};

export const TaskVolumeConfiguration = Schema.Struct({
  name: Schema.String,
  managedEBSVolume: Schema.optionalKey(TaskManagedEBSVolumeConfiguration),
}).annotate({ identifier: "TaskVolumeConfiguration" });

export type StopServiceDeploymentStopType = "ABORT" | "ROLLBACK";

export const StopServiceDeploymentStopType = Schema.Literals([
  "ABORT",
  "ROLLBACK",
]).annotate({ identifier: "StopServiceDeploymentStopType" });

export type AttachmentStateChange = {
  readonly attachmentArn: string;
  readonly status: string;
};

export const AttachmentStateChange = Schema.Struct({
  attachmentArn: Schema.String,
  status: Schema.String,
}).annotate({ identifier: "AttachmentStateChange" });

export type ContainerStateChange = {
  readonly containerName?: string;
  readonly imageDigest?: string;
  readonly runtimeId?: string;
  readonly exitCode?: number;
  readonly networkBindings?: globalThis.ReadonlyArray<NetworkBinding>;
  readonly reason?: string;
  readonly status?: string;
};

export const ContainerStateChange = Schema.Struct({
  containerName: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
  runtimeId: Schema.optionalKey(Schema.String),
  exitCode: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  networkBindings: Schema.optionalKey(Schema.Array(NetworkBinding)),
  reason: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ContainerStateChange" });

export type ManagedAgentStateChange = {
  readonly containerName: string;
  readonly managedAgentName: ManagedAgentName;
  readonly status: string;
  readonly reason?: string;
};

export const ManagedAgentStateChange = Schema.Struct({
  containerName: Schema.String,
  managedAgentName: ManagedAgentName,
  status: Schema.String,
  reason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ManagedAgentStateChange" });

export type AutoScalingGroupProviderUpdate = {
  readonly managedScaling?: ManagedScaling;
  readonly managedTerminationProtection?: ManagedTerminationProtection;
  readonly managedDraining?: ManagedDraining;
};

export const AutoScalingGroupProviderUpdate = Schema.Struct({
  managedScaling: Schema.optionalKey(ManagedScaling),
  managedTerminationProtection: Schema.optionalKey(
    ManagedTerminationProtection,
  ),
  managedDraining: Schema.optionalKey(ManagedDraining),
}).annotate({ identifier: "AutoScalingGroupProviderUpdate" });

export type InstanceLaunchTemplateUpdate = {
  readonly ec2InstanceProfileArn?: string;
  readonly networkConfiguration?: ManagedInstancesNetworkConfiguration;
  readonly storageConfiguration?: ManagedInstancesStorageConfiguration;
  readonly instanceMetadataTagsPropagation?: boolean;
  readonly localStorageConfiguration?: ManagedInstancesLocalStorageConfiguration;
  readonly monitoring?: ManagedInstancesMonitoringOptions;
  readonly instanceRequirements?: InstanceRequirementsRequest;
  readonly capacityReservations?: CapacityReservationRequest;
};

export const InstanceLaunchTemplateUpdate = Schema.Struct({
  ec2InstanceProfileArn: Schema.optionalKey(Schema.String),
  networkConfiguration: Schema.optionalKey(
    ManagedInstancesNetworkConfiguration,
  ),
  storageConfiguration: Schema.optionalKey(
    ManagedInstancesStorageConfiguration,
  ),
  instanceMetadataTagsPropagation: Schema.optionalKey(Schema.Boolean),
  localStorageConfiguration: Schema.optionalKey(
    ManagedInstancesLocalStorageConfiguration,
  ),
  monitoring: Schema.optionalKey(ManagedInstancesMonitoringOptions),
  instanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
  capacityReservations: Schema.optionalKey(CapacityReservationRequest),
}).annotate({ identifier: "InstanceLaunchTemplateUpdate" });

export type UpdateManagedInstancesProviderConfiguration = {
  readonly infrastructureRoleArn: string;
  readonly instanceLaunchTemplate: InstanceLaunchTemplateUpdate;
  readonly propagateTags?: PropagateMITags;
  readonly infrastructureOptimization?: InfrastructureOptimization;
  readonly autoRepairConfiguration?: AutoRepairConfiguration;
};

export const UpdateManagedInstancesProviderConfiguration = Schema.Struct({
  infrastructureRoleArn: Schema.String,
  instanceLaunchTemplate: InstanceLaunchTemplateUpdate,
  propagateTags: Schema.optionalKey(PropagateMITags),
  infrastructureOptimization: Schema.optionalKey(InfrastructureOptimization),
  autoRepairConfiguration: Schema.optionalKey(AutoRepairConfiguration),
}).annotate({ identifier: "UpdateManagedInstancesProviderConfiguration" });

export type UpdatedExpressGatewayService = {
  readonly serviceArn?: string;
  readonly cluster?: string;
  readonly serviceName?: string;
  readonly status?: ExpressGatewayServiceStatus;
  readonly targetConfiguration?: ExpressGatewayServiceConfiguration;
  readonly createdAt?: number;
  readonly updatedAt?: number;
};

export const UpdatedExpressGatewayService = Schema.Struct({
  serviceArn: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
  serviceName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ExpressGatewayServiceStatus),
  targetConfiguration: Schema.optionalKey(ExpressGatewayServiceConfiguration),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "UpdatedExpressGatewayService" });

export type UpdateGatewayNetworkConfiguration = {
  readonly inboundSecurityGroup?: string;
};

export const UpdateGatewayNetworkConfiguration = Schema.Struct({
  inboundSecurityGroup: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "UpdateGatewayNetworkConfiguration" });

export type UpdateGatewayAlbConfiguration = {
  readonly networkConfiguration?: UpdateGatewayNetworkConfiguration;
  readonly maxAlbCount?: number;
  readonly webACLArn?: string;
  readonly accessLogs?: GatewayElbAccessLogConfiguration;
  readonly httpDesync?: GatewayAlbDesyncMitigationMode;
  readonly testTrafficRules?: GatewayAlbTestTrafficRules;
};

export const UpdateGatewayAlbConfiguration = Schema.Struct({
  networkConfiguration: Schema.optionalKey(UpdateGatewayNetworkConfiguration),
  maxAlbCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  webACLArn: Schema.optionalKey(Schema.String),
  accessLogs: Schema.optionalKey(GatewayElbAccessLogConfiguration),
  httpDesync: Schema.optionalKey(GatewayAlbDesyncMitigationMode),
  testTrafficRules: Schema.optionalKey(GatewayAlbTestTrafficRules),
}).annotate({ identifier: "UpdateGatewayAlbConfiguration" });

export type UpdateGatewayConfiguration = {
  readonly hostSharedAlb: UpdateGatewayAlbConfiguration;
};

export const UpdateGatewayConfiguration = Schema.Union(
  [
    Schema.Struct({ hostSharedAlb: UpdateGatewayAlbConfiguration }).annotate({
      title: "hostSharedAlb",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "UpdateGatewayConfiguration" });

export type AssociateGatewayWithClusterRequest = {
  readonly gateway: string;
  readonly cluster: string;
};

export const AssociateGatewayWithClusterRequest = Schema.Struct({
  gateway: Schema.String,
  cluster: Schema.String,
});

export type AssociateGatewayWithClusterResponse = {
  readonly gatewayArn?: string;
  readonly clusterArn?: string;
  readonly status?: GatewayClusterAssociationStatus;
};

export const AssociateGatewayWithClusterResponse = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayClusterAssociationStatus),
});

export type ClientException = { readonly message?: string };

export const ClientException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ClusterNotFoundException = { readonly message?: string };

export const ClusterNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GatewayNotFoundException = { readonly message?: string };

export const GatewayNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidParameterException = { readonly message?: string };

export const InvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedFeatureException = { readonly message?: string };

export const UnsupportedFeatureException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServerException = { readonly message?: string };

export const ServerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ContinueServiceDeploymentRequest = {
  readonly serviceDeploymentArn: string;
  readonly hookId: string;
  readonly action?: DeploymentLifecycleHookAction;
};

export const ContinueServiceDeploymentRequest = Schema.Struct({
  serviceDeploymentArn: Schema.String,
  hookId: Schema.String,
  action: Schema.optionalKey(DeploymentLifecycleHookAction),
});

export type ContinueServiceDeploymentResponse = {
  readonly serviceDeploymentArn?: string;
};

export const ContinueServiceDeploymentResponse = Schema.Struct({
  serviceDeploymentArn: Schema.optionalKey(Schema.String),
});

export type ServiceDeploymentNotFoundException = { readonly message?: string };

export const ServiceDeploymentNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateCapacityProviderRequest = {
  readonly name: string;
  readonly cluster?: string;
  readonly autoScalingGroupProvider?: AutoScalingGroupProvider;
  readonly managedInstancesProvider?: CreateManagedInstancesProviderConfiguration;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateCapacityProviderRequest = Schema.Struct({
  name: Schema.String,
  cluster: Schema.optionalKey(Schema.String),
  autoScalingGroupProvider: Schema.optionalKey(AutoScalingGroupProvider),
  managedInstancesProvider: Schema.optionalKey(
    CreateManagedInstancesProviderConfiguration,
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateCapacityProviderResponse = {
  readonly capacityProvider?: CapacityProvider;
};

export const CreateCapacityProviderResponse = Schema.Struct({
  capacityProvider: Schema.optionalKey(CapacityProvider),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateInProgressException = { readonly message?: string };

export const UpdateInProgressException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateClusterRequest = {
  readonly clusterName?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly settings?: globalThis.ReadonlyArray<ClusterSetting>;
  readonly configuration?: ClusterConfiguration;
  readonly capacityProviders?: globalThis.ReadonlyArray<string>;
  readonly defaultCapacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly serviceConnectDefaults?: ClusterServiceConnectDefaultsRequest;
};

export const CreateClusterRequest = Schema.Struct({
  clusterName: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  settings: Schema.optionalKey(Schema.Array(ClusterSetting)),
  configuration: Schema.optionalKey(ClusterConfiguration),
  capacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultCapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  serviceConnectDefaults: Schema.optionalKey(
    ClusterServiceConnectDefaultsRequest,
  ),
});

export type CreateClusterResponse = { readonly cluster?: Cluster };

export const CreateClusterResponse = Schema.Struct({
  cluster: Schema.optionalKey(Cluster),
});

export type NamespaceNotFoundException = { readonly message?: string };

export const NamespaceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateDaemonRequest = {
  readonly daemonName: string;
  readonly clusterArn?: string;
  readonly daemonTaskDefinitionArn: string;
  readonly capacityProviderArns: globalThis.ReadonlyArray<string>;
  readonly deploymentConfiguration?: DaemonDeploymentConfiguration;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly propagateTags?: DaemonPropagateTags;
  readonly enableECSManagedTags?: boolean;
  readonly enableExecuteCommand?: boolean;
  readonly clientToken?: string;
  readonly critical?: boolean;
};

export const CreateDaemonRequest = Schema.Struct({
  daemonName: Schema.String,
  clusterArn: Schema.optionalKey(Schema.String),
  daemonTaskDefinitionArn: Schema.String,
  capacityProviderArns: Schema.Array(Schema.String),
  deploymentConfiguration: Schema.optionalKey(DaemonDeploymentConfiguration),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  propagateTags: Schema.optionalKey(DaemonPropagateTags),
  enableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  enableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  clientToken: Schema.optionalKey(Schema.String),
  critical: Schema.optionalKey(Schema.Boolean),
});

export type CreateDaemonResponse = {
  readonly daemonArn?: string;
  readonly status?: DaemonStatus;
  readonly createdAt?: number;
  readonly deploymentArn?: string;
};

export const CreateDaemonResponse = Schema.Struct({
  daemonArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonStatus),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deploymentArn: Schema.optionalKey(Schema.String),
});

export type PlatformUnknownException = { readonly message?: string };

export const PlatformUnknownException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateExpressGatewayServiceRequest = {
  readonly executionRoleArn?: string;
  readonly infrastructureRoleArn: string;
  readonly serviceName?: string;
  readonly cluster?: string;
  readonly healthCheckPath?: string;
  readonly primaryContainer?: ExpressGatewayContainer;
  readonly taskRoleArn?: string;
  readonly networkConfiguration?: ExpressGatewayServiceNetworkConfiguration;
  readonly cpu?: string;
  readonly memory?: string;
  readonly cpuArchitecture?: ExpressCpuArchitecture;
  readonly scalingTarget?: ExpressGatewayScalingTarget;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly taskDefinitionArn?: string;
};

export const CreateExpressGatewayServiceRequest = Schema.Struct({
  executionRoleArn: Schema.optionalKey(Schema.String),
  infrastructureRoleArn: Schema.String,
  serviceName: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
  healthCheckPath: Schema.optionalKey(Schema.String),
  primaryContainer: Schema.optionalKey(ExpressGatewayContainer),
  taskRoleArn: Schema.optionalKey(Schema.String),
  networkConfiguration: Schema.optionalKey(
    ExpressGatewayServiceNetworkConfiguration,
  ),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  cpuArchitecture: Schema.optionalKey(ExpressCpuArchitecture),
  scalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  taskDefinitionArn: Schema.optionalKey(Schema.String),
});

export type CreateExpressGatewayServiceResponse = {
  readonly service?: ECSExpressGatewayService;
};

export const CreateExpressGatewayServiceResponse = Schema.Struct({
  service: Schema.optionalKey(ECSExpressGatewayService),
});

export type PlatformTaskDefinitionIncompatibilityException = {
  readonly message?: string;
};

export const PlatformTaskDefinitionIncompatibilityException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateGatewayRequest = {
  readonly name: string;
  readonly infrastructureRoleArn: string;
  readonly clientToken?: string;
  readonly deletionProtection?: boolean;
  readonly configuration: GatewayConfiguration;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly propagateTags?: PropagateGatewayTags;
};

export const CreateGatewayRequest = Schema.Struct({
  name: Schema.String,
  infrastructureRoleArn: Schema.String,
  clientToken: Schema.optionalKey(Schema.String),
  deletionProtection: Schema.optionalKey(Schema.Boolean),
  configuration: GatewayConfiguration,
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  propagateTags: Schema.optionalKey(PropagateGatewayTags),
});

export type CreateGatewayResponse = {
  readonly gatewayArn?: string;
  readonly name?: string;
  readonly status?: GatewayStatus;
};

export const CreateGatewayResponse = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayStatus),
});

export type CreateServiceRequest = {
  readonly cluster?: string;
  readonly serviceName: string;
  readonly taskDefinition?: string;
  readonly availabilityZoneRebalancing?: AvailabilityZoneRebalancing;
  readonly loadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly serviceRegistries?: globalThis.ReadonlyArray<ServiceRegistry>;
  readonly desiredCount?: number;
  readonly clientToken?: string;
  readonly launchType?: LaunchType;
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly platformVersion?: string;
  readonly role?: string;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly placementConstraints?: globalThis.ReadonlyArray<PlacementConstraint>;
  readonly placementStrategy?: globalThis.ReadonlyArray<PlacementStrategy>;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly healthCheckGracePeriodSeconds?: number;
  readonly schedulingStrategy?: SchedulingStrategy;
  readonly deploymentController?: DeploymentController;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly enableECSManagedTags?: boolean;
  readonly propagateTags?: PropagateTags;
  readonly enableExecuteCommand?: boolean;
  readonly serviceConnectConfiguration?: ServiceConnectConfiguration;
  readonly volumeConfigurations?: globalThis.ReadonlyArray<ServiceVolumeConfiguration>;
  readonly vpcLatticeConfigurations?: globalThis.ReadonlyArray<VpcLatticeConfiguration>;
  readonly gatewayConnectors?: globalThis.ReadonlyArray<GatewayConnector>;
  readonly monitoring?: MonitoringConfiguration;
};

export const CreateServiceRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  serviceName: Schema.String,
  taskDefinition: Schema.optionalKey(Schema.String),
  availabilityZoneRebalancing: Schema.optionalKey(AvailabilityZoneRebalancing),
  loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
  desiredCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  clientToken: Schema.optionalKey(Schema.String),
  launchType: Schema.optionalKey(LaunchType),
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  platformVersion: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.String),
  deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
  placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
  placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  healthCheckGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  schedulingStrategy: Schema.optionalKey(SchedulingStrategy),
  deploymentController: Schema.optionalKey(DeploymentController),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  enableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  propagateTags: Schema.optionalKey(PropagateTags),
  enableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  serviceConnectConfiguration: Schema.optionalKey(ServiceConnectConfiguration),
  volumeConfigurations: Schema.optionalKey(
    Schema.Array(ServiceVolumeConfiguration),
  ),
  vpcLatticeConfigurations: Schema.optionalKey(
    Schema.Array(VpcLatticeConfiguration),
  ),
  gatewayConnectors: Schema.optionalKey(
    Schema.Array(GatewayConnector).check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  ),
  monitoring: Schema.optionalKey(MonitoringConfiguration),
});

export type CreateServiceResponse = { readonly service?: Service };

export const CreateServiceResponse = Schema.Struct({
  service: Schema.optionalKey(Service),
});

export type CreateTaskSetRequest = {
  readonly service: string;
  readonly cluster: string;
  readonly externalId?: string;
  readonly taskDefinition: string;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly loadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly serviceRegistries?: globalThis.ReadonlyArray<ServiceRegistry>;
  readonly launchType?: LaunchType;
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly platformVersion?: string;
  readonly scale?: Scale;
  readonly clientToken?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateTaskSetRequest = Schema.Struct({
  service: Schema.String,
  cluster: Schema.String,
  externalId: Schema.optionalKey(Schema.String),
  taskDefinition: Schema.String,
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
  launchType: Schema.optionalKey(LaunchType),
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  platformVersion: Schema.optionalKey(Schema.String),
  scale: Schema.optionalKey(Scale),
  clientToken: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateTaskSetResponse = { readonly taskSet?: TaskSet };

export const CreateTaskSetResponse = Schema.Struct({
  taskSet: Schema.optionalKey(TaskSet),
});

export type ServiceNotActiveException = { readonly message?: string };

export const ServiceNotActiveException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServiceNotFoundException = { readonly message?: string };

export const ServiceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteAccountSettingRequest = {
  readonly name: SettingName;
  readonly principalArn?: string;
};

export const DeleteAccountSettingRequest = Schema.Struct({
  name: SettingName,
  principalArn: Schema.optionalKey(Schema.String),
});

export type DeleteAccountSettingResponse = { readonly setting?: Setting };

export const DeleteAccountSettingResponse = Schema.Struct({
  setting: Schema.optionalKey(Setting),
});

export type DeleteAttributesRequest = {
  readonly cluster?: string;
  readonly attributes: globalThis.ReadonlyArray<Attribute>;
};

export const DeleteAttributesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  attributes: Schema.Array(Attribute),
});

export type DeleteAttributesResponse = {
  readonly attributes?: globalThis.ReadonlyArray<Attribute>;
};

export const DeleteAttributesResponse = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Attribute)),
});

export type TargetNotFoundException = { readonly message?: string };

export const TargetNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteCapacityProviderRequest = {
  readonly capacityProvider: string;
  readonly cluster?: string;
};

export const DeleteCapacityProviderRequest = Schema.Struct({
  capacityProvider: Schema.String,
  cluster: Schema.optionalKey(Schema.String),
});

export type DeleteCapacityProviderResponse = {
  readonly capacityProvider?: CapacityProvider;
};

export const DeleteCapacityProviderResponse = Schema.Struct({
  capacityProvider: Schema.optionalKey(CapacityProvider),
});

export type DeleteClusterRequest = { readonly cluster: string };

export const DeleteClusterRequest = Schema.Struct({ cluster: Schema.String });

export type DeleteClusterResponse = { readonly cluster?: Cluster };

export const DeleteClusterResponse = Schema.Struct({
  cluster: Schema.optionalKey(Cluster),
});

export type ClusterContainsCapacityProviderException = {
  readonly message?: string;
};

export const ClusterContainsCapacityProviderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ClusterContainsContainerInstancesException = {
  readonly message?: string;
};

export const ClusterContainsContainerInstancesException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ClusterContainsServicesException = { readonly message?: string };

export const ClusterContainsServicesException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ClusterContainsTasksException = { readonly message?: string };

export const ClusterContainsTasksException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDaemonRequest = { readonly daemonArn: string };

export const DeleteDaemonRequest = Schema.Struct({ daemonArn: Schema.String });

export type DeleteDaemonResponse = {
  readonly daemonArn?: string;
  readonly status?: DaemonStatus;
  readonly createdAt?: number;
  readonly updatedAt?: number;
  readonly deploymentArn?: string;
};

export const DeleteDaemonResponse = Schema.Struct({
  daemonArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonStatus),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deploymentArn: Schema.optionalKey(Schema.String),
});

export type DaemonNotActiveException = { readonly message?: string };

export const DaemonNotActiveException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DaemonNotFoundException = { readonly message?: string };

export const DaemonNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDaemonTaskDefinitionRequest = {
  readonly daemonTaskDefinition: string;
};

export const DeleteDaemonTaskDefinitionRequest = Schema.Struct({
  daemonTaskDefinition: Schema.String,
});

export type DeleteDaemonTaskDefinitionResponse = {
  readonly daemonTaskDefinitionArn?: string;
};

export const DeleteDaemonTaskDefinitionResponse = Schema.Struct({
  daemonTaskDefinitionArn: Schema.optionalKey(Schema.String),
});

export type DeleteExpressGatewayServiceRequest = {
  readonly serviceArn: string;
};

export const DeleteExpressGatewayServiceRequest = Schema.Struct({
  serviceArn: Schema.String,
});

export type DeleteExpressGatewayServiceResponse = {
  readonly service?: ECSExpressGatewayService;
};

export const DeleteExpressGatewayServiceResponse = Schema.Struct({
  service: Schema.optionalKey(ECSExpressGatewayService),
});

export type DeleteGatewayRequest = { readonly gateway: string };

export const DeleteGatewayRequest = Schema.Struct({ gateway: Schema.String });

export type DeleteGatewayResponse = {
  readonly gatewayArn?: string;
  readonly name?: string;
  readonly status?: GatewayStatus;
};

export const DeleteGatewayResponse = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayStatus),
});

export type DeleteServiceRequest = {
  readonly cluster?: string;
  readonly service: string;
  readonly force?: boolean;
};

export const DeleteServiceRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  service: Schema.String,
  force: Schema.optionalKey(Schema.Boolean),
});

export type DeleteServiceResponse = { readonly service?: Service };

export const DeleteServiceResponse = Schema.Struct({
  service: Schema.optionalKey(Service),
});

export type DeleteTaskDefinitionsRequest = {
  readonly taskDefinitions: globalThis.ReadonlyArray<string>;
};

export const DeleteTaskDefinitionsRequest = Schema.Struct({
  taskDefinitions: Schema.Array(Schema.String),
});

export type DeleteTaskDefinitionsResponse = {
  readonly taskDefinitions?: globalThis.ReadonlyArray<TaskDefinition>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DeleteTaskDefinitionsResponse = Schema.Struct({
  taskDefinitions: Schema.optionalKey(Schema.Array(TaskDefinition)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DeleteTaskSetRequest = {
  readonly cluster: string;
  readonly service: string;
  readonly taskSet: string;
  readonly force?: boolean;
};

export const DeleteTaskSetRequest = Schema.Struct({
  cluster: Schema.String,
  service: Schema.String,
  taskSet: Schema.String,
  force: Schema.optionalKey(Schema.Boolean),
});

export type DeleteTaskSetResponse = { readonly taskSet?: TaskSet };

export const DeleteTaskSetResponse = Schema.Struct({
  taskSet: Schema.optionalKey(TaskSet),
});

export type TaskSetNotFoundException = { readonly message?: string };

export const TaskSetNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeregisterContainerInstanceRequest = {
  readonly cluster?: string;
  readonly containerInstance: string;
  readonly force?: boolean;
};

export const DeregisterContainerInstanceRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  containerInstance: Schema.String,
  force: Schema.optionalKey(Schema.Boolean),
});

export type DeregisterContainerInstanceResponse = {
  readonly containerInstance?: ContainerInstance;
};

export const DeregisterContainerInstanceResponse = Schema.Struct({
  containerInstance: Schema.optionalKey(ContainerInstance),
});

export type DeregisterTaskDefinitionRequest = {
  readonly taskDefinition: string;
};

export const DeregisterTaskDefinitionRequest = Schema.Struct({
  taskDefinition: Schema.String,
});

export type DeregisterTaskDefinitionResponse = {
  readonly taskDefinition?: TaskDefinition;
};

export const DeregisterTaskDefinitionResponse = Schema.Struct({
  taskDefinition: Schema.optionalKey(TaskDefinition),
});

export type DescribeCapacityProvidersRequest = {
  readonly capacityProviders?: globalThis.ReadonlyArray<string>;
  readonly cluster?: string;
  readonly include?: globalThis.ReadonlyArray<CapacityProviderField>;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeCapacityProvidersRequest = Schema.Struct({
  capacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
  cluster: Schema.optionalKey(Schema.String),
  include: Schema.optionalKey(Schema.Array(CapacityProviderField)),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeCapacityProvidersResponse = {
  readonly capacityProviders?: globalThis.ReadonlyArray<CapacityProvider>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
  readonly nextToken?: string;
};

export const DescribeCapacityProvidersResponse = Schema.Struct({
  capacityProviders: Schema.optionalKey(Schema.Array(CapacityProvider)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeClustersRequest = {
  readonly clusters?: globalThis.ReadonlyArray<string>;
  readonly include?: globalThis.ReadonlyArray<ClusterField>;
};

export const DescribeClustersRequest = Schema.Struct({
  clusters: Schema.optionalKey(Schema.Array(Schema.String)),
  include: Schema.optionalKey(Schema.Array(ClusterField)),
});

export type DescribeClustersResponse = {
  readonly clusters?: globalThis.ReadonlyArray<Cluster>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeClustersResponse = Schema.Struct({
  clusters: Schema.optionalKey(Schema.Array(Cluster)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DescribeContainerInstancesRequest = {
  readonly cluster?: string;
  readonly containerInstances: globalThis.ReadonlyArray<string>;
  readonly include?: globalThis.ReadonlyArray<ContainerInstanceField>;
};

export const DescribeContainerInstancesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  containerInstances: Schema.Array(Schema.String),
  include: Schema.optionalKey(Schema.Array(ContainerInstanceField)),
});

export type DescribeContainerInstancesResponse = {
  readonly containerInstances?: globalThis.ReadonlyArray<ContainerInstance>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeContainerInstancesResponse = Schema.Struct({
  containerInstances: Schema.optionalKey(Schema.Array(ContainerInstance)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DescribeDaemonRequest = { readonly daemonArn: string };

export const DescribeDaemonRequest = Schema.Struct({
  daemonArn: Schema.String,
});

export type DescribeDaemonResponse = { readonly daemon?: DaemonDetail };

export const DescribeDaemonResponse = Schema.Struct({
  daemon: Schema.optionalKey(DaemonDetail),
});

export type DescribeDaemonDeploymentsRequest = {
  readonly daemonDeploymentArns: globalThis.ReadonlyArray<string>;
};

export const DescribeDaemonDeploymentsRequest = Schema.Struct({
  daemonDeploymentArns: Schema.Array(Schema.String),
});

export type DescribeDaemonDeploymentsResponse = {
  readonly failures?: globalThis.ReadonlyArray<Failure>;
  readonly daemonDeployments?: globalThis.ReadonlyArray<DaemonDeployment>;
};

export const DescribeDaemonDeploymentsResponse = Schema.Struct({
  failures: Schema.optionalKey(Schema.Array(Failure)),
  daemonDeployments: Schema.optionalKey(Schema.Array(DaemonDeployment)),
});

export type DescribeDaemonRevisionsRequest = {
  readonly daemonRevisionArns: globalThis.ReadonlyArray<string>;
};

export const DescribeDaemonRevisionsRequest = Schema.Struct({
  daemonRevisionArns: Schema.Array(Schema.String),
});

export type DescribeDaemonRevisionsResponse = {
  readonly daemonRevisions?: globalThis.ReadonlyArray<DaemonRevision>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeDaemonRevisionsResponse = Schema.Struct({
  daemonRevisions: Schema.optionalKey(Schema.Array(DaemonRevision)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DescribeDaemonTaskDefinitionRequest = {
  readonly daemonTaskDefinition: string;
};

export const DescribeDaemonTaskDefinitionRequest = Schema.Struct({
  daemonTaskDefinition: Schema.String,
});

export type DescribeDaemonTaskDefinitionResponse = {
  readonly daemonTaskDefinition?: DaemonTaskDefinition;
};

export const DescribeDaemonTaskDefinitionResponse = Schema.Struct({
  daemonTaskDefinition: Schema.optionalKey(DaemonTaskDefinition),
});

export type DescribeExpressGatewayServiceRequest = {
  readonly serviceArn: string;
  readonly include?: globalThis.ReadonlyArray<ExpressGatewayServiceInclude>;
};

export const DescribeExpressGatewayServiceRequest = Schema.Struct({
  serviceArn: Schema.String,
  include: Schema.optionalKey(Schema.Array(ExpressGatewayServiceInclude)),
});

export type DescribeExpressGatewayServiceResponse = {
  readonly service?: ECSExpressGatewayService;
};

export const DescribeExpressGatewayServiceResponse = Schema.Struct({
  service: Schema.optionalKey(ECSExpressGatewayService),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeGatewayRequest = { readonly gateway: string };

export const DescribeGatewayRequest = Schema.Struct({ gateway: Schema.String });

export type DescribeGatewayResponse = { readonly gateway?: Gateway };

export const DescribeGatewayResponse = Schema.Struct({
  gateway: Schema.optionalKey(Gateway),
});

export type DescribeGatewayResourcesRequest = {
  readonly gateway: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeGatewayResourcesRequest = Schema.Struct({
  gateway: Schema.String,
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeGatewayResourcesResponse = {
  readonly gatewayResources?: GatewayResources;
  readonly nextToken?: string;
};

export const DescribeGatewayResourcesResponse = Schema.Struct({
  gatewayResources: Schema.optionalKey(GatewayResources),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeGatewayRouteRequest = { readonly gatewayRouteArn: string };

export const DescribeGatewayRouteRequest = Schema.Struct({
  gatewayRouteArn: Schema.String,
});

export type DescribeGatewayRouteResponse = {
  readonly gatewayRoute?: GatewayRoute;
};

export const DescribeGatewayRouteResponse = Schema.Struct({
  gatewayRoute: Schema.optionalKey(GatewayRoute),
});

export type DescribeServiceDeploymentsRequest = {
  readonly serviceDeploymentArns: globalThis.ReadonlyArray<string>;
};

export const DescribeServiceDeploymentsRequest = Schema.Struct({
  serviceDeploymentArns: Schema.Array(Schema.String),
});

export type DescribeServiceDeploymentsResponse = {
  readonly serviceDeployments?: globalThis.ReadonlyArray<ServiceDeployment>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeServiceDeploymentsResponse = Schema.Struct({
  serviceDeployments: Schema.optionalKey(Schema.Array(ServiceDeployment)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DescribeServiceRevisionsRequest = {
  readonly serviceRevisionArns: globalThis.ReadonlyArray<string>;
};

export const DescribeServiceRevisionsRequest = Schema.Struct({
  serviceRevisionArns: Schema.Array(Schema.String),
});

export type DescribeServiceRevisionsResponse = {
  readonly serviceRevisions?: globalThis.ReadonlyArray<ServiceRevision>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeServiceRevisionsResponse = Schema.Struct({
  serviceRevisions: Schema.optionalKey(Schema.Array(ServiceRevision)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DescribeServicesRequest = {
  readonly cluster?: string;
  readonly services: globalThis.ReadonlyArray<string>;
  readonly include?: globalThis.ReadonlyArray<ServiceField>;
};

export const DescribeServicesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  services: Schema.Array(Schema.String),
  include: Schema.optionalKey(Schema.Array(ServiceField)),
});

export type DescribeServicesResponse = {
  readonly services?: globalThis.ReadonlyArray<Service>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeServicesResponse = Schema.Struct({
  services: Schema.optionalKey(Schema.Array(Service)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DescribeTaskDefinitionRequest = {
  readonly taskDefinition: string;
  readonly include?: globalThis.ReadonlyArray<TaskDefinitionField>;
};

export const DescribeTaskDefinitionRequest = Schema.Struct({
  taskDefinition: Schema.String,
  include: Schema.optionalKey(Schema.Array(TaskDefinitionField)),
});

export type DescribeTaskDefinitionResponse = {
  readonly taskDefinition?: TaskDefinition;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const DescribeTaskDefinitionResponse = Schema.Struct({
  taskDefinition: Schema.optionalKey(TaskDefinition),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type DescribeTaskSetsRequest = {
  readonly cluster: string;
  readonly service: string;
  readonly taskSets?: globalThis.ReadonlyArray<string>;
  readonly include?: globalThis.ReadonlyArray<TaskSetField>;
};

export const DescribeTaskSetsRequest = Schema.Struct({
  cluster: Schema.String,
  service: Schema.String,
  taskSets: Schema.optionalKey(Schema.Array(Schema.String)),
  include: Schema.optionalKey(Schema.Array(TaskSetField)),
});

export type DescribeTaskSetsResponse = {
  readonly taskSets?: globalThis.ReadonlyArray<TaskSet>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeTaskSetsResponse = Schema.Struct({
  taskSets: Schema.optionalKey(Schema.Array(TaskSet)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DescribeTasksRequest = {
  readonly cluster?: string;
  readonly tasks: globalThis.ReadonlyArray<string>;
  readonly include?: globalThis.ReadonlyArray<TaskField>;
};

export const DescribeTasksRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  tasks: Schema.Array(Schema.String),
  include: Schema.optionalKey(Schema.Array(TaskField)),
});

export type DescribeTasksResponse = {
  readonly tasks?: globalThis.ReadonlyArray<Task>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const DescribeTasksResponse = Schema.Struct({
  tasks: Schema.optionalKey(Schema.Array(Task)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type DisassociateGatewayFromClusterRequest = {
  readonly gateway: string;
  readonly cluster: string;
};

export const DisassociateGatewayFromClusterRequest = Schema.Struct({
  gateway: Schema.String,
  cluster: Schema.String,
});

export type DisassociateGatewayFromClusterResponse = {
  readonly gatewayArn?: string;
  readonly clusterArn?: string;
  readonly status?: GatewayClusterAssociationStatus;
};

export const DisassociateGatewayFromClusterResponse = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  clusterArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayClusterAssociationStatus),
});

export type DiscoverPollEndpointRequest = {
  readonly containerInstance?: string;
  readonly cluster?: string;
};

export const DiscoverPollEndpointRequest = Schema.Struct({
  containerInstance: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
});

export type DiscoverPollEndpointResponse = {
  readonly endpoint?: string;
  readonly telemetryEndpoint?: string;
  readonly serviceConnectEndpoint?: string;
};

export const DiscoverPollEndpointResponse = Schema.Struct({
  endpoint: Schema.optionalKey(Schema.String),
  telemetryEndpoint: Schema.optionalKey(Schema.String),
  serviceConnectEndpoint: Schema.optionalKey(Schema.String),
});

export type ExecuteCommandRequest = {
  readonly cluster?: string;
  readonly container?: string;
  readonly command: string;
  readonly interactive: boolean;
  readonly task: string;
};

export const ExecuteCommandRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  container: Schema.optionalKey(Schema.String),
  command: Schema.String,
  interactive: Schema.Boolean.annotate({ default: false }),
  task: Schema.String,
});

export type ExecuteCommandResponse = {
  readonly clusterArn?: string;
  readonly containerArn?: string;
  readonly containerName?: string;
  readonly interactive?: boolean;
  readonly session?: Session;
  readonly taskArn?: string;
};

export const ExecuteCommandResponse = Schema.Struct({
  clusterArn: Schema.optionalKey(Schema.String),
  containerArn: Schema.optionalKey(Schema.String),
  containerName: Schema.optionalKey(Schema.String),
  interactive: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  session: Schema.optionalKey(Session),
  taskArn: Schema.optionalKey(Schema.String),
});

export type TargetNotConnectedException = { readonly message?: string };

export const TargetNotConnectedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetTaskProtectionRequest = {
  readonly cluster: string;
  readonly tasks?: globalThis.ReadonlyArray<string>;
};

export const GetTaskProtectionRequest = Schema.Struct({
  cluster: Schema.String,
  tasks: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type GetTaskProtectionResponse = {
  readonly protectedTasks?: globalThis.ReadonlyArray<ProtectedTask>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const GetTaskProtectionResponse = Schema.Struct({
  protectedTasks: Schema.optionalKey(Schema.Array(ProtectedTask)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type ListAccountSettingsRequest = {
  readonly name?: SettingName;
  readonly value?: string;
  readonly principalArn?: string;
  readonly effectiveSettings?: boolean;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListAccountSettingsRequest = Schema.Struct({
  name: Schema.optionalKey(SettingName),
  value: Schema.optionalKey(Schema.String),
  principalArn: Schema.optionalKey(Schema.String),
  effectiveSettings: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListAccountSettingsResponse = {
  readonly settings?: globalThis.ReadonlyArray<Setting>;
  readonly nextToken?: string;
};

export const ListAccountSettingsResponse = Schema.Struct({
  settings: Schema.optionalKey(Schema.Array(Setting)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListAttributesRequest = {
  readonly cluster?: string;
  readonly targetType: TargetType;
  readonly attributeName?: string;
  readonly attributeValue?: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListAttributesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  targetType: TargetType,
  attributeName: Schema.optionalKey(Schema.String),
  attributeValue: Schema.optionalKey(Schema.String),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListAttributesResponse = {
  readonly attributes?: globalThis.ReadonlyArray<Attribute>;
  readonly nextToken?: string;
};

export const ListAttributesResponse = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Attribute)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListClustersRequest = {
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListClustersRequest = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListClustersResponse = {
  readonly clusterArns?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListClustersResponse = Schema.Struct({
  clusterArns: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListContainerInstancesRequest = {
  readonly cluster?: string;
  readonly filter?: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly status?: ContainerInstanceStatus;
};

export const ListContainerInstancesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  filter: Schema.optionalKey(Schema.String),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  status: Schema.optionalKey(ContainerInstanceStatus),
});

export type ListContainerInstancesResponse = {
  readonly containerInstanceArns?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListContainerInstancesResponse = Schema.Struct({
  containerInstanceArns: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDaemonDeploymentsRequest = {
  readonly daemonArn: string;
  readonly status?: globalThis.ReadonlyArray<DaemonDeploymentStatus>;
  readonly createdAt?: CreatedAt;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListDaemonDeploymentsRequest = Schema.Struct({
  daemonArn: Schema.String,
  status: Schema.optionalKey(Schema.Array(DaemonDeploymentStatus)),
  createdAt: Schema.optionalKey(CreatedAt),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDaemonDeploymentsResponse = {
  readonly nextToken?: string;
  readonly daemonDeployments?: globalThis.ReadonlyArray<DaemonDeploymentSummary>;
};

export const ListDaemonDeploymentsResponse = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  daemonDeployments: Schema.optionalKey(Schema.Array(DaemonDeploymentSummary)),
});

export type ListDaemonTaskDefinitionsRequest = {
  readonly familyPrefix?: string;
  readonly family?: string;
  readonly revision?: DaemonTaskDefinitionRevisionFilter;
  readonly status?: DaemonTaskDefinitionStatusFilter;
  readonly sort?: SortOrder;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListDaemonTaskDefinitionsRequest = Schema.Struct({
  familyPrefix: Schema.optionalKey(Schema.String),
  family: Schema.optionalKey(Schema.String),
  revision: Schema.optionalKey(DaemonTaskDefinitionRevisionFilter),
  status: Schema.optionalKey(DaemonTaskDefinitionStatusFilter),
  sort: Schema.optionalKey(SortOrder),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListDaemonTaskDefinitionsResponse = {
  readonly daemonTaskDefinitions?: globalThis.ReadonlyArray<DaemonTaskDefinitionSummary>;
  readonly nextToken?: string;
};

export const ListDaemonTaskDefinitionsResponse = Schema.Struct({
  daemonTaskDefinitions: Schema.optionalKey(
    Schema.Array(DaemonTaskDefinitionSummary),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDaemonsRequest = {
  readonly clusterArn?: string;
  readonly capacityProviderArns?: globalThis.ReadonlyArray<string>;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListDaemonsRequest = Schema.Struct({
  clusterArn: Schema.optionalKey(Schema.String),
  capacityProviderArns: Schema.optionalKey(Schema.Array(Schema.String)),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDaemonsResponse = {
  readonly daemonSummariesList?: globalThis.ReadonlyArray<DaemonSummary>;
  readonly nextToken?: string;
};

export const ListDaemonsResponse = Schema.Struct({
  daemonSummariesList: Schema.optionalKey(Schema.Array(DaemonSummary)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListGatewayClusterAssociationsRequest = {
  readonly gateway?: string;
  readonly cluster?: string;
  readonly status?: globalThis.ReadonlyArray<GatewayClusterAssociationStatus>;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListGatewayClusterAssociationsRequest = Schema.Struct({
  gateway: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Array(GatewayClusterAssociationStatus)
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListGatewayClusterAssociationsResponse = {
  readonly gatewayClusterAssociations?: globalThis.ReadonlyArray<GatewayClusterAssociationSummary>;
  readonly nextToken?: string;
};

export const ListGatewayClusterAssociationsResponse = Schema.Struct({
  gatewayClusterAssociations: Schema.optionalKey(
    Schema.Array(GatewayClusterAssociationSummary),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListGatewayRoutesRequest = {
  readonly gateway?: string;
  readonly cluster?: string;
  readonly service?: string;
  readonly serviceContainerPortName?: string;
  readonly status?: globalThis.ReadonlyArray<GatewayRouteStatus>;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListGatewayRoutesRequest = Schema.Struct({
  gateway: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
  service: Schema.optionalKey(Schema.String),
  serviceContainerPortName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Array(GatewayRouteStatus)
      .check(
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListGatewayRoutesResponse = {
  readonly gatewayRoutes?: globalThis.ReadonlyArray<GatewayRouteSummary>;
  readonly nextToken?: string;
};

export const ListGatewayRoutesResponse = Schema.Struct({
  gatewayRoutes: Schema.optionalKey(Schema.Array(GatewayRouteSummary)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListGatewaysRequest = {
  readonly names?: globalThis.ReadonlyArray<string>;
  readonly status?: globalThis.ReadonlyArray<GatewayStatus>;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListGatewaysRequest = Schema.Struct({
  names: Schema.optionalKey(Schema.Array(Schema.String)),
  status: Schema.optionalKey(
    Schema.Array(GatewayStatus)
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListGatewaysResponse = {
  readonly gateways?: globalThis.ReadonlyArray<GatewaySummary>;
  readonly nextToken?: string;
};

export const ListGatewaysResponse = Schema.Struct({
  gateways: Schema.optionalKey(Schema.Array(GatewaySummary)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListServiceDeploymentsRequest = {
  readonly service: string;
  readonly cluster?: string;
  readonly status?: globalThis.ReadonlyArray<ServiceDeploymentStatus>;
  readonly createdAt?: CreatedAt;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListServiceDeploymentsRequest = Schema.Struct({
  service: Schema.String,
  cluster: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Array(ServiceDeploymentStatus)),
  createdAt: Schema.optionalKey(CreatedAt),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListServiceDeploymentsResponse = {
  readonly serviceDeployments?: globalThis.ReadonlyArray<ServiceDeploymentBrief>;
  readonly nextToken?: string;
};

export const ListServiceDeploymentsResponse = Schema.Struct({
  serviceDeployments: Schema.optionalKey(Schema.Array(ServiceDeploymentBrief)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListServicesRequest = {
  readonly cluster?: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly launchType?: LaunchType;
  readonly schedulingStrategy?: SchedulingStrategy;
  readonly resourceManagementType?: ResourceManagementType;
};

export const ListServicesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  launchType: Schema.optionalKey(LaunchType),
  schedulingStrategy: Schema.optionalKey(SchedulingStrategy),
  resourceManagementType: Schema.optionalKey(ResourceManagementType),
});

export type ListServicesResponse = {
  readonly serviceArns?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListServicesResponse = Schema.Struct({
  serviceArns: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListServicesByNamespaceRequest = {
  readonly namespace: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListServicesByNamespaceRequest = Schema.Struct({
  namespace: Schema.String,
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListServicesByNamespaceResponse = {
  readonly serviceArns?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListServicesByNamespaceResponse = Schema.Struct({
  serviceArns: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceRequest = { readonly resourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
});

export type ListTagsForResourceResponse = {
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type ListTaskDefinitionFamiliesRequest = {
  readonly familyPrefix?: string;
  readonly status?: TaskDefinitionFamilyStatus;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListTaskDefinitionFamiliesRequest = Schema.Struct({
  familyPrefix: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(TaskDefinitionFamilyStatus),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListTaskDefinitionFamiliesResponse = {
  readonly families?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListTaskDefinitionFamiliesResponse = Schema.Struct({
  families: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListTaskDefinitionsRequest = {
  readonly familyPrefix?: string;
  readonly status?: TaskDefinitionStatus;
  readonly sort?: SortOrder;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListTaskDefinitionsRequest = Schema.Struct({
  familyPrefix: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(TaskDefinitionStatus),
  sort: Schema.optionalKey(SortOrder),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListTaskDefinitionsResponse = {
  readonly taskDefinitionArns?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListTaskDefinitionsResponse = Schema.Struct({
  taskDefinitionArns: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListTasksRequest = {
  readonly cluster?: string;
  readonly containerInstance?: string;
  readonly family?: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly startedBy?: string;
  readonly serviceName?: string;
  readonly desiredStatus?: DesiredStatus;
  readonly launchType?: LaunchType;
  readonly daemonName?: string;
};

export const ListTasksRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  containerInstance: Schema.optionalKey(Schema.String),
  family: Schema.optionalKey(Schema.String),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  startedBy: Schema.optionalKey(Schema.String),
  serviceName: Schema.optionalKey(Schema.String),
  desiredStatus: Schema.optionalKey(DesiredStatus),
  launchType: Schema.optionalKey(LaunchType),
  daemonName: Schema.optionalKey(Schema.String),
});

export type ListTasksResponse = {
  readonly taskArns?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListTasksResponse = Schema.Struct({
  taskArns: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type PutAccountSettingRequest = {
  readonly name: SettingName;
  readonly value: string;
  readonly principalArn?: string;
};

export const PutAccountSettingRequest = Schema.Struct({
  name: SettingName,
  value: Schema.String,
  principalArn: Schema.optionalKey(Schema.String),
});

export type PutAccountSettingResponse = { readonly setting?: Setting };

export const PutAccountSettingResponse = Schema.Struct({
  setting: Schema.optionalKey(Setting),
});

export type PutAccountSettingDefaultRequest = {
  readonly name: SettingName;
  readonly value: string;
};

export const PutAccountSettingDefaultRequest = Schema.Struct({
  name: SettingName,
  value: Schema.String,
});

export type PutAccountSettingDefaultResponse = { readonly setting?: Setting };

export const PutAccountSettingDefaultResponse = Schema.Struct({
  setting: Schema.optionalKey(Setting),
});

export type PutAttributesRequest = {
  readonly cluster?: string;
  readonly attributes: globalThis.ReadonlyArray<Attribute>;
};

export const PutAttributesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  attributes: Schema.Array(Attribute),
});

export type PutAttributesResponse = {
  readonly attributes?: globalThis.ReadonlyArray<Attribute>;
};

export const PutAttributesResponse = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Attribute)),
});

export type AttributeLimitExceededException = { readonly message?: string };

export const AttributeLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutClusterCapacityProvidersRequest = {
  readonly cluster: string;
  readonly capacityProviders: globalThis.ReadonlyArray<string>;
  readonly defaultCapacityProviderStrategy: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
};

export const PutClusterCapacityProvidersRequest = Schema.Struct({
  cluster: Schema.String,
  capacityProviders: Schema.Array(Schema.String),
  defaultCapacityProviderStrategy: Schema.Array(CapacityProviderStrategyItem),
});

export type PutClusterCapacityProvidersResponse = {
  readonly cluster?: Cluster;
};

export const PutClusterCapacityProvidersResponse = Schema.Struct({
  cluster: Schema.optionalKey(Cluster),
});

export type ResourceInUseException = { readonly message?: string };

export const ResourceInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RegisterContainerInstanceRequest = {
  readonly cluster?: string;
  readonly instanceIdentityDocument?: string;
  readonly instanceIdentityDocumentSignature?: string;
  readonly totalResources?: globalThis.ReadonlyArray<Resource>;
  readonly versionInfo?: VersionInfo;
  readonly containerInstanceArn?: string;
  readonly attributes?: globalThis.ReadonlyArray<Attribute>;
  readonly platformDevices?: globalThis.ReadonlyArray<PlatformDevice>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const RegisterContainerInstanceRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  instanceIdentityDocument: Schema.optionalKey(Schema.String),
  instanceIdentityDocumentSignature: Schema.optionalKey(Schema.String),
  totalResources: Schema.optionalKey(Schema.Array(Resource)),
  versionInfo: Schema.optionalKey(VersionInfo),
  containerInstanceArn: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Array(Attribute)),
  platformDevices: Schema.optionalKey(Schema.Array(PlatformDevice)),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type RegisterContainerInstanceResponse = {
  readonly containerInstance?: ContainerInstance;
};

export const RegisterContainerInstanceResponse = Schema.Struct({
  containerInstance: Schema.optionalKey(ContainerInstance),
});

export type RegisterDaemonTaskDefinitionRequest = {
  readonly family: string;
  readonly taskRoleArn?: string;
  readonly executionRoleArn?: string;
  readonly containerDefinitions: globalThis.ReadonlyArray<DaemonContainerDefinition>;
  readonly cpu?: string;
  readonly memory?: string;
  readonly volumes?: globalThis.ReadonlyArray<DaemonVolume>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly pidMode?: DaemonPidMode;
  readonly ipcMode?: DaemonIpcMode;
};

export const RegisterDaemonTaskDefinitionRequest = Schema.Struct({
  family: Schema.String,
  taskRoleArn: Schema.optionalKey(Schema.String),
  executionRoleArn: Schema.optionalKey(Schema.String),
  containerDefinitions: Schema.Array(DaemonContainerDefinition),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  volumes: Schema.optionalKey(Schema.Array(DaemonVolume)),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  pidMode: Schema.optionalKey(DaemonPidMode),
  ipcMode: Schema.optionalKey(DaemonIpcMode),
});

export type RegisterDaemonTaskDefinitionResponse = {
  readonly daemonTaskDefinitionArn?: string;
};

export const RegisterDaemonTaskDefinitionResponse = Schema.Struct({
  daemonTaskDefinitionArn: Schema.optionalKey(Schema.String),
});

export type RegisterTaskDefinitionRequest = {
  readonly family: string;
  readonly taskRoleArn?: string;
  readonly executionRoleArn?: string;
  readonly networkMode?: NetworkMode;
  readonly containerDefinitions: globalThis.ReadonlyArray<ContainerDefinition>;
  readonly volumes?: globalThis.ReadonlyArray<Volume>;
  readonly placementConstraints?: globalThis.ReadonlyArray<TaskDefinitionPlacementConstraint>;
  readonly requiresCompatibilities?: globalThis.ReadonlyArray<Compatibility>;
  readonly cpu?: string;
  readonly memory?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly pidMode?: PidMode;
  readonly ipcMode?: IpcMode;
  readonly proxyConfiguration?: ProxyConfiguration;
  readonly inferenceAccelerators?: globalThis.ReadonlyArray<InferenceAccelerator>;
  readonly ephemeralStorage?: EphemeralStorage;
  readonly runtimePlatform?: RuntimePlatform;
  readonly enableFaultInjection?: boolean;
};

export const RegisterTaskDefinitionRequest = Schema.Struct({
  family: Schema.String,
  taskRoleArn: Schema.optionalKey(Schema.String),
  executionRoleArn: Schema.optionalKey(Schema.String),
  networkMode: Schema.optionalKey(NetworkMode),
  containerDefinitions: Schema.Array(ContainerDefinition),
  volumes: Schema.optionalKey(Schema.Array(Volume)),
  placementConstraints: Schema.optionalKey(
    Schema.Array(TaskDefinitionPlacementConstraint),
  ),
  requiresCompatibilities: Schema.optionalKey(Schema.Array(Compatibility)),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  pidMode: Schema.optionalKey(PidMode),
  ipcMode: Schema.optionalKey(IpcMode),
  proxyConfiguration: Schema.optionalKey(ProxyConfiguration),
  inferenceAccelerators: Schema.optionalKey(Schema.Array(InferenceAccelerator)),
  ephemeralStorage: Schema.optionalKey(EphemeralStorage),
  runtimePlatform: Schema.optionalKey(RuntimePlatform),
  enableFaultInjection: Schema.optionalKey(Schema.Boolean),
});

export type RegisterTaskDefinitionResponse = {
  readonly taskDefinition?: TaskDefinition;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const RegisterTaskDefinitionResponse = Schema.Struct({
  taskDefinition: Schema.optionalKey(TaskDefinition),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type RunTaskRequest = {
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly cluster?: string;
  readonly count?: number;
  readonly enableECSManagedTags?: boolean;
  readonly enableExecuteCommand?: boolean;
  readonly group?: string;
  readonly launchType?: LaunchType;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly overrides?: TaskOverride;
  readonly placementConstraints?: globalThis.ReadonlyArray<PlacementConstraint>;
  readonly placementStrategy?: globalThis.ReadonlyArray<PlacementStrategy>;
  readonly platformVersion?: string;
  readonly propagateTags?: PropagateTags;
  readonly referenceId?: string;
  readonly startedBy?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly taskDefinition: string;
  readonly clientToken?: string;
  readonly volumeConfigurations?: globalThis.ReadonlyArray<TaskVolumeConfiguration>;
};

export const RunTaskRequest = Schema.Struct({
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  cluster: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  enableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  enableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  group: Schema.optionalKey(Schema.String),
  launchType: Schema.optionalKey(LaunchType),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  overrides: Schema.optionalKey(TaskOverride),
  placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
  placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
  platformVersion: Schema.optionalKey(Schema.String),
  propagateTags: Schema.optionalKey(PropagateTags),
  referenceId: Schema.optionalKey(Schema.String),
  startedBy: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  taskDefinition: Schema.String,
  clientToken: Schema.optionalKey(Schema.String),
  volumeConfigurations: Schema.optionalKey(
    Schema.Array(TaskVolumeConfiguration),
  ),
});

export type RunTaskResponse = {
  readonly tasks?: globalThis.ReadonlyArray<Task>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const RunTaskResponse = Schema.Struct({
  tasks: Schema.optionalKey(Schema.Array(Task)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type BlockedException = { readonly message?: string };

export const BlockedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ConflictException = {
  readonly resourceIds?: globalThis.ReadonlyArray<string>;
  readonly message?: string;
};

export const ConflictException = Schema.Struct({
  resourceIds: Schema.optionalKey(Schema.Array(Schema.String)),
  message: Schema.optionalKey(Schema.String),
});

export type StartTaskRequest = {
  readonly cluster?: string;
  readonly containerInstances: globalThis.ReadonlyArray<string>;
  readonly enableECSManagedTags?: boolean;
  readonly enableExecuteCommand?: boolean;
  readonly group?: string;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly overrides?: TaskOverride;
  readonly propagateTags?: PropagateTags;
  readonly referenceId?: string;
  readonly startedBy?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly taskDefinition: string;
  readonly volumeConfigurations?: globalThis.ReadonlyArray<TaskVolumeConfiguration>;
};

export const StartTaskRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  containerInstances: Schema.Array(Schema.String),
  enableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  enableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  group: Schema.optionalKey(Schema.String),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  overrides: Schema.optionalKey(TaskOverride),
  propagateTags: Schema.optionalKey(PropagateTags),
  referenceId: Schema.optionalKey(Schema.String),
  startedBy: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  taskDefinition: Schema.String,
  volumeConfigurations: Schema.optionalKey(
    Schema.Array(TaskVolumeConfiguration),
  ),
});

export type StartTaskResponse = {
  readonly tasks?: globalThis.ReadonlyArray<Task>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const StartTaskResponse = Schema.Struct({
  tasks: Schema.optionalKey(Schema.Array(Task)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type StopServiceDeploymentRequest = {
  readonly serviceDeploymentArn: string;
  readonly stopType?: StopServiceDeploymentStopType;
};

export const StopServiceDeploymentRequest = Schema.Struct({
  serviceDeploymentArn: Schema.String,
  stopType: Schema.optionalKey(StopServiceDeploymentStopType),
});

export type StopServiceDeploymentResponse = {
  readonly serviceDeploymentArn?: string;
};

export const StopServiceDeploymentResponse = Schema.Struct({
  serviceDeploymentArn: Schema.optionalKey(Schema.String),
});

export type StopTaskRequest = {
  readonly cluster?: string;
  readonly task: string;
  readonly reason?: string;
};

export const StopTaskRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  task: Schema.String,
  reason: Schema.optionalKey(Schema.String),
});

export type StopTaskResponse = { readonly task?: Task };

export const StopTaskResponse = Schema.Struct({
  task: Schema.optionalKey(Task),
});

export type SubmitAttachmentStateChangesRequest = {
  readonly cluster?: string;
  readonly attachments: globalThis.ReadonlyArray<AttachmentStateChange>;
};

export const SubmitAttachmentStateChangesRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  attachments: Schema.Array(AttachmentStateChange),
});

export type SubmitAttachmentStateChangesResponse = {
  readonly acknowledgment?: string;
};

export const SubmitAttachmentStateChangesResponse = Schema.Struct({
  acknowledgment: Schema.optionalKey(Schema.String),
});

export type SubmitContainerStateChangeRequest = {
  readonly cluster?: string;
  readonly task?: string;
  readonly containerName?: string;
  readonly runtimeId?: string;
  readonly status?: string;
  readonly exitCode?: number;
  readonly reason?: string;
  readonly networkBindings?: globalThis.ReadonlyArray<NetworkBinding>;
};

export const SubmitContainerStateChangeRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  task: Schema.optionalKey(Schema.String),
  containerName: Schema.optionalKey(Schema.String),
  runtimeId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  exitCode: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  reason: Schema.optionalKey(Schema.String),
  networkBindings: Schema.optionalKey(Schema.Array(NetworkBinding)),
});

export type SubmitContainerStateChangeResponse = {
  readonly acknowledgment?: string;
};

export const SubmitContainerStateChangeResponse = Schema.Struct({
  acknowledgment: Schema.optionalKey(Schema.String),
});

export type SubmitTaskStateChangeRequest = {
  readonly cluster?: string;
  readonly task?: string;
  readonly status?: string;
  readonly reason?: string;
  readonly containers?: globalThis.ReadonlyArray<ContainerStateChange>;
  readonly attachments?: globalThis.ReadonlyArray<AttachmentStateChange>;
  readonly managedAgents?: globalThis.ReadonlyArray<ManagedAgentStateChange>;
  readonly pullStartedAt?: number;
  readonly pullStoppedAt?: number;
  readonly executionStoppedAt?: number;
};

export const SubmitTaskStateChangeRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  task: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  containers: Schema.optionalKey(Schema.Array(ContainerStateChange)),
  attachments: Schema.optionalKey(Schema.Array(AttachmentStateChange)),
  managedAgents: Schema.optionalKey(Schema.Array(ManagedAgentStateChange)),
  pullStartedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  pullStoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  executionStoppedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type SubmitTaskStateChangeResponse = {
  readonly acknowledgment?: string;
};

export const SubmitTaskStateChangeResponse = Schema.Struct({
  acknowledgment: Schema.optionalKey(Schema.String),
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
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

export type UpdateCapacityProviderRequest = {
  readonly name: string;
  readonly cluster?: string;
  readonly autoScalingGroupProvider?: AutoScalingGroupProviderUpdate;
  readonly managedInstancesProvider?: UpdateManagedInstancesProviderConfiguration;
};

export const UpdateCapacityProviderRequest = Schema.Struct({
  name: Schema.String,
  cluster: Schema.optionalKey(Schema.String),
  autoScalingGroupProvider: Schema.optionalKey(AutoScalingGroupProviderUpdate),
  managedInstancesProvider: Schema.optionalKey(
    UpdateManagedInstancesProviderConfiguration,
  ),
});

export type UpdateCapacityProviderResponse = {
  readonly capacityProvider?: CapacityProvider;
};

export const UpdateCapacityProviderResponse = Schema.Struct({
  capacityProvider: Schema.optionalKey(CapacityProvider),
});

export type UpdateClusterRequest = {
  readonly cluster: string;
  readonly settings?: globalThis.ReadonlyArray<ClusterSetting>;
  readonly configuration?: ClusterConfiguration;
  readonly serviceConnectDefaults?: ClusterServiceConnectDefaultsRequest;
};

export const UpdateClusterRequest = Schema.Struct({
  cluster: Schema.String,
  settings: Schema.optionalKey(Schema.Array(ClusterSetting)),
  configuration: Schema.optionalKey(ClusterConfiguration),
  serviceConnectDefaults: Schema.optionalKey(
    ClusterServiceConnectDefaultsRequest,
  ),
});

export type UpdateClusterResponse = { readonly cluster?: Cluster };

export const UpdateClusterResponse = Schema.Struct({
  cluster: Schema.optionalKey(Cluster),
});

export type UpdateClusterSettingsRequest = {
  readonly cluster: string;
  readonly settings: globalThis.ReadonlyArray<ClusterSetting>;
};

export const UpdateClusterSettingsRequest = Schema.Struct({
  cluster: Schema.String,
  settings: Schema.Array(ClusterSetting),
});

export type UpdateClusterSettingsResponse = { readonly cluster?: Cluster };

export const UpdateClusterSettingsResponse = Schema.Struct({
  cluster: Schema.optionalKey(Cluster),
});

export type UpdateContainerAgentRequest = {
  readonly cluster?: string;
  readonly containerInstance: string;
};

export const UpdateContainerAgentRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  containerInstance: Schema.String,
});

export type UpdateContainerAgentResponse = {
  readonly containerInstance?: ContainerInstance;
};

export const UpdateContainerAgentResponse = Schema.Struct({
  containerInstance: Schema.optionalKey(ContainerInstance),
});

export type MissingVersionException = { readonly message?: string };

export const MissingVersionException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoUpdateAvailableException = { readonly message?: string };

export const NoUpdateAvailableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateContainerInstancesStateRequest = {
  readonly cluster?: string;
  readonly containerInstances: globalThis.ReadonlyArray<string>;
  readonly status: ContainerInstanceStatus;
};

export const UpdateContainerInstancesStateRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  containerInstances: Schema.Array(Schema.String),
  status: ContainerInstanceStatus,
});

export type UpdateContainerInstancesStateResponse = {
  readonly containerInstances?: globalThis.ReadonlyArray<ContainerInstance>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const UpdateContainerInstancesStateResponse = Schema.Struct({
  containerInstances: Schema.optionalKey(Schema.Array(ContainerInstance)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type UpdateDaemonRequest = {
  readonly daemonArn: string;
  readonly daemonTaskDefinitionArn: string;
  readonly capacityProviderArns: globalThis.ReadonlyArray<string>;
  readonly deploymentConfiguration?: DaemonDeploymentConfiguration;
  readonly propagateTags?: DaemonPropagateTags;
  readonly enableECSManagedTags?: boolean;
  readonly enableExecuteCommand?: boolean;
  readonly critical?: boolean;
};

export const UpdateDaemonRequest = Schema.Struct({
  daemonArn: Schema.String,
  daemonTaskDefinitionArn: Schema.String,
  capacityProviderArns: Schema.Array(Schema.String),
  deploymentConfiguration: Schema.optionalKey(DaemonDeploymentConfiguration),
  propagateTags: Schema.optionalKey(DaemonPropagateTags),
  enableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  enableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  critical: Schema.optionalKey(Schema.Boolean),
});

export type UpdateDaemonResponse = {
  readonly daemonArn?: string;
  readonly status?: DaemonStatus;
  readonly createdAt?: number;
  readonly updatedAt?: number;
  readonly deploymentArn?: string;
};

export const UpdateDaemonResponse = Schema.Struct({
  daemonArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DaemonStatus),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deploymentArn: Schema.optionalKey(Schema.String),
});

export type UpdateExpressGatewayServiceRequest = {
  readonly serviceArn: string;
  readonly executionRoleArn?: string;
  readonly healthCheckPath?: string;
  readonly primaryContainer?: ExpressGatewayContainer;
  readonly taskRoleArn?: string;
  readonly networkConfiguration?: ExpressGatewayServiceNetworkConfiguration;
  readonly cpu?: string;
  readonly memory?: string;
  readonly cpuArchitecture?: ExpressCpuArchitecture;
  readonly scalingTarget?: ExpressGatewayScalingTarget;
  readonly taskDefinitionArn?: string;
};

export const UpdateExpressGatewayServiceRequest = Schema.Struct({
  serviceArn: Schema.String,
  executionRoleArn: Schema.optionalKey(Schema.String),
  healthCheckPath: Schema.optionalKey(Schema.String),
  primaryContainer: Schema.optionalKey(ExpressGatewayContainer),
  taskRoleArn: Schema.optionalKey(Schema.String),
  networkConfiguration: Schema.optionalKey(
    ExpressGatewayServiceNetworkConfiguration,
  ),
  cpu: Schema.optionalKey(Schema.String),
  memory: Schema.optionalKey(Schema.String),
  cpuArchitecture: Schema.optionalKey(ExpressCpuArchitecture),
  scalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
  taskDefinitionArn: Schema.optionalKey(Schema.String),
});

export type UpdateExpressGatewayServiceResponse = {
  readonly service?: UpdatedExpressGatewayService;
};

export const UpdateExpressGatewayServiceResponse = Schema.Struct({
  service: Schema.optionalKey(UpdatedExpressGatewayService),
});

export type UpdateGatewayRequest = {
  readonly gateway: string;
  readonly infrastructureRoleArn?: string;
  readonly deletionProtection?: boolean;
  readonly configuration?: UpdateGatewayConfiguration;
  readonly propagateTags?: PropagateGatewayTags;
};

export const UpdateGatewayRequest = Schema.Struct({
  gateway: Schema.String,
  infrastructureRoleArn: Schema.optionalKey(Schema.String),
  deletionProtection: Schema.optionalKey(Schema.Boolean),
  configuration: Schema.optionalKey(UpdateGatewayConfiguration),
  propagateTags: Schema.optionalKey(PropagateGatewayTags),
});

export type UpdateGatewayResponse = {
  readonly gatewayArn?: string;
  readonly name?: string;
  readonly status?: GatewayStatus;
};

export const UpdateGatewayResponse = Schema.Struct({
  gatewayArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(GatewayStatus),
});

export type UpdateServiceRequest = {
  readonly cluster?: string;
  readonly service: string;
  readonly desiredCount?: number;
  readonly taskDefinition?: string;
  readonly capacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly availabilityZoneRebalancing?: AvailabilityZoneRebalancing;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly placementConstraints?: globalThis.ReadonlyArray<PlacementConstraint>;
  readonly placementStrategy?: globalThis.ReadonlyArray<PlacementStrategy>;
  readonly platformVersion?: string;
  readonly forceNewDeployment?: boolean;
  readonly healthCheckGracePeriodSeconds?: number;
  readonly deploymentController?: DeploymentController;
  readonly enableExecuteCommand?: boolean;
  readonly enableECSManagedTags?: boolean;
  readonly loadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly propagateTags?: PropagateTags;
  readonly serviceRegistries?: globalThis.ReadonlyArray<ServiceRegistry>;
  readonly serviceConnectConfiguration?: ServiceConnectConfiguration;
  readonly volumeConfigurations?: globalThis.ReadonlyArray<ServiceVolumeConfiguration>;
  readonly vpcLatticeConfigurations?: globalThis.ReadonlyArray<VpcLatticeConfiguration>;
  readonly gatewayConnectors?: globalThis.ReadonlyArray<GatewayConnector>;
  readonly monitoring?: MonitoringConfiguration;
};

export const UpdateServiceRequest = Schema.Struct({
  cluster: Schema.optionalKey(Schema.String),
  service: Schema.String,
  desiredCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  taskDefinition: Schema.optionalKey(Schema.String),
  capacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
  availabilityZoneRebalancing: Schema.optionalKey(AvailabilityZoneRebalancing),
  networkConfiguration: Schema.optionalKey(NetworkConfiguration),
  placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
  placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
  platformVersion: Schema.optionalKey(Schema.String),
  forceNewDeployment: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  healthCheckGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  deploymentController: Schema.optionalKey(DeploymentController),
  enableExecuteCommand: Schema.optionalKey(Schema.Boolean),
  enableECSManagedTags: Schema.optionalKey(Schema.Boolean),
  loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  propagateTags: Schema.optionalKey(PropagateTags),
  serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
  serviceConnectConfiguration: Schema.optionalKey(ServiceConnectConfiguration),
  volumeConfigurations: Schema.optionalKey(
    Schema.Array(ServiceVolumeConfiguration),
  ),
  vpcLatticeConfigurations: Schema.optionalKey(
    Schema.Array(VpcLatticeConfiguration),
  ),
  gatewayConnectors: Schema.optionalKey(
    Schema.Array(GatewayConnector).check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  ),
  monitoring: Schema.optionalKey(MonitoringConfiguration),
});

export type UpdateServiceResponse = { readonly service?: Service };

export const UpdateServiceResponse = Schema.Struct({
  service: Schema.optionalKey(Service),
});

export type UpdateServicePrimaryTaskSetRequest = {
  readonly cluster: string;
  readonly service: string;
  readonly primaryTaskSet: string;
};

export const UpdateServicePrimaryTaskSetRequest = Schema.Struct({
  cluster: Schema.String,
  service: Schema.String,
  primaryTaskSet: Schema.String,
});

export type UpdateServicePrimaryTaskSetResponse = {
  readonly taskSet?: TaskSet;
};

export const UpdateServicePrimaryTaskSetResponse = Schema.Struct({
  taskSet: Schema.optionalKey(TaskSet),
});

export type UpdateTaskProtectionRequest = {
  readonly cluster: string;
  readonly tasks: globalThis.ReadonlyArray<string>;
  readonly protectionEnabled: boolean;
  readonly expiresInMinutes?: number;
};

export const UpdateTaskProtectionRequest = Schema.Struct({
  cluster: Schema.String,
  tasks: Schema.Array(Schema.String),
  protectionEnabled: Schema.Boolean.annotate({ default: false }),
  expiresInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type UpdateTaskProtectionResponse = {
  readonly protectedTasks?: globalThis.ReadonlyArray<ProtectedTask>;
  readonly failures?: globalThis.ReadonlyArray<Failure>;
};

export const UpdateTaskProtectionResponse = Schema.Struct({
  protectedTasks: Schema.optionalKey(Schema.Array(ProtectedTask)),
  failures: Schema.optionalKey(Schema.Array(Failure)),
});

export type UpdateTaskSetRequest = {
  readonly cluster: string;
  readonly service: string;
  readonly taskSet: string;
  readonly scale: Scale;
};

export const UpdateTaskSetRequest = Schema.Struct({
  cluster: Schema.String,
  service: Schema.String,
  taskSet: Schema.String,
  scale: Scale,
});

export type UpdateTaskSetResponse = { readonly taskSet?: TaskSet };

export const UpdateTaskSetResponse = Schema.Struct({
  taskSet: Schema.optionalKey(TaskSet),
});

export const ecsService: AwsServiceDefinition = {
  service: "com.amazonaws.ecs#AmazonEC2ContainerServiceV20141113",
  version: "2014-11-13",
  protocol: "awsJson1_1",
  signingName: "ecs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const ecsErrors = {
  ClientException: {
    name: "ClientException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ClientException,
  },
  ClusterNotFoundException: {
    name: "ClusterNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ClusterNotFoundException,
  },
  GatewayNotFoundException: {
    name: "GatewayNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GatewayNotFoundException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  UnsupportedFeatureException: {
    name: "UnsupportedFeatureException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedFeatureException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedException,
  },
  ServerException: {
    name: "ServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServerException,
  },
  ServiceDeploymentNotFoundException: {
    name: "ServiceDeploymentNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceDeploymentNotFoundException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  UpdateInProgressException: {
    name: "UpdateInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UpdateInProgressException,
  },
  NamespaceNotFoundException: {
    name: "NamespaceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NamespaceNotFoundException,
  },
  PlatformUnknownException: {
    name: "PlatformUnknownException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PlatformUnknownException,
  },
  PlatformTaskDefinitionIncompatibilityException: {
    name: "PlatformTaskDefinitionIncompatibilityException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PlatformTaskDefinitionIncompatibilityException,
  },
  ServiceNotActiveException: {
    name: "ServiceNotActiveException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceNotActiveException,
  },
  ServiceNotFoundException: {
    name: "ServiceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceNotFoundException,
  },
  TargetNotFoundException: {
    name: "TargetNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TargetNotFoundException,
  },
  ClusterContainsCapacityProviderException: {
    name: "ClusterContainsCapacityProviderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ClusterContainsCapacityProviderException,
  },
  ClusterContainsContainerInstancesException: {
    name: "ClusterContainsContainerInstancesException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ClusterContainsContainerInstancesException,
  },
  ClusterContainsServicesException: {
    name: "ClusterContainsServicesException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ClusterContainsServicesException,
  },
  ClusterContainsTasksException: {
    name: "ClusterContainsTasksException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ClusterContainsTasksException,
  },
  DaemonNotActiveException: {
    name: "DaemonNotActiveException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DaemonNotActiveException,
  },
  DaemonNotFoundException: {
    name: "DaemonNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DaemonNotFoundException,
  },
  TaskSetNotFoundException: {
    name: "TaskSetNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TaskSetNotFoundException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  TargetNotConnectedException: {
    name: "TargetNotConnectedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TargetNotConnectedException,
  },
  AttributeLimitExceededException: {
    name: "AttributeLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AttributeLimitExceededException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceInUseException,
  },
  BlockedException: {
    name: "BlockedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BlockedException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConflictException,
  },
  MissingVersionException: {
    name: "MissingVersionException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingVersionException,
  },
  NoUpdateAvailableException: {
    name: "NoUpdateAvailableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoUpdateAvailableException,
  },
};

const associateGatewayWithClusterOperation = {
  name: "AssociateGatewayWithCluster",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.AssociateGatewayWithCluster",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateGatewayWithClusterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateGatewayWithClusterRequest,
  output: AssociateGatewayWithClusterResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.GatewayNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const continueServiceDeploymentOperation = {
  name: "ContinueServiceDeployment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.ContinueServiceDeployment",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ContinueServiceDeploymentRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ContinueServiceDeploymentRequest,
  output: ContinueServiceDeploymentResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceDeploymentNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const createCapacityProviderOperation = {
  name: "CreateCapacityProvider",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateCapacityProvider",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateCapacityProviderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateCapacityProviderRequest,
  output: CreateCapacityProviderResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.LimitExceededException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.UpdateInProgressException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const createClusterOperation = {
  name: "CreateCluster",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateCluster",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateClusterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateClusterRequest,
  output: CreateClusterResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.NamespaceNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const createDaemonOperation = {
  name: "CreateDaemon",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateDaemon",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDaemonRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDaemonRequest,
  output: CreateDaemonResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.PlatformUnknownException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const createExpressGatewayServiceOperation = {
  name: "CreateExpressGatewayService",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.CreateExpressGatewayService",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateExpressGatewayServiceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateExpressGatewayServiceRequest,
  output: CreateExpressGatewayServiceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.PlatformTaskDefinitionIncompatibilityException,
    ecsErrors.PlatformUnknownException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const createGatewayOperation = {
  name: "CreateGateway",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateGateway",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["clientToken"],
  pagination: {},
  requestFields: {
    payload: CreateGatewayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateGatewayRequest,
  output: CreateGatewayResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const createServiceOperation = {
  name: "CreateService",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateService",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateServiceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateServiceRequest,
  output: CreateServiceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.NamespaceNotFoundException,
    ecsErrors.PlatformTaskDefinitionIncompatibilityException,
    ecsErrors.PlatformUnknownException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const createTaskSetOperation = {
  name: "CreateTaskSet",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateTaskSet",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTaskSetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateTaskSetRequest,
  output: CreateTaskSetResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.LimitExceededException,
    ecsErrors.NamespaceNotFoundException,
    ecsErrors.PlatformTaskDefinitionIncompatibilityException,
    ecsErrors.PlatformUnknownException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteAccountSettingOperation = {
  name: "DeleteAccountSetting",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteAccountSetting",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAccountSettingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAccountSettingRequest,
  output: DeleteAccountSettingResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteAttributesOperation = {
  name: "DeleteAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAttributesRequest,
  output: DeleteAttributesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.TargetNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteCapacityProviderOperation = {
  name: "DeleteCapacityProvider",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteCapacityProvider",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteCapacityProviderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteCapacityProviderRequest,
  output: DeleteCapacityProviderResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.UpdateInProgressException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteClusterOperation = {
  name: "DeleteCluster",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteCluster",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteClusterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteClusterRequest,
  output: DeleteClusterResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterContainsCapacityProviderException,
    ecsErrors.ClusterContainsContainerInstancesException,
    ecsErrors.ClusterContainsServicesException,
    ecsErrors.ClusterContainsTasksException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UpdateInProgressException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteDaemonOperation = {
  name: "DeleteDaemon",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteDaemon",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDaemonRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDaemonRequest,
  output: DeleteDaemonResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.DaemonNotActiveException,
    ecsErrors.DaemonNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteDaemonTaskDefinitionOperation = {
  name: "DeleteDaemonTaskDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DeleteDaemonTaskDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDaemonTaskDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDaemonTaskDefinitionRequest,
  output: DeleteDaemonTaskDefinitionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteExpressGatewayServiceOperation = {
  name: "DeleteExpressGatewayService",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DeleteExpressGatewayService",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteExpressGatewayServiceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteExpressGatewayServiceRequest,
  output: DeleteExpressGatewayServiceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteGatewayOperation = {
  name: "DeleteGateway",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteGateway",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteGatewayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteGatewayRequest,
  output: DeleteGatewayResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.GatewayNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteServiceOperation = {
  name: "DeleteService",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteService",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteServiceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteServiceRequest,
  output: DeleteServiceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteTaskDefinitionsOperation = {
  name: "DeleteTaskDefinitions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteTaskDefinitions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteTaskDefinitionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteTaskDefinitionsRequest,
  output: DeleteTaskDefinitionsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deleteTaskSetOperation = {
  name: "DeleteTaskSet",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteTaskSet",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteTaskSetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteTaskSetRequest,
  output: DeleteTaskSetResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.LimitExceededException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.TaskSetNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deregisterContainerInstanceOperation = {
  name: "DeregisterContainerInstance",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DeregisterContainerInstance",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterContainerInstanceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterContainerInstanceRequest,
  output: DeregisterContainerInstanceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const deregisterTaskDefinitionOperation = {
  name: "DeregisterTaskDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DeregisterTaskDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterTaskDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterTaskDefinitionRequest,
  output: DeregisterTaskDefinitionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeCapacityProvidersOperation = {
  name: "DescribeCapacityProviders",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeCapacityProvidersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeCapacityProvidersRequest,
  output: DescribeCapacityProvidersResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeClustersOperation = {
  name: "DescribeClusters",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeClusters",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeClustersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeClustersRequest,
  output: DescribeClustersResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeContainerInstancesOperation = {
  name: "DescribeContainerInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeContainerInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeContainerInstancesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeContainerInstancesRequest,
  output: DescribeContainerInstancesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeDaemonOperation = {
  name: "DescribeDaemon",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeDaemon",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDaemonRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDaemonRequest,
  output: DescribeDaemonResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.DaemonNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeDaemonDeploymentsOperation = {
  name: "DescribeDaemonDeployments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeDaemonDeployments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDaemonDeploymentsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDaemonDeploymentsRequest,
  output: DescribeDaemonDeploymentsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeDaemonRevisionsOperation = {
  name: "DescribeDaemonRevisions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeDaemonRevisions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDaemonRevisionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDaemonRevisionsRequest,
  output: DescribeDaemonRevisionsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeDaemonTaskDefinitionOperation = {
  name: "DescribeDaemonTaskDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeDaemonTaskDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDaemonTaskDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDaemonTaskDefinitionRequest,
  output: DescribeDaemonTaskDefinitionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeExpressGatewayServiceOperation = {
  name: "DescribeExpressGatewayService",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeExpressGatewayService",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeExpressGatewayServiceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeExpressGatewayServiceRequest,
  output: DescribeExpressGatewayServiceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ResourceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeGatewayOperation = {
  name: "DescribeGateway",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeGateway",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGatewayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeGatewayRequest,
  output: DescribeGatewayResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.GatewayNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeGatewayResourcesOperation = {
  name: "DescribeGatewayResources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeGatewayResources",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGatewayResourcesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeGatewayResourcesRequest,
  output: DescribeGatewayResourcesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.GatewayNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeGatewayRouteOperation = {
  name: "DescribeGatewayRoute",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeGatewayRoute",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGatewayRouteRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeGatewayRouteRequest,
  output: DescribeGatewayRouteResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ResourceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeServiceDeploymentsOperation = {
  name: "DescribeServiceDeployments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeServiceDeployments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeServiceDeploymentsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeServiceDeploymentsRequest,
  output: DescribeServiceDeploymentsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeServiceRevisionsOperation = {
  name: "DescribeServiceRevisions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DescribeServiceRevisions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeServiceRevisionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeServiceRevisionsRequest,
  output: DescribeServiceRevisionsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeServicesOperation = {
  name: "DescribeServices",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeServices",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeServicesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeServicesRequest,
  output: DescribeServicesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeTaskDefinitionOperation = {
  name: "DescribeTaskDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeTaskDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTaskDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTaskDefinitionRequest,
  output: DescribeTaskDefinitionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeTaskSetsOperation = {
  name: "DescribeTaskSets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeTaskSets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTaskSetsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTaskSetsRequest,
  output: DescribeTaskSetsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const describeTasksOperation = {
  name: "DescribeTasks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeTasks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTasksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTasksRequest,
  output: DescribeTasksResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const disassociateGatewayFromClusterOperation = {
  name: "DisassociateGatewayFromCluster",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.DisassociateGatewayFromCluster",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateGatewayFromClusterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateGatewayFromClusterRequest,
  output: DisassociateGatewayFromClusterResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.GatewayNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ResourceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const discoverPollEndpointOperation = {
  name: "DiscoverPollEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DiscoverPollEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DiscoverPollEndpointRequest,
  output: DiscoverPollEndpointResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const executeCommandOperation = {
  name: "ExecuteCommand",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ExecuteCommand",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ExecuteCommandRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ExecuteCommandRequest,
  output: ExecuteCommandResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.TargetNotConnectedException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const getTaskProtectionOperation = {
  name: "GetTaskProtection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.GetTaskProtection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetTaskProtectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetTaskProtectionRequest,
  output: GetTaskProtectionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ResourceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listAccountSettingsOperation = {
  name: "ListAccountSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListAccountSettings",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "settings",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListAccountSettingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAccountSettingsRequest,
  output: ListAccountSettingsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listAttributesOperation = {
  name: "ListAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "attributes",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAttributesRequest,
  output: ListAttributesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listClustersOperation = {
  name: "ListClusters",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListClusters",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "clusterArns",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListClustersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListClustersRequest,
  output: ListClustersResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listContainerInstancesOperation = {
  name: "ListContainerInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListContainerInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "containerInstanceArns",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListContainerInstancesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListContainerInstancesRequest,
  output: ListContainerInstancesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listDaemonDeploymentsOperation = {
  name: "ListDaemonDeployments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListDaemonDeployments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListDaemonDeploymentsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDaemonDeploymentsRequest,
  output: ListDaemonDeploymentsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listDaemonTaskDefinitionsOperation = {
  name: "ListDaemonTaskDefinitions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.ListDaemonTaskDefinitions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListDaemonTaskDefinitionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDaemonTaskDefinitionsRequest,
  output: ListDaemonTaskDefinitionsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listDaemonsOperation = {
  name: "ListDaemons",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListDaemons",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListDaemonsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDaemonsRequest,
  output: ListDaemonsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listGatewayClusterAssociationsOperation = {
  name: "ListGatewayClusterAssociations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.ListGatewayClusterAssociations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    pageSize: "maxResults",
    items: "gatewayClusterAssociations",
  },
  requestFields: {
    payload: ListGatewayClusterAssociationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGatewayClusterAssociationsRequest,
  output: ListGatewayClusterAssociationsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listGatewayRoutesOperation = {
  name: "ListGatewayRoutes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListGatewayRoutes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    pageSize: "maxResults",
    items: "gatewayRoutes",
  },
  requestFields: {
    payload: ListGatewayRoutesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGatewayRoutesRequest,
  output: ListGatewayRoutesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.GatewayNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listGatewaysOperation = {
  name: "ListGateways",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListGateways",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    pageSize: "maxResults",
    items: "gateways",
  },
  requestFields: {
    payload: ListGatewaysRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGatewaysRequest,
  output: ListGatewaysResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listServiceDeploymentsOperation = {
  name: "ListServiceDeployments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListServiceDeployments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListServiceDeploymentsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListServiceDeploymentsRequest,
  output: ListServiceDeploymentsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listServicesOperation = {
  name: "ListServices",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListServices",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "serviceArns",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListServicesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListServicesRequest,
  output: ListServicesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listServicesByNamespaceOperation = {
  name: "ListServicesByNamespace",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.ListServicesByNamespace",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "serviceArns",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListServicesByNamespaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListServicesByNamespaceRequest,
  output: ListServicesByNamespaceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.NamespaceNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listTaskDefinitionFamiliesOperation = {
  name: "ListTaskDefinitionFamilies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "families",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListTaskDefinitionFamiliesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTaskDefinitionFamiliesRequest,
  output: ListTaskDefinitionFamiliesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listTaskDefinitionsOperation = {
  name: "ListTaskDefinitions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListTaskDefinitions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "taskDefinitionArns",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListTaskDefinitionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTaskDefinitionsRequest,
  output: ListTaskDefinitionsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const listTasksOperation = {
  name: "ListTasks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListTasks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "taskArns",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListTasksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTasksRequest,
  output: ListTasksResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const putAccountSettingOperation = {
  name: "PutAccountSetting",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.PutAccountSetting",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAccountSettingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutAccountSettingRequest,
  output: PutAccountSettingResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const putAccountSettingDefaultOperation = {
  name: "PutAccountSettingDefault",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAccountSettingDefaultRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutAccountSettingDefaultRequest,
  output: PutAccountSettingDefaultResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const putAttributesOperation = {
  name: "PutAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.PutAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutAttributesRequest,
  output: PutAttributesResponse,
  errors: [
    ecsErrors.AttributeLimitExceededException,
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.TargetNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const putClusterCapacityProvidersOperation = {
  name: "PutClusterCapacityProviders",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutClusterCapacityProvidersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutClusterCapacityProvidersRequest,
  output: PutClusterCapacityProvidersResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ResourceInUseException,
    ecsErrors.UpdateInProgressException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const registerContainerInstanceOperation = {
  name: "RegisterContainerInstance",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.RegisterContainerInstance",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterContainerInstanceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterContainerInstanceRequest,
  output: RegisterContainerInstanceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const registerDaemonTaskDefinitionOperation = {
  name: "RegisterDaemonTaskDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.RegisterDaemonTaskDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterDaemonTaskDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterDaemonTaskDefinitionRequest,
  output: RegisterDaemonTaskDefinitionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.LimitExceededException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const registerTaskDefinitionOperation = {
  name: "RegisterTaskDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.RegisterTaskDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterTaskDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterTaskDefinitionRequest,
  output: RegisterTaskDefinitionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.InvalidParameterException,
    ecsErrors.LimitExceededException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const runTaskOperation = {
  name: "RunTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.RunTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["clientToken"],
  pagination: {},
  requestFields: {
    payload: RunTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RunTaskRequest,
  output: RunTaskResponse,
  errors: [
    ecsErrors.BlockedException,
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.ConflictException,
    ecsErrors.InvalidParameterException,
    ecsErrors.PlatformTaskDefinitionIncompatibilityException,
    ecsErrors.PlatformUnknownException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const startTaskOperation = {
  name: "StartTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.StartTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartTaskRequest,
  output: StartTaskResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.NamespaceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const stopServiceDeploymentOperation = {
  name: "StopServiceDeployment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.StopServiceDeployment",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopServiceDeploymentRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopServiceDeploymentRequest,
  output: StopServiceDeploymentResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ConflictException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceDeploymentNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const stopTaskOperation = {
  name: "StopTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.StopTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopTaskRequest,
  output: StopTaskResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const submitAttachmentStateChangesOperation = {
  name: "SubmitAttachmentStateChanges",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SubmitAttachmentStateChangesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SubmitAttachmentStateChangesRequest,
  output: SubmitAttachmentStateChangesResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const submitContainerStateChangeOperation = {
  name: "SubmitContainerStateChange",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SubmitContainerStateChangeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SubmitContainerStateChangeRequest,
  output: SubmitContainerStateChangeResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const submitTaskStateChangeOperation = {
  name: "SubmitTaskStateChange",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SubmitTaskStateChangeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SubmitTaskStateChangeRequest,
  output: SubmitTaskStateChangeResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.LimitExceededException,
    ecsErrors.ResourceNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ResourceNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateCapacityProviderOperation = {
  name: "UpdateCapacityProvider",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateCapacityProviderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateCapacityProviderRequest,
  output: UpdateCapacityProviderResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateClusterOperation = {
  name: "UpdateCluster",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateCluster",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateClusterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateClusterRequest,
  output: UpdateClusterResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.NamespaceNotFoundException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateClusterSettingsOperation = {
  name: "UpdateClusterSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateClusterSettings",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateClusterSettingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateClusterSettingsRequest,
  output: UpdateClusterSettingsResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UpdateInProgressException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateContainerAgentOperation = {
  name: "UpdateContainerAgent",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateContainerAgent",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateContainerAgentRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateContainerAgentRequest,
  output: UpdateContainerAgentResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.MissingVersionException,
    ecsErrors.NoUpdateAvailableException,
    ecsErrors.UpdateInProgressException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateContainerInstancesStateOperation = {
  name: "UpdateContainerInstancesState",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateContainerInstancesStateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateContainerInstancesStateRequest,
  output: UpdateContainerInstancesStateResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateDaemonOperation = {
  name: "UpdateDaemon",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateDaemon",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateDaemonRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDaemonRequest,
  output: UpdateDaemonResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.DaemonNotActiveException,
    ecsErrors.DaemonNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.PlatformUnknownException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateExpressGatewayServiceOperation = {
  name: "UpdateExpressGatewayService",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.UpdateExpressGatewayService",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateExpressGatewayServiceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateExpressGatewayServiceRequest,
  output: UpdateExpressGatewayServiceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateGatewayOperation = {
  name: "UpdateGateway",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateGateway",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateGatewayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateGatewayRequest,
  output: UpdateGatewayResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.GatewayNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateServiceOperation = {
  name: "UpdateService",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateService",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateServiceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateServiceRequest,
  output: UpdateServiceResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.NamespaceNotFoundException,
    ecsErrors.PlatformTaskDefinitionIncompatibilityException,
    ecsErrors.PlatformUnknownException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateServicePrimaryTaskSetOperation = {
  name: "UpdateServicePrimaryTaskSet",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateServicePrimaryTaskSetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateServicePrimaryTaskSetRequest,
  output: UpdateServicePrimaryTaskSetResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.TaskSetNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateTaskProtectionOperation = {
  name: "UpdateTaskProtection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateTaskProtection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTaskProtectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateTaskProtectionRequest,
  output: UpdateTaskProtectionResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.ResourceNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

const updateTaskSetOperation = {
  name: "UpdateTaskSet",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateTaskSet",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTaskSetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateTaskSetRequest,
  output: UpdateTaskSetResponse,
  errors: [
    ecsErrors.ClientException,
    ecsErrors.ClusterNotFoundException,
    ecsErrors.InvalidParameterException,
    ecsErrors.LimitExceededException,
    ecsErrors.ServiceNotActiveException,
    ecsErrors.ServiceNotFoundException,
    ecsErrors.TaskSetNotFoundException,
    ecsErrors.UnsupportedFeatureException,
    ecsErrors.AccessDeniedException,
    ecsErrors.ServerException,
  ],
} as const;

/** The makeECSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeECSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ecsService);
  const bindOperationPages = aws.bindOperationPages(ecsService);
  return {
    /** Associates a gateway with an Amazon ECS cluster. After a cluster is associated with a gateway, services in that cluster can use the gateway for ingress. No changes take effect until you update a service in the cluster to use the gateway. A single cluster can be associated with up to 5 gateways. */
    associateGatewayWithCluster: bindOperation(
      associateGatewayWithClusterOperation,
    ),
    /** Continues or rolls back an Amazon ECS service deployment that is paused at a lifecycle hook. */
    continueServiceDeployment: bindOperation(
      continueServiceDeploymentOperation,
    ),
    /** Creates a capacity provider. Capacity providers are associated with a cluster and are used in capacity provider strategies to facilitate cluster auto scaling. You can create capacity providers for Amazon ECS Managed Instances and EC2 instances. Fargate has the predefined FARGATE and FARGATE_SPOT capacity providers. */
    createCapacityProvider: bindOperation(createCapacityProviderOperation),
    /** Creates a new Amazon ECS cluster. By default, your account receives a default cluster when you launch your first container instance. However, you can create your own cluster with a unique name. */
    createCluster: bindOperation(createClusterOperation),
    /** Creates a new daemon in the specified cluster and capacity providers. A daemon deploys cross-cutting software agents such as security monitoring, telemetry, and logging independently across your Amazon ECS infrastructure. */
    createDaemon: bindOperation(createDaemonOperation),
    /** Creates an Express service that simplifies deploying containerized web applications on Amazon ECS with managed Amazon Web Services infrastructure. This operation provisions and configures Application Load Balancers, target groups, security groups, and auto-scaling policies automatically. */
    createExpressGatewayService: bindOperation(
      createExpressGatewayServiceOperation,
    ),
    /** Creates a gateway. A gateway defines and dynamically manages ingress paths for your Amazon ECS services, handling traffic routing and infrastructure across multiple services while optimizing infrastructure usage. CreateGateway is a synchronous operation and the gateway is returned with a status of ACTIVE. The load balancers and other infrastructure that a gateway manages aren't created until a service in an associated cluster begins using the gateway. */
    createGateway: bindOperation(createGatewayOperation),
    /** Runs and maintains your desired number of tasks from a specified task definition. If the number of tasks running in a service drops below the desiredCount, Amazon ECS runs another copy of the task in the specified cluster. To update an existing service, use UpdateService. */
    createService: bindOperation(createServiceOperation),
    /** Create a task set in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide. */
    createTaskSet: bindOperation(createTaskSetOperation),
    /** Disables an account setting for a specified user, role, or the root user for an account. */
    deleteAccountSetting: bindOperation(deleteAccountSettingOperation),
    /** Deletes one or more custom attributes from an Amazon ECS resource. */
    deleteAttributes: bindOperation(deleteAttributesOperation),
    /** Deletes the specified capacity provider. */
    deleteCapacityProvider: bindOperation(deleteCapacityProviderOperation),
    /** Deletes the specified cluster. The cluster transitions to the INACTIVE state. Clusters with an INACTIVE status might remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on INACTIVE clusters persisting. */
    deleteCluster: bindOperation(deleteClusterOperation),
    /** Deletes the specified daemon. The daemon must be in an ACTIVE state to be deleted. Deleting a daemon stops all running daemon tasks on the associated container instances. Amazon ECS drains existing container instances and provisions new instances without the deleted daemon. Amazon ECS automatically launches replacement tasks for your Amazon ECS services. */
    deleteDaemon: bindOperation(deleteDaemonOperation),
    /** Deletes the specified daemon task definition. After a daemon task definition is deleted, no new daemons can be created using this definition. Existing daemons that reference the deleted daemon task definition continue to run. */
    deleteDaemonTaskDefinition: bindOperation(
      deleteDaemonTaskDefinitionOperation,
    ),
    /** Deletes an Express service and removes all associated Amazon Web Services resources. This operation stops service tasks, removes the Application Load Balancer, target groups, security groups, auto-scaling policies, and other managed infrastructure components. */
    deleteExpressGatewayService: bindOperation(
      deleteExpressGatewayServiceOperation,
    ),
    /** Deletes a gateway. Before you can delete a gateway, deletion protection must be disabled and the gateway must not have any cluster associations that are in the ACTIVE or DISASSOCIATING state. If associations exist, the operation fails; disassociate all clusters first. DeleteGateway is a synchronous operation. After you delete a gateway, subsequent requests for it return a GatewayNotFoundException. */
    deleteGateway: bindOperation(deleteGatewayOperation),
    /** Deletes a specified service within a cluster. You can delete a service if you have no running tasks in it and the desired task count is zero. If the service is actively maintaining tasks, you can't delete it, and you must update the service to a desired task count of zero. For more information, see UpdateService. */
    deleteService: bindOperation(deleteServiceOperation),
    /** Deletes one or more task definitions. */
    deleteTaskDefinitions: bindOperation(deleteTaskDefinitionsOperation),
    /** Deletes a specified task set within a service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide. */
    deleteTaskSet: bindOperation(deleteTaskSetOperation),
    /** Deregisters an Amazon ECS container instance from the specified cluster. This instance is no longer available to run tasks. */
    deregisterContainerInstance: bindOperation(
      deregisterContainerInstanceOperation,
    ),
    /** Deregisters the specified task definition by family and revision. Upon deregistration, the task definition is marked as INACTIVE. Existing tasks and services that reference an INACTIVE task definition continue to run without disruption. Existing services that reference an INACTIVE task definition can still scale up or down by modifying the service's desired count. If you want to delete a task definition revision, you must first deregister the task definition revision. */
    deregisterTaskDefinition: bindOperation(deregisterTaskDefinitionOperation),
    /** Describes one or more of your capacity providers. */
    describeCapacityProviders: bindOperation(
      describeCapacityProvidersOperation,
    ),
    /** Describes one or more of your clusters. */
    describeClusters: bindOperation(describeClustersOperation),
    /** Describes one or more container instances. Returns metadata about each container instance requested. */
    describeContainerInstances: bindOperation(
      describeContainerInstancesOperation,
    ),
    /** Describes the specified daemon. */
    describeDaemon: bindOperation(describeDaemonOperation),
    /** Describes one or more of your daemon deployments. */
    describeDaemonDeployments: bindOperation(
      describeDaemonDeploymentsOperation,
    ),
    /** Describes one or more of your daemon revisions. */
    describeDaemonRevisions: bindOperation(describeDaemonRevisionsOperation),
    /** Describes a daemon task definition. You can specify a family and revision to find information about a specific daemon task definition, or you can simply specify the family to find the latest ACTIVE revision in that family. */
    describeDaemonTaskDefinition: bindOperation(
      describeDaemonTaskDefinitionOperation,
    ),
    /** Retrieves detailed information about an Express service, including current status, configuration, managed infrastructure, and service revisions. */
    describeExpressGatewayService: bindOperation(
      describeExpressGatewayServiceOperation,
    ),
    /** Describes a gateway, including its configuration, status, and the type-specific infrastructure settings that it uses. */
    describeGateway: bindOperation(describeGatewayOperation),
    /** Returns the infrastructure that a gateway has created and manages, so that you can follow the traffic path from top-level shared resources, such as load balancers, to the service-specific resources represented as gateway routes. Responses include only the Amazon Resource Names (ARNs) of gateway-managed infrastructure. For the current state of a resource, describe it with the corresponding Amazon Web Services service (Elastic Load Balancing, Amazon EC2, or Amazon Web Services Certificate Manager). The results are paginated. */
    describeGatewayResources: bindOperation(describeGatewayResourcesOperation),
    /** Describes a gateway route, including its status, the service it routes traffic to, and the service-specific infrastructure, such as target groups and listener rules, that the gateway manages for it. */
    describeGatewayRoute: bindOperation(describeGatewayRouteOperation),
    /** Describes one or more of your service deployments. */
    describeServiceDeployments: bindOperation(
      describeServiceDeploymentsOperation,
    ),
    /** Describes one or more service revisions. */
    describeServiceRevisions: bindOperation(describeServiceRevisionsOperation),
    /** Describes the specified services running in your cluster. */
    describeServices: bindOperation(describeServicesOperation),
    /** Describes a task definition. You can specify a family and revision to find information about a specific task definition, or you can simply specify the family to find the latest ACTIVE revision in that family. */
    describeTaskDefinition: bindOperation(describeTaskDefinitionOperation),
    /** Describes the task sets in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
    describeTaskSets: bindOperation(describeTaskSetsOperation),
    /** Describes a specified task or tasks. */
    describeTasks: bindOperation(describeTasksOperation),
    /** Removes the association between a gateway and an Amazon ECS cluster. The association remains in the DISASSOCIATING state until you remove all of the gateway routes for the cluster by updating the associated services. You can use ListGatewayRoutes with a cluster filter to determine which routes are preventing disassociation. No infrastructure changes are made until the affected services are updated. */
    disassociateGatewayFromCluster: bindOperation(
      disassociateGatewayFromClusterOperation,
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    discoverPollEndpoint: bindOperation(discoverPollEndpointOperation),
    /** Runs a command remotely on a container within a task. */
    executeCommand: bindOperation(executeCommandOperation),
    /** Retrieves the protection status of tasks in an Amazon ECS service. */
    getTaskProtection: bindOperation(getTaskProtectionOperation),
    /** Lists the account settings for a specified principal. This call returns one page. Use listAccountSettingsPages to read subsequent pages. */
    listAccountSettings: bindOperation(listAccountSettingsOperation),
    /** Lists the attributes for Amazon ECS resources within a specified target type and cluster. When you specify a target type and cluster, ListAttributes returns a list of attribute objects, one for each attribute on each resource. You can filter the list of results to a single attribute name to only return results that have that name. You can also filter the results by attribute name and value. You can do this, for example, to see which container instances in a cluster are running a Linux AMI (ecs.os-type=linux). This call returns one page. Use listAttributesPages to read subsequent pages. */
    listAttributes: bindOperation(listAttributesOperation),
    /** Returns a list of existing clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperation),
    /** Returns a list of container instances in a specified cluster. You can filter the results of a ListContainerInstances operation with cluster query language statements inside the filter parameter. For more information, see Cluster Query Language in the Amazon Elastic Container Service Developer Guide. This call returns one page. Use listContainerInstancesPages to read subsequent pages. */
    listContainerInstances: bindOperation(listContainerInstancesOperation),
    /** Returns a list of daemon deployments for a specified daemon. You can filter the results by status or creation time. */
    listDaemonDeployments: bindOperation(listDaemonDeploymentsOperation),
    /** Returns a list of daemon task definitions that are registered to your account. You can filter the results by family name, status, or both to find daemon task definitions that match your criteria. */
    listDaemonTaskDefinitions: bindOperation(
      listDaemonTaskDefinitionsOperation,
    ),
    /** Returns a list of daemons. You can filter the results by cluster or capacity provider. */
    listDaemons: bindOperation(listDaemonsOperation),
    /** Returns a list of the associations between gateways and clusters. You can filter the results by gateway, cluster, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewayClusterAssociationsPages to read subsequent pages. */
    listGatewayClusterAssociations: bindOperation(
      listGatewayClusterAssociationsOperation,
    ),
    /** Returns a list of gateway routes. A gateway route represents the association between a service and a gateway and the service-specific infrastructure the gateway manages for it. You can filter the results by gateway, cluster, service, container port name, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewayRoutesPages to read subsequent pages. */
    listGatewayRoutes: bindOperation(listGatewayRoutesOperation),
    /** Returns a list of gateways in your account. You can filter the results by gateway name and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewaysPages to read subsequent pages. */
    listGateways: bindOperation(listGatewaysOperation),
    /** This operation lists all the service deployments that meet the specified filter criteria. */
    listServiceDeployments: bindOperation(listServiceDeploymentsOperation),
    /** Returns a list of services. You can filter the results by cluster, launch type, and scheduling strategy. This call returns one page. Use listServicesPages to read subsequent pages. */
    listServices: bindOperation(listServicesOperation),
    /** This operation lists all of the services that are associated with a Cloud Map namespace. This list might include services in different clusters. In contrast, ListServices can only list services in one cluster at a time. If you need to filter the list of services in a single cluster by various parameters, use ListServices. For more information, see Service Connect in the Amazon Elastic Container Service Developer Guide. This call returns one page. Use listServicesByNamespacePages to read subsequent pages. */
    listServicesByNamespace: bindOperation(listServicesByNamespaceOperation),
    /** List the tags for an Amazon ECS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Returns a list of task definition families that are registered to your account. This list includes task definition families that no longer have any ACTIVE task definition revisions. This call returns one page. Use listTaskDefinitionFamiliesPages to read subsequent pages. */
    listTaskDefinitionFamilies: bindOperation(
      listTaskDefinitionFamiliesOperation,
    ),
    /** Returns a list of task definitions that are registered to your account. You can filter the results by family name with the familyPrefix parameter or by status with the status parameter. This call returns one page. Use listTaskDefinitionsPages to read subsequent pages. */
    listTaskDefinitions: bindOperation(listTaskDefinitionsOperation),
    /** Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task. This call returns one page. Use listTasksPages to read subsequent pages. */
    listTasks: bindOperation(listTasksOperation),
    /** Modifies an account setting. Account settings are set on a per-Region basis. */
    putAccountSetting: bindOperation(putAccountSettingOperation),
    /** Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis. */
    putAccountSettingDefault: bindOperation(putAccountSettingDefaultOperation),
    /** Create or update an attribute on an Amazon ECS resource. If the attribute doesn't exist, it's created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use DeleteAttributes. For more information, see Attributes in the Amazon Elastic Container Service Developer Guide. */
    putAttributes: bindOperation(putAttributesOperation),
    /** Modifies the available capacity providers and the default capacity provider strategy for a cluster. */
    putClusterCapacityProviders: bindOperation(
      putClusterCapacityProvidersOperation,
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    registerContainerInstance: bindOperation(
      registerContainerInstanceOperation,
    ),
    /** Registers a new daemon task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information, see Daemon task definitions in the Amazon Elastic Container Service Developer Guide. */
    registerDaemonTaskDefinition: bindOperation(
      registerDaemonTaskDefinitionOperation,
    ),
    /** Registers a new task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information about task definition parameters and defaults, see Amazon ECS Task Definitions in the Amazon Elastic Container Service Developer Guide. */
    registerTaskDefinition: bindOperation(registerTaskDefinitionOperation),
    /** Starts a new task using the specified task definition. */
    runTask: bindOperation(runTaskOperation),
    /** Starts a new task from the specified task definition on the specified container instance or instances. */
    startTask: bindOperation(startTaskOperation),
    /** Stops an ongoing service deployment. */
    stopServiceDeployment: bindOperation(stopServiceDeploymentOperation),
    /** Stops a running task. Any tags associated with the task will be deleted. */
    stopTask: bindOperation(stopTaskOperation),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    submitAttachmentStateChanges: bindOperation(
      submitAttachmentStateChangesOperation,
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    submitContainerStateChange: bindOperation(
      submitContainerStateChangeOperation,
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    submitTaskStateChange: bindOperation(submitTaskStateChangeOperation),
    /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Modifies the parameters for a capacity provider. */
    updateCapacityProvider: bindOperation(updateCapacityProviderOperation),
    /** Updates the cluster. */
    updateCluster: bindOperation(updateClusterOperation),
    /** Modifies the settings to use for a cluster. */
    updateClusterSettings: bindOperation(updateClusterSettingsOperation),
    /** Updates the Amazon ECS container agent on a specified container instance. Updating the Amazon ECS container agent doesn't interrupt running tasks or services on the container instance. The process for updating the agent differs depending on whether your container instance was launched with the Amazon ECS-optimized AMI or another operating system. */
    updateContainerAgent: bindOperation(updateContainerAgentOperation),
    /** Modifies the status of an Amazon ECS container instance. */
    updateContainerInstancesState: bindOperation(
      updateContainerInstancesStateOperation,
    ),
    /** Updates the specified daemon. When you update a daemon, a new deployment is triggered that progressively rolls out the changes to the container instances associated with the daemon's capacity providers. For more information, see Daemon deployments in the Amazon Elastic Container Service Developer Guide. */
    updateDaemon: bindOperation(updateDaemonOperation),
    /** Updates an existing Express service configuration. Modifies container settings, resource allocation, auto-scaling configuration, and other service parameters without recreating the service. */
    updateExpressGatewayService: bindOperation(
      updateExpressGatewayServiceOperation,
    ),
    /** Modifies the configuration of a gateway. You can change only the properties that can be applied without interrupting traffic, and the configuration variant that you provide must match the gateway's type. UpdateGateway is an asynchronous operation: the changes are applied to each load balancer the gateway manages, and the gateway reports a status of UPDATE_IN_PROGRESS until the update completes. If Amazon ECS can't update one or more resources, it makes a best effort to update the rest and the gateway status changes to UPDATE_FAILED. Use DescribeGateway to inspect the gateway's statusReason and failures list, which gives the ARN of each load balancer that was not updated and the operation, error code, and message for each failure. */
    updateGateway: bindOperation(updateGatewayOperation),
    /** Modifies the parameters of a service. */
    updateService: bindOperation(updateServiceOperation),
    /** Modifies which task set in a service is the primary task set. Any parameters that are updated on the primary task set in a service will transition to the service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
    updateServicePrimaryTaskSet: bindOperation(
      updateServicePrimaryTaskSetOperation,
    ),
    /** Updates the protection status of a task. You can set protectionEnabled to true to protect your task from termination during scale-in events from Service Autoscaling or deployments. */
    updateTaskProtection: bindOperation(updateTaskProtectionOperation),
    /** Modifies a task set. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
    updateTaskSet: bindOperation(updateTaskSetOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountSettingsPages: bindOperationPages(listAccountSettingsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttributesPages: bindOperationPages(listAttributesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContainerInstancesPages: bindOperationPages(
      listContainerInstancesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGatewayClusterAssociationsPages: bindOperationPages(
      listGatewayClusterAssociationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGatewayRoutesPages: bindOperationPages(listGatewayRoutesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGatewaysPages: bindOperationPages(listGatewaysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServicesPages: bindOperationPages(listServicesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServicesByNamespacePages: bindOperationPages(
      listServicesByNamespaceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTaskDefinitionFamiliesPages: bindOperationPages(
      listTaskDefinitionFamiliesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTaskDefinitionsPages: bindOperationPages(listTaskDefinitionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTasksPages: bindOperationPages(listTasksOperation),
  };
});
