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
  new globalThis.RegExp("[a-zA-Z0-9-\\.]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0031-\\u0039][\\u0030-\\u0039]{0,2}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:role\\/[\\w+=,.@-]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-z]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[ -퟿-�𐀀-􏿿\\r\\n\t]*", "u"),
);

const EstimatedInstanceWarmup = Schema.Number.annotate({
  description:
    "Length of time, in seconds, it takes for a new instance to start new game server processes and register with GameLift FleetIQ.",
}).check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "EstimatedInstanceWarmup",
  }),
);

const TargetValue = Schema.Number.annotate({
  description:
    "Desired value to use with a game server group target-based scaling policy.",
}).check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "TargetValue",
  }),
);

const TargetTrackingConfiguration = Schema.Struct({
  TargetValue: TargetValue,
}).annotate({
  description:
    "Settings for a target-based scaling policy applied to Auto Scaling group.",
  identifier: "TargetTrackingConfiguration",
});

const AutoScalingPolicy = Schema.Struct({
  EstimatedInstanceWarmup: Schema.optionalKey(EstimatedInstanceWarmup),
  TargetTrackingConfiguration: TargetTrackingConfiguration,
}).annotate({
  description:
    "Configuration settings to define a scaling policy for the Auto Scaling group that is optimized for game hosting. Updating this game server group property will not take effect for the created EC2 Auto Scaling group, please update the EC2 Auto Scaling group directly after creating the resource.",
  identifier: "AutoScalingPolicy",
});

const BalancingStrategy = Schema.Literals([
  "SPOT_ONLY",
  "SPOT_PREFERRED",
  "ON_DEMAND_ONLY",
]).annotate({
  description:
    "The fallback balancing method to use for the game server group when Spot Instances in a Region become unavailable or are not viable for game hosting.",
  identifier: "BalancingStrategy",
});

const DeleteOption = Schema.Literals([
  "SAFE_DELETE",
  "FORCE_DELETE",
  "RETAIN",
]).annotate({
  description: "The type of delete to perform.",
  identifier: "DeleteOption",
});

const GameServerGroupName = Schema.String.annotate({
  description: "An identifier for the new game server group.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [a-zA-Z0-9-\\.]+",
    identifier: "GameServerGroupName",
  }),
);

const GameServerProtectionPolicy = Schema.Literals([
  "NO_PROTECTION",
  "FULL_PROTECTION",
]).annotate({
  description:
    "A flag that indicates whether instances in the game server group are protected from early termination.",
  identifier: "GameServerProtectionPolicy",
});

const InstanceType = Schema.String.annotate({
  description: "An EC2 instance type designation.",
  identifier: "InstanceType",
});

const WeightedCapacity = Schema.String.annotate({
  description:
    "Instance weighting that indicates how much this instance type contributes to the total capacity of a game server group.",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^[\\u0031-\\u0039][\\u0030-\\u0039]{0,2}$",
    identifier: "WeightedCapacity",
  }),
);

const InstanceDefinition = Schema.Struct({
  InstanceType: InstanceType,
  WeightedCapacity: Schema.optionalKey(WeightedCapacity),
}).annotate({
  description: "An allowed instance type for your game server group.",
  identifier: "InstanceDefinition",
});

const InstanceDefinitions = Schema.Array(InstanceDefinition)
  .annotate({
    description:
      "A set of EC2 instance types to use when creating instances in the group.",
  })
  .check(
    Schema.isMinLength(2),
    Schema.isMaxLength(20).annotate({
      expected: "a value with a length of at most 20",
      identifier: "InstanceDefinitions",
    }),
  );

const LaunchTemplateId = Schema.String.annotate({
  description: "A unique identifier for an existing EC2 launch template.",
  identifier: "LaunchTemplateId",
});

const LaunchTemplateName = Schema.String.annotate({
  description: "A readable identifier for an existing EC2 launch template.",
  identifier: "LaunchTemplateName",
});

const Version = Schema.String.annotate({
  description: "The version of the EC2 launch template to use.",
  identifier: "Version",
});

const LaunchTemplate = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(LaunchTemplateId),
  LaunchTemplateName: Schema.optionalKey(LaunchTemplateName),
  Version: Schema.optionalKey(Version),
}).annotate({
  description:
    "The EC2 launch template that contains configuration settings and game server code to be deployed to all instances in the game server group. Updating this game server group property will not take effect for the created EC2 Auto Scaling group, please update the EC2 Auto Scaling group directly after creating the resource.",
  identifier: "LaunchTemplate",
});

const MaxSize = Schema.Number.annotate({
  description:
    "The maximum number of instances allowed in the EC2 Auto Scaling group. Updating this game server group property will not take effect for the created EC2 Auto Scaling group, please update the EC2 Auto Scaling group directly after creating the resource.",
}).check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "MaxSize",
  }),
);

