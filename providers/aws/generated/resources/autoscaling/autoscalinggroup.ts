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
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const LifecycleHookSpecification = Schema.Struct({
  LifecycleHookName: Schema.String.annotate({
    description: "The name of the lifecycle hook.",
  }),
  LifecycleTransition: Schema.String.annotate({
    description:
      "The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.\n  +  To create a lifecycle hook for scale-out events, specify ``autoscaling:EC2_INSTANCE_LAUNCHING``.\n  +  To create a lifecycle hook for scale-in events, specify ``autoscaling:EC2_INSTANCE_TERMINATING``.",
  }),
  HeartbeatTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from ``30`` to ``7200`` seconds. The default value is ``3600`` seconds (1 hour).",
    }).check(Schema.isInt()),
  ),
  NotificationMetadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.",
    }),
  ),
  DefaultResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is ``ABANDON``.\n Valid values: ``CONTINUE`` | ``ABANDON``",
    }),
  ),
  NotificationTargetARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sns"),
            resource: Schema.Literal("topic"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TopicArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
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
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.",
      }),
    ]),
  ),
  RoleARN: Schema.optionalKey(
    Schema.Union([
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
      Schema.String.annotate({
        description:
          "The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see [Prepare to add a lifecycle hook to your Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.",
      }),
    ]),
  ),
}).annotate({
  description:
    "``LifecycleHookSpecification`` specifies a lifecycle hook for the ``LifecycleHookSpecificationList`` property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource. A lifecycle hook specifies actions to perform when Amazon EC2 Auto Scaling launches or terminates instances.\n For more information, see [Amazon EC2 Auto Scaling lifecycle hooks](https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html) in the *Amazon EC2 Auto Scaling User Guide*. You can find a sample template snippet in the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-as-lifecyclehook.html#aws-resource-as-lifecyclehook--examples) section of the ``AWS::AutoScaling::LifecycleHook`` resource.",
  identifier: "LifecycleHookSpecification",
});

const AvailabilityZoneImpairmentPolicy = Schema.Struct({
  ZonalShiftEnabled: Schema.Boolean.annotate({
    description: "If ``true``, enable zonal shift for your Auto Scaling group.",
  }),
  ImpairedZoneHealthCheckBehavior: Schema.Literals([
    "IgnoreUnhealthy",
    "ReplaceUnhealthy",
  ]).annotate({
    description:
      "Specifies the health check behavior for the impaired Availability Zone in an active zonal shift. If you select ``Replace unhealthy``, instances that appear unhealthy will be replaced in all Availability Zones. If you select ``Ignore unhealthy``, instances will not be replaced in the Availability Zone with the active zonal shift. For more information, see [Auto Scaling group zonal shift](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-zonal-shift.html) in the *Amazon EC2 Auto Scaling User Guide*.",
  }),
}).annotate({
  description: "Describes an Availability Zone impairment policy.",
  identifier: "AvailabilityZoneImpairmentPolicy",
});

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description:
      "The Availability Zone IDs where the Auto Scaling group can launch instances.",
  })
  .check(Schema.isUnique());

const ResourceInputAlternatives = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
]).annotate({
  description: "The Amazon Resource Name (ARN) of the Amazon SNS topic.",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "A list of event types that send a notification. Event types can include any of the following types.\n *Allowed values*:\n  +   ``autoscaling:EC2_INSTANCE_LAUNCH``\n  +   ``autoscaling:EC2_INSTANCE_LAUNCH_ERROR``\n  +   ``autoscaling:EC2_INSTANCE_TERMINATE``\n  +   ``autoscaling:EC2_INSTANCE_TERMINATE_ERROR``\n  +   ``autoscaling:TEST_NOTIFICATION``",
});

const NotificationConfiguration = Schema.Struct({
  TopicARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    ResourceInputAlternatives,
  ]),
  NotificationTypes: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description:
    "A structure that specifies an Amazon SNS notification configuration for the ``NotificationConfigurations`` property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.\n For an example template snippet, see [Configure Amazon EC2 Auto Scaling resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-auto-scaling.html).\n For more information, see [Get Amazon SNS notifications when your Auto Scaling group scales](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ASGettingNotifications.html) in the *Amazon EC2 Auto Scaling User Guide*.",
  identifier: "NotificationConfiguration",
});

const RetentionTriggers = Schema.Struct({
  TerminateHookAbandon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the action when a termination lifecycle hook is abandoned due to failure, timeout, or explicit abandonment (calling CompleteLifecycleAction).\n  Set to ``retain`` to move instances to a retained state. Set to ``terminate`` for default termination behavior.\n  Retained instances don't count toward desired capacity and remain until you call ``TerminateInstanceInAutoScalingGroup``.",
    }),
  ),
}).annotate({
  description:
    "Defines the specific triggers that cause instances to be retained in a Retained state rather than terminated. Each trigger corresponds to a different failure scenario during the instance lifecycle. This allows fine-grained control over when to preserve instances for manual intervention.",
  identifier: "RetentionTriggers",
});

const InstanceLifecyclePolicy = Schema.Struct({
  RetentionTriggers: Schema.optionalKey(RetentionTriggers),
}).annotate({
  description:
    "The instance lifecycle policy for the Auto Scaling group. This policy controls instance behavior when an instance transitions through its lifecycle states. Configure retention triggers to specify when instances should move to a ``Retained`` state instead of automatic termination.\n For more information, see [Control instance retention with instance lifecycle policies](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-lifecycle-policy.html) in the *Amazon EC2 Auto Scaling User Guide*.",
  identifier: "InstanceLifecyclePolicy",
});

const LaunchTemplateSpecification = Schema.Struct({
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch template.\n You must specify the ``LaunchTemplateName`` or the ``LaunchTemplateID``, but not both.",
    }),
  ),
  Version: Schema.String.annotate({
    description:
      "The version number of the launch template.\n Specifying ``$Latest`` or ``$Default`` for the template version number is not supported. However, you can specify ``LatestVersionNumber`` or ``DefaultVersionNumber`` using the ``Fn::GetAtt`` intrinsic function. For more information, see [Fn::GetAtt](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-getatt.html).\n  For an example of using the ``Fn::GetAtt`` function, see the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html#aws-resource-autoscaling-autoscalinggroup--examples) section of the ``AWS::AutoScaling::AutoScalingGroup`` resource.",
  }),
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
      Schema.String.annotate({
        description:
          "The ID of the launch template.\n You must specify the ``LaunchTemplateID`` or the ``LaunchTemplateName``, but not both.",
      }),
    ]),
  ),
}).annotate({
  description:
    "Specifies a launch template to use when provisioning EC2 instances for an Auto Scaling group.\n You must specify the following:\n  +  The ID or the name of the launch template, but not both.\n  +  The version of the launch template.\n\n ``LaunchTemplateSpecification`` is property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource. It is also a property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplate.html) and [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property types.\n For information about creating a launch template, see [AWS::EC2::LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-launchtemplate.html) and [Create a launch template for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html) in the *Amazon EC2 Auto Scaling User Guide*.\n For examples of launch templates, see [Create launch templates](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-launch-templates.html).",
  identifier: "LaunchTemplateSpecification",
});

const InstancesDistribution = Schema.Struct({
  OnDemandAllocationStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.\n The following lists the valid values:\n  + lowest-price Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify InstanceRequirements. + prioritized You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify InstanceRequirements and cannot be used for groups that do.",
    }),
  ),
  OnDemandBaseCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.\n This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.\n Default: 0\n  An update to this setting means a gradual replacement of instances to adjust the current On-Demand Instance levels. When replacing instances, Amazon EC2 Auto Scaling launches new instances before terminating the previous ones.",
    }).check(Schema.isInt()),
  ),
  OnDemandPercentageAboveBaseCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond ``OnDemandBaseCapacity``. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.\n Default: 100\n  An update to this setting means a gradual replacement of instances to adjust the current On-Demand and Spot Instance levels for your additional capacity higher than the base capacity. When replacing instances, Amazon EC2 Auto Scaling launches new instances before terminating the previous ones.",
    }).check(Schema.isInt()),
  ),
  SpotInstancePools: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the ``SpotAllocationStrategy`` is ``lowest-price``. Value must be in the range of 1–20.\n Default: 2",
    }).check(Schema.isInt()),
  ),
  SpotAllocationStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.\n The following lists the valid values:\n  + capacity-optimized Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use capacity-optimized-prioritized. + capacity-optimized-prioritized You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to prioritized, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify InstanceRequirements. + lowest-price Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the SpotInstancePools property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity. + price-capacity-optimized (recommended) The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.",
    }),
  ),
  SpotMaxPrice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.\n  If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.\n  Valid Range: Minimum value of 0.001',
    }),
  ),
}).annotate({
  description:
    "Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.\n For more information, see [Auto Scaling groups with multiple instance types and purchase options](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html) in the *Amazon EC2 Auto Scaling User Guide*.\n ``InstancesDistribution`` is a property of the [AWS::AutoScaling::AutoScalingGroup MixedInstancesPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-mixedinstancespolicy.html) property type.",
  identifier: "InstancesDistribution",
});

