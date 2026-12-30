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
  new globalThis.RegExp("^[a-z0-9-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-fA-F]{8,}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(?=^[a-z0-9-]+$).{3,64}$", "u"),
);

const ConfigParameter = Schema.Struct({
  ParameterKey: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255)),
  ),
  ParameterValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(15000)),
  ),
}).annotate({ identifier: "ConfigParameter" });

const ResourceInputItems = Schema.Array(ConfigParameter)
  .annotate({
    description:
      "A list of parameters to set for finer control over a database. Available options are datestyle, enable_user_activity_logging, query_group, search_path, max_query_execution_time, and require_ssl.",
  })
  .check(Schema.isMinLength(1), Schema.isUnique());

const PerformanceTargetStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "PerformanceTargetStatus" });

const PerformanceTarget = Schema.Struct({
  Status: Schema.optionalKey(PerformanceTargetStatus),
  Level: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "PerformanceTarget" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description: "The map of the key-value pairs used to tag the workgroup.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(200));

const WorkgroupStatus = Schema.Literals([
  "CREATING",
  "AVAILABLE",
  "MODIFYING",
  "DELETING",
]).annotate({ identifier: "WorkgroupStatus" });

const NetworkInterface = Schema.Struct({
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  SubnetId: Schema.optionalKey(Schema.String),
  PrivateIpAddress: Schema.optionalKey(Schema.String),
  AvailabilityZone: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NetworkInterface" });

const VpcEndpoint = Schema.Struct({
  VpcEndpointId: Schema.optionalKey(Schema.String),
  VpcId: Schema.optionalKey(Schema.String),
  NetworkInterfaces: Schema.optionalKey(Schema.Array(NetworkInterface)),
}).annotate({ identifier: "VpcEndpoint" });

const Endpoint = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Int),
  VpcEndpoints: Schema.optionalKey(Schema.Array(VpcEndpoint)),
}).annotate({ identifier: "Endpoint" });

const Workgroup = Schema.Struct({
  WorkgroupId: Schema.optionalKey(Schema.String),
  WorkgroupArn: Schema.optionalKey(Schema.String),
  WorkgroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  NamespaceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  BaseCapacity: Schema.optionalKey(Schema.Int),
  MaxCapacity: Schema.optionalKey(Schema.Int),
  EnhancedVpcRouting: Schema.optionalKey(Schema.Boolean),
  ConfigParameters: Schema.optionalKey(
    Schema.Array(ConfigParameter).check(Schema.isUnique()),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
    ),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
    ),
  ),
  Status: Schema.optionalKey(WorkgroupStatus),
  Endpoint: Schema.optionalKey(Endpoint),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  CreationDate: Schema.optionalKey(Schema.String),
  PricePerformanceTarget: Schema.optionalKey(PerformanceTarget),
  TrackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
}).annotate({ identifier: "Workgroup" });

export type AWSWorkgroupProps = typeof AWSWorkgroupPropsSchema.Type;

export const AWSWorkgroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "redshiftserverless",
  resource: "workgroup",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["WorkgroupName"], ["NamespaceName"]],
  },
  primaryIdentifier: ["/properties/WorkgroupName"],
});

export const AWSWorkgroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    WorkgroupName: Schema.String.annotate({
      description: "The name of the workgroup.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_6,
    ),
    NamespaceName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The namespace the workgroup is associated with.",
      }).check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(64),
        resourcePattern_6,
      ),
    ),
    BaseCapacity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The base compute capacity of the workgroup in Redshift Processing Units (RPUs).",
      }).check(Schema.isInt()),
    ),
    MaxCapacity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The max compute capacity of the workgroup in Redshift Processing Units (RPUs).",
      }).check(Schema.isInt()),
    ),
    EnhancedVpcRouting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "The value that specifies whether to enable enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC.",
      }),
    ),
    ConfigParameters: Schema.optionalKey(ResourceInputItems),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("securitygroup"),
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
          Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
        ]),
      )
        .annotate({
          description:
            "A list of security group IDs to associate with the workgroup.",
        })
        .check(Schema.isMinLength(1), Schema.isMaxLength(32)),
    ),
    SubnetIds: Schema.optionalKey(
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
          Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
        ]),
      )
        .annotate({
          description: "A list of subnet IDs the workgroup is associated with.",
        })
        .check(Schema.isMinLength(1), Schema.isMaxLength(32)),
    ),
    PubliclyAccessible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A value that specifies whether the workgroup can be accessible from a public network.",
      }),
    ),
    Port: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.",
      }).check(Schema.isInt()),
    ),
    PricePerformanceTarget: Schema.optionalKey(PerformanceTarget),
    SnapshotArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the snapshot to restore the namespace from. Specify either SnapshotArn or SnapshotName, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotArn changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
      }),
    ),
    SnapshotName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the snapshot to restore the namespace from. Because snapshot names are unique only within an account, also specify SnapshotOwnerAccount when restoring from a snapshot owned by a different account. Specify either SnapshotName or SnapshotArn, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotName or SnapshotOwnerAccount changes from its previous value. If both values are unchanged or SnapshotName is removed, no restore takes place and existing data is preserved.",
      }),
    ),
    SnapshotOwnerAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AWS account ID that owns the snapshot. Required when restoring from a snapshot shared by another account. Used in combination with SnapshotName. On updates, changing this value while SnapshotName is set triggers a restore from the newly referenced snapshot. If the value is unchanged, no restore takes place and existing data is preserved.",
      }),
    ),
    RecoveryPointId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the recovery point to restore the namespace from. When this resource is first created, the namespace is restored from this recovery point. On subsequent updates, a restore occurs only when RecoveryPointId changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    TrackName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_5,
      ),
    ),
    Workgroup: Schema.optionalKey(Workgroup),
  }),
  AWSWorkgroupResourceSchema,
);

