// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const TagFilter = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The on-premises instance tag filter value.",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The on-premises instance tag filter type",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description: "The on-premises instance tag filter key.",
    }),
  ),
}).annotate({
  description:
    "Specifies which on-premises instances to associate with the deployment group.",
  identifier: "TagFilter",
});

const OnPremisesTagSetListObject = Schema.Struct({
  OnPremisesTagGroup: Schema.optionalKey(
    Schema.Array(TagFilter)
      .annotate({
        description: "Information about groups of on-premises instance tags.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Specifies lists of on-premises instance tag groups. In order for an instance to be included in the deployment group, it must be identified by all the tag groups in the list.",
  identifier: "OnPremisesTagSetListObject",
});

const OnPremisesTagSet = Schema.Struct({
  OnPremisesTagSetList: Schema.optionalKey(
    Schema.Array(OnPremisesTagSetListObject)
      .annotate({
        description:
          "A list that contains other lists of on-premises instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Specifies a list containing other lists of on-premises instance tag groups. In order for an instance to be included in the deployment group, it must be identified by all the tag groups in the list.",
  identifier: "OnPremisesTagSet",
});

const DeploymentStyle = Schema.Struct({
  DeploymentOption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether to route deployment traffic behind a load balancer.",
    }),
  ),
  DeploymentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether to run an in-place or blue/green deployment.",
    }),
  ),
}).annotate({
  description:
    "Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.",
  identifier: "DeploymentStyle",
});

const GreenFleetProvisioningOption = Schema.Struct({
  Action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The method used to add instances to a replacement environment.",
    }),
  ),
}).annotate({
  description:
    "Information about the instances that belong to the replacement environment in a blue/green deployment.",
  identifier: "GreenFleetProvisioningOption",
});

const DeploymentReadyOption = Schema.Struct({
  WaitTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of minutes to wait before the status of a blue/green deployment is changed to Stopped if rerouting is not started manually. Applies only to the STOP_DEPLOYMENT option for actionOnTimeout.",
    }).check(Schema.isInt()),
  ),
  ActionOnTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information about when to reroute traffic from an original environment to a replacement environment in a blue/green deployment. CONTINUE_DEPLOYMENT: Register new instances with the load balancer immediately after the new application revision is installed on the instances in the replacement environment. STOP_DEPLOYMENT: Do not register new instances with a load balancer unless traffic rerouting is started using ContinueDeployment . If traffic rerouting is not started before the end of the specified wait period, the deployment status is changed to Stopped.",
    }),
  ),
}).annotate({
  description:
    "Information about when to reroute traffic from an original environment to a replacement environment in a blue/green deployment.",
  identifier: "DeploymentReadyOption",
});

const BlueInstanceTerminationOption = Schema.Struct({
  TerminationWaitTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For an Amazon EC2 deployment, the number of minutes to wait after a successful blue/green deployment before terminating instances from the original environment. For an Amazon ECS deployment, the number of minutes before deleting the original (blue) task set. During an Amazon ECS deployment, CodeDeploy shifts traffic from the original (blue) task set to a replacement (green) task set. The maximum setting is 2880 minutes (2 days).",
    }).check(Schema.isInt()),
  ),
  Action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action to take on instances in the original environment after a successful blue/green deployment.",
    }),
  ),
}).annotate({
  description:
    "Information about whether instances in the original environment are terminated when a blue/green deployment is successful. BlueInstanceTerminationOption does not apply to Lambda deployments.",
  identifier: "BlueInstanceTerminationOption",
});

const BlueGreenDeploymentConfiguration = Schema.Struct({
  GreenFleetProvisioningOption: Schema.optionalKey(
    GreenFleetProvisioningOption,
  ),
  DeploymentReadyOption: Schema.optionalKey(DeploymentReadyOption),
  TerminateBlueInstancesOnDeploymentSuccess: Schema.optionalKey(
    BlueInstanceTerminationOption,
  ),
}).annotate({
  description:
    "Information about blue/green deployment options for a deployment group.",
  identifier: "BlueGreenDeploymentConfiguration",
});

const EC2TagFilter = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The tag filter value." }),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ description: "The tag filter type." }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({ description: "The tag filter key." }),
  ),
}).annotate({
  description: "Information about an Amazon EC2 tag filter.",
  identifier: "EC2TagFilter",
});

