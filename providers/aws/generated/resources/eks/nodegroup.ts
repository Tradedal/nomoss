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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "Specify the instance types for a node group.",
});

const LaunchTemplateSpecification = Schema.Struct({
  Id: Schema.optionalKey(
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
      Schema.String.check(Schema.isMinLength(1)),
    ]),
  ),
  Version: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Name: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({
  description:
    "An object representing a launch template specification for AWS EKS Nodegroup.",
  identifier: "LaunchTemplateSpecification",
});

const RemoteAccess = Schema.Struct({
  SourceSecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  Ec2SshKey: Schema.String,
}).annotate({
  description:
    "An object representing a remote access configuration specification for AWS EKS Nodegroup.",
  identifier: "RemoteAccess",
});

const ScalingConfig = Schema.Struct({
  MinSize: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  DesiredSize: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  MaxSize: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({
  description:
    "An object representing a auto scaling group specification for AWS EKS Nodegroup.",
  identifier: "ScalingConfig",
});

const Taint = Schema.Struct({
  Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Value: Schema.optionalKey(Schema.String),
  Effect: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({
  description:
    "An object representing a Taint specification for AWS EKS Nodegroup.",
  identifier: "Taint",
});

const ResourceInputItems_1 = Schema.Array(Taint).annotate({
  description:
    "The Kubernetes taints to be applied to the nodes in the node group when they are created.",
});

const UpdateConfig = Schema.Struct({
  UpdateStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The configuration for the behavior to follow during an node group version update of this managed node group. You choose between two possible strategies for replacing nodes during an UpdateNodegroupVersion action.",
    }),
  ),
  MaxUnavailable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or maxUnavailablePercentage is required to have a value.The maximum number is 100. ",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  MaxUnavailablePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or maxUnavailable is required to have a value.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({
  description: "The node group update configuration.",
  identifier: "UpdateConfig",
});

const NodeRepairConfigOverrides = Schema.Struct({
  NodeMonitoringCondition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify an unhealthy condition reported by the node monitoring agent that this override would apply to.",
    }),
  ),
  NodeUnhealthyReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify a reason reported by the node monitoring agent that this override would apply to.",
    }),
  ),
  MinRepairWaitTimeMins: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specify the minimum time in minutes to wait before attempting to repair a node with this specific NodeMonitoringCondition and NodeUnhealthyReason.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  RepairAction: Schema.optionalKey(
    Schema.Literals(["Replace", "Reboot", "NoAction"]).annotate({
      description:
        "Specify the repair action to take for nodes when all of the specified conditions are met.",
    }),
  ),
}).annotate({
  description:
    "Specify granular overrides for specific repair actions. These overrides control the repair action and the repair delay time before a node is considered eligible for repair. If you use this, you must specify all the values.",
  identifier: "NodeRepairConfigOverrides",
});

const NodeRepairConfig = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to true to enable node auto repair for the node group.",
    }),
  ),
  MaxUnhealthyNodeThresholdCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specify a count threshold of unhealthy nodes, above which node auto repair actions will stop. When using this, you cannot also set MaxUnhealthyNodeThresholdPercentage at the same time.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  MaxUnhealthyNodeThresholdPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specify a percentage threshold of unhealthy nodes, above which node auto repair actions will stop. When using this, you cannot also set MaxUnhealthyNodeThresholdCount at the same time.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  MaxParallelNodesRepairedCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specify the maximum number of nodes that can be repaired concurrently or in parallel, expressed as a count of unhealthy nodes. This gives you finer-grained control over the pace of node replacements. When using this, you cannot also set MaxParallelNodesRepairedPercentage at the same time.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  MaxParallelNodesRepairedPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specify the maximum number of nodes that can be repaired concurrently or in parallel, expressed as a percentage of unhealthy nodes. This gives you finer-grained control over the pace of node replacements. When using this, you cannot also set MaxParallelNodesRepairedCount at the same time.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  NodeRepairConfigOverrides: Schema.optionalKey(
    Schema.Array(NodeRepairConfigOverrides).annotate({
      description:
        "Specify granular overrides for specific repair actions. These overrides control the repair action and the repair delay time before a node is considered eligible for repair. If you use this, you must specify all the values.",
    }),
  ),
}).annotate({
  description: "The node auto repair configuration for node group.",
  identifier: "NodeRepairConfig",
});

const WarmPoolConfig = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enable or disable warm pool for the node group.",
    }),
  ),
  MaxGroupPreparedCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of instances that are allowed to be in the warm pool.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
  ),
  MinSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of instances to maintain in the warm pool.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  PoolState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The desired state of warm pool instances.",
    }),
  ),
  ReuseOnScaleIn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to return instances to the warm pool during scale-in instead of terminating them.",
    }),
  ),
}).annotate({
  description: "The warm pool configuration for the node group.",
  identifier: "WarmPoolConfig",
});

const LaunchTemplateSpecification_1 = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Version: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Name: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({
  description:
    "An object representing a launch template specification for AWS EKS Nodegroup.",
  identifier: "LaunchTemplateSpecification_1",
});

export type AWSNodegroupProps = typeof AWSNodegroupPropsSchema.Type;

