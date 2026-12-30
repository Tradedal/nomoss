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
  new globalThis.RegExp("^[A-Za-z0-9\\-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{1,5}(?:\\.\\d{1,5})?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "(^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/([0-9]|[1-2][0-9]|3[0-2]))$)",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([Cc]:\\\\game\\S+|\\/local\\/game\\/\\S+)", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^.*..*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-.*)?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^vpc-\\S+", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^build-\\S+|^arn:.*:build\\/build-\\S+", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^script-\\S+|^arn:.*:script\\/script-\\S+", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^fleet-\\S+", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:fleet\\/[a-z]*fleet-[a-zA-Z0-9\\-]+$", "u"),
);

const Location = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[A-Za-z0-9\\-]+",
    identifier: "Location",
  }),
);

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
  Location: Schema.optionalKey(Location),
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
  Status: Schema.optionalKey(
    Schema.Literals([
      "ACTIVE",
      "UPDATE_REQUESTED",
      "UPDATING",
      "DELETE_REQUESTED",
      "DELETING",
      "DELETED",
      "ERROR",
    ]).annotate({
      description:
        "Current status of the scaling policy. The scaling policy can be in force only when in an ACTIVE status. Scaling policies can be suspended for individual fleets. If the policy is suspended for a fleet, the policy status does not change.",
    }),
  ),
  TargetConfiguration: Schema.optionalKey(TargetConfiguration),
  Threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Metric value used to trigger a scaling event.",
    }).check(Schema.isFinite()),
  ),
  UpdateStatus: Schema.optionalKey(
    Schema.Literal("PENDING_UPDATE").annotate({
      description:
        "The current status of the fleet's scaling policies in a requested fleet location. The status PENDING_UPDATE indicates that an update was requested for the fleet but has not yet been completed for the location.",
    }),
  ),
}).annotate({
  description:
    "Rule that controls how a fleet is scaled. Scaling policies are uniquely identified by the combination of name and fleet ID.",
  identifier: "ScalingPolicy",
});

const AnywhereConfiguration = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({
    Cost: Schema.String.annotate({
      description:
        "Cost of compute can be specified on Anywhere Fleets to prioritize placement across Queue destinations based on Cost.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(11),
      resourcePattern_2,
    ),
  }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({
  description: "Configuration for Anywhere fleet.",
  identifier: "AnywhereConfiguration",
});

const CertificateConfiguration = Schema.Struct({
  CertificateType: Schema.Literals(["DISABLED", "GENERATED"]),
}).annotate({
  description:
    "Information about the use of a TLS/SSL certificate for a fleet. TLS certificate generation is enabled at the fleet level, with one certificate generated for the fleet. When this feature is enabled, the certificate can be retrieved using the GameLift Server SDK call GetInstanceCertificate. All instances in a fleet share the same certificate.",
  identifier: "CertificateConfiguration",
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
  }).check(resourcePattern_3),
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
    "Configuration options for Amazon GameLift Servers-managed capacity behavior.",
  identifier: "ManagedCapacityConfiguration",
});

