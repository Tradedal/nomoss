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

const TargetTrackingMetricDimension = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the dimension." }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the dimension." }),
  ),
}).annotate({
  description:
    "``TargetTrackingMetricDimension`` specifies a name/value pair that is part of the identity of a CloudWatch metric for the ``Dimensions`` property of the [AWS::ApplicationAutoScaling::ScalingPolicy TargetTrackingMetric](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-targettrackingmetric.html) property type. Duplicate dimensions are not allowed.",
  identifier: "TargetTrackingMetricDimension",
});

const TargetTrackingMetric = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the metric." }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(TargetTrackingMetricDimension).annotate({
      description:
        "The dimensions for the metric. For the list of available dimensions, see the AWS documentation available from the table in [services that publish CloudWatch metrics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html) in the *Amazon CloudWatch User Guide*.\n Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace of the metric. For more information, see the table in [services that publish CloudWatch metrics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html) in the *Amazon CloudWatch User Guide*.",
    }),
  ),
}).annotate({
  description:
    "Represents a specific metric for a target tracking scaling policy for Application Auto Scaling.\n Metric is a property of the [AWS::ApplicationAutoScaling::ScalingPolicy TargetTrackingMetricStat](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-targettrackingmetricstat.html) property type.",
  identifier: "TargetTrackingMetric",
});

const TargetTrackingMetricStat = Schema.Struct({
  Stat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in [Statistics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic) in the *Amazon CloudWatch User Guide*.\n The most commonly used metric for scaling is ``Average``.",
    }),
  ),
  Metric: Schema.optionalKey(TargetTrackingMetric),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the [MetricDatum](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html) data type in the *Amazon CloudWatch API Reference*.",
    }),
  ),
}).annotate({
  description:
    "This structure defines the CloudWatch metric to return, along with the statistic and unit.\n ``TargetTrackingMetricStat`` is a property of the [AWS::ApplicationAutoScaling::ScalingPolicy TargetTrackingMetricDataQuery](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-targettrackingmetricdataquery.html) property type.\n For more information about the CloudWatch terminology below, see [Amazon CloudWatch concepts](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html) in the *Amazon CloudWatch User Guide*.",
  identifier: "TargetTrackingMetricStat",
});

const TargetTrackingMetricDataQuery = Schema.Struct({
  ReturnData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to return the timestamps and raw data values of this metric.\n If you use any math expressions, specify ``true`` for this value for only the final math expression that the metric specification is based on. You must specify ``false`` for ``ReturnData`` for all the other metrics and expressions used in the metric specification.\n If you are only retrieving metrics and not performing any math expressions, do not specify anything for ``ReturnData``. This sets it to its default (``true``).",
    }),
  ),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the ``Id`` of the other metrics to refer to those metrics, and can also use the ``Id`` of other expressions to use the result of those expressions.\n Conditional: Within each ``TargetTrackingMetricDataQuery`` object, you must specify either ``Expression`` or ``MetricStat``, but not both.",
    }),
  ),
  Label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.",
    }),
  ),
  MetricStat: Schema.optionalKey(TargetTrackingMetricStat),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A short name that identifies the object's results in the response. This name must be unique among all ``MetricDataQuery`` objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter.",
    }),
  ),
}).annotate({
  description:
    "The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.\n You can call for a single metric or perform math expressions on multiple metrics. Any expressions used in a metric specification must eventually return a single time series.\n For more information and examples, see [Create a target tracking scaling policy for Application Auto Scaling using metric math](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking-metric-math.html) in the *Application Auto Scaling User Guide*.\n ``TargetTrackingMetricDataQuery`` is a property of the [AWS::ApplicationAutoScaling::ScalingPolicy CustomizedMetricSpecification](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-customizedmetricspecification.html) property type.",
  identifier: "TargetTrackingMetricDataQuery",
});

const MetricDimension = Schema.Struct({
  Value: Schema.String.annotate({ description: "The value of the dimension." }),
  Name: Schema.String.annotate({ description: "The name of the dimension." }),
}).annotate({
  description:
    "``MetricDimension`` specifies a name/value pair that is part of the identity of a CloudWatch metric for the ``Dimensions`` property of the [AWS::ApplicationAutoScaling::ScalingPolicy CustomizedMetricSpecification](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-customizedmetricspecification.html) property type. Duplicate dimensions are not allowed.",
  identifier: "MetricDimension",
});

const CustomizedMetricSpecification = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the [Metric](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html) object that's returned by a call to [ListMetrics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html).",
    }),
  ),
  Metrics: Schema.optionalKey(
    Schema.Array(TargetTrackingMetricDataQuery).annotate({
      description:
        "The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.",
    }),
  ),
  Statistic: Schema.optionalKey(
    Schema.String.annotate({ description: "The statistic of the metric." }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(MetricDimension).annotate({
      description:
        "The dimensions of the metric.\n Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.",
    }),
  ),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit of the metric. For a complete list of the units that CloudWatch supports, see the [MetricDatum](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html) data type in the *Amazon CloudWatch API Reference*.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({ description: "The namespace of the metric." }),
  ),
}).annotate({
  description:
    "Contains customized metric specification information for a target tracking scaling policy for Application Auto Scaling.\n For information about the available metrics for a service, see [services that publish CloudWatch metrics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html) in the *Amazon CloudWatch User Guide*.\n To create your customized metric specification:\n  +  Add values for each required parameter from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see [Publish custom metrics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html) in the *Amazon CloudWatch User Guide*.\n  +  Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases, and increase when capacity decreases.\n\n For an example of how creating new metrics can be useful, see [Scaling based on Amazon SQS](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html) in the *Amazon EC2 Auto Scaling User Guide*. This topic mentions Auto Scaling groups, but the same scenario for Amazon SQS can apply to the target tracking scaling policies that you create for a Spot Fleet by using Application Auto Scaling.\n For more information about the CloudWatch terminology below, see [Amazon CloudWatch concepts](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html).\n ``CustomizedMetricSpecification`` is a property of the [AWS::ApplicationAutoScaling::ScalingPolicy TargetTrackingScalingPolicyConfiguration](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-targettrackingscalingpolicyconfiguration.html) property type.",
  identifier: "CustomizedMetricSpecification",
});