const EC2TagSetListObject = Schema.Struct({
  Ec2TagGroup: Schema.optionalKey(
    Schema.Array(EC2TagFilter)
      .annotate({
        description:
          "A list that contains other lists of Amazon EC2 instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The EC2TagSet property type specifies information about groups of tags applied to Amazon EC2 instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups. Cannot be used in the same template as EC2TagFilters.",
  identifier: "EC2TagSetListObject",
});

const EC2TagSet = Schema.Struct({
  Ec2TagSetList: Schema.optionalKey(
    Schema.Array(EC2TagSetListObject)
      .annotate({
        description:
          "The Amazon EC2 tags that are already applied to Amazon EC2 instances that you want to include in the deployment group. CodeDeploy includes all Amazon EC2 instances identified by any of the tags you specify in this deployment group.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Specifies information about groups of tags applied to Amazon EC2 instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups. Cannot be used in the same template as EC2TagFilters.",
  identifier: "EC2TagSet",
});

const TriggerConfig = Schema.Struct({
  TriggerTargetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon Simple Notification Service topic through which notifications about deployment or instance events are sent.",
    }),
  ),
  TriggerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the notification trigger.",
    }),
  ),
  TriggerEvents: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "The event type or types that trigger notifications.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Information about notification triggers for the deployment group.",
  identifier: "TriggerConfig",
});

const S3Location = Schema.Struct({
  BundleType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The file type of the application revision.",
    }),
  ),
  Bucket: Schema.String.annotate({
    description:
      "The name of the Amazon S3 bucket where the application revision is stored.",
  }),
  ETag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ETag of the Amazon S3 object that represents the bundled artifacts for the application revision. If the ETag is not specified as an input parameter, ETag validation of the object is skipped.",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A specific version of the Amazon S3 object that represents the bundled artifacts for the application revision. If the version is not specified, the system uses the most recent version by default.",
    }),
  ),
  Key: Schema.String.annotate({
    description:
      "The name of the Amazon S3 object that represents the bundled artifacts for the application revision.",
  }),
}).annotate({
  description:
    "Information about the location of application artifacts stored in Amazon S3.",
  identifier: "S3Location",
});

const GitHubLocation = Schema.Struct({
  Repository: Schema.String.annotate({
    description:
      "The GitHub account and repository pair that stores the application revision to be deployed.",
  }),
  CommitId: Schema.String.annotate({
    description:
      "The SHA1 commit ID of the GitHub commit that represents the bundled artifacts for the application revision.",
  }),
}).annotate({
  description:
    "Specifies the location of an application revision that is stored in GitHub.",
  identifier: "GitHubLocation",
});

const RevisionLocation = Schema.Struct({
  S3Location: Schema.optionalKey(S3Location),
  GitHubLocation: Schema.optionalKey(GitHubLocation),
  RevisionType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of application revision.",
    }),
  ),
}).annotate({
  description:
    "Defines the location of the CodeDeploy application revision to deploy.",
  identifier: "RevisionLocation",
});

const Deployment = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the deployment." }),
  ),
  Revision: RevisionLocation,
  IgnoreApplicationStopFailures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, then if an ApplicationStop, BeforeBlockTraffic, or AfterBlockTraffic deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted.",
    }),
  ),
}).annotate({
  description:
    "Specifies an AWS CodeDeploy application revision to be deployed to instances in the deployment group. If you specify an application revision, your target revision is deployed as soon as the provisioning process is complete.",
  identifier: "Deployment",
});

const Alarm = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the alarm. Maximum length is 255 characters. Each alarm name can be used only once in a list of alarms.",
    }),
  ),
}).annotate({
  description:
    "Specifies a CloudWatch alarm to use for an AWS CodeDeploy deployment group.",
  identifier: "Alarm",
});

const AlarmConfiguration = Schema.Struct({
  Alarms: Schema.optionalKey(
    Schema.Array(Alarm)
      .annotate({
        description:
          "A list of alarms configured for the deployment or deployment group. A maximum of 10 alarms can be added.",
      })
      .check(Schema.isUnique()),
  ),
  IgnorePollAlarmFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether a deployment should continue if information about the current state of alarms cannot be retrieved from Amazon CloudWatch. The default value is false.",
    }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the alarm configuration is enabled.",
    }),
  ),
}).annotate({
  description:
    "Configures CloudWatch alarms for an AWS CodeDeploy deployment group.",
  identifier: "AlarmConfiguration",
});

const ECSService = Schema.Struct({
  ServiceName: Schema.String.annotate({
    description: "The name of the target Amazon ECS service.",
  }),
  ClusterName: Schema.String.annotate({
    description:
      "The name of the cluster that the Amazon ECS service is associated with.",
  }),
}).annotate({
  description:
    "Contains the service and cluster names used to identify an Amazon ECS deployment's target.",
  identifier: "ECSService",
});

const AutoRollbackConfiguration = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "The event type or types that trigger a rollback.",
      })
      .check(Schema.isUnique()),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether a defined automatic rollback configuration is currently enabled.",
    }),
  ),
}).annotate({
  description:
    "Configures automatic rollback for an AWS CodeDeploy deployment group when a deployment is not completed successfully.",
  identifier: "AutoRollbackConfiguration",
});