const LaunchTemplateSpecification_1 = Schema.Struct({
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch template.\n You must specify the ``LaunchTemplateName`` or the ``LaunchTemplateID``, but not both.",
    }),
  ),
  Version: Schema.String.annotate({
    description:
      "The version number of the launch template.\n Specifying ``$Latest`` or ``$Default`` for the template version number is not supported. However, you can specify ``LatestVersionNumber`` or ``DefaultVersionNumber`` using the ``Fn::GetAtt`` intrinsic function. For more information, see [Fn::GetAtt](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-getatt.html).\n  For an example of using the ``Fn::GetAtt`` function, see the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html#aws-resource-autoscaling-autoscalinggroup--examples) section of the ``AWS::AutoScaling::AutoScalingGroup`` resource.",
  }),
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
      Schema.String.annotate({
        description:
          "The ID of the launch template.\n You must specify the ``LaunchTemplateID`` or the ``LaunchTemplateName``, but not both.",
      }),
    ]),
  ),
}).annotate({
  description:
    "Specifies a launch template to use when provisioning EC2 instances for an Auto Scaling group.\n You must specify the following:\n  +  The ID or the name of the launch template, but not both.\n  +  The version of the launch template.\n\n ``LaunchTemplateSpecification`` is property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource. It is also a property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplate.html) and [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property types.\n For information about creating a launch template, see [AWS::EC2::LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-launchtemplate.html) and [Create a launch template for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html) in the *Amazon EC2 Auto Scaling User Guide*.\n For examples of launch templates, see [Create launch templates](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-launch-templates.html).",
  identifier: "LaunchTemplateSpecification_1",
});

const LaunchTemplateSpecification_2 = Schema.Struct({
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch template.\n You must specify the ``LaunchTemplateName`` or the ``LaunchTemplateID``, but not both.",
    }),
  ),
  Version: Schema.String.annotate({
    description:
      "The version number of the launch template.\n Specifying ``$Latest`` or ``$Default`` for the template version number is not supported. However, you can specify ``LatestVersionNumber`` or ``DefaultVersionNumber`` using the ``Fn::GetAtt`` intrinsic function. For more information, see [Fn::GetAtt](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-getatt.html).\n  For an example of using the ``Fn::GetAtt`` function, see the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html#aws-resource-autoscaling-autoscalinggroup--examples) section of the ``AWS::AutoScaling::AutoScalingGroup`` resource.",
  }),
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
      Schema.String.annotate({
        description:
          "The ID of the launch template.\n You must specify the ``LaunchTemplateID`` or the ``LaunchTemplateName``, but not both.",
      }),
    ]),
  ),
}).annotate({
  description:
    "Specifies a launch template to use when provisioning EC2 instances for an Auto Scaling group.\n You must specify the following:\n  +  The ID or the name of the launch template, but not both.\n  +  The version of the launch template.\n\n ``LaunchTemplateSpecification`` is property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource. It is also a property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplate.html) and [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property types.\n For information about creating a launch template, see [AWS::EC2::LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-launchtemplate.html) and [Create a launch template for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html) in the *Amazon EC2 Auto Scaling User Guide*.\n For examples of launch templates, see [Create launch templates](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-launch-templates.html).",
  identifier: "LaunchTemplateSpecification_2",
});

const MemoryGiBPerVCpuRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({ description: "The memory minimum in GiB." }).check(
      Schema.isFinite(),
    ),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ description: "The memory maximum in GiB." }).check(
      Schema.isFinite(),
    ),
  ),
}).annotate({
  description:
    "``MemoryGiBPerVCpuRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum amount of memory per vCPU for an instance type, in GiB.",
  identifier: "MemoryGiBPerVCpuRequest",
});

const VCpuCountRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum number of vCPUs.",
    }).check(Schema.isInt()),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of vCPUs.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "``VCpuCountRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum number of vCPUs for an instance type.",
  identifier: "VCpuCountRequest",
});

const MemoryMiBRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({ description: "The memory minimum in MiB." }).check(
      Schema.isInt(),
    ),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ description: "The memory maximum in MiB." }).check(
      Schema.isInt(),
    ),
  ),
}).annotate({
  description:
    "``MemoryMiBRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum instance memory size for an instance type, in MiB.",
  identifier: "MemoryMiBRequest",
});

const NetworkInterfaceCountRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum number of network interfaces.",
    }).check(Schema.isInt()),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of network interfaces.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "``NetworkInterfaceCountRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum number of network interfaces for an instance type.",
  identifier: "NetworkInterfaceCountRequest",
});

const AcceleratorCountRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({ description: "The minimum value." }).check(
      Schema.isInt(),
    ),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ description: "The maximum value." }).check(
      Schema.isInt(),
    ),
  ),
}).annotate({
  description:
    "``AcceleratorCountRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum number of accelerators for an instance type.",
  identifier: "AcceleratorCountRequest",
});

const NetworkBandwidthGbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of network bandwidth, in gigabits per second (Gbps).",
    }).check(Schema.isFinite()),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of network bandwidth, in gigabits per second (Gbps).",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description:
    "``NetworkBandwidthGbpsRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum network bandwidth for an instance type, in Gbps.\n  Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see [Available instance bandwidth](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth) in the *Amazon EC2 User Guide for Linux Instances*.",
  identifier: "NetworkBandwidthGbpsRequest",
});

const PerformanceFactorReferenceRequest = Schema.Struct({
  InstanceFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The instance family to use as a baseline reference.\n  Make sure that you specify the correct value for the instance family. The instance family is everything before the period (.) in the instance type name. For example, in the instance ``c6i.large``, the instance family is ``c6i``, not ``c6``. For more information, see [Amazon EC2 instance type naming conventions](https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html) in *Amazon EC2 Instance Types*.\n  The following instance types are *not supported* for performance protection.\n  +   ``c1``\n  +   ``g3| g3s``\n  +   ``hpc7g``\n  +   ``m1| m2``\n  +   ``mac1 | mac2 | mac2-m1ultra | mac2-m2 | mac2-m2pro``\n  +   ``p3dn | p4d | p5``\n  +   ``t1``\n  +   ``u-12tb1 | u-18tb1 | u-24tb1 | u-3tb1 | u-6tb1 | u-9tb1 | u7i-12tb | u7in-16tb | u7in-24tb | u7in-32tb``\n\n If you performance protection by specifying a supported instance family, the returned instance types will exclude the preceding unsupported instance families.\n If you specify an unsupported instance family as a value for baseline performance, the API returns an empty response.",
    }),
  ),
}).annotate({
  description:
    "Specify an instance family to use as the baseline reference for CPU performance. All instance types that All instance types that match your specified attributes will be compared against the CPU performance of the referenced instance family, regardless of CPU manufacturer or architecture differences.\n  Currently only one instance family can be specified in the list.",
  identifier: "PerformanceFactorReferenceRequest",
});

const PerformanceFactorReferenceSetRequest = Schema.Array(
  PerformanceFactorReferenceRequest,
).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "PerformanceFactorReferenceSetRequest",
  }),
);

const CpuPerformanceFactorRequest = Schema.Struct({
  References: Schema.optionalKey(PerformanceFactorReferenceSetRequest),
}).annotate({
  description:
    "The CPU performance to consider, using an instance family as the baseline reference.",
  identifier: "CpuPerformanceFactorRequest",
});