export const AWSNodegroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eks",
  resource: "nodegroup",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["CapacityType"],
      ["NodegroupName"],
      ["RemoteAccess"],
      ["NodeRole"],
      ["ClusterName"],
      ["InstanceTypes"],
      ["DiskSize"],
      ["AmiType"],
      ["Subnets"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSNodegroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AmiType: Schema.optionalKey(
      Schema.String.annotate({
        description: "The AMI type for your node group.",
      }),
    ),
    CapacityType: Schema.optionalKey(
      Schema.String.annotate({
        description: "The capacity type of your managed node group.",
      }),
    ),
    ClusterName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("eks"),
            resource: Schema.Literal("cluster"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "Name of the cluster to create the node group in.",
      }).check(Schema.isMinLength(1)),
    ]),
    DiskSize: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The root device disk size (in GiB) for your node group instances.",
      }).check(Schema.isInt()),
    ),
    ForceUpdateEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue.",
      }),
    ),
    InstanceTypes: Schema.optionalKey(ResourceInputItems),
    Labels: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The Kubernetes labels to be applied to the nodes in the node group when they are created.",
      }),
    ),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    NodegroupName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The unique name to give your node group.",
      }).check(Schema.isMinLength(1)),
    ),
    NodeRole: Schema.Union([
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
          "The Amazon Resource Name (ARN) of the IAM role to associate with your node group.",
      }),
    ]),
    ReleaseVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AMI version of the Amazon EKS-optimized AMI to use with your node group.",
      }),
    ),
    RemoteAccess: Schema.optionalKey(RemoteAccess),
    ScalingConfig: Schema.optionalKey(ScalingConfig),
    Subnets: Schema.Array(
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
        "The subnets to use for the Auto Scaling group that is created for your node group.",
    }),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The metadata, as key-value pairs, to apply to the node group to assist with categorization and organization. Follows same schema as Labels for consistency.",
      }),
    ),
    Taints: Schema.optionalKey(ResourceInputItems_1),
    UpdateConfig: Schema.optionalKey(UpdateConfig),
    NodeRepairConfig: Schema.optionalKey(NodeRepairConfig),
    WarmPoolConfig: Schema.optionalKey(WarmPoolConfig),
    Version: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Kubernetes version to use for your managed nodes.",
      }),
    ),
  }),
  AWSNodegroupResourceSchema,
);

export type AWSNodegroupOutputs = typeof AWSNodegroupOutputsSchema.Type;

export const AWSNodegroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSNodegroupRequest = typeof AWSNodegroupRequestSchema.Type;

export const AWSNodegroupRequestSchema = Schema.Struct({
  AmiType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AMI type for your node group.",
    }),
  ),
  CapacityType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The capacity type of your managed node group.",
    }),
  ),
  ClusterName: Schema.String.annotate({
    description: "Name of the cluster to create the node group in.",
  }).check(Schema.isMinLength(1)),
  DiskSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The root device disk size (in GiB) for your node group instances.",
    }).check(Schema.isInt()),
  ),
  ForceUpdateEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue.",
    }),
  ),
  InstanceTypes: Schema.optionalKey(ResourceInputItems),
  Labels: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "The Kubernetes labels to be applied to the nodes in the node group when they are created.",
    }),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification_1),
  NodegroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique name to give your node group.",
    }).check(Schema.isMinLength(1)),
  ),
  NodeRole: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role to associate with your node group.",
  }),
  ReleaseVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AMI version of the Amazon EKS-optimized AMI to use with your node group.",
    }),
  ),
  RemoteAccess: Schema.optionalKey(RemoteAccess),
  ScalingConfig: Schema.optionalKey(ScalingConfig),
  Subnets: Schema.Array(Schema.String).annotate({
    description:
      "The subnets to use for the Auto Scaling group that is created for your node group.",
  }),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "The metadata, as key-value pairs, to apply to the node group to assist with categorization and organization. Follows same schema as Labels for consistency.",
    }),
  ),
  Taints: Schema.optionalKey(ResourceInputItems_1),
  UpdateConfig: Schema.optionalKey(UpdateConfig),
  NodeRepairConfig: Schema.optionalKey(NodeRepairConfig),
  WarmPoolConfig: Schema.optionalKey(WarmPoolConfig),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Kubernetes version to use for your managed nodes.",
    }),
  ),
});

/**
 * The AWSNodegroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNodegroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("nodegroup"),
});

/**
 * The AWSNodegroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNodegroupResource<
  Props = AWSNodegroupProps,
> extends ResourceDeclaration<
  typeof AWSNodegroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNodegroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNodegroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNodegroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNodegroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNodegroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNodegroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNodegroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNodegroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNodegroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNodegroupResource(fields);
}

/**
 * The AWSNodegroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNodegroup = Effect.fn("AWSNodegroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNodegroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNodegroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNodegroupResourceTypeSchema,
    {
      propsSchema: AWSNodegroupPropsSchema,
      requestSchema: AWSNodegroupRequestSchema,
      outputsSchema: AWSNodegroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNodegroupResource = createAWSNodegroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