const TargetGroupInfo = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For blue/green deployments, the name of the target group that instances in the original environment are deregistered from, and instances in the replacement environment registered with. For in-place deployments, the name of the target group that instances are deregistered from, so they are not serving traffic during a deployment, and then re-registered with after the deployment completes. No duplicates allowed.",
    }),
  ),
}).annotate({
  description:
    "Specifies information about a target group in Elastic Load Balancing to use in a deployment. Instances are registered as targets in a target group, and traffic is routed to the target group. The DeploymentStyle.DeploymentOption property must be set to WITH_TRAFFIC_CONTROL for CodeDeploy to route your traffic using the specified target groups.",
  identifier: "TargetGroupInfo",
});

const ELBInfo = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For blue/green deployments, the name of the load balancer that is used to route traffic from original instances to replacement instances in a blue/green deployment. For in-place deployments, the name of the load balancer that instances are deregistered from so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete.",
    }),
  ),
}).annotate({
  description:
    "The ELBInfo property type specifies information about the Elastic Load Balancing load balancer used for an CodeDeploy deployment group. If you specify the ELBInfo property, the DeploymentStyle.DeploymentOption property must be set to WITH_TRAFFIC_CONTROL for AWS CodeDeploy to route your traffic using the specified load balancers.",
  identifier: "ELBInfo",
});

const TrafficRoute = Schema.Struct({
  ListenerArns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The Amazon Resource Name (ARN) of one listener. The listener identifies the route between a target group and a load balancer. This is an array of strings with a maximum size of one.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Information about a listener. The listener contains the path used to route traffic that is received from the load balancer to a target group.",
  identifier: "TrafficRoute",
});

const TargetGroupPairInfo = Schema.Struct({
  ProdTrafficRoute: Schema.optionalKey(TrafficRoute),
  TestTrafficRoute: Schema.optionalKey(TrafficRoute),
  TargetGroups: Schema.optionalKey(
    Schema.Array(TargetGroupInfo)
      .annotate({
        description:
          "One pair of target groups. One is associated with the original task set. The second is associated with the task set that serves traffic after the deployment is complete.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The TargetGroupInfo property type specifies information about a target group in Elastic Load Balancing to use in a deployment. Instances are registered as targets in a target group, and traffic is routed to the target group. The DeploymentStyle.DeploymentOption property must be set to WITH_TRAFFIC_CONTROL for CodeDeploy to route your traffic using the specified target groups.",
  identifier: "TargetGroupPairInfo",
});

const LoadBalancerInfo = Schema.Struct({
  TargetGroupInfoList: Schema.optionalKey(
    Schema.Array(TargetGroupInfo)
      .annotate({
        description:
          "An array that contains information about the target groups to use for load balancing in a deployment. If you're using Application Load Balancers and Network Load Balancers, specify their associated target groups in this array.",
      })
      .check(Schema.isUnique()),
  ),
  ElbInfoList: Schema.optionalKey(
    Schema.Array(ELBInfo)
      .annotate({
        description:
          "An array that contains information about the load balancers to use for load balancing in a deployment. If you're using Classic Load Balancers, specify those load balancers in this array.",
      })
      .check(Schema.isUnique()),
  ),
  TargetGroupPairInfoList: Schema.optionalKey(
    Schema.Array(TargetGroupPairInfo)
      .annotate({
        description:
          "The target group pair information. This is an array of TargeGroupPairInfo objects with a maximum size of one.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Specifies information about the load balancer or target group used for an AWS CodeDeploy deployment group. For AWS CloudFormation to use the properties specified in LoadBalancerInfo, the DeploymentStyle.DeploymentOption property must be set to WITH_TRAFFIC_CONTROL.",
  identifier: "LoadBalancerInfo",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag's value." }),
  Key: Schema.String.annotate({ description: "The tag's key." }),
}).annotate({ description: "Information about a tag.", identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  OnPremisesTagSet: Schema.optionalKey(OnPremisesTagSet),
  ApplicationName: Schema.String.annotate({
    description:
      "The name of an existing CodeDeploy application to associate this deployment group with.",
  }),
  DeploymentStyle: Schema.optionalKey(DeploymentStyle),
  ServiceRoleArn: Schema.String.annotate({
    description:
      "A service role Amazon Resource Name (ARN) that grants CodeDeploy permission to make calls to AWS services on your behalf. For more information, see 'Create a Service Role for AWS CodeDeploy' in the AWS CodeDeploy User Guide.",
  }),
  BlueGreenDeploymentConfiguration: Schema.optionalKey(
    BlueGreenDeploymentConfiguration,
  ),
  AutoScalingGroups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of associated Auto Scaling groups that CodeDeploy automatically deploys revisions to when new instances are created. Duplicates are not allowed.",
      })
      .check(Schema.isUnique()),
  ),
  Ec2TagSet: Schema.optionalKey(EC2TagSet),
  OutdatedInstancesStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision. If this option is set to UPDATE or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances. If this option is set to IGNORE, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.",
    }),
  ),
  TriggerConfigurations: Schema.optionalKey(
    Schema.Array(TriggerConfig)
      .annotate({
        description:
          "Information about triggers associated with the deployment group. Duplicates are not allowed.",
      })
      .check(Schema.isUnique()),
  ),
  Deployment: Schema.optionalKey(Deployment),
  DeploymentConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A deployment configuration name or a predefined configuration name. With predefined configurations, you can deploy application revisions to one instance at a time (CodeDeployDefault.OneAtATime), half of the instances at a time (CodeDeployDefault.HalfAtATime), or all the instances at once (CodeDeployDefault.AllAtOnce).",
    }),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  Ec2TagFilters: Schema.optionalKey(
    Schema.Array(EC2TagFilter)
      .annotate({
        description:
          "The Amazon EC2 tags that are already applied to Amazon EC2 instances that you want to include in the deployment group. CodeDeploy includes all Amazon EC2 instances identified by any of the tags you specify in this deployment group. Duplicates are not allowed. You can specify EC2TagFilters or Ec2TagSet, but not both.",
      })
      .check(Schema.isUnique()),
  ),
  TerminationHookEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the deployment group was configured to have CodeDeploy install a termination hook into an Auto Scaling group.",
    }),
  ),
  ECSServices: Schema.optionalKey(
    Schema.Array(ECSService)
      .annotate({
        description:
          "The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <clustername>:<servicename>.",
      })
      .check(Schema.isUnique()),
  ),
  AutoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
  LoadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
  DeploymentGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the deployment group. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the deployment group name.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "The metadata that you apply to CodeDeploy deployment groups to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define.",
    }),
  ),
  OnPremisesInstanceTagFilters: Schema.optionalKey(
    Schema.Array(TagFilter)
      .annotate({
        description:
          "The on-premises instance tags already applied to on-premises instances that you want to include in the deployment group. CodeDeploy includes all on-premises instances identified by any of the tags you specify in this deployment group. Duplicates are not allowed. You can specify OnPremisesInstanceTagFilters or OnPremisesInstanceTagSet, but not both.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDeploymentGroupProps = typeof AWSDeploymentGroupPropsSchema.Type;

export const AWSDeploymentGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codedeploy",
    resource: "deploymentgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DeploymentGroupName"], ["ApplicationName"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationName",
      "/properties/DeploymentGroupName",
    ],
  });

