// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const MetricDimension = Schema.Struct({
  Value: Schema.Union([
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Name: Schema.String,
}).annotate({ identifier: "MetricDimension" });

const Metric = Schema.Struct({
  MetricName: Schema.String,
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension).check(Schema.isUnique()),
  ),
  Namespace: Schema.String,
}).annotate({ identifier: "Metric" });

const MetricStat = Schema.Struct({
  Metric: Metric,
  Stat: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricStat" });

const MetricDataQuery = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  MetricStat: Schema.optionalKey(MetricStat),
  Id: Schema.String,
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricDataQuery" });

const PredictiveScalingCustomizedCapacityMetric = Schema.Struct({
  MetricDataQueries: Schema.Array(MetricDataQuery).check(Schema.isUnique()),
}).annotate({ identifier: "PredictiveScalingCustomizedCapacityMetric" });

const MetricDimension_1 = Schema.Struct({
  Value: Schema.Union([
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Name: Schema.String,
}).annotate({ identifier: "MetricDimension_1" });

const Metric_1 = Schema.Struct({
  MetricName: Schema.String,
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension_1).check(Schema.isUnique()),
  ),
  Namespace: Schema.String,
}).annotate({ identifier: "Metric_1" });

const MetricStat_1 = Schema.Struct({
  Metric: Metric_1,
  Stat: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricStat_1" });

const MetricDataQuery_1 = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  MetricStat: Schema.optionalKey(MetricStat_1),
  Id: Schema.String,
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricDataQuery_1" });

const PredictiveScalingCustomizedLoadMetric = Schema.Struct({
  MetricDataQueries: Schema.Array(MetricDataQuery_1).check(Schema.isUnique()),
}).annotate({ identifier: "PredictiveScalingCustomizedLoadMetric" });

const MetricDimension_2 = Schema.Struct({
  Value: Schema.Union([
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Name: Schema.String,
}).annotate({ identifier: "MetricDimension_2" });

const Metric_2 = Schema.Struct({
  MetricName: Schema.String,
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension_2).check(Schema.isUnique()),
  ),
  Namespace: Schema.String,
}).annotate({ identifier: "Metric_2" });

const MetricStat_2 = Schema.Struct({
  Metric: Metric_2,
  Stat: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricStat_2" });

const MetricDataQuery_2 = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  MetricStat: Schema.optionalKey(MetricStat_2),
  Id: Schema.String,
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricDataQuery_2" });

const PredictiveScalingCustomizedScalingMetric = Schema.Struct({
  MetricDataQueries: Schema.Array(MetricDataQuery_2).check(Schema.isUnique()),
}).annotate({ identifier: "PredictiveScalingCustomizedScalingMetric" });

const PredictiveScalingPredefinedLoadMetric = Schema.Struct({
  ResourceLabel: Schema.optionalKey(Schema.String),
  PredefinedMetricType: Schema.String,
}).annotate({ identifier: "PredictiveScalingPredefinedLoadMetric" });

const PredictiveScalingPredefinedScalingMetric = Schema.Struct({
  ResourceLabel: Schema.optionalKey(Schema.String),
  PredefinedMetricType: Schema.String,
}).annotate({ identifier: "PredictiveScalingPredefinedScalingMetric" });

const PredictiveScalingPredefinedMetricPair = Schema.Struct({
  ResourceLabel: Schema.optionalKey(Schema.String),
  PredefinedMetricType: Schema.String,
}).annotate({ identifier: "PredictiveScalingPredefinedMetricPair" });

const PredictiveScalingMetricSpecification = Schema.Struct({
  CustomizedCapacityMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedCapacityMetric,
  ),
  CustomizedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedLoadMetric,
  ),
  CustomizedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedScalingMetric,
  ),
  PredefinedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedLoadMetric,
  ),
  TargetValue: Schema.Finite,
  PredefinedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedScalingMetric,
  ),
  PredefinedMetricPairSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedMetricPair,
  ),
}).annotate({ identifier: "PredictiveScalingMetricSpecification" });