const BaselinePerformanceFactorsRequest = Schema.Struct({
  Cpu: Schema.optionalKey(CpuPerformanceFactorRequest),
}).annotate({
  description:
    "The baseline performance to consider, using an instance family as a baseline reference. The instance family establishes the lowest acceptable level of performance. Auto Scaling uses this baseline to guide instance type selection, but there is no guarantee that the selected instance types will always exceed the baseline for every application.\n Currently, this parameter only supports CPU performance as a baseline performance factor. For example, specifying ``c6i`` uses the CPU performance of the ``c6i`` family as the baseline reference.",
  identifier: "BaselinePerformanceFactorsRequest",
});

const BaselineEbsBandwidthMbpsRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({ description: "The minimum value in Mbps." }).check(
      Schema.isInt(),
    ),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ description: "The maximum value in Mbps." }).check(
      Schema.isInt(),
    ),
  ),
}).annotate({
  description:
    "``BaselineEbsBandwidthMbpsRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum baseline bandwidth performance for an instance type, in Mbps.",
  identifier: "BaselineEbsBandwidthMbpsRequest",
});

const AcceleratorTotalMemoryMiBRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({ description: "The memory minimum in MiB." }).check(
      Schema.isInt(),
    ),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ description: "The memory maximum in MiB." }).check(
      Schema.isInt(),
    ),
  ),
}).annotate({
  description:
    "``AcceleratorTotalMemoryMiBRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum total memory size for the accelerators for an instance type, in MiB.",
  identifier: "AcceleratorTotalMemoryMiBRequest",
});

const TotalLocalStorageGBRequest = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({ description: "The storage minimum in GB." }).check(
      Schema.isFinite(),
    ),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ description: "The storage maximum in GB." }).check(
      Schema.isFinite(),
    ),
  ),
}).annotate({
  description:
    "``TotalLocalStorageGBRequest`` is a property of the ``InstanceRequirements`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property type that describes the minimum and maximum total local storage size for an instance type, in GB.",
  identifier: "TotalLocalStorageGBRequest",
});

const InstanceRequirements = Schema.Struct({
  InstanceGenerations: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Indicates whether current or previous generation instance types are included.\n  +  For current generation instance types, specify ``current``. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.\n  +  For previous generation instance types, specify ``previous``.\n\n Default: Any current or previous generation",
      })
      .check(Schema.isUnique()),
  ),
  AcceleratorTypes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Lists the accelerator types that must be on an instance type.\n  +  For instance types with GPU accelerators, specify ``gpu``.\n  +  For instance types with FPGA accelerators, specify ``fpga``.\n  +  For instance types with inference accelerators, specify ``inference``.\n\n Default: Any accelerator type",
      })
      .check(Schema.isUnique()),
  ),
  MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
  AcceleratorManufacturers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Indicates whether instance types must have accelerators by specific manufacturers.\n  +  For instance types with NVIDIA devices, specify ``nvidia``.\n  +  For instance types with AMD devices, specify ``amd``.\n  +  For instance types with AWS devices, specify ``amazon-web-services``.\n  +  For instance types with Xilinx devices, specify ``xilinx``.\n\n Default: Any manufacturer",
      })
      .check(Schema.isUnique()),
  ),
  VCpuCount: VCpuCountRequest,
  LocalStorage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see [Amazon EC2 instance store](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html) in the *Amazon EC2 User Guide*.\n Default: ``included``",
    }),
  ),
  CpuManufacturers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Lists which specific CPU manufacturers to include.\n  +  For instance types with Intel CPUs, specify ``intel``.\n  +  For instance types with AMD CPUs, specify ``amd``.\n  +  For instance types with AWS CPUs, specify ``amazon-web-services``.\n  +  For instance types with Apple CPUs, specify ``apple``.\n\n  Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template.\n  Default: Any manufacturer",
      })
      .check(Schema.isUnique()),
  ),
  BareMetal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether bare metal instance types are included, excluded, or required.\n Default: ``excluded``",
    }),
  ),
  RequireHibernateSupport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether instance types must provide On-Demand Instance hibernation support.\n Default: ``false``",
    }),
  ),
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Price protection] The price protection threshold for Spot Instances, as a percentage of an identified On-Demand price. The identified On-Demand price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified price is from either the lowest priced current generation instance types or, failing that, the lowest priced previous generation instance types that match your attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price exceeds your specified threshold.\n The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage.\n If you set ``DesiredCapacityType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is based on the per-vCPU or per-memory price instead of the per instance price.\n  Only one of ``SpotMaxPricePercentageOverLowestPrice`` or ``MaxSpotPriceAsPercentageOfOptimalOnDemandPrice`` can be specified. If you don't specify either, Amazon EC2 Auto Scaling will automatically apply optimal price protection to consistently select from a wide range of instance types. To indicate no price protection threshold for Spot Instances, meaning you want to consider all instance types that match your attributes, include one of these parameters and specify a high value, such as ``999999``.",
    }).check(Schema.isInt()),
  ),
  OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Price protection] The price protection threshold for On-Demand Instances, as a percentage higher than an identified On-Demand price. The identified On-Demand price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified price is from either the lowest priced current generation instance types or, failing that, the lowest priced previous generation instance types that match your attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price exceeds your specified threshold.\n The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage.\n To turn off price protection, specify a high value, such as ``999999``.\n If you set ``DesiredCapacityType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per instance price.\n Default: ``20``",
    }).check(Schema.isInt()),
  ),
  MemoryMiB: MemoryMiBRequest,
  LocalStorageTypes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Indicates the type of local storage that is required.\n  +  For instance types with hard disk drive (HDD) storage, specify ``hdd``.\n  +  For instance types with solid state drive (SSD) storage, specify ``ssd``.\n\n Default: Any local storage type",
      })
      .check(Schema.isUnique()),
  ),
  NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
  ExcludedInstanceTypes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (``*``), to exclude an instance family, type, size, or generation. The following are examples: ``m5.8xlarge``, ``c5*.*``, ``m5a.*``, ``r*``, ``*3*``.\n For example, if you specify ``c5*``, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify ``m5a.*``, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.\n  If you specify ``ExcludedInstanceTypes``, you can't specify ``AllowedInstanceTypes``.\n  Default: No excluded instance types",
      })
      .check(Schema.isUnique()),
  ),
  AllowedInstanceTypes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.\n You can use strings with one or more wild cards, represented by an asterisk (``*``), to allow an instance type, size, or generation. The following are examples: ``m5.8xlarge``, ``c5*.*``, ``m5a.*``, ``r*``, ``*3*``.\n For example, if you specify ``c5*``, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify ``m5a.*``, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.\n  If you specify ``AllowedInstanceTypes``, you can't specify ``ExcludedInstanceTypes``.\n  Default: All instance types",
      })
      .check(Schema.isUnique()),
  ),
  AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
  NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
  BaselinePerformanceFactors: Schema.optionalKey(
    BaselinePerformanceFactorsRequest,
  ),
  BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbpsRequest),
  SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Price protection] The price protection threshold for Spot Instances, as a percentage higher than an identified Spot price. The identified Spot price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified price is from either the lowest priced current generation instance types or, failing that, the lowest priced previous generation instance types that match your attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price exceeds your specified threshold.\n The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage.\n If you set ``DesiredCapacityType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is based on the per-vCPU or per-memory price instead of the per instance price.\n  Only one of ``SpotMaxPricePercentageOverLowestPrice`` or ``MaxSpotPriceAsPercentageOfOptimalOnDemandPrice`` can be specified. If you don't specify either, Amazon EC2 Auto Scaling will automatically apply optimal price protection to consistently select from a wide range of instance types. To indicate no price protection threshold for Spot Instances, meaning you want to consider all instance types that match your attributes, include one of these parameters and specify a high value, such as ``999999``.",
    }).check(Schema.isInt()),
  ),
  AcceleratorNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Lists the accelerators that must be on an instance type.\n  +  For instance types with NVIDIA A100 GPUs, specify ``a100``.\n  +  For instance types with NVIDIA V100 GPUs, specify ``v100``.\n  +  For instance types with NVIDIA K80 GPUs, specify ``k80``.\n  +  For instance types with NVIDIA T4 GPUs, specify ``t4``.\n  +  For instance types with NVIDIA M60 GPUs, specify ``m60``.\n  +  For instance types with AMD Radeon Pro V520 GPUs, specify ``radeon-pro-v520``.\n  +  For instance types with Xilinx VU9P FPGAs, specify ``vu9p``.\n\n Default: Any accelerator",
      })
      .check(Schema.isUnique()),
  ),
  AcceleratorTotalMemoryMiB: Schema.optionalKey(
    AcceleratorTotalMemoryMiBRequest,
  ),
  BurstablePerformance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether burstable performance instance types are included, excluded, or required. For more information, see [Burstable performance instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html) in the *Amazon EC2 User Guide*.\n Default: ``excluded``",
    }),
  ),
  TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
}).annotate({
  description:
    "The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.\n When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.\n To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:\n  +  ``AllowedInstanceTypes`` - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.\n  +  ``ExcludedInstanceTypes`` - The instance types to exclude from the list, even if they match your specified attributes.\n\n  You must specify ``VCpuCount`` and ``MemoryMiB``. All other attributes are optional. Any unspecified optional attribute is set to its default.\n  For an example template, see [Configure Amazon EC2 Auto Scaling resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-auto-scaling.html).\n For more information, see [Creating an Auto Scaling group using attribute-based instance type selection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html) in the *Amazon EC2 Auto Scaling User Guide*. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see [Preview instance types with specified attributes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements) in the *Amazon EC2 User Guide for Linux Instances*.\n ``InstanceRequirements`` is a property of the ``LaunchTemplateOverrides`` property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplate.html) property type.",
  identifier: "InstanceRequirements",
});