export const AWSDeploymentGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeploymentGroupResourceSchema,
);

export type AWSDeploymentGroupOutputs =
  typeof AWSDeploymentGroupOutputsSchema.Type;

export const AWSDeploymentGroupOutputsSchema = Schema.Struct({
  ApplicationName: Schema.String.annotate({
    description:
      "The name of an existing CodeDeploy application to associate this deployment group with.",
  }),
  DeploymentGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the deployment group. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the deployment group name.",
    }),
  ),
});

export type AWSDeploymentGroupRequest =
  typeof AWSDeploymentGroupRequestSchema.Type;

export const AWSDeploymentGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSDeploymentGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeploymentGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codedeploy"),
  resource: Schema.tag("deploymentgroup"),
});

/**
 * The AWSDeploymentGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeploymentGroupResource<
  Props = AWSDeploymentGroupProps,
> extends ResourceDeclaration<
  typeof AWSDeploymentGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationName() {
    return this.readOutput(
      "ApplicationName",
      AWSDeploymentGroupOutputsSchema.fields.ApplicationName,
    );
  }
  /**
   * The DeploymentGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentGroupName() {
    return this.readOutput(
      "DeploymentGroupName",
      Schema.requiredKey(
        AWSDeploymentGroupOutputsSchema.fields.DeploymentGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeploymentGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeploymentGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeploymentGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeploymentGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeploymentGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeploymentGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeploymentGroupResource(fields);
}

/**
 * The AWSDeploymentGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeploymentGroup = Effect.fn("AWSDeploymentGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeploymentGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeploymentGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeploymentGroupResourceTypeSchema,
      {
        propsSchema: AWSDeploymentGroupPropsSchema,
        requestSchema: AWSDeploymentGroupRequestSchema,
        outputsSchema: AWSDeploymentGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeploymentGroupResource =
      createAWSDeploymentGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
