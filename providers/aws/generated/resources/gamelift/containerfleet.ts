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
  new globalThis.RegExp(
    "(^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/([0-9]|[1-2][0-9]|3[0-2]))$)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:/\\-\\*]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-.*)?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9\\-]+$|^arn:.*:containergroupdefinition\\/[a-zA-Z0-9\\-]+(:[0-9]+)?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-]+$|^$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]*fleet-[a-zA-Z0-9\\-]+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:.*:[a-z]*fleet\\/[a-z]*fleet-[a-zA-Z0-9\\-]+$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:.*:containergroupdefinition\\/[a-zA-Z0-9\\-]+(:[0-9]+)?$|^$",
    "u",
  ),
);

const ConnectionPortRange = Schema.Struct({
  FromPort: Schema.Number.annotate({
    description: "A starting value for a range of allowed port numbers.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60000),
  ),
  ToPort: Schema.Number.annotate({
    description:
      "An ending value for a range of allowed port numbers. Port numbers are end-inclusive. This value must be higher than FromPort.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60000),
  ),
}).annotate({
  description:
    "Defines the range of ports on the instance that allow inbound traffic to connect with containers in a fleet.",
  identifier: "ConnectionPortRange",
});

const IpPermission = Schema.Struct({
  FromPort: Schema.Number.annotate({
    description: "A starting value for a range of allowed port numbers.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60000),
  ),
  IpRange: Schema.String.annotate({
    description:
      'A range of allowed IP addresses. This value must be expressed in CIDR notation. Example: "000.000.000.000/[subnet mask]" or optionally the shortened version "0.0.0.0/[subnet mask]".',
  }).check(resourcePattern_1),
  Protocol: Schema.Literals(["TCP", "UDP"]).annotate({
    description: "The network communication protocol used by the fleet.",
  }),
  ToPort: Schema.Number.annotate({
    description:
      "An ending value for a range of allowed port numbers. Port numbers are end-inclusive. This value must be higher than FromPort.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60000),
  ),
}).annotate({
  description:
    "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an Amazon GameLift hosting resource. New game sessions that are started on the fleet are assigned an IP address/port number combination, which must fall into the fleet's allowed ranges. For fleets created with a custom game server, the ranges reflect the server's game session assignments. For Realtime Servers fleets, Amazon GameLift automatically opens two port ranges, one for TCP messaging and one for UDP, for use by the Realtime servers.",
  identifier: "IpPermission",
});

const DeploymentConfiguration = Schema.Struct({
  ProtectionStrategy: Schema.optionalKey(
    Schema.Literals(["WITH_PROTECTION", "IGNORE_PROTECTION"]).annotate({
      description:
        "The protection strategy for deployment on the container fleet; defaults to WITH_PROTECTION.",
    }),
  ),
  MinimumHealthyPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum percentage of healthy required; defaults to 75.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(30),
      Schema.isLessThanOrEqualTo(75),
    ),
  ),
  ImpairmentStrategy: Schema.optionalKey(
    Schema.Literals(["MAINTAIN", "ROLLBACK"]).annotate({
      description:
        "The strategy to apply in case of impairment; defaults to MAINTAIN.",
    }),
  ),
}).annotate({
  description:
    "Provides details about how to drain old tasks and replace them with new updated tasks.",
  identifier: "DeploymentConfiguration",
});

const Location = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[A-Za-z0-9\\-]+",
    identifier: "Location",
  }),
);

const ManagedCapacityConfiguration = Schema.Struct({
  ZeroCapacityStrategy: Schema.Literals([
    "SCALE_TO_AND_FROM_ZERO",
    "MANUAL",
  ]).annotate({
    description:
      "The strategy Amazon GameLift Servers will use to automatically scale your capacity to and from zero in response to game session activity. Game session activity refers to any active running sessions or game session requests. When set to SCALE_TO_AND_FROM_ZERO, MinSize must not be specified and will be managed automatically. When set to MANUAL, MinSize is required.",
  }),
  ScaleInAfterInactivityMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Length of time, in minutes, that Amazon GameLift Servers will wait before scaling in your MinSize and DesiredInstances to 0 after a period with no game session activity.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(1440),
    ),
  ),
}).annotate({
  description:
    "Configuration options for Amazon GameLift Servers managed capacity behavior.",
  identifier: "ManagedCapacityConfiguration",
});