const LaunchTemplateOverrides = Schema.Struct({
  LaunchTemplateSpecification: Schema.optionalKey(
    LaunchTemplateSpecification_2,
  ),
  WeightedCapacity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a ``WeightedCapacity`` of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see [Configure instance weighting for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html) in the *Amazon EC2 Auto Scaling User Guide*. Value must be in the range of 1-999.\n If you specify a value for ``WeightedCapacity`` for one instance type, you must specify a value for ``WeightedCapacity`` for all of them.\n  Every Auto Scaling group has three size parameters (``DesiredCapacity``, ``MaxSize``, and ``MinSize``). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.",
    }),
  ),
  ImageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Machine Image (AMI) to use for instances launched with this override. When using Instance Refresh with ``ReplaceRootVolume`` strategy, this specifies the AMI for root volume replacement operations.\n  For ``ReplaceRootVolume`` operations:\n  +  All overrides in the ``MixedInstancesPolicy`` must specify an ImageId\n  +  The AMI must contain only a single root volume\n  +  Root volume replacement doesn't support multi-volume AMIs",
    }),
  ),
  InstanceRequirements: Schema.optionalKey(InstanceRequirements),
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The instance type, such as ``m3.xlarge``. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.\n You can specify up to 40 instance types per Auto Scaling group.",
    }),
  ),
}).annotate({
  description:
    "Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:\n  +  Override the instance type that is specified in the launch template.\n  +  Use multiple instance types.\n\n Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.\n After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.\n ``LaunchTemplateOverrides`` is a property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplate.html) property type.",
  identifier: "LaunchTemplateOverrides",
});

const LaunchTemplate = Schema.Struct({
  LaunchTemplateSpecification: LaunchTemplateSpecification_1,
  Overrides: Schema.optionalKey(
    Schema.Array(LaunchTemplateOverrides).annotate({
      description:
        "Any properties that you specify override the same properties in the launch template.",
    }),
  ),
}).annotate({
  description:
    "Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.\n ``LaunchTemplate`` is a property of the [AWS::AutoScaling::AutoScalingGroup MixedInstancesPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-mixedinstancespolicy.html) property type.",
  identifier: "LaunchTemplate",
});

const MixedInstancesPolicy = Schema.Struct({
  InstancesDistribution: Schema.optionalKey(InstancesDistribution),
  LaunchTemplate: LaunchTemplate,
}).annotate({
  description:
    "Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.\n A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see [Auto Scaling groups with multiple instance types and purchase options](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html) in the *Amazon EC2 Auto Scaling User Guide*.\n You can create a mixed instances policy for new and existing Auto Scaling groups. You must use a launch template to configure the policy. You cannot use a launch configuration.\n There are key differences between Spot Instances and On-Demand Instances:\n  +  The price for Spot Instances varies based on demand\n  +  Amazon EC2 can terminate an individual Spot Instance as the availability of, or price for, Spot Instances changes\n\n When a Spot Instance is terminated, Amazon EC2 Auto Scaling group attempts to launch a replacement instance to maintain the desired capacity for the group.\n ``MixedInstancesPolicy`` is a property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.",
  identifier: "MixedInstancesPolicy",
});

const TagProperty = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
  PropagateAtLaunch: Schema.Boolean.annotate({
    description:
      "Set to ``true`` if you want CloudFormation to copy the tag to EC2 instances that are launched as part of the Auto Scaling group. Set to ``false`` if you want the tag attached only to the Auto Scaling group and not copied to any instances launched as part of the Auto Scaling group.",
  }),
}).annotate({
  description:
    "A structure that specifies a tag for the ``Tags`` property of [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.\n For more information, see [Tag Auto Scaling groups and instances](https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-tagging.html) in the *Amazon EC2 Auto Scaling User Guide*. You can find a sample template snippet in the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html#aws-resource-autoscaling-autoscalinggroup--examples) section of the ``AWS::AutoScaling::AutoScalingGroup`` resource.\n CloudFormation adds the following tags to all Auto Scaling groups and associated instances:\n  +  aws:cloudformation:stack-name\n  +  aws:cloudformation:stack-id\n  +  aws:cloudformation:logical-id",
  identifier: "TagProperty",
});

const ResourceInputItems_2 = Schema.Array(TagProperty).annotate({
  description:
    "One or more tags. You can tag your Auto Scaling group and propagate the tags to the Amazon EC2 instances it launches. Tags are not propagated to Amazon EBS volumes. To add tags to Amazon EBS volumes, specify the tags in a launch template but use caution. If the launch template specifies an instance tag with a key that is also specified for the Auto Scaling group, Amazon EC2 Auto Scaling overrides the value of that instance tag with the value specified by the Auto Scaling group. For more information, see [Tag Auto Scaling groups and instances](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html) in the *Amazon EC2 Auto Scaling User Guide*.",
});

const ResourceInputItems_3 = Schema.Array(Schema.String).annotate({
  description:
    "A list of Availability Zones where instances in the Auto Scaling group can be created. Used for launching into the default VPC subnet in each Availability Zone when not using the ``VPCZoneIdentifier`` property, or for attaching a network interface when an existing network interface ID is specified in a launch template.",
});

const NotificationConfiguration_1 = Schema.Struct({
  TopicARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    ResourceInputAlternatives,
  ]),
  NotificationTypes: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description:
    "A structure that specifies an Amazon SNS notification configuration for the ``NotificationConfigurations`` property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.\n For an example template snippet, see [Configure Amazon EC2 Auto Scaling resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-auto-scaling.html).\n For more information, see [Get Amazon SNS notifications when your Auto Scaling group scales](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ASGettingNotifications.html) in the *Amazon EC2 Auto Scaling User Guide*.",
  identifier: "NotificationConfiguration_1",
});

const AvailabilityZoneDistribution = Schema.Struct({
  CapacityDistributionStrategy: Schema.optionalKey(
    Schema.Literals([
      "balanced-best-effort",
      "balanced-only",
      "reservations-then-balanced",
    ]).annotate({
      description:
        "If launches fail in an Availability Zone, the following strategies are available. The default is ``balanced-best-effort``.\n  +  ``balanced-only`` - If launches fail in an Availability Zone, Auto Scaling will continue to attempt to launch in the unhealthy zone to preserve a balanced distribution.\n  +  ``balanced-best-effort`` - If launches fail in an Availability Zone, Auto Scaling will attempt to launch in another healthy Availability Zone instead.\n  +  ``reservations-then-balanced`` - Auto Scaling will first attempt to launch into your Capacity Reservations, and then balance any remaining capacity across healthy Availability Zones.",
    }),
  ),
}).annotate({
  description:
    "``AvailabilityZoneDistribution`` is a property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.",
  identifier: "AvailabilityZoneDistribution",
});