const PredefinedMetricSpecification = Schema.Struct({
  PredefinedMetricType: Schema.String.annotate({
    description:
      "The metric type. The ``ALBRequestCountPerTarget`` metric type applies only to Spot fleet requests and ECS services.",
  }),
  ResourceLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifies the resource associated with the metric type. You can't specify a resource label unless the metric type is ``ALBRequestCountPerTarget`` and there is a target group attached to the Spot Fleet or ECS service.\n You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:\n ``app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff``.\n Where:\n  +  app/<load-balancer-name>/<load-balancer-id> is the final portion of the load balancer ARN\n  +  targetgroup/<target-group-name>/<target-group-id> is the final portion of the target group ARN.\n\n To find the ARN for an Application Load Balancer, use the [DescribeLoadBalancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html) API operation. To find the ARN for the target group, use the [DescribeTargetGroups](https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html) API operation.",
    }),
  ),
}).annotate({
  description:
    "Contains predefined metric specification information for a target tracking scaling policy for Application Auto Scaling.\n ``PredefinedMetricSpecification`` is a property of the [AWS::ApplicationAutoScaling::ScalingPolicy TargetTrackingScalingPolicyConfiguration](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-targettrackingscalingpolicyconfiguration.html) property type.",
  identifier: "PredefinedMetricSpecification",
});

const TargetTrackingScalingPolicyConfiguration = Schema.Struct({
  ScaleOutCooldown: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, to wait for a previous scale-out activity to take effect. For more information and for default values, see [Define cooldown periods](https://docs.aws.amazon.com/autoscaling/application/userguide/target-tracking-scaling-policy-overview.html#target-tracking-cooldown) in the *Application Auto Scaling User Guide*.",
    }).check(Schema.isInt()),
  ),
  TargetValue: Schema.Number.annotate({
    description:
      "The target value for the metric. Although this property accepts numbers of type Double, it won't accept values that are either too small or too large. Values must be in the range of -2^360 to 2^360. The value must be a valid number based on the choice of metric. For example, if the metric is CPU utilization, then the target value is a percent value that represents how much of the CPU can be used before scaling out.",
  }).check(Schema.isFinite()),
  CustomizedMetricSpecification: Schema.optionalKey(
    CustomizedMetricSpecification,
  ),
  DisableScaleIn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether scale in by the target tracking scaling policy is disabled. If the value is ``true``, scale in is disabled and the target tracking scaling policy won't remove capacity from the scalable target. Otherwise, scale in is enabled and the target tracking scaling policy can remove capacity from the scalable target. The default value is ``false``.",
    }),
  ),
  ScaleInCooldown: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, after a scale-in activity completes before another scale-in activity can start. For more information and for default values, see [Define cooldown periods](https://docs.aws.amazon.com/autoscaling/application/userguide/target-tracking-scaling-policy-overview.html#target-tracking-cooldown) in the *Application Auto Scaling User Guide*.",
    }).check(Schema.isInt()),
  ),
  PredefinedMetricSpecification: Schema.optionalKey(
    PredefinedMetricSpecification,
  ),
}).annotate({
  description:
    "``TargetTrackingScalingPolicyConfiguration`` is a property of the [AWS::ApplicationAutoScaling::ScalingPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html) resource that specifies a target tracking scaling policy configuration for Application Auto Scaling. Use a target tracking scaling policy to adjust the capacity of the specified scalable target in response to actual workloads, so that resource utilization remains at or near the target utilization value.\n For more information, see [Target tracking scaling policies](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html) in the *Application Auto Scaling User Guide*.",
  identifier: "TargetTrackingScalingPolicyConfiguration",
});

const StepAdjustment = Schema.Struct({
  MetricIntervalUpperBound: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.\n You must specify at least one upper or lower bound.",
    }).check(Schema.isFinite()),
  ),
  MetricIntervalLowerBound: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.\n You must specify at least one upper or lower bound.",
    }).check(Schema.isFinite()),
  ),
  ScalingAdjustment: Schema.Number.annotate({
    description:
      "The amount by which to scale. The adjustment is based on the value that you specified in the ``AdjustmentType`` property (either an absolute number or a percentage). A positive value adds to the current capacity and a negative number subtracts from the current capacity.",
  }).check(Schema.isInt()),
}).annotate({
  description:
    "``StepAdjustment`` specifies a step adjustment for the ``StepAdjustments`` property of the [AWS::ApplicationAutoScaling::ScalingPolicy StepScalingPolicyConfiguration](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-applicationautoscaling-scalingpolicy-stepscalingpolicyconfiguration.html) property type.\n For the following examples, suppose that you have an alarm with a breach threshold of 50:\n  +  To trigger a step adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.\n  +  To trigger a step adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.\n\n For more information, see [Step adjustments](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html#as-scaling-steps) in the *Application Auto Scaling User Guide*.\n You can find a sample template snippet in the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html#aws-resource-applicationautoscaling-scalingpolicy--examples) section of the ``AWS::ApplicationAutoScaling::ScalingPolicy`` documentation.",
  identifier: "StepAdjustment",
});