const PredictiveScalingConfiguration = Schema.Struct({
  MetricSpecifications: Schema.Array(
    PredictiveScalingMetricSpecification,
  ).check(Schema.isUnique()),
  MaxCapacityBreachBehavior: Schema.optionalKey(Schema.String),
  MaxCapacityBuffer: Schema.optionalKey(Schema.Int),
  SchedulingBufferTime: Schema.optionalKey(Schema.Int),
  Mode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PredictiveScalingConfiguration" });

const StepAdjustment = Schema.Struct({
  MetricIntervalUpperBound: Schema.optionalKey(Schema.Finite),
  MetricIntervalLowerBound: Schema.optionalKey(Schema.Finite),
  ScalingAdjustment: Schema.Int,
}).annotate({ identifier: "StepAdjustment" });

const ResourceInputItems = Schema.Array(StepAdjustment)
  .annotate({
    description:
      "A set of adjustments that enable you to scale based on the size of the alarm breach. Required if the policy type is StepScaling. (Not used with any other policy type.)",
  })
  .check(Schema.isUnique());

const MetricDimension_3 = Schema.Struct({
  Value: Schema.Union([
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Name: Schema.String,
}).annotate({ identifier: "MetricDimension_3" });

const MetricDimension_4 = Schema.Struct({
  Value: Schema.Union([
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Name: Schema.String,
}).annotate({ identifier: "MetricDimension_4" });

const Metric_3 = Schema.Struct({
  MetricName: Schema.String,
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension_4).check(Schema.isUnique()),
  ),
  Namespace: Schema.String,
}).annotate({ identifier: "Metric_3" });

const TargetTrackingMetricStat = Schema.Struct({
  Metric: Metric_3,
  Stat: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "TargetTrackingMetricStat" });

const TargetTrackingMetricDataQuery = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  MetricStat: Schema.optionalKey(TargetTrackingMetricStat),
  Id: Schema.String,
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Expression: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "TargetTrackingMetricDataQuery" });

const CustomizedMetricSpecification = Schema.Struct({
  MetricName: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension_3).check(Schema.isUnique()),
  ),
  Metrics: Schema.optionalKey(
    Schema.Array(TargetTrackingMetricDataQuery).check(Schema.isUnique()),
  ),
  Statistic: Schema.optionalKey(Schema.String),
  Unit: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CustomizedMetricSpecification" });

const PredefinedMetricSpecification = Schema.Struct({
  ResourceLabel: Schema.optionalKey(Schema.String),
  PredefinedMetricType: Schema.String,
}).annotate({ identifier: "PredefinedMetricSpecification" });

const TargetTrackingConfiguration = Schema.Struct({
  CustomizedMetricSpecification: Schema.optionalKey(
    CustomizedMetricSpecification,
  ),
  TargetValue: Schema.Finite,
  DisableScaleIn: Schema.optionalKey(Schema.Boolean),
  PredefinedMetricSpecification: Schema.optionalKey(
    PredefinedMetricSpecification,
  ),
}).annotate({ identifier: "TargetTrackingConfiguration" });

const MetricDimension_5 = Schema.Struct({
  Value: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "MetricDimension_5" });

const Metric_4 = Schema.Struct({
  MetricName: Schema.String,
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension_5).check(Schema.isUnique()),
  ),
  Namespace: Schema.String,
}).annotate({ identifier: "Metric_4" });