const LocationCapacity = Schema.Struct({
  DesiredEC2Instances: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Defaults to MinSize if not defined. The number of EC2 instances you want to maintain in the specified fleet location. This value must fall between the minimum and maximum size limits. If any auto-scaling policy is defined for the container fleet, the desired instance will only be applied once during fleet creation and will be ignored in updates to avoid conflicts with auto-scaling. During updates with any auto-scaling policy defined, if current desired instance is lower than the new MinSize, it will be increased to the new MinSize; if current desired instance is larger than the new MaxSize, it will be decreased to the new MaxSize.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MinSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum value allowed for the fleet's instance count for a location.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MaxSize: Schema.Number.annotate({
    description:
      "The maximum value that is allowed for the fleet's instance count for a location.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ManagedCapacityConfiguration: Schema.optionalKey(
    ManagedCapacityConfiguration,
  ),
}).annotate({
  description:
    "Current resource capacity settings in a specified fleet or location. The location value might refer to a fleet's remote location or its home Region.",
  identifier: "LocationCapacity",
});

const StoppedActions = Schema.Array(Schema.Literal("AUTO_SCALING"))
  .annotate({
    description:
      "A list of fleet actions that have been suspended in the fleet location.",
  })
  .check(
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "StoppedActions",
    }),
  );

const LocationConfiguration = Schema.Struct({
  Location: Location,
  LocationCapacity: Schema.optionalKey(LocationCapacity),
  StoppedActions: Schema.optionalKey(StoppedActions),
  PlayerGatewayStatus: Schema.optionalKey(
    Schema.Literals(["DISABLED", "ENABLED"]).annotate({
      description: "The player gateway status for the location.",
    }),
  ),
}).annotate({
  description:
    "A remote location where a multi-location fleet can deploy EC2 instances for game hosting.",
  identifier: "LocationConfiguration",
});

const TargetConfiguration = Schema.Struct({
  TargetValue: Schema.Number.annotate({
    description:
      "Desired value to use with a target-based scaling policy. The value must be relevant for whatever metric the scaling policy is using. For example, in a policy using the metric PercentAvailableGameSessions, the target value should be the preferred size of the fleet's buffer (the percent of capacity that should be idle and ready for new game sessions).",
  }).check(Schema.isFinite()),
}).annotate({
  description:
    "Settings for a target-based scaling policy. A target-based policy tracks a particular fleet metric specifies a target value for the metric. As player usage changes, the policy triggers Amazon GameLift to adjust capacity so that the metric returns to the target value. The target configuration specifies settings as needed for the target based policy, including the target value.",
  identifier: "TargetConfiguration",
});

const ScalingPolicy = Schema.Struct({
  ComparisonOperator: Schema.optionalKey(
    Schema.Literals([
      "GreaterThanOrEqualToThreshold",
      "GreaterThanThreshold",
      "LessThanThreshold",
      "LessThanOrEqualToThreshold",
    ]).annotate({
      description:
        "Comparison operator to use when measuring a metric against the threshold value.",
    }),
  ),
  EvaluationPeriods: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  MetricName: Schema.Literals([
    "ActivatingGameSessions",
    "ActiveGameSessions",
    "ActiveInstances",
    "AvailableGameSessions",
    "AvailablePlayerSessions",
    "CurrentPlayerSessions",
    "IdleInstances",
    "PercentAvailableGameSessions",
    "PercentIdleInstances",
    "QueueDepth",
    "WaitTime",
    "ConcurrentActivatableGameSessions",
  ]).annotate({
    description:
      "Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment.",
  }),
  Name: Schema.String.annotate({
    description:
      "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  PolicyType: Schema.optionalKey(
    Schema.Literals(["RuleBased", "TargetBased"]).annotate({
      description:
        "The type of scaling policy to create. For a target-based policy, set the parameter MetricName to 'PercentAvailableGameSessions' and specify a TargetConfiguration. For a rule-based policy set the following parameters: MetricName, ComparisonOperator, Threshold, EvaluationPeriods, ScalingAdjustmentType, and ScalingAdjustment.",
    }),
  ),
  ScalingAdjustment: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Amount of adjustment to make, based on the scaling adjustment type.",
    }).check(Schema.isInt()),
  ),
  ScalingAdjustmentType: Schema.optionalKey(
    Schema.Literals([
      "ChangeInCapacity",
      "ExactCapacity",
      "PercentChangeInCapacity",
    ]).annotate({
      description:
        "The type of adjustment to make to a fleet's instance count.",
    }),
  ),
  TargetConfiguration: Schema.optionalKey(TargetConfiguration),
  Threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Metric value used to trigger a scaling event.",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description:
    "Rule that controls how a fleet is scaled. Scaling policies are uniquely identified by the combination of name and fleet ID.",
  identifier: "ScalingPolicy",
});