const StepScalingPolicyConfiguration = Schema.Struct({
  MetricAggregationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The aggregation type for the CloudWatch metrics. Valid values are ``Minimum``, ``Maximum``, and ``Average``. If the aggregation type is null, the value is treated as ``Average``.",
    }),
  ),
  Cooldown: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, to wait for a previous scaling activity to take effect. If not specified, the default value is 300. For more information, see [Cooldown period](https://docs.aws.amazon.com/autoscaling/application/userguide/step-scaling-policy-overview.html#step-scaling-cooldown) in the *Application Auto Scaling User Guide*.",
    }).check(Schema.isInt()),
  ),
  StepAdjustments: Schema.optionalKey(
    Schema.Array(StepAdjustment)
      .annotate({
        description:
          "A set of adjustments that enable you to scale based on the size of the alarm breach.\n At least one step adjustment is required if you are adding a new step scaling policy configuration.",
      })
      .check(Schema.isUnique()),
  ),
  MinAdjustmentMagnitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum value to scale by when the adjustment type is ``PercentChangeInCapacity``. For example, suppose that you create a step scaling policy to scale out an Amazon ECS service by 25 percent and you specify a ``MinAdjustmentMagnitude`` of 2. If the service has 4 tasks and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a ``MinAdjustmentMagnitude`` of 2, Application Auto Scaling scales out the service by 2 tasks.",
    }).check(Schema.isInt()),
  ),
  AdjustmentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies whether the ``ScalingAdjustment`` value in the ``StepAdjustment`` property is an absolute number or a percentage of the current capacity.",
    }),
  ),
}).annotate({
  description:
    "``StepScalingPolicyConfiguration`` is a property of the [AWS::ApplicationAutoScaling::ScalingPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html) resource that specifies a step scaling policy configuration for Application Auto Scaling.\n For more information, see [Step scaling policies](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html) in the *Application Auto Scaling User Guide*.",
  identifier: "StepScalingPolicyConfiguration",
});

const PredictiveScalingMetricDimension = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the dimension." }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the dimension." }),
  ),
}).annotate({
  description: "Describes the dimension of a metric.",
  identifier: "PredictiveScalingMetricDimension",
});

const PredictiveScalingMetric = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the metric." }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(PredictiveScalingMetricDimension).annotate({
      description: "Describes the dimensions of the metric.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({ description: "The namespace of the metric." }),
  ),
}).annotate({
  description: "Describes the scaling metric.",
  identifier: "PredictiveScalingMetric",
});

const PredictiveScalingMetricStat = Schema.Struct({
  Stat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in [Statistics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic) in the *Amazon CloudWatch User Guide*.\n The most commonly used metrics for predictive scaling are ``Average`` and ``Sum``.",
    }),
  ),
  Metric: Schema.optionalKey(PredictiveScalingMetric),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the [MetricDatum](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html) data type in the *Amazon CloudWatch API Reference*.",
    }),
  ),
}).annotate({
  description:
    "This structure defines the CloudWatch metric to return, along with the statistic and unit.",
  identifier: "PredictiveScalingMetricStat",
});

const PredictiveScalingMetricDataQuery = Schema.Struct({
  ReturnData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to return the timestamps and raw data values of this metric.\n If you use any math expressions, specify ``true`` for this value for only the final math expression that the metric specification is based on. You must specify ``false`` for ``ReturnData`` for all the other metrics and expressions used in the metric specification.\n If you are only retrieving metrics and not performing any math expressions, do not specify anything for ``ReturnData``. This sets it to its default (``true``).",
    }),
  ),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the ``Id`` of the other metrics to refer to those metrics, and can also use the ``Id`` of other expressions to use the result of those expressions.\n Conditional: Within each ``MetricDataQuery`` object, you must specify either ``Expression`` or ``MetricStat``, but not both.",
    }),
  ),
  Label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.",
    }),
  ),
  MetricStat: Schema.optionalKey(PredictiveScalingMetricStat),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A short name that identifies the object's results in the response. This name must be unique among all ``MetricDataQuery`` objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter.",
    }),
  ),
}).annotate({
  description:
    "The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.",
  identifier: "PredictiveScalingMetricDataQuery",
});

const PredictiveScalingCustomizedLoadMetric = Schema.Struct({
  MetricDataQueries: Schema.Array(PredictiveScalingMetricDataQuery)
    .annotate({ description: "" })
    .check(Schema.isUnique()),
}).annotate({
  description: "The customized load metric specification.",
  identifier: "PredictiveScalingCustomizedLoadMetric",
});