const MetricStat_3 = Schema.Struct({
  Metric: Metric_4,
  Stat: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricStat_3" });

const MetricDataQuery_3 = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  MetricStat: Schema.optionalKey(MetricStat_3),
  Id: Schema.String,
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricDataQuery_3" });

const PredictiveScalingCustomizedCapacityMetric_1 = Schema.Struct({
  MetricDataQueries: Schema.Array(MetricDataQuery_3).check(Schema.isUnique()),
}).annotate({ identifier: "PredictiveScalingCustomizedCapacityMetric_1" });

const PredictiveScalingCustomizedLoadMetric_1 = Schema.Struct({
  MetricDataQueries: Schema.Array(MetricDataQuery_3).check(Schema.isUnique()),
}).annotate({ identifier: "PredictiveScalingCustomizedLoadMetric_1" });

const PredictiveScalingCustomizedScalingMetric_1 = Schema.Struct({
  MetricDataQueries: Schema.Array(MetricDataQuery_3).check(Schema.isUnique()),
}).annotate({ identifier: "PredictiveScalingCustomizedScalingMetric_1" });

const PredictiveScalingMetricSpecification_1 = Schema.Struct({
  CustomizedCapacityMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedCapacityMetric_1,
  ),
  CustomizedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedLoadMetric_1,
  ),
  CustomizedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedScalingMetric_1,
  ),
  PredefinedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedLoadMetric,
  ),
  TargetValue: Schema.Finite,
  PredefinedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedScalingMetric,
  ),
  PredefinedMetricPairSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedMetricPair,
  ),
}).annotate({ identifier: "PredictiveScalingMetricSpecification_1" });

const PredictiveScalingConfiguration_1 = Schema.Struct({
  MetricSpecifications: Schema.Array(
    PredictiveScalingMetricSpecification_1,
  ).check(Schema.isUnique()),
  MaxCapacityBreachBehavior: Schema.optionalKey(Schema.String),
  MaxCapacityBuffer: Schema.optionalKey(Schema.Int),
  SchedulingBufferTime: Schema.optionalKey(Schema.Int),
  Mode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PredictiveScalingConfiguration_1" });

const TargetTrackingMetricStat_1 = Schema.Struct({
  Metric: Metric_4,
  Stat: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "TargetTrackingMetricStat_1" });

const TargetTrackingMetricDataQuery_1 = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  MetricStat: Schema.optionalKey(TargetTrackingMetricStat_1),
  Id: Schema.String,
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Expression: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "TargetTrackingMetricDataQuery_1" });

const CustomizedMetricSpecification_1 = Schema.Struct({
  MetricName: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension_5).check(Schema.isUnique()),
  ),
  Metrics: Schema.optionalKey(
    Schema.Array(TargetTrackingMetricDataQuery_1).check(Schema.isUnique()),
  ),
  Statistic: Schema.optionalKey(Schema.String),
  Unit: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CustomizedMetricSpecification_1" });

const TargetTrackingConfiguration_1 = Schema.Struct({
  CustomizedMetricSpecification: Schema.optionalKey(
    CustomizedMetricSpecification_1,
  ),
  TargetValue: Schema.Finite,
  DisableScaleIn: Schema.optionalKey(Schema.Boolean),
  PredefinedMetricSpecification: Schema.optionalKey(
    PredefinedMetricSpecification,
  ),
}).annotate({ identifier: "TargetTrackingConfiguration_1" });

export type AWSScalingPolicyProps = typeof AWSScalingPolicyPropsSchema.Type;

export const AWSScalingPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "autoscaling",
    resource: "scalingpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AutoScalingGroupName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSScalingPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    MetricAggregationType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The aggregation type for the CloudWatch metrics. The valid values are Minimum, Maximum, and Average. If the aggregation type is null, the value is treated as Average. Valid only if the policy type is StepScaling.",
      }),
    ),
    PolicyType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "One of the following policy types: TargetTrackingScaling, StepScaling, SimpleScaling (default), PredictiveScaling",
      }),
    ),
    PredictiveScalingConfiguration: Schema.optionalKey(
      PredictiveScalingConfiguration,
    ),
    ScalingAdjustment: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a positive value. Required if the policy type is SimpleScaling. (Not used with any other policy type.)",
      }).check(Schema.isInt()),
    ),
    Cooldown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The duration of the policy's cooldown period, in seconds. When a cooldown period is specified here, it overrides the default cooldown period defined for the Auto Scaling group.",
      }),
    ),
    StepAdjustments: Schema.optionalKey(ResourceInputItems),
    AutoScalingGroupName: Schema.Union([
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
      Schema.String.annotate({
        description: "The name of the Auto Scaling group.",
      }),
    ]),
    MinAdjustmentMagnitude: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The minimum value to scale by when the adjustment type is PercentChangeInCapacity. For example, suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent and you specify a MinAdjustmentMagnitude of 2. If the group has 4 instances and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a MinAdjustmentMagnitude of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances.",
      }).check(Schema.isInt()),
    ),
    TargetTrackingConfiguration: Schema.optionalKey(
      TargetTrackingConfiguration,
    ),
    EstimatedInstanceWarmup: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. If not provided, the default is to use the value from the default cooldown period for the Auto Scaling group. Valid only if the policy type is TargetTrackingScaling or StepScaling.",
      }).check(Schema.isInt()),
    ),
    AdjustmentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies how the scaling adjustment is interpreted. The valid values are ChangeInCapacity, ExactCapacity, and PercentChangeInCapacity.",
      }),
    ),
  }),
  AWSScalingPolicyResourceSchema,
);

