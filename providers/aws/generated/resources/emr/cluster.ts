// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const KeyValue = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KeyValue" });

const HadoopJarStepConfig = Schema.Struct({
  Args: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  MainClass: Schema.optionalKey(Schema.String),
  Jar: Schema.String,
  StepProperties: Schema.optionalKey(
    Schema.Array(KeyValue).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "HadoopJarStepConfig" });

const StepConfig = Schema.Struct({
  HadoopJarStep: HadoopJarStepConfig,
  ActionOnFailure: Schema.optionalKey(Schema.String),
  Name: Schema.String,
}).annotate({ identifier: "StepConfig" });

const ResourceInputItems = Schema.Array(StepConfig).check(Schema.isUnique());

const PlacementGroupConfig = Schema.Struct({
  InstanceRole: Schema.String,
  PlacementStrategy: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PlacementGroupConfig" });

const ResourceInputItems_1 = Schema.Array(PlacementGroupConfig).check(
  Schema.isUnique(),
);

const ScriptBootstrapActionConfig = Schema.Struct({
  Path: Schema.String,
  Args: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ScriptBootstrapActionConfig" });

const BootstrapActionConfig = Schema.Struct({
  ScriptBootstrapAction: ScriptBootstrapActionConfig,
  Name: Schema.String,
}).annotate({ identifier: "BootstrapActionConfig" });

const ResourceInputItems_2 = Schema.Array(BootstrapActionConfig).check(
  Schema.isUnique(),
);

const Configuration = Schema.Struct({
  ConfigurationProperties: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Json),
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ]),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<Configuration> => Configuration),
    ).check(Schema.isUnique()),
  ),
  Classification: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Configuration" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_3 = Schema.Array(Tag);

const ComputeLimits = Schema.Struct({
  MaximumOnDemandCapacityUnits: Schema.optionalKey(Schema.Int),
  MaximumCapacityUnits: Schema.Int,
  MaximumCoreCapacityUnits: Schema.optionalKey(Schema.Int),
  MinimumCapacityUnits: Schema.Int,
  UnitType: Schema.String,
}).annotate({ identifier: "ComputeLimits" });

const ManagedScalingPolicy = Schema.Struct({
  UtilizationPerformanceIndex: Schema.optionalKey(Schema.Int),
  ScalingStrategy: Schema.optionalKey(Schema.String),
  ComputeLimits: Schema.optionalKey(ComputeLimits),
}).annotate({ identifier: "ManagedScalingPolicy" });

const AutoTerminationPolicy = Schema.Struct({
  IdleTimeout: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AutoTerminationPolicy" });

const KerberosAttributes = Schema.Struct({
  KdcAdminPassword: Schema.String,
  Realm: Schema.String,
  ADDomainJoinPassword: Schema.optionalKey(Schema.String),
  ADDomainJoinUser: Schema.optionalKey(Schema.String),
  CrossRealmTrustPrincipalPassword: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KerberosAttributes" });

const ResourceInputItems_4 = Schema.Array(Schema.String).check(
  Schema.isUnique(),
);

const Application = Schema.Struct({
  AdditionalInfo: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Json),
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ]),
  ),
  Args: Schema.optionalKey(ResourceInputItems_4),
  Version: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Application" });

const SpotProvisioningSpecification = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(Schema.String),
  TimeoutDurationMinutes: Schema.Int,
  TimeoutAction: Schema.String,
  BlockDurationMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SpotProvisioningSpecification" });

const OnDemandCapacityReservationOptions = Schema.Struct({
  UsageStrategy: Schema.optionalKey(Schema.String),
  CapacityReservationResourceGroupArn: Schema.optionalKey(Schema.String),
  CapacityReservationPreference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OnDemandCapacityReservationOptions" });

const OnDemandProvisioningSpecification = Schema.Struct({
  CapacityReservationOptions: Schema.optionalKey(
    OnDemandCapacityReservationOptions,
  ),
  AllocationStrategy: Schema.String,
}).annotate({ identifier: "OnDemandProvisioningSpecification" });

const InstanceFleetProvisioningSpecifications = Schema.Struct({
  SpotSpecification: Schema.optionalKey(SpotProvisioningSpecification),
  OnDemandSpecification: Schema.optionalKey(OnDemandProvisioningSpecification),
}).annotate({ identifier: "InstanceFleetProvisioningSpecifications" });

const OnDemandResizingSpecification = Schema.Struct({
  CapacityReservationOptions: Schema.optionalKey(
    OnDemandCapacityReservationOptions,
  ),
  AllocationStrategy: Schema.optionalKey(Schema.String),
  TimeoutDurationMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "OnDemandResizingSpecification" });

const SpotResizingSpecification = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(Schema.String),
  TimeoutDurationMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SpotResizingSpecification" });

const InstanceFleetResizingSpecifications = Schema.Struct({
  OnDemandResizeSpecification: Schema.optionalKey(
    OnDemandResizingSpecification,
  ),
  SpotResizeSpecification: Schema.optionalKey(SpotResizingSpecification),
}).annotate({ identifier: "InstanceFleetResizingSpecifications" });

const VolumeSpecification = Schema.Struct({
  SizeInGB: Schema.Int,
  Throughput: Schema.optionalKey(Schema.Int),
  VolumeType: Schema.String,
  Iops: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VolumeSpecification" });

const EbsBlockDeviceConfig = Schema.Struct({
  VolumeSpecification: VolumeSpecification,
  VolumesPerInstance: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "EbsBlockDeviceConfig" });

const EbsConfiguration = Schema.Struct({
  EbsBlockDeviceConfigs: Schema.optionalKey(
    Schema.Array(EbsBlockDeviceConfig).check(Schema.isUnique()),
  ),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EbsConfiguration" });

const InstanceTypeConfig = Schema.Struct({
  BidPrice: Schema.optionalKey(Schema.String),
  WeightedCapacity: Schema.optionalKey(Schema.Int),
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  Priority: Schema.optionalKey(Schema.Finite),
  BidPriceAsPercentageOfOnDemandPrice: Schema.optionalKey(Schema.Finite),
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(
    Schema.Array(Configuration).check(Schema.isUnique()),
  ),
  InstanceType: Schema.String,
}).annotate({ identifier: "InstanceTypeConfig" });

const ResourceInputItems_5 = Schema.Array(InstanceTypeConfig).check(
  Schema.isUnique(),
);

const InstanceFleetConfig = Schema.Struct({
  TargetOnDemandCapacity: Schema.optionalKey(Schema.Int),
  TargetSpotCapacity: Schema.optionalKey(Schema.Int),
  LaunchSpecifications: Schema.optionalKey(
    InstanceFleetProvisioningSpecifications,
  ),
  ResizeSpecifications: Schema.optionalKey(InstanceFleetResizingSpecifications),
  InstanceTypeConfigs: Schema.optionalKey(ResourceInputItems_5),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InstanceFleetConfig" });

const ResourceInputItems_6 = Schema.Array(Schema.String).check(
  Schema.isUnique(),
);

const SimpleScalingPolicyConfiguration = Schema.Struct({
  ScalingAdjustment: Schema.Int,
  CoolDown: Schema.optionalKey(Schema.Int),
  AdjustmentType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SimpleScalingPolicyConfiguration" });

const ScalingAction = Schema.Struct({
  Market: Schema.optionalKey(Schema.String),
  SimpleScalingPolicyConfiguration: SimpleScalingPolicyConfiguration,
}).annotate({ identifier: "ScalingAction" });

const MetricDimension = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "MetricDimension" });

const CloudWatchAlarmDefinition = Schema.Struct({
  MetricName: Schema.String,
  ComparisonOperator: Schema.String,
  Statistic: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension).check(Schema.isUnique()),
  ),
  Period: Schema.Int,
  EvaluationPeriods: Schema.optionalKey(Schema.Int),
  Unit: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Threshold: Schema.Finite,
}).annotate({ identifier: "CloudWatchAlarmDefinition" });

const ScalingTrigger = Schema.Struct({
  CloudWatchAlarmDefinition: CloudWatchAlarmDefinition,
}).annotate({ identifier: "ScalingTrigger" });

const ScalingRule = Schema.Struct({
  Action: ScalingAction,
  Description: Schema.optionalKey(Schema.String),
  Trigger: ScalingTrigger,
  Name: Schema.String,
}).annotate({ identifier: "ScalingRule" });

const ScalingConstraints = Schema.Struct({
  MinCapacity: Schema.Int,
  MaxCapacity: Schema.Int,
}).annotate({ identifier: "ScalingConstraints" });

const AutoScalingPolicy = Schema.Struct({
  Rules: Schema.Array(ScalingRule).check(Schema.isUnique()),
  Constraints: ScalingConstraints,
}).annotate({ identifier: "AutoScalingPolicy" });

const ResourceInputItems_7 = Schema.Array(Configuration).check(
  Schema.isUnique(),
);

const InstanceGroupConfig = Schema.Struct({
  AutoScalingPolicy: Schema.optionalKey(AutoScalingPolicy),
  BidPrice: Schema.optionalKey(Schema.String),
  InstanceCount: Schema.Int,
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(ResourceInputItems_7),
  InstanceType: Schema.String,
  Market: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InstanceGroupConfig" });

const ResourceInputItems_8 = Schema.Array(Schema.String).check(
  Schema.isUnique(),
);

const PlacementType = Schema.Struct({
  AvailabilityZone: Schema.String,
}).annotate({ identifier: "PlacementType" });

const InstanceFleetConfig_1 = Schema.Struct({
  TargetOnDemandCapacity: Schema.optionalKey(Schema.Int),
  TargetSpotCapacity: Schema.optionalKey(Schema.Int),
  LaunchSpecifications: Schema.optionalKey(
    InstanceFleetProvisioningSpecifications,
  ),
  ResizeSpecifications: Schema.optionalKey(InstanceFleetResizingSpecifications),
  InstanceTypeConfigs: Schema.optionalKey(ResourceInputItems_5),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InstanceFleetConfig_1" });

const InstanceGroupConfig_1 = Schema.Struct({
  AutoScalingPolicy: Schema.optionalKey(AutoScalingPolicy),
  BidPrice: Schema.optionalKey(Schema.String),
  InstanceCount: Schema.Int,
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(ResourceInputItems_7),
  InstanceType: Schema.String,
  Market: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InstanceGroupConfig_1" });

const ResourceInputItems_9 = Schema.Array(Schema.String).check(
  Schema.isUnique(),
);

const JobFlowInstancesConfig = Schema.Struct({
  MasterInstanceFleet: Schema.optionalKey(InstanceFleetConfig),
  AdditionalSlaveSecurityGroups: Schema.optionalKey(ResourceInputItems_6),
  CoreInstanceFleet: Schema.optionalKey(InstanceFleetConfig),
  CoreInstanceGroup: Schema.optionalKey(InstanceGroupConfig),
  Ec2SubnetIds: Schema.optionalKey(ResourceInputItems_8),
  HadoopVersion: Schema.optionalKey(Schema.String),
  TerminationProtected: Schema.optionalKey(Schema.Boolean),
  UnhealthyNodeReplacement: Schema.optionalKey(Schema.Boolean),
  KeepJobFlowAliveWhenNoSteps: Schema.optionalKey(Schema.Boolean),
  Ec2KeyName: Schema.optionalKey(Schema.String),
  MasterInstanceGroup: Schema.optionalKey(InstanceGroupConfig),
  Placement: Schema.optionalKey(PlacementType),
  TaskInstanceFleets: Schema.optionalKey(
    Schema.Array(InstanceFleetConfig_1).check(Schema.isUnique()),
  ),
  Ec2SubnetId: Schema.optionalKey(Schema.String),
  TaskInstanceGroups: Schema.optionalKey(
    Schema.Array(InstanceGroupConfig_1).check(Schema.isUnique()),
  ),
  ServiceAccessSecurityGroup: Schema.optionalKey(Schema.String),
  EmrManagedSlaveSecurityGroup: Schema.optionalKey(Schema.String),
  AdditionalMasterSecurityGroups: Schema.optionalKey(ResourceInputItems_9),
  EmrManagedMasterSecurityGroup: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "JobFlowInstancesConfig" });

const Configuration_1 = Schema.Struct({
  ConfigurationProperties: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Json),
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
    ]),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<Configuration_1> => Configuration_1),
    ).check(Schema.isUnique()),
  ),
  Classification: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Configuration_1" });

const Application_1 = Schema.Struct({
  AdditionalInfo: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Json),
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
    ]),
  ),
  Args: Schema.optionalKey(ResourceInputItems_4),
  Version: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Application_1" });

const InstanceTypeConfig_1 = Schema.Struct({
  BidPrice: Schema.optionalKey(Schema.String),
  WeightedCapacity: Schema.optionalKey(Schema.Int),
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  Priority: Schema.optionalKey(Schema.Finite),
  BidPriceAsPercentageOfOnDemandPrice: Schema.optionalKey(Schema.Finite),
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(
    Schema.Array(Configuration_1).check(Schema.isUnique()),
  ),
  InstanceType: Schema.String,
}).annotate({ identifier: "InstanceTypeConfig_1" });

const InstanceFleetConfig_2 = Schema.Struct({
  TargetOnDemandCapacity: Schema.optionalKey(Schema.Int),
  TargetSpotCapacity: Schema.optionalKey(Schema.Int),
  LaunchSpecifications: Schema.optionalKey(
    InstanceFleetProvisioningSpecifications,
  ),
  ResizeSpecifications: Schema.optionalKey(InstanceFleetResizingSpecifications),
  InstanceTypeConfigs: Schema.optionalKey(
    Schema.Array(InstanceTypeConfig_1).check(Schema.isUnique()),
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InstanceFleetConfig_2" });

const InstanceGroupConfig_2 = Schema.Struct({
  AutoScalingPolicy: Schema.optionalKey(AutoScalingPolicy),
  BidPrice: Schema.optionalKey(Schema.String),
  InstanceCount: Schema.Int,
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(
    Schema.Array(Configuration_1).check(Schema.isUnique()),
  ),
  InstanceType: Schema.String,
  Market: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InstanceGroupConfig_2" });

const JobFlowInstancesConfig_1 = Schema.Struct({
  MasterInstanceFleet: Schema.optionalKey(InstanceFleetConfig_2),
  AdditionalSlaveSecurityGroups: Schema.optionalKey(ResourceInputItems_6),
  CoreInstanceFleet: Schema.optionalKey(InstanceFleetConfig_2),
  CoreInstanceGroup: Schema.optionalKey(InstanceGroupConfig_2),
  Ec2SubnetIds: Schema.optionalKey(ResourceInputItems_8),
  HadoopVersion: Schema.optionalKey(Schema.String),
  TerminationProtected: Schema.optionalKey(Schema.Boolean),
  UnhealthyNodeReplacement: Schema.optionalKey(Schema.Boolean),
  KeepJobFlowAliveWhenNoSteps: Schema.optionalKey(Schema.Boolean),
  Ec2KeyName: Schema.optionalKey(Schema.String),
  MasterInstanceGroup: Schema.optionalKey(InstanceGroupConfig_2),
  Placement: Schema.optionalKey(PlacementType),
  TaskInstanceFleets: Schema.optionalKey(
    Schema.Array(InstanceFleetConfig_2).check(Schema.isUnique()),
  ),
  Ec2SubnetId: Schema.optionalKey(Schema.String),
  TaskInstanceGroups: Schema.optionalKey(
    Schema.Array(InstanceGroupConfig_2).check(Schema.isUnique()),
  ),
  ServiceAccessSecurityGroup: Schema.optionalKey(Schema.String),
  EmrManagedSlaveSecurityGroup: Schema.optionalKey(Schema.String),
  AdditionalMasterSecurityGroups: Schema.optionalKey(ResourceInputItems_9),
  EmrManagedMasterSecurityGroup: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "JobFlowInstancesConfig_1" });

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "emr",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Steps"],
      ["EbsRootVolumeSize"],
      ["SecurityConfiguration"],
      ["ScaleDownBehavior"],
      ["Configurations"],
      ["ReleaseLabel"],
      ["BootstrapActions"],
      ["EbsRootVolumeIops"],
      ["KerberosAttributes"],
      ["ServiceRole"],
      ["LogEncryptionKmsKeyId"],
      ["Name"],
      ["EbsRootVolumeThroughput"],
      ["JobFlowRole"],
      ["AdditionalInfo"],
      ["LogUri"],
      ["CustomAmiId"],
      ["PlacementGroupConfigs"],
      ["OSReleaseLabel"],
      ["AutoScalingRole"],
      ["Applications"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Steps: Schema.optionalKey(ResourceInputItems),
    PlacementGroupConfigs: Schema.optionalKey(ResourceInputItems_1),
    StepConcurrencyLevel: Schema.optionalKey(Schema.Int),
    EbsRootVolumeSize: Schema.optionalKey(Schema.Int),
    OSReleaseLabel: Schema.optionalKey(Schema.String),
    Name: Schema.String,
    ServiceRole: Schema.String,
    LogUri: Schema.optionalKey(Schema.String),
    BootstrapActions: Schema.optionalKey(ResourceInputItems_2),
    Configurations: Schema.optionalKey(
      Schema.Array(Configuration).check(Schema.isUnique()),
    ),
    ReleaseLabel: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    ManagedScalingPolicy: Schema.optionalKey(ManagedScalingPolicy),
    LogEncryptionKmsKeyId: Schema.optionalKey(Schema.String),
    AdditionalInfo: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    AutoTerminationPolicy: Schema.optionalKey(AutoTerminationPolicy),
    KerberosAttributes: Schema.optionalKey(KerberosAttributes),
    Applications: Schema.optionalKey(
      Schema.Array(Application).check(Schema.isUnique()),
    ),
    AutoScalingRole: Schema.optionalKey(Schema.String),
    CustomAmiId: Schema.optionalKey(Schema.String),
    EbsRootVolumeIops: Schema.optionalKey(Schema.Int),
    Instances: JobFlowInstancesConfig,
    ScaleDownBehavior: Schema.optionalKey(Schema.String),
    EbsRootVolumeThroughput: Schema.optionalKey(Schema.Int),
    JobFlowRole: Schema.String,
    VisibleToAllUsers: Schema.optionalKey(Schema.Boolean),
    SecurityConfiguration: Schema.optionalKey(Schema.String),
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  MasterPublicDNS: Schema.optionalKey(Schema.String),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  Steps: Schema.optionalKey(ResourceInputItems),
  PlacementGroupConfigs: Schema.optionalKey(ResourceInputItems_1),
  StepConcurrencyLevel: Schema.optionalKey(Schema.Int),
  EbsRootVolumeSize: Schema.optionalKey(Schema.Int),
  OSReleaseLabel: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  ServiceRole: Schema.String,
  LogUri: Schema.optionalKey(Schema.String),
  BootstrapActions: Schema.optionalKey(ResourceInputItems_2),
  Configurations: Schema.optionalKey(
    Schema.Array(Configuration_1).check(Schema.isUnique()),
  ),
  ReleaseLabel: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  ManagedScalingPolicy: Schema.optionalKey(ManagedScalingPolicy),
  LogEncryptionKmsKeyId: Schema.optionalKey(Schema.String),
  AdditionalInfo: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  AutoTerminationPolicy: Schema.optionalKey(AutoTerminationPolicy),
  KerberosAttributes: Schema.optionalKey(KerberosAttributes),
  Applications: Schema.optionalKey(
    Schema.Array(Application_1).check(Schema.isUnique()),
  ),
  AutoScalingRole: Schema.optionalKey(Schema.String),
  CustomAmiId: Schema.optionalKey(Schema.String),
  EbsRootVolumeIops: Schema.optionalKey(Schema.Int),
  Instances: JobFlowInstancesConfig_1,
  ScaleDownBehavior: Schema.optionalKey(Schema.String),
  EbsRootVolumeThroughput: Schema.optionalKey(Schema.Int),
  JobFlowRole: Schema.String,
  VisibleToAllUsers: Schema.optionalKey(Schema.Boolean),
  SecurityConfiguration: Schema.optionalKey(Schema.String),
});

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emr"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The MasterPublicDNS getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MasterPublicDNS() {
    return this.readOutput(
      "MasterPublicDNS",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.MasterPublicDNS),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type KeyValue = {
  readonly Value?: string;
  readonly Key?: string;
};

type HadoopJarStepConfig = {
  readonly Args?: globalThis.ReadonlyArray<string>;
  readonly MainClass?: string;
  readonly Jar: string;
  readonly StepProperties?: globalThis.ReadonlyArray<KeyValue>;
};

type StepConfig = {
  readonly HadoopJarStep: HadoopJarStepConfig;
  readonly ActionOnFailure?: string;
  readonly Name: string;
};

type ResourceInputItems = globalThis.ReadonlyArray<StepConfig>;

type PlacementGroupConfig = {
  readonly InstanceRole: string;
  readonly PlacementStrategy?: string;
};

type ResourceInputItems_1 = globalThis.ReadonlyArray<PlacementGroupConfig>;

type ScriptBootstrapActionConfig = {
  readonly Path: string;
  readonly Args?: globalThis.ReadonlyArray<string>;
};

type BootstrapActionConfig = {
  readonly ScriptBootstrapAction: ScriptBootstrapActionConfig;
  readonly Name: string;
};

type ResourceInputItems_2 = globalThis.ReadonlyArray<BootstrapActionConfig>;

type Configuration = {
  readonly ConfigurationProperties?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly Configurations?: globalThis.ReadonlyArray<Configuration>;
  readonly Classification?: string;
};

type Tag = {
  readonly Value: string;
  readonly Key: string;
};

type ResourceInputItems_3 = globalThis.ReadonlyArray<Tag>;

type ComputeLimits = {
  readonly MaximumOnDemandCapacityUnits?: number;
  readonly MaximumCapacityUnits: number;
  readonly MaximumCoreCapacityUnits?: number;
  readonly MinimumCapacityUnits: number;
  readonly UnitType: string;
};

type ManagedScalingPolicy = {
  readonly UtilizationPerformanceIndex?: number;
  readonly ScalingStrategy?: string;
  readonly ComputeLimits?: ComputeLimits;
};

type AutoTerminationPolicy = {
  readonly IdleTimeout?: number;
};

type KerberosAttributes = {
  readonly KdcAdminPassword: string;
  readonly Realm: string;
  readonly ADDomainJoinPassword?: string;
  readonly ADDomainJoinUser?: string;
  readonly CrossRealmTrustPrincipalPassword?: string;
};

type ResourceInputItems_4 = globalThis.ReadonlyArray<string>;

type Application = {
  readonly AdditionalInfo?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly Args?: ResourceInputItems_4;
  readonly Version?: string;
  readonly Name?: string;
};

type SpotProvisioningSpecification = {
  readonly AllocationStrategy?: string;
  readonly TimeoutDurationMinutes: number;
  readonly TimeoutAction: string;
  readonly BlockDurationMinutes?: number;
};

type OnDemandCapacityReservationOptions = {
  readonly UsageStrategy?: string;
  readonly CapacityReservationResourceGroupArn?: string;
  readonly CapacityReservationPreference?: string;
};

type OnDemandProvisioningSpecification = {
  readonly CapacityReservationOptions?: OnDemandCapacityReservationOptions;
  readonly AllocationStrategy: string;
};

type InstanceFleetProvisioningSpecifications = {
  readonly SpotSpecification?: SpotProvisioningSpecification;
  readonly OnDemandSpecification?: OnDemandProvisioningSpecification;
};

type OnDemandResizingSpecification = {
  readonly CapacityReservationOptions?: OnDemandCapacityReservationOptions;
  readonly AllocationStrategy?: string;
  readonly TimeoutDurationMinutes?: number;
};

type SpotResizingSpecification = {
  readonly AllocationStrategy?: string;
  readonly TimeoutDurationMinutes?: number;
};

type InstanceFleetResizingSpecifications = {
  readonly OnDemandResizeSpecification?: OnDemandResizingSpecification;
  readonly SpotResizeSpecification?: SpotResizingSpecification;
};

type VolumeSpecification = {
  readonly SizeInGB: number;
  readonly Throughput?: number;
  readonly VolumeType: string;
  readonly Iops?: number;
};

type EbsBlockDeviceConfig = {
  readonly VolumeSpecification: VolumeSpecification;
  readonly VolumesPerInstance?: number;
};

type EbsConfiguration = {
  readonly EbsBlockDeviceConfigs?: globalThis.ReadonlyArray<EbsBlockDeviceConfig>;
  readonly EbsOptimized?: boolean;
};

type InstanceTypeConfig = {
  readonly BidPrice?: string;
  readonly WeightedCapacity?: number;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly Priority?: number;
  readonly BidPriceAsPercentageOfOnDemandPrice?: number;
  readonly CustomAmiId?: string;
  readonly Configurations?: globalThis.ReadonlyArray<Configuration>;
  readonly InstanceType: string;
};

type ResourceInputItems_5 = globalThis.ReadonlyArray<InstanceTypeConfig>;

type InstanceFleetConfig = {
  readonly TargetOnDemandCapacity?: number;
  readonly TargetSpotCapacity?: number;
  readonly LaunchSpecifications?: InstanceFleetProvisioningSpecifications;
  readonly ResizeSpecifications?: InstanceFleetResizingSpecifications;
  readonly InstanceTypeConfigs?: ResourceInputItems_5;
  readonly Name?: string;
};

type ResourceInputItems_6 = globalThis.ReadonlyArray<string>;

type SimpleScalingPolicyConfiguration = {
  readonly ScalingAdjustment: number;
  readonly CoolDown?: number;
  readonly AdjustmentType?: string;
};

type ScalingAction = {
  readonly Market?: string;
  readonly SimpleScalingPolicyConfiguration: SimpleScalingPolicyConfiguration;
};

type MetricDimension = {
  readonly Value: string;
  readonly Key: string;
};

type CloudWatchAlarmDefinition = {
  readonly MetricName: string;
  readonly ComparisonOperator: string;
  readonly Statistic?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<MetricDimension>;
  readonly Period: number;
  readonly EvaluationPeriods?: number;
  readonly Unit?: string;
  readonly Namespace?: string;
  readonly Threshold: number;
};

type ScalingTrigger = {
  readonly CloudWatchAlarmDefinition: CloudWatchAlarmDefinition;
};

type ScalingRule = {
  readonly Action: ScalingAction;
  readonly Description?: string;
  readonly Trigger: ScalingTrigger;
  readonly Name: string;
};

type ScalingConstraints = {
  readonly MinCapacity: number;
  readonly MaxCapacity: number;
};

type AutoScalingPolicy = {
  readonly Rules: globalThis.ReadonlyArray<ScalingRule>;
  readonly Constraints: ScalingConstraints;
};

type ResourceInputItems_7 = globalThis.ReadonlyArray<Configuration>;

type InstanceGroupConfig = {
  readonly AutoScalingPolicy?: AutoScalingPolicy;
  readonly BidPrice?: string;
  readonly InstanceCount: number;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly CustomAmiId?: string;
  readonly Configurations?: ResourceInputItems_7;
  readonly InstanceType: string;
  readonly Market?: string;
  readonly Name?: string;
};

type ResourceInputItems_8 = globalThis.ReadonlyArray<string>;

type PlacementType = {
  readonly AvailabilityZone: string;
};

type InstanceFleetConfig_1 = {
  readonly TargetOnDemandCapacity?: number;
  readonly TargetSpotCapacity?: number;
  readonly LaunchSpecifications?: InstanceFleetProvisioningSpecifications;
  readonly ResizeSpecifications?: InstanceFleetResizingSpecifications;
  readonly InstanceTypeConfigs?: ResourceInputItems_5;
  readonly Name?: string;
};

type InstanceGroupConfig_1 = {
  readonly AutoScalingPolicy?: AutoScalingPolicy;
  readonly BidPrice?: string;
  readonly InstanceCount: number;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly CustomAmiId?: string;
  readonly Configurations?: ResourceInputItems_7;
  readonly InstanceType: string;
  readonly Market?: string;
  readonly Name?: string;
};

type ResourceInputItems_9 = globalThis.ReadonlyArray<string>;

type JobFlowInstancesConfig = {
  readonly MasterInstanceFleet?: InstanceFleetConfig;
  readonly AdditionalSlaveSecurityGroups?: ResourceInputItems_6;
  readonly CoreInstanceFleet?: InstanceFleetConfig;
  readonly CoreInstanceGroup?: InstanceGroupConfig;
  readonly Ec2SubnetIds?: ResourceInputItems_8;
  readonly HadoopVersion?: string;
  readonly TerminationProtected?: boolean;
  readonly UnhealthyNodeReplacement?: boolean;
  readonly KeepJobFlowAliveWhenNoSteps?: boolean;
  readonly Ec2KeyName?: string;
  readonly MasterInstanceGroup?: InstanceGroupConfig;
  readonly Placement?: PlacementType;
  readonly TaskInstanceFleets?: globalThis.ReadonlyArray<InstanceFleetConfig_1>;
  readonly Ec2SubnetId?: string;
  readonly TaskInstanceGroups?: globalThis.ReadonlyArray<InstanceGroupConfig_1>;
  readonly ServiceAccessSecurityGroup?: string;
  readonly EmrManagedSlaveSecurityGroup?: string;
  readonly AdditionalMasterSecurityGroups?: ResourceInputItems_9;
  readonly EmrManagedMasterSecurityGroup?: string;
};

type Configuration_1 = {
  readonly ConfigurationProperties?: {
    readonly [x: string]: string;
  };
  readonly Configurations?: globalThis.ReadonlyArray<Configuration_1>;
  readonly Classification?: string;
};

type Application_1 = {
  readonly AdditionalInfo?: {
    readonly [x: string]: string;
  };
  readonly Args?: ResourceInputItems_4;
  readonly Version?: string;
  readonly Name?: string;
};

type InstanceTypeConfig_1 = {
  readonly BidPrice?: string;
  readonly WeightedCapacity?: number;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly Priority?: number;
  readonly BidPriceAsPercentageOfOnDemandPrice?: number;
  readonly CustomAmiId?: string;
  readonly Configurations?: globalThis.ReadonlyArray<Configuration_1>;
  readonly InstanceType: string;
};

type InstanceFleetConfig_2 = {
  readonly TargetOnDemandCapacity?: number;
  readonly TargetSpotCapacity?: number;
  readonly LaunchSpecifications?: InstanceFleetProvisioningSpecifications;
  readonly ResizeSpecifications?: InstanceFleetResizingSpecifications;
  readonly InstanceTypeConfigs?: globalThis.ReadonlyArray<InstanceTypeConfig_1>;
  readonly Name?: string;
};

type InstanceGroupConfig_2 = {
  readonly AutoScalingPolicy?: AutoScalingPolicy;
  readonly BidPrice?: string;
  readonly InstanceCount: number;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly CustomAmiId?: string;
  readonly Configurations?: globalThis.ReadonlyArray<Configuration_1>;
  readonly InstanceType: string;
  readonly Market?: string;
  readonly Name?: string;
};

type JobFlowInstancesConfig_1 = {
  readonly MasterInstanceFleet?: InstanceFleetConfig_2;
  readonly AdditionalSlaveSecurityGroups?: ResourceInputItems_6;
  readonly CoreInstanceFleet?: InstanceFleetConfig_2;
  readonly CoreInstanceGroup?: InstanceGroupConfig_2;
  readonly Ec2SubnetIds?: ResourceInputItems_8;
  readonly HadoopVersion?: string;
  readonly TerminationProtected?: boolean;
  readonly UnhealthyNodeReplacement?: boolean;
  readonly KeepJobFlowAliveWhenNoSteps?: boolean;
  readonly Ec2KeyName?: string;
  readonly MasterInstanceGroup?: InstanceGroupConfig_2;
  readonly Placement?: PlacementType;
  readonly TaskInstanceFleets?: globalThis.ReadonlyArray<InstanceFleetConfig_2>;
  readonly Ec2SubnetId?: string;
  readonly TaskInstanceGroups?: globalThis.ReadonlyArray<InstanceGroupConfig_2>;
  readonly ServiceAccessSecurityGroup?: string;
  readonly EmrManagedSlaveSecurityGroup?: string;
  readonly AdditionalMasterSecurityGroups?: ResourceInputItems_9;
  readonly EmrManagedMasterSecurityGroup?: string;
};