const GameSessionCreationLimitPolicy = Schema.Struct({
  NewGameSessionsPerCreator: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of game sessions that an individual can create during the policy period.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  PolicyPeriodInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time span used in evaluating the resource creation limit policy.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description:
    'A policy that limits the number of game sessions a player can create on the same fleet. This optional policy gives game owners control over how players can consume available game server resources. A resource creation policy makes the following statement: "An individual player can create a maximum number of new game sessions within a specified time period".\n\nThe policy is evaluated when a player tries to create a new game session. For example, assume you have a policy of 10 new game sessions and a time period of 60 minutes. On receiving a CreateGameSession request, Amazon GameLift checks that the player (identified by CreatorId) has created fewer than 10 game sessions in the past 60 minutes.',
  identifier: "GameSessionCreationLimitPolicy",
});

const LogDestination = Schema.Literals(["NONE", "CLOUDWATCH", "S3"]).annotate({
  description: "Configures the service that provides logs.",
  identifier: "LogDestination",
});

const LogConfiguration = Schema.Struct({
  LogDestination: Schema.optionalKey(LogDestination),
  LogGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If log destination is CLOUDWATCH, logs are sent to the specified log group in Amazon CloudWatch.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_3,
    ),
  ),
  S3BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 bucket to pull logs from if S3 is the LogDestination",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({
  description: "A policy the location and provider of logs from the fleet.",
  identifier: "LogConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  FleetRoleArn: Schema.String.annotate({
    description:
      "A unique identifier for an AWS IAM role that manages access to your AWS services. Create a role or look up a role's ARN from the IAM dashboard in the AWS Management Console.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A human-readable description of a fleet.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  GameServerContainerGroupDefinitionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the container group definition that will be created per game server. You must specify GAME_SERVER container group. You have the option to also specify one PER_INSTANCE container group.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  PerInstanceContainerGroupDefinitionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the container group definition that will be created per instance. This field is optional if you specify GameServerContainerGroupDefinitionName.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  InstanceConnectionPortRange: Schema.optionalKey(ConnectionPortRange),
  InstanceInboundPermissions: Schema.optionalKey(
    Schema.Array(IpPermission)
      .annotate({
        description:
          "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an Amazon GameLift server.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  GameServerContainerGroupsPerInstance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of desired game server container groups per instance, a number between 1-5000.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(5000),
    ),
  ),
  DeploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an EC2 instance type that is supported in Amazon GameLift. A fleet instance type determines the computing resources of each instance in the fleet, including CPU, memory, storage, and networking capacity. Amazon GameLift supports the following EC2 instance types. See Amazon EC2 Instance Types for detailed descriptions.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  BillingType: Schema.optionalKey(
    Schema.Literals(["ON_DEMAND", "SPOT"]).annotate({
      description:
        "Indicates whether to use On-Demand instances or Spot instances for this fleet. If empty, the default is ON_DEMAND. Both categories of instances use identical hardware and configurations based on the instance type selected for this fleet.",
    }),
  ),
  Locations: Schema.optionalKey(
    Schema.Array(LocationConfiguration).check(Schema.isMaxLength(100)),
  ),
  ScalingPolicies: Schema.optionalKey(
    Schema.Array(ScalingPolicy)
      .annotate({
        description: "A list of rules that control how a fleet is scaled.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  MetricGroups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The name of an Amazon CloudWatch metric group. A metric group aggregates the metrics for all fleets in the group. Specify a string containing the metric group name. You can use an existing name or use a new name to create a new metric group. Currently, this parameter can have only one string.",
      })
      .check(Schema.isMaxLength(1)),
  ),
  NewGameSessionProtectionPolicy: Schema.optionalKey(
    Schema.Literals(["FullProtection", "NoProtection"]).annotate({
      description:
        "A game session protection policy to apply to all game sessions hosted on instances in this fleet. When protected, active game sessions cannot be terminated during a scale-down event. If this parameter is not set, instances in this fleet default to no protection. You can change a fleet's protection policy to affect future game sessions on the fleet. You can also set protection for individual game sessions.",
    }),
  ),
  GameSessionCreationLimitPolicy: Schema.optionalKey(
    GameSessionCreationLimitPolicy,
  ),
  LogConfiguration: Schema.optionalKey(LogConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  PlayerGatewayMode: Schema.optionalKey(
    Schema.Literals(["DISABLED", "ENABLED", "REQUIRED"]).annotate({
      description: "The player gateway mode for the container fleet.",
    }),
  ),
});