const PredictiveScalingPredefinedLoadMetric = Schema.Struct({
  PredefinedMetricType: Schema.String.annotate({
    description: "The metric type.",
  }),
  ResourceLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: "A label that uniquely identifies a target group.",
    }),
  ),
}).annotate({
  description:
    "Describes a load metric for a predictive scaling policy.\n When returned in the output of ``DescribePolicies``, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.\n The following predefined metrics are available for predictive scaling:\n  +   ``ECSServiceAverageCPUUtilization``\n  +   ``ECSServiceAverageMemoryUtilization``\n  +   ``ECSServiceCPUUtilization``\n  +   ``ECSServiceMemoryUtilization``\n  +   ``ECSServiceTotalCPUUtilization``\n  +   ``ECSServiceTotalMemoryUtilization``\n  +   ``ALBRequestCount``\n  +   ``ALBRequestCountPerTarget``\n  +   ``TotalALBRequestCount``",
  identifier: "PredictiveScalingPredefinedLoadMetric",
});

const PredictiveScalingPredefinedScalingMetric = Schema.Struct({
  PredefinedMetricType: Schema.String.annotate({
    description: "The metric type.",
  }),
  ResourceLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A label that uniquely identifies a specific target group from which to determine the average request count.",
    }),
  ),
}).annotate({
  description:
    "Describes a scaling metric for a predictive scaling policy.\n When returned in the output of ``DescribePolicies``, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.\n The following predefined metrics are available for predictive scaling:\n  +   ``ECSServiceAverageCPUUtilization``\n  +   ``ECSServiceAverageMemoryUtilization``\n  +   ``ECSServiceCPUUtilization``\n  +   ``ECSServiceMemoryUtilization``\n  +   ``ECSServiceTotalCPUUtilization``\n  +   ``ECSServiceTotalMemoryUtilization``\n  +   ``ALBRequestCount``\n  +   ``ALBRequestCountPerTarget``\n  +   ``TotalALBRequestCount``",
  identifier: "PredictiveScalingPredefinedScalingMetric",
});

const PredictiveScalingCustomizedCapacityMetric = Schema.Struct({
  MetricDataQueries: Schema.Array(PredictiveScalingMetricDataQuery)
    .annotate({
      description:
        "One or more metric data queries to provide data points for a metric specification.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "Represents a CloudWatch metric of your choosing for a predictive scaling policy.",
  identifier: "PredictiveScalingCustomizedCapacityMetric",
});

const PredictiveScalingCustomizedScalingMetric = Schema.Struct({
  MetricDataQueries: Schema.Array(PredictiveScalingMetricDataQuery)
    .annotate({
      description:
        "One or more metric data queries to provide data points for a metric specification.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "One or more metric data queries to provide data points for a metric specification.",
  identifier: "PredictiveScalingCustomizedScalingMetric",
});

const PredictiveScalingPredefinedMetricPair = Schema.Struct({
  PredefinedMetricType: Schema.String.annotate({
    description:
      "Indicates which metrics to use. There are two different types of metrics for each metric type: one is a load metric and one is a scaling metric.",
  }),
  ResourceLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A label that uniquely identifies a specific target group from which to determine the total and average request count.",
    }),
  ),
}).annotate({
  description:
    "Represents a metric pair for a predictive scaling policy.\n The following predefined metrics are available for predictive scaling:\n  +   ``ECSServiceAverageCPUUtilization``\n  +   ``ECSServiceAverageMemoryUtilization``\n  +   ``ECSServiceCPUUtilization``\n  +   ``ECSServiceMemoryUtilization``\n  +   ``ECSServiceTotalCPUUtilization``\n  +   ``ECSServiceTotalMemoryUtilization``\n  +   ``ALBRequestCount``\n  +   ``ALBRequestCountPerTarget``\n  +   ``TotalALBRequestCount``",
  identifier: "PredictiveScalingPredefinedMetricPair",
});

const PredictiveScalingMetricSpecification = Schema.Struct({
  CustomizedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedLoadMetric,
  ),
  PredefinedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedLoadMetric,
  ),
  TargetValue: Schema.Number.annotate({
    description: "Specifies the target utilization.",
  }).check(Schema.isFinite()),
  PredefinedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedScalingMetric,
  ),
  CustomizedCapacityMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedCapacityMetric,
  ),
  CustomizedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedScalingMetric,
  ),
  PredefinedMetricPairSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedMetricPair,
  ),
}).annotate({
  description:
    "This structure specifies the metrics and target utilization settings for a predictive scaling policy.\n You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.",
  identifier: "PredictiveScalingMetricSpecification",
});

const PredictiveScalingPolicyConfiguration = Schema.Struct({
  MaxCapacityBreachBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity. Defaults to ``HonorMaxCapacity`` if not specified.",
    }),
  ),
  MaxCapacityBuffer: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.\n Required if the ``MaxCapacityBreachBehavior`` property is set to ``IncreaseMaxCapacity``, and cannot be used otherwise.",
    }).check(Schema.isInt()),
  ),
  Mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The predictive scaling mode. Defaults to ``ForecastOnly`` if not specified.",
    }),
  ),
  MetricSpecifications: Schema.Array(PredictiveScalingMetricSpecification)
    .annotate({
      description:
        "This structure includes the metrics and target utilization to use for predictive scaling.\n This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.",
    })
    .check(Schema.isUnique()),
  SchedulingBufferTime: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, that the start time can be advanced.\n The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Represents a predictive scaling policy configuration. Predictive scaling is supported on Amazon ECS services.",
  identifier: "PredictiveScalingPolicyConfiguration",
});

export type AWSScalingPolicyProps = typeof AWSScalingPolicyPropsSchema.Type;