const LocationCapacity = Schema.Struct({
  DesiredEC2Instances: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Defaults to MinSize if not defined. The number of EC2 instances you want to maintain in the specified fleet location. This value must fall between the minimum and maximum size limits.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MinSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum value allowed for the fleet\'s instance count for a location. When creating a new fleet, GameLift automatically sets this value to "0". After the fleet is active, you can change this value.',
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MaxSize: Schema.Number.annotate({
    description:
      'The maximum value that is allowed for the fleet\'s instance count for a location. When creating a new fleet, GameLift automatically sets this value to "1". Once the fleet is active, you can change this value.',
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ManagedCapacityConfiguration: Schema.optionalKey(
    ManagedCapacityConfiguration,
  ),
}).annotate({
  description:
    "Current resource capacity settings in a specified fleet or location. The location value might refer to a fleet's remote location or its home Region.",
  identifier: "LocationCapacity",
});

const LocationConfiguration = Schema.Struct({
  Location: Location,
  LocationCapacity: Schema.optionalKey(LocationCapacity),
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

const PlayerGatewayConfiguration = Schema.Struct({
  GameServerIpProtocolSupported: Schema.optionalKey(
    Schema.Literals(["IPv4", "DUAL_STACK"]).annotate({
      description: "The IP protocol supported by the game server.",
    }),
  ),
}).annotate({
  description: "Configuration for player gateway.",
  identifier: "PlayerGatewayConfiguration",
});

const ResourceCreationLimitPolicy = Schema.Struct({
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
  identifier: "ResourceCreationLimitPolicy",
});

const ServerProcess = Schema.Struct({
  ConcurrentExecutions: Schema.Number.annotate({
    description:
      "The number of server processes that use this configuration to run concurrently on an instance.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  LaunchPath: Schema.String.annotate({
    description:
      'The location of the server executable in a custom game build or the name of the Realtime script file that contains the Init() function. Game builds and Realtime scripts are installed on instances at the root:\n\nWindows (for custom game builds only): C:\\game. Example: "C:\\game\\MyGame\\server.exe"\n\nLinux: /local/game. Examples: "/local/game/MyGame/server.exe" or "/local/game/MyRealtimeScript.js"',
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_4,
  ),
  Parameters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional list of parameters to pass to the server executable or Realtime script on launch.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({
  description:
    "A set of instructions for launching server processes on each instance in a fleet. Each instruction set identifies the location of the server executable, optional launch parameters, and the number of server processes with this configuration to maintain concurrently on the instance. Server process configurations make up a fleet's RuntimeConfiguration.",
  identifier: "ServerProcess",
});

const RuntimeConfiguration = Schema.Struct({
  GameSessionActivationTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of time (in seconds) that a game session can remain in status ACTIVATING. If the game session is not active before the timeout, activation is terminated and the game session status is changed to TERMINATED.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(600),
    ),
  ),
  MaxConcurrentGameSessionActivations: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of game sessions with status ACTIVATING to allow on an instance simultaneously. This setting limits the amount of instance resources that can be used for new game activations at any one time.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  ServerProcesses: Schema.optionalKey(
    Schema.Array(ServerProcess)
      .annotate({
        description:
          "A collection of server process configurations that describe which server processes to run on each instance in a fleet.",
      })
      .check(Schema.isMaxLength(50)),
  ),
}).annotate({
  description:
    "A collection of server process configurations that describe the processes to run on each instance in a fleet. All fleets must have a runtime configuration. Each instance in the fleet maintains server processes as specified in the runtime configuration, launching new ones as existing processes end. Each instance regularly checks for an updated runtime configuration makes adjustments as called for.\n\nThe runtime configuration enables the instances in a fleet to run multiple processes simultaneously. Potential scenarios are as follows: (1) Run multiple processes of a single game server executable to maximize usage of your hosting resources. (2) Run one or more processes of different executables, such as your game server and a metrics tracking program. (3) Run multiple processes of a single game server but with different launch parameters, for example to run one process on each instance in debug mode.\n\nAn Amazon GameLift instance is limited to 50 processes running simultaneously. A runtime configuration must specify fewer than this limit. To calculate the total number of processes specified in a runtime configuration, add the values of the ConcurrentExecutions parameter for each ServerProcess object in the runtime configuration.",
  identifier: "RuntimeConfiguration",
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
  ScalingPolicies: Schema.optionalKey(
    Schema.Array(ScalingPolicy)
      .annotate({
        description: "A list of rules that control how a fleet is scaled.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  AnywhereConfiguration: Schema.optionalKey(AnywhereConfiguration),
  ApplyCapacity: Schema.optionalKey(
    Schema.Literals([
      "ON_UPDATE",
      "ON_CREATE_AND_UPDATE",
      "ON_CREATE_AND_UPDATE_WITH_AUTOSCALING",
    ]).annotate({
      description:
        "Determines when and how to apply fleet or location capacities. Allowed options are ON_UPDATE (default), ON_CREATE_AND_UPDATE and ON_CREATE_AND_UPDATE_WITH_AUTOSCALING. If you choose ON_CREATE_AND_UPDATE_WITH_AUTOSCALING, MinSize and MaxSize will still be applied on creation and on updates, but DesiredEC2Instances will only be applied once on fleet creation and will be ignored during updates to prevent conflicts with auto-scaling. During updates with ON_CREATE_AND_UPDATE_WITH_AUTOSCALING chosen, if current desired instance is lower than the new MinSize, it will be increased to the new MinSize; if current desired instance is larger than the new MaxSize, it will be decreased to the new MaxSize.",
    }),
  ),
  CertificateConfiguration: Schema.optionalKey(CertificateConfiguration),
  ComputeType: Schema.optionalKey(
    Schema.Literals(["EC2", "ANYWHERE"]).annotate({
      description:
        "ComputeType to differentiate EC2 hardware managed by GameLift and Anywhere hardware managed by the customer.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A human-readable description of a fleet.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  DesiredEC2Instances: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '[DEPRECATED] The number of EC2 instances that you want this fleet to host. When creating a new fleet, GameLift automatically sets this value to "1" and initiates a single instance. Once the fleet is active, update this value to trigger GameLift to add or remove instances from the fleet.',
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  EC2InboundPermissions: Schema.optionalKey(
    Schema.Array(IpPermission)
      .annotate({
        description:
          "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an Amazon GameLift server.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  EC2InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an EC2 instance type that is supported in Amazon GameLift. A fleet instance type determines the computing resources of each instance in the fleet, including CPU, memory, storage, and networking capacity. Amazon GameLift supports the following EC2 instance types. See Amazon EC2 Instance Types for detailed descriptions.",
    }).check(resourcePattern_5),
  ),
  FleetType: Schema.optionalKey(
    Schema.Literals(["ON_DEMAND", "SPOT"]).annotate({
      description:
        "Indicates whether to use On-Demand instances or Spot instances for this fleet. If empty, the default is ON_DEMAND. Both categories of instances use identical hardware and configurations based on the instance type selected for this fleet.",
    }),
  ),
  InstanceRoleARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for an AWS IAM role that manages access to your AWS services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role's ARN from the IAM dashboard in the AWS Management Console.",
    }).check(Schema.isMinLength(1), resourcePattern_6),
  ),
  InstanceRoleCredentialsProvider: Schema.optionalKey(
    Schema.Literal("SHARED_CREDENTIAL_FILE").annotate({
      description:
        "Credentials provider implementation that loads credentials from the Amazon EC2 Instance Metadata Service.",
    }),
  ),
  Locations: Schema.optionalKey(
    Schema.Array(LocationConfiguration).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
    ),
  ),
  LogPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "This parameter is no longer used. When hosting a custom game build, specify where Amazon GameLift should store log files using the Amazon GameLift server API call ProcessReady()",
    }),
  ),
  MaxSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '[DEPRECATED] The maximum value that is allowed for the fleet\'s instance count. When creating a new fleet, GameLift automatically sets this value to "1". Once the fleet is active, you can change this value.',
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MetricGroups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The name of an Amazon CloudWatch metric group. A metric group aggregates the metrics for all fleets in the group. Specify a string containing the metric group name. You can use an existing name or use a new name to create a new metric group. Currently, this parameter can have only one string.",
      })
      .check(Schema.isMaxLength(1)),
  ),
  MinSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '[DEPRECATED] The minimum value allowed for the fleet\'s instance count. When creating a new fleet, GameLift automatically sets this value to "0". After the fleet is active, you can change this value.',
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  Name: Schema.String.annotate({
    description:
      "A descriptive label that is associated with a fleet. Fleet names do not need to be unique.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  NewGameSessionProtectionPolicy: Schema.optionalKey(
    Schema.Literals(["FullProtection", "NoProtection"]).annotate({
      description:
        "A game session protection policy to apply to all game sessions hosted on instances in this fleet. When protected, active game sessions cannot be terminated during a scale-down event. If this parameter is not set, instances in this fleet default to no protection. You can change a fleet's protection policy to affect future game sessions on the fleet. You can also set protection for individual game sessions.",
    }),
  ),
  PeerVpcAwsAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for the AWS account with the VPC that you want to peer your Amazon GameLift fleet with. You can find your account ID in the AWS Management Console under account settings.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_7,
    ),
  ),
  PeerVpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the VPC Dashboard in the AWS Management Console.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_8,
    ),
  ),
  PlayerGatewayConfiguration: Schema.optionalKey(PlayerGatewayConfiguration),
  ResourceCreationLimitPolicy: Schema.optionalKey(ResourceCreationLimitPolicy),
  BuildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for a build to be deployed on the new fleet. If you are deploying the fleet with a custom game build, you must specify this property. The build must have been successfully uploaded to Amazon GameLift and be in a READY status. This fleet setting cannot be changed once the fleet is created.",
    }).check(resourcePattern_9),
  ),
  ScriptId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for a Realtime script to be deployed on a new Realtime Servers fleet. The script must have been successfully uploaded to Amazon GameLift. This fleet setting cannot be changed once the fleet is created.\n\nNote: It is not currently possible to use the !Ref command to reference a script created with a CloudFormation template for the fleet property ScriptId. Instead, use Fn::GetAtt Script.Arn or Fn::GetAtt Script.Id to retrieve either of these properties as input for ScriptId. Alternatively, enter a ScriptId string manually.",
    }).check(resourcePattern_10),
  ),
  RuntimeConfiguration: Schema.optionalKey(RuntimeConfiguration),
  ServerLaunchParameters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This parameter is no longer used but is retained for backward compatibility. Instead, specify server launch parameters in the RuntimeConfiguration parameter. A request must specify either a runtime configuration or values for both ServerLaunchParameters and ServerLaunchPath.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ServerLaunchPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This parameter is no longer used. Instead, specify a server launch path using the RuntimeConfiguration parameter. Requests that specify a server launch path and launch parameters instead of a runtime configuration will continue to work.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  PlayerGatewayMode: Schema.optionalKey(
    Schema.Literals(["DISABLED", "ENABLED", "REQUIRED"]).annotate({
      description: "The player gateway mode for the fleet.",
    }),
  ),
});