const MetricsCollection = Schema.Struct({
  Metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Identifies the metrics to enable.\n You can specify one or more of the following metrics:\n  +   ``GroupMinSize``\n  +   ``GroupMaxSize``\n  +   ``GroupDesiredCapacity``\n  +   ``GroupInServiceInstances``\n  +   ``GroupPendingInstances``\n  +   ``GroupStandbyInstances``\n  +   ``GroupTerminatingInstances``\n  +   ``GroupTotalInstances``\n  +   ``GroupInServiceCapacity``\n  +   ``GroupPendingCapacity``\n  +   ``GroupStandbyCapacity``\n  +   ``GroupTerminatingCapacity``\n  +   ``GroupTotalCapacity``\n  +   ``WarmPoolDesiredCapacity``\n  +   ``WarmPoolWarmedCapacity``\n  +   ``WarmPoolPendingCapacity``\n  +   ``WarmPoolTerminatingCapacity``\n  +   ``WarmPoolTotalCapacity``\n  +   ``GroupAndWarmPoolDesiredCapacity``\n  +   ``GroupAndWarmPoolTotalCapacity``\n\n If you specify ``Granularity`` and don't specify any metrics, all metrics are enabled.\n For more information, see [Amazon CloudWatch metrics for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-metrics.html) in the *Amazon EC2 Auto Scaling User Guide*.",
    }),
  ),
  Granularity: Schema.String.annotate({
    description:
      "The frequency at which Amazon EC2 Auto Scaling sends aggregated data to CloudWatch. The only valid value is ``1Minute``.",
  }),
}).annotate({
  description:
    "``MetricsCollection`` is a property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource that describes the group metrics that an Amazon EC2 Auto Scaling group sends to Amazon CloudWatch. These metrics describe the group rather than any of its instances.\n For more information, see [Monitor CloudWatch metrics for your Auto Scaling groups and instances](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-instance-monitoring.html) in the *Amazon EC2 Auto Scaling User Guide*. You can find a sample template snippet in the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html#aws-resource-autoscaling-autoscalinggroup--examples) section of the ``AWS::AutoScaling::AutoScalingGroup`` resource.",
  identifier: "MetricsCollection",
});

const ResourceInputItems_4 = Schema.Array(MetricsCollection).annotate({
  description:
    "Enables the monitoring of group metrics of an Auto Scaling group. By default, these metrics are disabled.",
});

const InstanceMaintenancePolicy = Schema.Struct({
  MaxHealthyPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the upper threshold as a percentage of the desired capacity of the Auto Scaling group. It represents the maximum percentage of the group that can be in service and healthy, or pending, to support your workload when replacing instances. Value range is 100 to 200. To clear a previously set value, specify a value of ``-1``.\n Both ``MinHealthyPercentage`` and ``MaxHealthyPercentage`` must be specified, and the difference between them cannot be greater than 100. A large range increases the number of instances that can be replaced at the same time.",
    }).check(Schema.isInt()),
  ),
  MinHealthyPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the lower threshold as a percentage of the desired capacity of the Auto Scaling group. It represents the minimum percentage of the group to keep in service, healthy, and ready to use to support your workload when replacing instances. Value range is 0 to 100. To clear a previously set value, specify a value of ``-1``.",
    }).check(Schema.isInt()),
  ),
})
  .check(
    Schema.makeFilter(
      (input: object) =>
        !Object.hasOwn(input, "MaxHealthyPercentage") ||
        Object.hasOwn(input, "MinHealthyPercentage"),
    ),
    Schema.makeFilter(
      (input: object) =>
        !Object.hasOwn(input, "MinHealthyPercentage") ||
        Object.hasOwn(input, "MaxHealthyPercentage"),
    ),
  )
  .annotate({
    description:
      "``InstanceMaintenancePolicy`` is a property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.\n For more information, see [Instance maintenance policies](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-maintenance-policy.html) in the *Amazon EC2 Auto Scaling User Guide*.",
    identifier: "InstanceMaintenancePolicy",
  });

const ResourceInputItems_5 = Schema.Array(Schema.String).annotate({
  description:
    "A policy or a list of policies that are used to select the instance to terminate. These policies are executed in the order that you list them. For more information, see [Configure termination policies for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Valid values: ``Default`` | ``AllocationStrategy`` | ``ClosestToNextInstanceHour`` | ``NewestInstance`` | ``OldestInstance`` | ``OldestLaunchConfiguration`` | ``OldestLaunchTemplate`` | ``arn:aws:lambda:region:account-id:function:my-function:my-alias``",
});

const TrafficSourceIdentifier = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "Provides additional context for the value of ``Identifier``.\n The following lists the valid values:\n  +  ``elb`` if ``Identifier`` is the name of a Classic Load Balancer.\n  +  ``elbv2`` if ``Identifier`` is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.\n  +  ``vpc-lattice`` if ``Identifier`` is the ARN of a VPC Lattice target group.\n\n Required if the identifier is the name of a Classic Load Balancer.",
  }),
  Identifier: Schema.String.annotate({
    description:
      "Identifies the traffic source.\n For Application Load Balancers, Gateway Load Balancers, Network Load Balancers, and VPC Lattice, this will be the Amazon Resource Name (ARN) for a target group in this account and Region. For Classic Load Balancers, this will be the name of the Classic Load Balancer in this account and Region.\n For example:\n  +  Application Load Balancer ARN: ``arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/1234567890123456``\n  +  Classic Load Balancer name: ``my-classic-load-balancer``\n  +  VPC Lattice ARN: ``arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-1234567890123456``\n\n To get the ARN of a target group for a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer, or the name of a Classic Load Balancer, use the Elastic Load Balancing [DescribeTargetGroups](https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html) and [DescribeLoadBalancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html) API operations.\n To get the ARN of a target group for VPC Lattice, use the VPC Lattice [GetTargetGroup](https://docs.aws.amazon.com/vpc-lattice/latest/APIReference/API_GetTargetGroup.html) API operation.",
  }),
}).annotate({
  description: "Identifying information for a traffic source.",
  identifier: "TrafficSourceIdentifier",
});

const ResourceInputItems_6 = Schema.Array(TrafficSourceIdentifier)
  .annotate({
    description: "The traffic sources associated with this Auto Scaling group.",
  })
  .check(Schema.isUnique());

const CapacityReservationIds = Schema.Array(Schema.String).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "CapacityReservationIds",
  }),
);

const CapacityReservationResourceGroupArns = Schema.Array(Schema.String).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "CapacityReservationResourceGroupArns",
  }),
);

const CapacityReservationTarget = Schema.Struct({
  CapacityReservationIds: Schema.optionalKey(CapacityReservationIds),
  CapacityReservationResourceGroupArns: Schema.optionalKey(
    CapacityReservationResourceGroupArns,
  ),
}).annotate({
  description:
    "The target for the Capacity Reservation. Specify Capacity Reservations IDs or Capacity Reservation resource group ARNs.",
  identifier: "CapacityReservationTarget",
});

const CapacityReservationSpecification = Schema.Struct({
  CapacityReservationPreference: Schema.String.annotate({
    description:
      "The capacity reservation preference. The following options are available:\n  +  ``capacity-reservations-only`` - Auto Scaling will only launch instances into a Capacity Reservation or Capacity Reservation resource group. If capacity isn't available, instances will fail to launch.\n  +  ``capacity-reservations-first`` - Auto Scaling will try to launch instances into a Capacity Reservation or Capacity Reservation resource group first. If capacity isn't available, instances will run in On-Demand capacity.\n  +  ``none`` - Auto Scaling will not launch instances into a Capacity Reservation. Instances will run in On-Demand capacity.\n  +  ``default`` - Auto Scaling uses the Capacity Reservation preference from your launch template or an open Capacity Reservation.",
  }),
  CapacityReservationTarget: Schema.optionalKey(CapacityReservationTarget),
}).annotate({
  description:
    "Describes the Capacity Reservation preference and targeting options. If you specify ``open`` or ``none`` for ``CapacityReservationPreference``, do not specify a ``CapacityReservationTarget``.",
  identifier: "CapacityReservationSpecification",
});