const MinSize = Schema.Number.annotate({
  description:
    "The minimum number of instances allowed in the EC2 Auto Scaling group. Updating this game server group property will not take effect for the created EC2 Auto Scaling group, please update the EC2 Auto Scaling group directly after creating the resource.",
}).check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "MinSize",
  }),
);

const RoleArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) for an IAM role that allows Amazon GameLift to access your EC2 Auto Scaling groups.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^arn:.*:role\\/[\\w+=,.@-]+",
    identifier: "RoleArn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key for a developer-defined key:value pair for tagging an AWS resource.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for a developer-defined key:value pair for tagging an AWS resource.",
    }),
  ),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag)
  .annotate({
    description:
      "A list of labels to assign to the new game server group resource.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(200).annotate({
      expected: "a value with a length of at most 200",
      identifier: "Tags",
    }),
  );

const VpcSubnets = Schema.Array(
  Schema.String.check(
    Schema.isMinCodePoints(15),
    Schema.isMaxCodePoints(24),
    resourcePattern_4,
  ),
)
  .annotate({
    description:
      "A list of virtual private cloud (VPC) subnets to use with instances in the game server group. Updating this game server group property will not take effect for the created EC2 Auto Scaling group, please update the EC2 Auto Scaling group directly after creating the resource.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(20).annotate({
      expected: "a value with a length of at most 20",
      identifier: "VpcSubnets",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  AutoScalingPolicy: Schema.optionalKey(AutoScalingPolicy),
  BalancingStrategy: Schema.optionalKey(BalancingStrategy),
  DeleteOption: Schema.optionalKey(DeleteOption),
  GameServerGroupName: GameServerGroupName,
  GameServerProtectionPolicy: Schema.optionalKey(GameServerProtectionPolicy),
  InstanceDefinitions: InstanceDefinitions,
  LaunchTemplate: Schema.optionalKey(LaunchTemplate),
  MaxSize: Schema.optionalKey(MaxSize),
  MinSize: Schema.optionalKey(MinSize),
  RoleArn: RoleArn,
  Tags: Schema.optionalKey(Tags),
  VpcSubnets: Schema.optionalKey(VpcSubnets),
});

const GameServerGroupArn = Schema.String.annotate({
  description: "A generated unique ID for the game server group.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]*",
    identifier: "GameServerGroupArn",
  }),
);

const AutoScalingGroupArn = Schema.String.annotate({
  description:
    "A generated unique ID for the EC2 Auto Scaling group that is associated with this game server group.",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp [ -퟿-�𐀀-􏿿\\r\\n\t]*",
    identifier: "AutoScalingGroupArn",
  }),
);

export type AWSGameServerGroupProps = typeof AWSGameServerGroupPropsSchema.Type;

export const AWSGameServerGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "gamelift",
    resource: "gameservergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/GameServerGroupArn"],
  });

export const AWSGameServerGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGameServerGroupResourceSchema,
);

export type AWSGameServerGroupOutputs =
  typeof AWSGameServerGroupOutputsSchema.Type;

export const AWSGameServerGroupOutputsSchema = Schema.Struct({
  GameServerGroupArn: Schema.optionalKey(GameServerGroupArn),
  AutoScalingGroupArn: Schema.optionalKey(AutoScalingGroupArn),
});

export type AWSGameServerGroupRequest =
  typeof AWSGameServerGroupRequestSchema.Type;

export const AWSGameServerGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSGameServerGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGameServerGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("gameservergroup"),
});

/**
 * The AWSGameServerGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGameServerGroupResource<
  Props = AWSGameServerGroupProps,
> extends ResourceDeclaration<
  typeof AWSGameServerGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The GameServerGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GameServerGroupArn() {
    return this.readOutput(
      "GameServerGroupArn",
      Schema.requiredKey(
        AWSGameServerGroupOutputsSchema.fields.GameServerGroupArn,
      ),
    );
  }
  /**
   * The AutoScalingGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingGroupArn() {
    return this.readOutput(
      "AutoScalingGroupArn",
      Schema.requiredKey(
        AWSGameServerGroupOutputsSchema.fields.AutoScalingGroupArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGameServerGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGameServerGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGameServerGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGameServerGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGameServerGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGameServerGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGameServerGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGameServerGroupResource(fields);
}

/**
 * The AWSGameServerGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGameServerGroup = Effect.fn("AWSGameServerGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGameServerGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGameServerGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGameServerGroupResourceTypeSchema,
      {
        propsSchema: AWSGameServerGroupPropsSchema,
        requestSchema: AWSGameServerGroupRequestSchema,
        outputsSchema: AWSGameServerGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGameServerGroupResource =
      createAWSGameServerGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