export const AWSScalingPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "applicationautoscaling",
    resource: "scalingpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["PolicyName"],
        ["ServiceNamespace"],
        ["ResourceId"],
        ["ScalableDimension"],
        ["ScalingTargetId"],
        ["PolicyType"],
      ],
    },
    stableOutputsOnUpdate: ["Arn"],
    primaryIdentifier: ["/properties/Arn", "/properties/ScalableDimension"],
  });

export const AWSScalingPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyType: Schema.String.annotate({
      description:
        "The scaling policy type.\n The following policy types are supported:\n ``TargetTrackingScaling``—Not supported for Amazon EMR\n ``StepScaling``—Not supported for DynamoDB, Amazon Comprehend, Lambda, Amazon Keyspaces, Amazon MSK, Amazon ElastiCache, or Neptune.\n ``PredictiveScaling``—Only supported for Amazon ECS",
    }),
    ResourceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the resource associated with the scaling policy. This string consists of the resource type and unique identifier.\n  +  ECS service - The resource type is ``service`` and the unique identifier is the cluster name and service name. Example: ``service/my-cluster/my-service``.\n  +  Spot Fleet - The resource type is ``spot-fleet-request`` and the unique identifier is the Spot Fleet request ID. Example: ``spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE``.\n  +  EMR cluster - The resource type is ``instancegroup`` and the unique identifier is the cluster ID and instance group ID. Example: ``instancegroup/j-2EEZNYKUA1NTV/ig-1791Y4E1L8YI0``.\n  +  AppStream 2.0 fleet - The resource type is ``fleet`` and the unique identifier is the fleet name. Example: ``fleet/sample-fleet``.\n  +  DynamoDB table - The resource type is ``table`` and the unique identifier is the table name. Example: ``table/my-table``.\n  +  DynamoDB global secondary index - The resource type is ``index`` and the unique identifier is the index name. Example: ``table/my-table/index/my-table-index``.\n  +  Aurora DB cluster - The resource type is ``cluster`` and the unique identifier is the cluster name. Example: ``cluster:my-db-cluster``.\n  +  SageMaker endpoint variant - The resource type is ``variant`` and the unique identifier is the resource ID. Example: ``endpoint/my-end-point/variant/KMeansClustering``.\n  +  Custom resources are not supported with a resource type. This parameter must specify the ``OutputValue`` from the CloudFormation template stack used to access the resources. The unique identifier is defined by the service provider. More information is available in our [GitHub repository](https://docs.aws.amazon.com/https://github.com/aws/aws-auto-scaling-custom-resource).\n  +  Amazon Comprehend document classification endpoint - The resource type and unique identifier are specified using the endpoint ARN. Example: ``arn:aws:comprehend:us-west-2:123456789012:document-classifier-endpoint/EXAMPLE``.\n  +  Amazon Comprehend entity recognizer endpoint - The resource type and unique identifier are specified using the endpoint ARN. Example: ``arn:aws:comprehend:us-west-2:123456789012:entity-recognizer-endpoint/EXAMPLE``.\n  +  Lambda provisioned concurrency - The resource type is ``function`` and the unique identifier is the function name with a function version or alias name suffix that is not ``$LATEST``. Example: ``function:my-function:prod`` or ``function:my-function:1``.\n  +  Amazon Keyspaces table - The resource type is ``table`` and the unique identifier is the table name. Example: ``keyspace/mykeyspace/table/mytable``.\n  +  Amazon MSK cluster - The resource type and unique identifier are specified using the cluster ARN. Example: ``arn:aws:kafka:us-east-1:123456789012:cluster/demo-cluster-1/6357e0b2-0e6a-4b86-a0b4-70df934c2e31-5``.\n  +  Amazon ElastiCache replication group - The resource type is ``replication-group`` and the unique identifier is the replication group name. Example: ``replication-group/mycluster``.\n  +  Amazon ElastiCache cache cluster - The resource type is ``cache-cluster`` and the unique identifier is the cache cluster name. Example: ``cache-cluster/mycluster``.\n  +  Neptune cluster - The resource type is ``cluster`` and the unique identifier is the cluster name. Example: ``cluster:mycluster``.\n  +  SageMaker serverless endpoint - The resource type is ``variant`` and the unique identifier is the resource ID. Example: ``endpoint/my-end-point/variant/KMeansClustering``.\n  +  SageMaker inference component - The resource type is ``inference-component`` and the unique identifier is the resource ID. Example: ``inference-component/my-inference-component``.\n  +  Pool of WorkSpaces - The resource type is ``workspacespool`` and the unique identifier is the pool ID. Example: ``workspacespool/wspool-123456``.",
      }),
    ),
    ScalingTargetId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("applicationautoscaling"),
              resource: Schema.Literal("scalabletarget"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The CloudFormation-generated ID of an Application Auto Scaling scalable target. For more information about the ID, see the Return Value section of the ``AWS::ApplicationAutoScaling::ScalableTarget`` resource.\n  You must specify either the ``ScalingTargetId`` property, or the ``ResourceId``, ``ScalableDimension``, and ``ServiceNamespace`` properties, but not both.",
        }),
      ]),
    ),
    PolicyName: Schema.String.annotate({
      description:
        "The name of the scaling policy.\n Updates to the name of a target tracking scaling policy are not supported, unless you also update the metric used for scaling. To change only a target tracking scaling policy's name, first delete the policy by removing the existing ``AWS::ApplicationAutoScaling::ScalingPolicy`` resource from the template and updating the stack. Then, recreate the resource with the same settings and a different name.",
    }),
    ServiceNamespace: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The namespace of the AWS service that provides the resource, or a ``custom-resource``.",
      }),
    ),
    ScalableDimension: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The scalable dimension. This string consists of the service namespace, resource type, and scaling property.\n  +  ``ecs:service:DesiredCount`` - The task count of an ECS service.\n  +  ``elasticmapreduce:instancegroup:InstanceCount`` - The instance count of an EMR Instance Group.\n  +  ``ec2:spot-fleet-request:TargetCapacity`` - The target capacity of a Spot Fleet.\n  +  ``appstream:fleet:DesiredCapacity`` - The capacity of an AppStream 2.0 fleet.\n  +  ``dynamodb:table:ReadCapacityUnits`` - The provisioned read capacity for a DynamoDB table.\n  +  ``dynamodb:table:WriteCapacityUnits`` - The provisioned write capacity for a DynamoDB table.\n  +  ``dynamodb:index:ReadCapacityUnits`` - The provisioned read capacity for a DynamoDB global secondary index.\n  +  ``dynamodb:index:WriteCapacityUnits`` - The provisioned write capacity for a DynamoDB global secondary index.\n  +  ``rds:cluster:ReadReplicaCount`` - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.\n  +  ``sagemaker:variant:DesiredInstanceCount`` - The number of EC2 instances for a SageMaker model endpoint variant.\n  +  ``custom-resource:ResourceType:Property`` - The scalable dimension for a custom resource provided by your own application or service.\n  +  ``comprehend:document-classifier-endpoint:DesiredInferenceUnits`` - The number of inference units for an Amazon Comprehend document classification endpoint.\n  +  ``comprehend:entity-recognizer-endpoint:DesiredInferenceUnits`` - The number of inference units for an Amazon Comprehend entity recognizer endpoint.\n  +  ``lambda:function:ProvisionedConcurrency`` - The provisioned concurrency for a Lambda function.\n  +  ``cassandra:table:ReadCapacityUnits`` - The provisioned read capacity for an Amazon Keyspaces table.\n  +  ``cassandra:table:WriteCapacityUnits`` - The provisioned write capacity for an Amazon Keyspaces table.\n  +  ``kafka:broker-storage:VolumeSize`` - The provisioned volume size (in GiB) for brokers in an Amazon MSK cluster.\n  +  ``elasticache:cache-cluster:Nodes`` - The number of nodes for an Amazon ElastiCache cache cluster.\n  +  ``elasticache:replication-group:NodeGroups`` - The number of node groups for an Amazon ElastiCache replication group.\n  +  ``elasticache:replication-group:Replicas`` - The number of replicas per node group for an Amazon ElastiCache replication group.\n  +  ``neptune:cluster:ReadReplicaCount`` - The count of read replicas in an Amazon Neptune DB cluster.\n  +  ``sagemaker:variant:DesiredProvisionedConcurrency`` - The provisioned concurrency for a SageMaker serverless endpoint.\n  +  ``sagemaker:inference-component:DesiredCopyCount`` - The number of copies across an endpoint for a SageMaker inference component.\n  +  ``workspaces:workspacespool:DesiredUserSessions`` - The number of user sessions for the WorkSpaces in the pool.",
      }),
    ),
    TargetTrackingScalingPolicyConfiguration: Schema.optionalKey(
      TargetTrackingScalingPolicyConfiguration,
    ),
    StepScalingPolicyConfiguration: Schema.optionalKey(
      StepScalingPolicyConfiguration,
    ),
    PredictiveScalingPolicyConfiguration: Schema.optionalKey(
      PredictiveScalingPolicyConfiguration,
    ),
  }),
  AWSScalingPolicyResourceSchema,
);