const LifecycleHookSpecification_1 = Schema.Struct({
  LifecycleHookName: Schema.String.annotate({
    description: "The name of the lifecycle hook.",
  }),
  LifecycleTransition: Schema.String.annotate({
    description:
      "The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.\n  +  To create a lifecycle hook for scale-out events, specify ``autoscaling:EC2_INSTANCE_LAUNCHING``.\n  +  To create a lifecycle hook for scale-in events, specify ``autoscaling:EC2_INSTANCE_TERMINATING``.",
  }),
  HeartbeatTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from ``30`` to ``7200`` seconds. The default value is ``3600`` seconds (1 hour).",
    }).check(Schema.isInt()),
  ),
  NotificationMetadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.",
    }),
  ),
  DefaultResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is ``ABANDON``.\n Valid values: ``CONTINUE`` | ``ABANDON``",
    }),
  ),
  NotificationTargetARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.",
    }),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see [Prepare to add a lifecycle hook to your Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.",
    }),
  ),
}).annotate({
  description:
    "``LifecycleHookSpecification`` specifies a lifecycle hook for the ``LifecycleHookSpecificationList`` property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource. A lifecycle hook specifies actions to perform when Amazon EC2 Auto Scaling launches or terminates instances.\n For more information, see [Amazon EC2 Auto Scaling lifecycle hooks](https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html) in the *Amazon EC2 Auto Scaling User Guide*. You can find a sample template snippet in the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-as-lifecyclehook.html#aws-resource-as-lifecyclehook--examples) section of the ``AWS::AutoScaling::LifecycleHook`` resource.",
  identifier: "LifecycleHookSpecification_1",
});

const NotificationConfiguration_2 = Schema.Struct({
  TopicARN: ResourceInputAlternatives,
  NotificationTypes: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description:
    "A structure that specifies an Amazon SNS notification configuration for the ``NotificationConfigurations`` property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.\n For an example template snippet, see [Configure Amazon EC2 Auto Scaling resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-auto-scaling.html).\n For more information, see [Get Amazon SNS notifications when your Auto Scaling group scales](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ASGettingNotifications.html) in the *Amazon EC2 Auto Scaling User Guide*.",
  identifier: "NotificationConfiguration_2",
});

const LaunchTemplateSpecification_3 = Schema.Struct({
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch template.\n You must specify the ``LaunchTemplateName`` or the ``LaunchTemplateID``, but not both.",
    }),
  ),
  Version: Schema.String.annotate({
    description:
      "The version number of the launch template.\n Specifying ``$Latest`` or ``$Default`` for the template version number is not supported. However, you can specify ``LatestVersionNumber`` or ``DefaultVersionNumber`` using the ``Fn::GetAtt`` intrinsic function. For more information, see [Fn::GetAtt](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-getatt.html).\n  For an example of using the ``Fn::GetAtt`` function, see the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html#aws-resource-autoscaling-autoscalinggroup--examples) section of the ``AWS::AutoScaling::AutoScalingGroup`` resource.",
  }),
  LaunchTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the launch template.\n You must specify the ``LaunchTemplateID`` or the ``LaunchTemplateName``, but not both.",
    }),
  ),
}).annotate({
  description:
    "Specifies a launch template to use when provisioning EC2 instances for an Auto Scaling group.\n You must specify the following:\n  +  The ID or the name of the launch template, but not both.\n  +  The version of the launch template.\n\n ``LaunchTemplateSpecification`` is property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource. It is also a property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplate.html) and [AWS::AutoScaling::AutoScalingGroup LaunchTemplateOverrides](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplateoverrides.html) property types.\n For information about creating a launch template, see [AWS::EC2::LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-launchtemplate.html) and [Create a launch template for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html) in the *Amazon EC2 Auto Scaling User Guide*.\n For examples of launch templates, see [Create launch templates](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/quickref-ec2-launch-templates.html).",
  identifier: "LaunchTemplateSpecification_3",
});

const LaunchTemplateOverrides_1 = Schema.Struct({
  LaunchTemplateSpecification: Schema.optionalKey(
    LaunchTemplateSpecification_3,
  ),
  WeightedCapacity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a ``WeightedCapacity`` of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see [Configure instance weighting for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html) in the *Amazon EC2 Auto Scaling User Guide*. Value must be in the range of 1-999.\n If you specify a value for ``WeightedCapacity`` for one instance type, you must specify a value for ``WeightedCapacity`` for all of them.\n  Every Auto Scaling group has three size parameters (``DesiredCapacity``, ``MaxSize``, and ``MinSize``). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.",
    }),
  ),
  ImageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Machine Image (AMI) to use for instances launched with this override. When using Instance Refresh with ``ReplaceRootVolume`` strategy, this specifies the AMI for root volume replacement operations.\n  For ``ReplaceRootVolume`` operations:\n  +  All overrides in the ``MixedInstancesPolicy`` must specify an ImageId\n  +  The AMI must contain only a single root volume\n  +  Root volume replacement doesn't support multi-volume AMIs",
    }),
  ),
  InstanceRequirements: Schema.optionalKey(InstanceRequirements),
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The instance type, such as ``m3.xlarge``. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.\n You can specify up to 40 instance types per Auto Scaling group.",
    }),
  ),
}).annotate({
  description:
    "Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:\n  +  Override the instance type that is specified in the launch template.\n  +  Use multiple instance types.\n\n Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.\n After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.\n ``LaunchTemplateOverrides`` is a property of the [AWS::AutoScaling::AutoScalingGroup LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-launchtemplate.html) property type.",
  identifier: "LaunchTemplateOverrides_1",
});

const LaunchTemplate_1 = Schema.Struct({
  LaunchTemplateSpecification: LaunchTemplateSpecification_3,
  Overrides: Schema.optionalKey(
    Schema.Array(LaunchTemplateOverrides_1).annotate({
      description:
        "Any properties that you specify override the same properties in the launch template.",
    }),
  ),
}).annotate({
  description:
    "Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.\n ``LaunchTemplate`` is a property of the [AWS::AutoScaling::AutoScalingGroup MixedInstancesPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-autoscaling-autoscalinggroup-mixedinstancespolicy.html) property type.",
  identifier: "LaunchTemplate_1",
});

const MixedInstancesPolicy_1 = Schema.Struct({
  InstancesDistribution: Schema.optionalKey(InstancesDistribution),
  LaunchTemplate: LaunchTemplate_1,
}).annotate({
  description:
    "Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.\n A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see [Auto Scaling groups with multiple instance types and purchase options](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html) in the *Amazon EC2 Auto Scaling User Guide*.\n You can create a mixed instances policy for new and existing Auto Scaling groups. You must use a launch template to configure the policy. You cannot use a launch configuration.\n There are key differences between Spot Instances and On-Demand Instances:\n  +  The price for Spot Instances varies based on demand\n  +  Amazon EC2 can terminate an individual Spot Instance as the availability of, or price for, Spot Instances changes\n\n When a Spot Instance is terminated, Amazon EC2 Auto Scaling group attempts to launch a replacement instance to maintain the desired capacity for the group.\n ``MixedInstancesPolicy`` is a property of the [AWS::AutoScaling::AutoScalingGroup](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html) resource.",
  identifier: "MixedInstancesPolicy_1",
});

export type AWSAutoScalingGroupProps =
  typeof AWSAutoScalingGroupPropsSchema.Type;

export const AWSAutoScalingGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "autoscaling",
    resource: "autoscalinggroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceId"], ["AutoScalingGroupName"]],
    },
    primaryIdentifier: ["/properties/AutoScalingGroupName"],
  });