export type AWSFleetProps = typeof AWSFleetPropsSchema.Type;

export const AWSFleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "gamelift",
  resource: "fleet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["BuildId"],
      ["CertificateConfiguration"],
      ["EC2InstanceType"],
      ["FleetType"],
      ["InstanceRoleARN"],
      ["InstanceRoleCredentialsProvider"],
      ["LogPaths"],
      ["PeerVpcAwsAccountId"],
      ["PeerVpcId"],
      ["ScriptId"],
      ["ServerLaunchParameters"],
      ["ServerLaunchPath"],
      ["ComputeType"],
      ["PlayerGatewayMode"],
      ["PlayerGatewayConfiguration"],
    ],
  },
  primaryIdentifier: ["/properties/FleetId"],
});

export const AWSFleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFleetResourceSchema,
);

export type AWSFleetOutputs = typeof AWSFleetOutputsSchema.Type;

export const AWSFleetOutputsSchema = Schema.Struct({
  FleetId: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique fleet ID" }).check(
      resourcePattern_11,
    ),
  ),
  FleetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers Fleet resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift Fleet ARN, the resource ID matches the FleetId value.",
    }).check(resourcePattern_12),
  ),
});

export type AWSFleetRequest = typeof AWSFleetRequestSchema.Type;

export const AWSFleetRequestSchema = ResourceInputProperties;

/**
 * The AWSFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("fleet"),
});

/**
 * The AWSFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFleetResource<
  Props = AWSFleetProps,
> extends ResourceDeclaration<typeof AWSFleetResourceTypeSchema.Type, Props> {
  /**
   * The FleetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetId() {
    return this.readOutput(
      "FleetId",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.FleetId),
    );
  }
  /**
   * The FleetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetArn() {
    return this.readOutput(
      "FleetArn",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.FleetArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFleetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFleetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFleetResource(fields);
}

/**
 * The AWSFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFleet = Effect.fn("AWSFleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFleetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFleetResourceTypeSchema, {
    propsSchema: AWSFleetPropsSchema,
    requestSchema: AWSFleetRequestSchema,
    outputsSchema: AWSFleetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFleetResource = createAWSFleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