export type AWSScalingPolicyOutputs = typeof AWSScalingPolicyOutputsSchema.Type;

export const AWSScalingPolicyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ScalableDimension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The scalable dimension. This string consists of the service namespace, resource type, and scaling property.\n  +  ``ecs:service:DesiredCount`` - The task count of an ECS service.\n  +  ``elasticmapreduce:instancegroup:InstanceCount`` - The instance count of an EMR Instance Group.\n  +  ``ec2:spot-fleet-request:TargetCapacity`` - The target capacity of a Spot Fleet.\n  +  ``appstream:fleet:DesiredCapacity`` - The capacity of an AppStream 2.0 fleet.\n  +  ``dynamodb:table:ReadCapacityUnits`` - The provisioned read capacity for a DynamoDB table.\n  +  ``dynamodb:table:WriteCapacityUnits`` - The provisioned write capacity for a DynamoDB table.\n  +  ``dynamodb:index:ReadCapacityUnits`` - The provisioned read capacity for a DynamoDB global secondary index.\n  +  ``dynamodb:index:WriteCapacityUnits`` - The provisioned write capacity for a DynamoDB global secondary index.\n  +  ``rds:cluster:ReadReplicaCount`` - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.\n  +  ``sagemaker:variant:DesiredInstanceCount`` - The number of EC2 instances for a SageMaker model endpoint variant.\n  +  ``custom-resource:ResourceType:Property`` - The scalable dimension for a custom resource provided by your own application or service.\n  +  ``comprehend:document-classifier-endpoint:DesiredInferenceUnits`` - The number of inference units for an Amazon Comprehend document classification endpoint.\n  +  ``comprehend:entity-recognizer-endpoint:DesiredInferenceUnits`` - The number of inference units for an Amazon Comprehend entity recognizer endpoint.\n  +  ``lambda:function:ProvisionedConcurrency`` - The provisioned concurrency for a Lambda function.\n  +  ``cassandra:table:ReadCapacityUnits`` - The provisioned read capacity for an Amazon Keyspaces table.\n  +  ``cassandra:table:WriteCapacityUnits`` - The provisioned write capacity for an Amazon Keyspaces table.\n  +  ``kafka:broker-storage:VolumeSize`` - The provisioned volume size (in GiB) for brokers in an Amazon MSK cluster.\n  +  ``elasticache:cache-cluster:Nodes`` - The number of nodes for an Amazon ElastiCache cache cluster.\n  +  ``elasticache:replication-group:NodeGroups`` - The number of node groups for an Amazon ElastiCache replication group.\n  +  ``elasticache:replication-group:Replicas`` - The number of replicas per node group for an Amazon ElastiCache replication group.\n  +  ``neptune:cluster:ReadReplicaCount`` - The count of read replicas in an Amazon Neptune DB cluster.\n  +  ``sagemaker:variant:DesiredProvisionedConcurrency`` - The provisioned concurrency for a SageMaker serverless endpoint.\n  +  ``sagemaker:inference-component:DesiredCopyCount`` - The number of copies across an endpoint for a SageMaker inference component.\n  +  ``workspaces:workspacespool:DesiredUserSessions`` - The number of user sessions for the WorkSpaces in the pool.",
    }),
  ),
});