export const AWSAutoScalingGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    LifecycleHookSpecificationList: Schema.optionalKey(
      Schema.Array(LifecycleHookSpecification).annotate({
        description:
          "One or more lifecycle hooks to add to the Auto Scaling group before instances are launched.",
      }),
    ),
    LoadBalancerNames: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("elasticloadbalancing"),
                resource: Schema.Literal("loadbalancer"),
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
          Schema.String,
        ]),
      ).annotate({
        description:
          "A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load Balancers, Network Load Balancers, and Gateway Load Balancers, specify the ``TargetGroupARNs`` property instead.",
      }),
    ),
    LaunchConfigurationName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("autoscaling"),
              resource: Schema.Literal("launchconfiguration"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["LaunchConfigurationName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of the launch configuration to use to launch instances.\n Required only if you don't specify ``LaunchTemplate``, ``MixedInstancesPolicy``, or ``InstanceId``.",
        }),
      ]),
    ),
    ServiceLinkedRoleARN: Schema.optionalKey(
      Schema.Union([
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
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other AWS service on your behalf. By default, Amazon EC2 Auto Scaling uses a service-linked role named ``AWSServiceRoleForAutoScaling``, which it creates if it does not exist. For more information, see [Service-linked roles](https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html) in the *Amazon EC2 Auto Scaling User Guide*.",
        }),
      ]),
    ),
    AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
      AvailabilityZoneImpairmentPolicy,
    ),
    TargetGroupARNs: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("elasticloadbalancingv2"),
                resource: Schema.Literal("targetgroup"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["TargetGroupArn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description:
          "The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with the Auto Scaling group. Instances are registered as targets with the target groups. The target groups receive incoming traffic and route requests to one or more registered targets. For more information, see [Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html) in the *Amazon EC2 Auto Scaling User Guide*.",
      }),
    ),
    AvailabilityZoneIds: Schema.optionalKey(ResourceInputItems),
    Cooldown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "*Only needed if you use simple scaling policies.*\n The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see [Scaling cooldowns for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scaling-cooldowns.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Default: ``300`` seconds",
      }),
    ),
    NotificationConfigurations: Schema.optionalKey(
      Schema.Array(NotificationConfiguration).annotate({
        description:
          "Configures an Auto Scaling group to send notifications when specified events take place.",
      }),
    ),
    DesiredCapacity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The desired capacity is the initial capacity of the Auto Scaling group at the time of its creation and the capacity it attempts to maintain. It can scale beyond this capacity if you configure automatic scaling.\n The number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group. If you do not specify a desired capacity when creating the stack, the default is the minimum size of the group.\n CloudFormation marks the Auto Scaling group as successful (by setting its status to CREATE_COMPLETE) when the desired capacity is reached. However, if a maximum Spot price is set in the launch template or launch configuration that you specified, then desired capacity is not used as a criteria for success. Whether your request is fulfilled depends on Spot Instance capacity and your maximum price.",
      }).check(resourcePattern_1),
    ),
    HealthCheckGracePeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the ``InService`` state. For more information, see [Set the health check grace period for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Default: ``0`` seconds",
      }).check(Schema.isInt()),
    ),
    InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
    DefaultInstanceWarmup: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the ``InService`` state.\n During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see [Set the default instance warmup for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html) in the *Amazon EC2 Auto Scaling User Guide*.\n  To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, *even if it is set to 0 seconds*. To remove a value that you previously set, include the property but specify ``-1`` for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of ``0`` or other nominal value.\n  Default: None",
      }).check(Schema.isInt()),
    ),
    SkipZonalShiftValidation: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    NewInstancesProtectedFromScaleIn: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see [Use instance scale-in protection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html) in the *Amazon EC2 Auto Scaling User Guide*.",
      }),
    ),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
    VPCZoneIdentifier: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("subnet"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["SubnetId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description:
          "A list of subnet IDs for a virtual private cloud (VPC) where instances in the Auto Scaling group can be created.\n If this resource specifies public subnets and is also in a VPC that is defined in the same stack template, you must use the [DependsOn attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html) to declare a dependency on the [VPC-gateway attachment](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-vpc-gateway-attachment.html).\n  When you update ``VPCZoneIdentifier``, this retains the same Auto Scaling group and replaces old instances with new ones, according to the specified subnets. To control how CloudFormation replaces the instances, add an [UpdatePolicy attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-updatepolicy.html) to your stack. Set the update policy to ``AutoScalingInstanceRefresh``. For more information, see the [AutoScalingInstanceRefresh policy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-updatepolicy.html#cfn-attributes-updatepolicy-instancerefresh).\n  Required to launch instances into a nondefault VPC. If you specify ``VPCZoneIdentifier`` with ``AvailabilityZones``, the subnets that you specify for this property must reside in those Availability Zones.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    Context: Schema.optionalKey(
      Schema.String.annotate({ description: "Reserved." }),
    ),
    CapacityRebalance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled. When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of interruption. After launching a new instance, it then terminates an old instance. For more information, see [Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html) in the in the *Amazon EC2 Auto Scaling User Guide*.",
      }),
    ),
    InstanceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the instance used to base the launch configuration on. For more information, see [Create an Auto Scaling group using an EC2 instance](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html) in the *Amazon EC2 Auto Scaling User Guide*.\n If you specify ``LaunchTemplate``, ``MixedInstancesPolicy``, or ``LaunchConfigurationName``, don't specify ``InstanceId``.",
      }),
    ),
    AvailabilityZones: Schema.optionalKey(ResourceInputItems_3),
    NotificationConfiguration: Schema.optionalKey(NotificationConfiguration_1),
    AvailabilityZoneDistribution: Schema.optionalKey(
      AvailabilityZoneDistribution,
    ),
    MetricsCollection: Schema.optionalKey(ResourceInputItems_4),
    DeletionProtection: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The deletion protection setting for the Auto Scaling group.",
      }),
    ),
    InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
    MaxSize: Schema.String.annotate({
      description:
        "The maximum size of the group.\n  With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above ``MaxSize`` to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above ``MaxSize`` by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).",
    }).check(resourcePattern_1),
    MinSize: Schema.String.annotate({
      description: "The minimum size of the group.",
    }).check(resourcePattern_1),
    TerminationPolicies: Schema.optionalKey(ResourceInputItems_5),
    AutoScalingGroupName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("instance"),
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
          description:
            "The name of the Auto Scaling group. This name must be unique per Region per account.\n The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.\n  You cannot use a colon (:) in the name.",
        }),
      ]),
    ),
    TrafficSources: Schema.optionalKey(ResourceInputItems_6),
    DesiredCapacityType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports ``DesiredCapacityType`` for attribute-based instance type selection only. For more information, see [Create a mixed instances group using attribute-based instance type selection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-mixed-instances-group-attribute-based-instance-type-selection.html) in the *Amazon EC2 Auto Scaling User Guide*.\n By default, Amazon EC2 Auto Scaling specifies ``units``, which translates into number of instances.\n Valid values: ``units`` | ``vcpu`` | ``memory-mib``",
      }),
    ),
    PlacementGroup: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the placement group into which to launch your instances. For more information, see [Placement groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html) in the *Amazon EC2 User Guide*.\n  A *cluster* placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group.",
      }),
    ),
    CapacityReservationSpecification: Schema.optionalKey(
      CapacityReservationSpecification,
    ),
    HealthCheckType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A comma-separated value string of one or more health check types.\n The valid values are ``EC2``, ``EBS``, ``ELB``, and ``VPC_LATTICE``. ``EC2`` is the default health check and cannot be disabled. For more information, see [Health checks for instances in an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Only specify ``EC2`` if you must clear a value that was previously set.",
      }),
    ),
    MaxInstanceLifetime: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). For more information, see [Replace Auto Scaling instances based on maximum instance lifetime](https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html) in the *Amazon EC2 Auto Scaling User Guide*.",
      }).check(Schema.isInt()),
    ),
  }),
  AWSAutoScalingGroupResourceSchema,
);

export type AWSAutoScalingGroupOutputs =
  typeof AWSAutoScalingGroupOutputsSchema.Type;

export const AWSAutoScalingGroupOutputsSchema = Schema.Struct({
  AutoScalingGroupARN: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  AutoScalingGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Auto Scaling group. This name must be unique per Region per account.\n The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.\n  You cannot use a colon (:) in the name.",
    }),
  ),
});

export type AWSAutoScalingGroupRequest =
  typeof AWSAutoScalingGroupRequestSchema.Type;