export type AWSScalingPolicyOutputs = typeof AWSScalingPolicyOutputsSchema.Type;

export const AWSScalingPolicyOutputsSchema = Schema.Struct({
  PolicyName: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the AutoScaling scaling policy",
    }),
  ),
});

export type AWSScalingPolicyRequest = typeof AWSScalingPolicyRequestSchema.Type;

export const AWSScalingPolicyRequestSchema = Schema.Struct({
  MetricAggregationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The aggregation type for the CloudWatch metrics. The valid values are Minimum, Maximum, and Average. If the aggregation type is null, the value is treated as Average. Valid only if the policy type is StepScaling.",
    }),
  ),
  PolicyType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "One of the following policy types: TargetTrackingScaling, StepScaling, SimpleScaling (default), PredictiveScaling",
    }),
  ),
  PredictiveScalingConfiguration: Schema.optionalKey(
    PredictiveScalingConfiguration_1,
  ),
  ScalingAdjustment: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a positive value. Required if the policy type is SimpleScaling. (Not used with any other policy type.)",
    }).check(Schema.isInt()),
  ),
  Cooldown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The duration of the policy's cooldown period, in seconds. When a cooldown period is specified here, it overrides the default cooldown period defined for the Auto Scaling group.",
    }),
  ),
  StepAdjustments: Schema.optionalKey(ResourceInputItems),
  AutoScalingGroupName: Schema.String.annotate({
    description: "The name of the Auto Scaling group.",
  }),
  MinAdjustmentMagnitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum value to scale by when the adjustment type is PercentChangeInCapacity. For example, suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent and you specify a MinAdjustmentMagnitude of 2. If the group has 4 instances and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a MinAdjustmentMagnitude of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances.",
    }).check(Schema.isInt()),
  ),
  TargetTrackingConfiguration: Schema.optionalKey(
    TargetTrackingConfiguration_1,
  ),
  EstimatedInstanceWarmup: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. If not provided, the default is to use the value from the default cooldown period for the Auto Scaling group. Valid only if the policy type is TargetTrackingScaling or StepScaling.",
    }).check(Schema.isInt()),
  ),
  AdjustmentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies how the scaling adjustment is interpreted. The valid values are ChangeInCapacity, ExactCapacity, and PercentChangeInCapacity.",
    }),
  ),
});

/**
 * The AWSScalingPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScalingPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("autoscaling"),
  resource: Schema.tag("scalingpolicy"),
});

/**
 * The AWSScalingPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScalingPolicyResource<
  Props = AWSScalingPolicyProps,
> extends ResourceDeclaration<
  typeof AWSScalingPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The PolicyName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyName() {
    return this.readOutput(
      "PolicyName",
      Schema.requiredKey(AWSScalingPolicyOutputsSchema.fields.PolicyName),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSScalingPolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScalingPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScalingPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScalingPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScalingPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScalingPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScalingPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScalingPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScalingPolicyResource(fields);
}

/**
 * The AWSScalingPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScalingPolicy = Effect.fn("AWSScalingPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSScalingPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSScalingPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSScalingPolicyResourceTypeSchema,
      {
        propsSchema: AWSScalingPolicyPropsSchema,
        requestSchema: AWSScalingPolicyRequestSchema,
        outputsSchema: AWSScalingPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSScalingPolicyResource =
      createAWSScalingPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