const DeploymentDetails = Schema.Struct({
  LatestDeploymentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the last deployment on the container fleet. This field will be empty if the container fleet does not have a ContainerGroupDefinition attached.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_6),
  ),
}).annotate({
  description:
    "Provides information about the last deployment ID and its status.",
  identifier: "DeploymentDetails",
});

export type AWSContainerFleetProps = typeof AWSContainerFleetPropsSchema.Type;

export const AWSContainerFleetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "gamelift",
    resource: "containerfleet",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceType"], ["BillingType"], ["PlayerGatewayMode"]],
    },
    primaryIdentifier: ["/properties/FleetId"],
  });

export const AWSContainerFleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContainerFleetResourceSchema,
);

export type AWSContainerFleetOutputs =
  typeof AWSContainerFleetOutputsSchema.Type;

export const AWSContainerFleetOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example "1469498468.057").',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "PENDING",
      "CREATING",
      "CREATED",
      "ACTIVATING",
      "ACTIVE",
      "UPDATING",
      "DELETING",
    ]).annotate({ description: "The current status of the container fleet." }),
  ),
  FleetId: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique fleet ID" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_7,
    ),
  ),
  FleetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift container fleet resource and uniquely identifies it across all AWS Regions.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_8,
    ),
  ),
  DeploymentDetails: Schema.optionalKey(DeploymentDetails),
  GameServerContainerGroupDefinitionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the game server container group definition. This field will be empty if GameServerContainerGroupDefinitionName is not specified.",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_9),
  ),
  PerInstanceContainerGroupDefinitionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the per instance container group definition. This field will be empty if PerInstanceContainerGroupDefinitionName is not specified.",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_9),
  ),
  MaximumGameServerContainerGroupsPerInstance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of game server container groups per instance, a number between 1-5000.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(5000),
    ),
  ),
});

export type AWSContainerFleetRequest =
  typeof AWSContainerFleetRequestSchema.Type;

export const AWSContainerFleetRequestSchema = ResourceInputProperties;

/**
 * The AWSContainerFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContainerFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("containerfleet"),
});

/**
 * The AWSContainerFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContainerFleetResource<
  Props = AWSContainerFleetProps,
> extends ResourceDeclaration<
  typeof AWSContainerFleetResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSContainerFleetOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSContainerFleetOutputsSchema.fields.Status),
    );
  }
  /**
   * The FleetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetId() {
    return this.readOutput(
      "FleetId",
      Schema.requiredKey(AWSContainerFleetOutputsSchema.fields.FleetId),
    );
  }
  /**
   * The FleetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetArn() {
    return this.readOutput(
      "FleetArn",
      Schema.requiredKey(AWSContainerFleetOutputsSchema.fields.FleetArn),
    );
  }
  /**
   * The DeploymentDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentDetails() {
    return this.readOutput(
      "DeploymentDetails",
      Schema.requiredKey(
        AWSContainerFleetOutputsSchema.fields.DeploymentDetails,
      ),
    );
  }
  /**
   * The GameServerContainerGroupDefinitionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GameServerContainerGroupDefinitionArn() {
    return this.readOutput(
      "GameServerContainerGroupDefinitionArn",
      Schema.requiredKey(
        AWSContainerFleetOutputsSchema.fields
          .GameServerContainerGroupDefinitionArn,
      ),
    );
  }
  /**
   * The PerInstanceContainerGroupDefinitionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PerInstanceContainerGroupDefinitionArn() {
    return this.readOutput(
      "PerInstanceContainerGroupDefinitionArn",
      Schema.requiredKey(
        AWSContainerFleetOutputsSchema.fields
          .PerInstanceContainerGroupDefinitionArn,
      ),
    );
  }
  /**
   * The MaximumGameServerContainerGroupsPerInstance getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaximumGameServerContainerGroupsPerInstance() {
    return this.readOutput(
      "MaximumGameServerContainerGroupsPerInstance",
      Schema.requiredKey(
        AWSContainerFleetOutputsSchema.fields
          .MaximumGameServerContainerGroupsPerInstance,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContainerFleetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContainerFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContainerFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContainerFleetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContainerFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContainerFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContainerFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContainerFleetResource(fields);
}

/**
 * The AWSContainerFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContainerFleet = Effect.fn("AWSContainerFleet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSContainerFleetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSContainerFleetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSContainerFleetResourceTypeSchema,
      {
        propsSchema: AWSContainerFleetPropsSchema,
        requestSchema: AWSContainerFleetRequestSchema,
        outputsSchema: AWSContainerFleetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSContainerFleetResource =
      createAWSContainerFleetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