export type AWSWorkgroupOutputs = typeof AWSWorkgroupOutputsSchema.Type;

export const AWSWorkgroupOutputsSchema = Schema.Struct({
  WorkgroupName: Schema.String.annotate({
    description: "The name of the workgroup.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_6,
  ),
});

export type AWSWorkgroupRequest = typeof AWSWorkgroupRequestSchema.Type;

export const AWSWorkgroupRequestSchema = Schema.Struct({
  WorkgroupName: Schema.String.annotate({
    description: "The name of the workgroup.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_6,
  ),
  NamespaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The namespace the workgroup is associated with.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_6,
    ),
  ),
  BaseCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The base compute capacity of the workgroup in Redshift Processing Units (RPUs).",
    }).check(Schema.isInt()),
  ),
  MaxCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The max compute capacity of the workgroup in Redshift Processing Units (RPUs).",
    }).check(Schema.isInt()),
  ),
  EnhancedVpcRouting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The value that specifies whether to enable enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC.",
    }),
  ),
  ConfigParameters: Schema.optionalKey(ResourceInputItems),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
    )
      .annotate({
        description:
          "A list of security group IDs to associate with the workgroup.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(32)),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
    )
      .annotate({
        description: "A list of subnet IDs the workgroup is associated with.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(32)),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A value that specifies whether the workgroup can be accessible from a public network.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.",
    }).check(Schema.isInt()),
  ),
  PricePerformanceTarget: Schema.optionalKey(PerformanceTarget),
  SnapshotArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the snapshot to restore the namespace from. Specify either SnapshotArn or SnapshotName, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotArn changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
    }),
  ),
  SnapshotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the snapshot to restore the namespace from. Because snapshot names are unique only within an account, also specify SnapshotOwnerAccount when restoring from a snapshot owned by a different account. Specify either SnapshotName or SnapshotArn, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotName or SnapshotOwnerAccount changes from its previous value. If both values are unchanged or SnapshotName is removed, no restore takes place and existing data is preserved.",
    }),
  ),
  SnapshotOwnerAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account ID that owns the snapshot. Required when restoring from a snapshot shared by another account. Used in combination with SnapshotName. On updates, changing this value while SnapshotName is set triggers a restore from the newly referenced snapshot. If the value is unchanged, no restore takes place and existing data is preserved.",
    }),
  ),
  RecoveryPointId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the recovery point to restore the namespace from. When this resource is first created, the namespace is restored from this recovery point. On subsequent updates, a restore occurs only when RecoveryPointId changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  TrackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  Workgroup: Schema.optionalKey(Workgroup),
});

/**
 * The AWSWorkgroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkgroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshiftserverless"),
  resource: Schema.tag("workgroup"),
});

/**
 * The AWSWorkgroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkgroupResource<
  Props = AWSWorkgroupProps,
> extends ResourceDeclaration<
  typeof AWSWorkgroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkgroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkgroupName() {
    return this.readOutput(
      "WorkgroupName",
      AWSWorkgroupOutputsSchema.fields.WorkgroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkgroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkgroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkgroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkgroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkgroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkgroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkgroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkgroupResource(fields);
}

/**
 * The AWSWorkgroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkgroup = Effect.fn("AWSWorkgroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkgroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkgroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkgroupResourceTypeSchema,
    {
      propsSchema: AWSWorkgroupPropsSchema,
      requestSchema: AWSWorkgroupRequestSchema,
      outputsSchema: AWSWorkgroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkgroupResource = createAWSWorkgroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