export type AWSScalingPolicyRequest = typeof AWSScalingPolicyRequestSchema.Type;

export const AWSScalingPolicyRequestSchema = Schema.Struct({
  PolicyType: Schema.String.annotate({
    description:
      "The scaling policy type.\n The following policy types are supported:\n ``TargetTrackingScaling``—Not supported for Amazon EMR\n ``StepScaling``—Not supported for DynamoDB, Amazon Comprehend, Lambda, Amazon Keyspaces, Amazon MSK, Amazon ElastiCache, or Neptune.\n ``PredictiveScaling``—Only supported for Amazon ECS",
  }),
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the resource associated with the scaling policy. This string consists of the resource type and unique identifier.\n  +  ECS service - The resource type is ``service`` and the unique identifier is the cluster name and service name. Example: ``service/my-cluster/my-service``.\n  +  Spot Fleet - The resource type is ``spot-fleet-request`` and the unique identifier is the Spot Fleet request ID. Example: ``spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE``.\n  +  EMR cluster - The resource type is ``instancegroup`` and the unique identifier is the cluster ID and instance group ID. Example: ``instancegroup/j-2EEZNYKUA1NTV/ig-1791Y4E1L8YI0``.\n  +  AppStream 2.0 fleet - The resource type is ``fleet`` and the unique identifier is the fleet name. Example: ``fleet/sample-fleet``.\n  +  DynamoDB table - The resource type is ``table`` and the unique identifier is the table name. Example: ``table/my-table``.\n  +  DynamoDB global secondary index - The resource type is ``index`` and the unique identifier is the index name. Example: ``table/my-table/index/my-table-index``.\n  +  Aurora DB cluster - The resource type is ``cluster`` and the unique identifier is the cluster name. Example: ``cluster:my-db-cluster``.\n  +  SageMaker endpoint variant - The resource type is ``variant`` and the unique identifier is the resource ID. Example: ``endpoint/my-end-point/variant/KMeansClustering``.\n  +  Custom resources are not supported with a resource type. This parameter must specify the ``OutputValue`` from the CloudFormation template stack used to access the resources. The unique identifier is defined by the service provider. More information is available in our [GitHub repository](https://docs.aws.amazon.com/https://github.com/aws/aws-auto-scaling-custom-resource).\n  +  Amazon Comprehend document classification endpoint - The resource type and unique identifier are specified using the endpoint ARN. Example: ``arn:aws:comprehend:us-west-2:123456789012:document-classifier-endpoint/EXAMPLE``.\n  +  Amazon Comprehend entity recognizer endpoint - The resource type and unique identifier are specified using the endpoint ARN. Example: ``arn:aws:comprehend:us-west-2:123456789012:entity-recognizer-endpoint/EXAMPLE``.\n  +  Lambda provisioned concurrency - The resource type is ``function`` and the unique identifier is the function name with a function version or alias name suffix that is not ``$LATEST``. Example: ``function:my-function:prod`` or ``function:my-function:1``.\n  +  Amazon Keyspaces table - The resource type is ``table`` and the unique identifier is the table name. Example: ``keyspace/mykeyspace/table/mytable``.\n  +  Amazon MSK cluster - The resource type and unique identifier are specified using the cluster ARN. Example: ``arn:aws:kafka:us-east-1:123456789012:cluster/demo-cluster-1/6357e0b2-0e6a-4b86-a0b4-70df934c2e31-5``.\n  +  Amazon ElastiCache replication group - The resource type is ``replication-group`` and the unique identifier is the replication group name. Example: ``replication-group/mycluster``.\n  +  Amazon ElastiCache cache cluster - The resource type is ``cache-cluster`` and the unique identifier is the cache cluster name. Example: ``cache-cluster/mycluster``.\n  +  Neptune cluster - The resource type is ``cluster`` and the unique identifier is the cluster name. Example: ``cluster:mycluster``.\n  +  SageMaker serverless endpoint - The resource type is ``variant`` and the unique identifier is the resource ID. Example: ``endpoint/my-end-point/variant/KMeansClustering``.\n  +  SageMaker inference component - The resource type is ``inference-component`` and the unique identifier is the resource ID. Example: ``inference-component/my-inference-component``.\n  +  Pool of WorkSpaces - The resource type is ``workspacespool`` and the unique identifier is the pool ID. Example: ``workspacespool/wspool-123456``.",
    }),
  ),
  ScalingTargetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CloudFormation-generated ID of an Application Auto Scaling scalable target. For more information about the ID, see the Return Value section of the ``AWS::ApplicationAutoScaling::ScalableTarget`` resource.\n  You must specify either the ``ScalingTargetId`` property, or the ``ResourceId``, ``ScalableDimension``, and ``ServiceNamespace`` properties, but not both.",
    }),
  ),
  PolicyName: Schema.String.annotate({
    description:
      "The name of the scaling policy.\n Updates to the name of a target tracking scaling policy are not supported, unless you also update the metric used for scaling. To change only a target tracking scaling policy's name, first delete the policy by removing the existing ``AWS::ApplicationAutoScaling::ScalingPolicy`` resource from the template and updating the stack. Then, recreate the resource with the same settings and a different name.",
  }),
  ServiceNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace of the AWS service that provides the resource, or a ``custom-resource``.",
    }),
  ),
  ScalableDimension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The scalable dimension. This string consists of the service namespace, resource type, and scaling property.\n  +  ``ecs:service:DesiredCount`` - The task count of an ECS service.\n  +  ``elasticmapreduce:instancegroup:InstanceCount`` - The instance count of an EMR Instance Group.\n  +  ``ec2:spot-fleet-request:TargetCapacity`` - The target capacity of a Spot Fleet.\n  +  ``appstream:fleet:DesiredCapacity`` - The capacity of an AppStream 2.0 fleet.\n  +  ``dynamodb:table:ReadCapacityUnits`` - The provisioned read capacity for a DynamoDB table.\n  +  ``dynamodb:table:WriteCapacityUnits`` - The provisioned write capacity for a DynamoDB table.\n  +  ``dynamodb:index:ReadCapacityUnits`` - The provisioned read capacity for a DynamoDB global secondary index.\n  +  ``dynamodb:index:WriteCapacityUnits`` - The provisioned write capacity for a DynamoDB global secondary index.\n  +  ``rds:cluster:ReadReplicaCount`` - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.\n  +  ``sagemaker:variant:DesiredInstanceCount`` - The number of EC2 instances for a SageMaker model endpoint variant.\n  +  ``custom-resource:ResourceType:Property`` - The scalable dimension for a custom resource provided by your own application or service.\n  +  ``comprehend:document-classifier-endpoint:DesiredInferenceUnits`` - The number of inference units for an Amazon Comprehend document classification endpoint.\n  +  ``comprehend:entity-recognizer-endpoint:DesiredInferenceUnits`` - The number of inference units for an Amazon Comprehend entity recognizer endpoint.\n  +  ``lambda:function:ProvisionedConcurrency`` - The provisioned concurrency for a Lambda function.\n  +  ``cassandra:table:ReadCapacityUnits`` - The provisioned read capacity for an Amazon Keyspaces table.\n  +  ``cassandra:table:WriteCapacityUnits`` - The provisioned write capacity for an Amazon Keyspaces table.\n  +  ``kafka:broker-storage:VolumeSize`` - The provisioned volume size (in GiB) for brokers in an Amazon MSK cluster.\n  +  ``elasticache:cache-cluster:Nodes`` - The number of nodes for an Amazon ElastiCache cache cluster.\n  +  ``elasticache:replication-group:NodeGroups`` - The number of node groups for an Amazon ElastiCache replication group.\n  +  ``elasticache:replication-group:Replicas`` - The number of replicas per node group for an Amazon ElastiCache replication group.\n  +  ``neptune:cluster:ReadReplicaCount`` - The count of read replicas in an Amazon Neptune DB cluster.\n  +  ``sagemaker:variant:DesiredProvisionedConcurrency`` - The provisioned concurrency for a SageMaker serverless endpoint.\n  +  ``sagemaker:inference-component:DesiredCopyCount`` - The number of copies across an endpoint for a SageMaker inference component.\n  +  ``workspaces:workspacespool:DesiredUserSessions`` - The number of user sessions for the WorkSpaces in the pool.",
    }),
  ),
  TargetTrackingScalingPolicyConfiguration: Schema.optionalKey(
    TargetTrackingScalingPolicyConfiguration,
  ),
  StepScalingPolicyConfiguration: Schema.optionalKey(
    StepScalingPolicyConfiguration,
  ),
  PredictiveScalingPolicyConfiguration: Schema.optionalKey(
    PredictiveScalingPolicyConfiguration,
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
  service: Schema.tag("applicationautoscaling"),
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
   * The ScalableDimension getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScalableDimension() {
    return this.readOutput(
      "ScalableDimension",
      Schema.requiredKey(
        AWSScalingPolicyOutputsSchema.fields.ScalableDimension,
      ),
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
