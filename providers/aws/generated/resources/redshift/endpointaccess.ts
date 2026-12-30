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
  new globalThis.RegExp("^(?=^[a-z][a-z0-9]*(-[a-z0-9]+)*$).{1,30}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?=^[a-zA-Z0-9-]+$).{1,255}$", "u"),
);

const VpcSecurityGroup = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the VPC security group.",
    }),
  ),
  VpcSecurityGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the VPC security group.",
    }),
  ),
}).annotate({
  description: "Describes the members of a VPC security group.",
  identifier: "VpcSecurityGroup",
});

const NetworkInterface = Schema.Struct({
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 address of the network interface within the subnet.",
    }),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({ description: "The Availability Zone." }),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({ description: "The subnet identifier." }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The network interface identifier.",
    }),
  ),
}).annotate({
  description: "Describes a network interface.",
  identifier: "NetworkInterface",
});

export type AWSEndpointAccessProps = typeof AWSEndpointAccessPropsSchema.Type;

export const AWSEndpointAccessResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "endpointaccess",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["EndpointName"],
        ["ClusterIdentifier"],
        ["ResourceOwner"],
        ["SubnetGroupName"],
      ],
    },
    primaryIdentifier: ["/properties/EndpointName"],
  });

export const AWSEndpointAccessPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EndpointName: Schema.String.annotate({
      description: "The name of the endpoint.",
    }).check(resourcePattern_1),
    VpcSecurityGroupIds: Schema.Array(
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
        Schema.String,
      ]),
    ).annotate({
      description:
        "A list of vpc security group ids to apply to the created endpoint access.",
    }),
    ResourceOwner: Schema.optionalKey(
      Schema.String.annotate({
        description: "The AWS account ID of the owner of the cluster.",
      }).check(resourcePattern_2),
    ),
    SubnetGroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("redshift"),
            resource: Schema.Literal("clustersubnetgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ClusterSubnetGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The subnet group name where Amazon Redshift chooses to deploy the endpoint.",
      }).check(resourcePattern_3),
    ]),
    ClusterIdentifier: Schema.String.annotate({
      description:
        "A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. All alphabetical characters must be lower case, no hypens at the end, no two consecutive hyphens. Cluster name should be unique for all clusters within an AWS account",
    }),
  }),
  AWSEndpointAccessResourceSchema,
);

export type AWSEndpointAccessOutputs =
  typeof AWSEndpointAccessOutputsSchema.Type;

export const AWSEndpointAccessOutputsSchema = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.String.annotate({ description: "The DNS address of the endpoint." }),
  ),
  EndpointStatus: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the endpoint." }),
  ),
  EndpointCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time (UTC) that the endpoint was created.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port number on which the cluster accepts incoming connections.",
    }).check(Schema.isInt()),
  ),
  VpcSecurityGroups: Schema.optionalKey(
    Schema.Array(VpcSecurityGroup).annotate({
      description:
        "A list of Virtual Private Cloud (VPC) security groups to be associated with the endpoint.",
    }),
  ),
  VpcEndpoint: Schema.optionalKey(
    Schema.Struct({
      VpcId: Schema.optionalKey(
        Schema.String.annotate({
          description: "The VPC identifier that the endpoint is associated.",
        }),
      ),
      NetworkInterfaces: Schema.optionalKey(
        Schema.Array(NetworkInterface).annotate({
          description:
            "One or more network interfaces of the endpoint. Also known as an interface endpoint.",
        }),
      ),
      VpcEndpointId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The connection endpoint ID for connecting an Amazon Redshift cluster through the proxy.",
        }),
      ),
    }).annotate({
      description:
        "The connection endpoint for connecting to an Amazon Redshift cluster through the proxy.",
    }),
  ),
  EndpointName: Schema.String.annotate({
    description: "The name of the endpoint.",
  }).check(resourcePattern_1),
});

export type AWSEndpointAccessRequest =
  typeof AWSEndpointAccessRequestSchema.Type;

export const AWSEndpointAccessRequestSchema = Schema.Struct({
  EndpointName: Schema.String.annotate({
    description: "The name of the endpoint.",
  }).check(resourcePattern_1),
  VpcSecurityGroupIds: Schema.Array(Schema.String).annotate({
    description:
      "A list of vpc security group ids to apply to the created endpoint access.",
  }),
  ResourceOwner: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS account ID of the owner of the cluster.",
    }).check(resourcePattern_2),
  ),
  SubnetGroupName: Schema.String.annotate({
    description:
      "The subnet group name where Amazon Redshift chooses to deploy the endpoint.",
  }).check(resourcePattern_3),
  ClusterIdentifier: Schema.String.annotate({
    description:
      "A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. All alphabetical characters must be lower case, no hypens at the end, no two consecutive hyphens. Cluster name should be unique for all clusters within an AWS account",
  }),
});

/**
 * The AWSEndpointAccessResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointAccessResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
  resource: Schema.tag("endpointaccess"),
});

/**
 * The AWSEndpointAccessResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointAccessResource<
  Props = AWSEndpointAccessProps,
> extends ResourceDeclaration<
  typeof AWSEndpointAccessResourceTypeSchema.Type,
  Props
> {
  /**
   * The Address getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Address() {
    return this.readOutput(
      "Address",
      Schema.requiredKey(AWSEndpointAccessOutputsSchema.fields.Address),
    );
  }
  /**
   * The EndpointStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointStatus() {
    return this.readOutput(
      "EndpointStatus",
      Schema.requiredKey(AWSEndpointAccessOutputsSchema.fields.EndpointStatus),
    );
  }
  /**
   * The EndpointCreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointCreateTime() {
    return this.readOutput(
      "EndpointCreateTime",
      Schema.requiredKey(
        AWSEndpointAccessOutputsSchema.fields.EndpointCreateTime,
      ),
    );
  }
  /**
   * The Port getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Port() {
    return this.readOutput(
      "Port",
      Schema.requiredKey(AWSEndpointAccessOutputsSchema.fields.Port),
    );
  }
  /**
   * The VpcSecurityGroups getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcSecurityGroups() {
    return this.readOutput(
      "VpcSecurityGroups",
      Schema.requiredKey(
        AWSEndpointAccessOutputsSchema.fields.VpcSecurityGroups,
      ),
    );
  }
  /**
   * The VpcEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpoint() {
    return this.readOutput(
      "VpcEndpoint",
      Schema.requiredKey(AWSEndpointAccessOutputsSchema.fields.VpcEndpoint),
    );
  }
  /**
   * The EndpointName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointName() {
    return this.readOutput(
      "EndpointName",
      AWSEndpointAccessOutputsSchema.fields.EndpointName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointAccessOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointAccessOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointAccessDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointAccessDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointAccessResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointAccessResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointAccessResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointAccessResource(fields);
}

/**
 * The AWSEndpointAccess function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpointAccess = Effect.fn("AWSEndpointAccess")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEndpointAccessProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEndpointAccessPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEndpointAccessResourceTypeSchema,
      {
        propsSchema: AWSEndpointAccessPropsSchema,
        requestSchema: AWSEndpointAccessRequestSchema,
        outputsSchema: AWSEndpointAccessOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEndpointAccessResource =
      createAWSEndpointAccessDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