export const AWSAutoScalingGroupRequestSchema = Schema.Struct({
  LifecycleHookSpecificationList: Schema.optionalKey(
    Schema.Array(LifecycleHookSpecification_1).annotate({
      description:
        "One or more lifecycle hooks to add to the Auto Scaling group before instances are launched.",
    }),
  ),
  LoadBalancerNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load Balancers, Network Load Balancers, and Gateway Load Balancers, specify the ``TargetGroupARNs`` property instead.",
    }),
  ),
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch configuration to use to launch instances.\n Required only if you don't specify ``LaunchTemplate``, ``MixedInstancesPolicy``, or ``InstanceId``.",
    }),
  ),
  ServiceLinkedRoleARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other AWS service on your behalf. By default, Amazon EC2 Auto Scaling uses a service-linked role named ``AWSServiceRoleForAutoScaling``, which it creates if it does not exist. For more information, see [Service-linked roles](https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html) in the *Amazon EC2 Auto Scaling User Guide*.",
    }),
  ),
  AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
    AvailabilityZoneImpairmentPolicy,
  ),
  TargetGroupARNs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with the Auto Scaling group. Instances are registered as targets with the target groups. The target groups receive incoming traffic and route requests to one or more registered targets. For more information, see [Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html) in the *Amazon EC2 Auto Scaling User Guide*.",
    }),
  ),
  AvailabilityZoneIds: Schema.optionalKey(ResourceInputItems),
  Cooldown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Only needed if you use simple scaling policies.*\n The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see [Scaling cooldowns for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scaling-cooldowns.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Default: ``300`` seconds",
    }),
  ),
  NotificationConfigurations: Schema.optionalKey(
    Schema.Array(NotificationConfiguration_2).annotate({
      description:
        "Configures an Auto Scaling group to send notifications when specified events take place.",
    }),
  ),
  DesiredCapacity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The desired capacity is the initial capacity of the Auto Scaling group at the time of its creation and the capacity it attempts to maintain. It can scale beyond this capacity if you configure automatic scaling.\n The number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group. If you do not specify a desired capacity when creating the stack, the default is the minimum size of the group.\n CloudFormation marks the Auto Scaling group as successful (by setting its status to CREATE_COMPLETE) when the desired capacity is reached. However, if a maximum Spot price is set in the launch template or launch configuration that you specified, then desired capacity is not used as a criteria for success. Whether your request is fulfilled depends on Spot Instance capacity and your maximum price.",
    }).check(resourcePattern_1),
  ),
  HealthCheckGracePeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the ``InService`` state. For more information, see [Set the health check grace period for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Default: ``0`` seconds",
    }).check(Schema.isInt()),
  ),
  InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
  DefaultInstanceWarmup: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the ``InService`` state.\n During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see [Set the default instance warmup for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html) in the *Amazon EC2 Auto Scaling User Guide*.\n  To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, *even if it is set to 0 seconds*. To remove a value that you previously set, include the property but specify ``-1`` for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of ``0`` or other nominal value.\n  Default: None",
    }).check(Schema.isInt()),
  ),
  SkipZonalShiftValidation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  NewInstancesProtectedFromScaleIn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see [Use instance scale-in protection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html) in the *Amazon EC2 Auto Scaling User Guide*.",
    }),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification_3),
  MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy_1),
  VPCZoneIdentifier: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of subnet IDs for a virtual private cloud (VPC) where instances in the Auto Scaling group can be created.\n If this resource specifies public subnets and is also in a VPC that is defined in the same stack template, you must use the [DependsOn attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html) to declare a dependency on the [VPC-gateway attachment](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-vpc-gateway-attachment.html).\n  When you update ``VPCZoneIdentifier``, this retains the same Auto Scaling group and replaces old instances with new ones, according to the specified subnets. To control how CloudFormation replaces the instances, add an [UpdatePolicy attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-updatepolicy.html) to your stack. Set the update policy to ``AutoScalingInstanceRefresh``. For more information, see the [AutoScalingInstanceRefresh policy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-updatepolicy.html#cfn-attributes-updatepolicy-instancerefresh).\n  Required to launch instances into a nondefault VPC. If you specify ``VPCZoneIdentifier`` with ``AvailabilityZones``, the subnets that you specify for this property must reside in those Availability Zones.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  Context: Schema.optionalKey(
    Schema.String.annotate({ description: "Reserved." }),
  ),
  CapacityRebalance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled. When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of interruption. After launching a new instance, it then terminates an old instance. For more information, see [Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html) in the in the *Amazon EC2 Auto Scaling User Guide*.",
    }),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the instance used to base the launch configuration on. For more information, see [Create an Auto Scaling group using an EC2 instance](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html) in the *Amazon EC2 Auto Scaling User Guide*.\n If you specify ``LaunchTemplate``, ``MixedInstancesPolicy``, or ``LaunchConfigurationName``, don't specify ``InstanceId``.",
    }),
  ),
  AvailabilityZones: Schema.optionalKey(ResourceInputItems_3),
  NotificationConfiguration: Schema.optionalKey(NotificationConfiguration_2),
  AvailabilityZoneDistribution: Schema.optionalKey(
    AvailabilityZoneDistribution,
  ),
  MetricsCollection: Schema.optionalKey(ResourceInputItems_4),
  DeletionProtection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The deletion protection setting for the Auto Scaling group.",
    }),
  ),
  InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
  MaxSize: Schema.String.annotate({
    description:
      "The maximum size of the group.\n  With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above ``MaxSize`` to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above ``MaxSize`` by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).",
  }).check(resourcePattern_1),
  MinSize: Schema.String.annotate({
    description: "The minimum size of the group.",
  }).check(resourcePattern_1),
  TerminationPolicies: Schema.optionalKey(ResourceInputItems_5),
  AutoScalingGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Auto Scaling group. This name must be unique per Region per account.\n The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.\n  You cannot use a colon (:) in the name.",
    }),
  ),
  TrafficSources: Schema.optionalKey(ResourceInputItems_6),
  DesiredCapacityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports ``DesiredCapacityType`` for attribute-based instance type selection only. For more information, see [Create a mixed instances group using attribute-based instance type selection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-mixed-instances-group-attribute-based-instance-type-selection.html) in the *Amazon EC2 Auto Scaling User Guide*.\n By default, Amazon EC2 Auto Scaling specifies ``units``, which translates into number of instances.\n Valid values: ``units`` | ``vcpu`` | ``memory-mib``",
    }),
  ),
  PlacementGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the placement group into which to launch your instances. For more information, see [Placement groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html) in the *Amazon EC2 User Guide*.\n  A *cluster* placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group.",
    }),
  ),
  CapacityReservationSpecification: Schema.optionalKey(
    CapacityReservationSpecification,
  ),
  HealthCheckType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comma-separated value string of one or more health check types.\n The valid values are ``EC2``, ``EBS``, ``ELB``, and ``VPC_LATTICE``. ``EC2`` is the default health check and cannot be disabled. For more information, see [Health checks for instances in an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html) in the *Amazon EC2 Auto Scaling User Guide*.\n Only specify ``EC2`` if you must clear a value that was previously set.",
    }),
  ),
  MaxInstanceLifetime: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). For more information, see [Replace Auto Scaling instances based on maximum instance lifetime](https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html) in the *Amazon EC2 Auto Scaling User Guide*.",
    }).check(Schema.isInt()),
  ),
});

/**
 * The AWSAutoScalingGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutoScalingGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("autoscaling"),
  resource: Schema.tag("autoscalinggroup"),
});

/**
 * The AWSAutoScalingGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutoScalingGroupResource<
  Props = AWSAutoScalingGroupProps,
> extends ResourceDeclaration<
  typeof AWSAutoScalingGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The AutoScalingGroupARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingGroupARN() {
    return this.readOutput(
      "AutoScalingGroupARN",
      Schema.requiredKey(
        AWSAutoScalingGroupOutputsSchema.fields.AutoScalingGroupARN,
      ),
    );
  }
  /**
   * The AutoScalingGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingGroupName() {
    return this.readOutput(
      "AutoScalingGroupName",
      Schema.requiredKey(
        AWSAutoScalingGroupOutputsSchema.fields.AutoScalingGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAutoScalingGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAutoScalingGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAutoScalingGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutoScalingGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAutoScalingGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutoScalingGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutoScalingGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutoScalingGroupResource(fields);
}

/**
 * The AWSAutoScalingGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutoScalingGroup = Effect.fn("AWSAutoScalingGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAutoScalingGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAutoScalingGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAutoScalingGroupResourceTypeSchema,
      {
        propsSchema: AWSAutoScalingGroupPropsSchema,
        requestSchema: AWSAutoScalingGroupRequestSchema,
        outputsSchema: AWSAutoScalingGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAutoScalingGroupResource =
      createAWSAutoScalingGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
