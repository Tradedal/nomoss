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
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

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
  Dimensions: Schema.optionalKey(Schema.Array(MetricDimension)),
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
  Rules: Schema.Array(ScalingRule),
  Constraints: ScalingConstraints,
}).annotate({ identifier: "AutoScalingPolicy" });

const VolumeSpecification = Schema.Struct({
  SizeInGB: Schema.Int,
  Throughput: Schema.optionalKey(Schema.Int),
  VolumeType: Schema.String,
  Iops: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VolumeSpecification" });

const EbsBlockDeviceConfig = Schema.Struct({
  VolumeSpecification: VolumeSpecification,
  VolumesPerInstance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Use of this property can confuse CloudFormation drift detection. The EbsBlockDeviceConfigs read from the system may return a list with one entry per volume, replacing any entry specified in the template with a VolumesPerInstance greater than one by that many entries containing only the VolumeSpecification. Thus to avoid false drift detection, it is recommended to supply repeated entries in EbsBlockDeviceConfigs for any VolumeSpecification which is intended to be repeated and not to use this property.\n",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "EbsBlockDeviceConfig" });

const EbsConfiguration = Schema.Struct({
  EbsBlockDeviceConfigs: Schema.optionalKey(Schema.Array(EbsBlockDeviceConfig)),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EbsConfiguration" });

const AppConfiguration = Schema.Struct({
  ConfigurationProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<AppConfiguration> => AppConfiguration),
    ),
  ),
  Classification: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AppConfiguration" });

const AppConfiguration_1 = Schema.Struct({
  ConfigurationProperties: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<AppConfiguration_1> => AppConfiguration_1,
      ),
    ),
  ),
  Classification: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AppConfiguration_1" });

export type AWSInstanceGroupConfigProps =
  typeof AWSInstanceGroupConfigPropsSchema.Type;

export const AWSInstanceGroupConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "emr",
    resource: "instancegroupconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["InstanceRole"],
        ["JobFlowId"],
        ["Name"],
        ["InstanceType"],
        ["CustomAmiId"],
        ["Configurations"],
        ["EbsConfiguration"],
        ["Market"],
        ["BidPrice"],
      ],
    },
    primaryIdentifier: ["/properties/InstanceGroupId", "/properties/JobFlowId"],
  });

export const AWSInstanceGroupConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    JobFlowId: Schema.String,
    AutoScalingPolicy: Schema.optionalKey(AutoScalingPolicy),
    BidPrice: Schema.optionalKey(Schema.String),
    InstanceCount: Schema.Int,
    EbsConfiguration: Schema.optionalKey(EbsConfiguration),
    InstanceRole: Schema.String,
    CustomAmiId: Schema.optionalKey(Schema.String),
    Configurations: Schema.optionalKey(Schema.Array(AppConfiguration)),
    InstanceType: Schema.String,
    Market: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSInstanceGroupConfigResourceSchema,
);

export type AWSInstanceGroupConfigOutputs =
  typeof AWSInstanceGroupConfigOutputsSchema.Type;

export const AWSInstanceGroupConfigOutputsSchema = Schema.Struct({
  InstanceGroupId: Schema.optionalKey(Schema.String),
  JobFlowId: Schema.String,
});

export type AWSInstanceGroupConfigRequest =
  typeof AWSInstanceGroupConfigRequestSchema.Type;

export const AWSInstanceGroupConfigRequestSchema = Schema.Struct({
  JobFlowId: Schema.String,
  AutoScalingPolicy: Schema.optionalKey(AutoScalingPolicy),
  BidPrice: Schema.optionalKey(Schema.String),
  InstanceCount: Schema.Int,
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  InstanceRole: Schema.String,
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(Schema.Array(AppConfiguration_1)),
  InstanceType: Schema.String,
  Market: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSInstanceGroupConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceGroupConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emr"),
  resource: Schema.tag("instancegroupconfig"),
});

/**
 * The AWSInstanceGroupConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceGroupConfigResource<
  Props = AWSInstanceGroupConfigProps,
> extends ResourceDeclaration<
  typeof AWSInstanceGroupConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceGroupId() {
    return this.readOutput(
      "InstanceGroupId",
      Schema.requiredKey(
        AWSInstanceGroupConfigOutputsSchema.fields.InstanceGroupId,
      ),
    );
  }
  /**
   * The JobFlowId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JobFlowId() {
    return this.readOutput(
      "JobFlowId",
      AWSInstanceGroupConfigOutputsSchema.fields.JobFlowId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceGroupConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSInstanceGroupConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInstanceGroupConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceGroupConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceGroupConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceGroupConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceGroupConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceGroupConfigResource(fields);
}

/**
 * The AWSInstanceGroupConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceGroupConfig = Effect.fn("AWSInstanceGroupConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInstanceGroupConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInstanceGroupConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInstanceGroupConfigResourceTypeSchema,
      {
        propsSchema: AWSInstanceGroupConfigPropsSchema,
        requestSchema: AWSInstanceGroupConfigRequestSchema,
        outputsSchema: AWSInstanceGroupConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInstanceGroupConfigResource =
      createAWSInstanceGroupConfigDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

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

type AppConfiguration = {
  readonly ConfigurationProperties?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly Configurations?: globalThis.ReadonlyArray<AppConfiguration>;
  readonly Classification?: string;
};

type AppConfiguration_1 = {
  readonly ConfigurationProperties?: {
    readonly [x: string]: string;
  };
  readonly Configurations?: globalThis.ReadonlyArray<AppConfiguration_1>;
  readonly Classification?: string;
};
