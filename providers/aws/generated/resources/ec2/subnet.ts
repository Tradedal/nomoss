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

const ResourceInputProperties = Schema.Struct({
  HostnameType: Schema.optionalKey(Schema.String),
  EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
  EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "The hostname type for EC2 instances launched into this subnet and how DNS A and AAAA record queries to the instances should be handled. For more information, see [Amazon EC2 instance hostname types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *User Guide*.\n Available options:\n  +  EnableResourceNameDnsAAAARecord (true | false)\n  +  EnableResourceNameDnsARecord (true | false)\n  +  HostnameType (ip-name | resource-name)",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the subnet.",
});

export type AWSSubnetProps = typeof AWSSubnetPropsSchema.Type;

export const AWSSubnetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "subnet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["VpcId"],
      ["AvailabilityZone"],
      ["AvailabilityZoneId"],
      ["CidrBlock"],
      ["OutpostArn"],
      ["Ipv6Native"],
      ["Ipv4IpamPoolId"],
      ["Ipv4NetmaskLength"],
      ["Ipv6IpamPoolId"],
      ["Ipv6NetmaskLength"],
    ],
  },
  primaryIdentifier: ["/properties/SubnetId"],
});

export const AWSSubnetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssignIpv6AddressOnCreation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether a network interface created in this subnet receives an IPv6 address. The default value is ``false``.\n If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
      }),
    ),
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the VPC the subnet is in.\n If you update this property, you must also update the ``CidrBlock`` property.",
      }),
    ]),
    MapPublicIpOnLaunch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether instances launched in this subnet receive a public IPv4 address. The default value is ``false``.\n AWS charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [VPC pricing page](https://docs.aws.amazon.com/vpc/pricing/).",
      }),
    ),
    EnableLniAtDeviceIndex: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Indicates the device position for local network interfaces in this subnet. For example, ``1`` indicates local network interfaces in this subnet are the secondary network interface (eth1).",
      }).check(Schema.isInt()),
    ),
    AvailabilityZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Availability Zone of the subnet.\n If you update this property, you must also update the ``CidrBlock`` property.",
      }),
    ),
    AvailabilityZoneId: Schema.optionalKey(
      Schema.String.annotate({ description: "The AZ ID of the subnet." }),
    ),
    CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv4 CIDR block assigned to the subnet.\n If you update this property, we create a new subnet, and then delete the existing one.",
      }),
    ),
    Ipv6CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv6 CIDR block.\n If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
      }),
    ),
    OutpostArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the Outpost.",
      }),
    ),
    Ipv6Native: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether this is an IPv6 only subnet. For more information, see [Subnet basics](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html#subnet-basics) in the *User Guide*.",
      }),
    ),
    EnableDns64: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet should return synthetic IPv6 addresses for IPv4-only destinations.\n  You must first configure a NAT gateway in a public subnet (separate from the subnet containing the IPv6-only workloads). For example, the subnet containing the NAT gateway should have a ``0.0.0.0/0`` route pointing to the internet gateway. For more information, see [Configure DNS64 and NAT64](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html#nat-gateway-nat64-dns64-walkthrough) in the *User Guide*.",
      }),
    ),
    PrivateDnsNameOptionsOnLaunch: Schema.optionalKey(ResourceInputProperties),
    Tags: Schema.optionalKey(ResourceInputItems),
    Ipv4IpamPoolId: Schema.optionalKey(
      Schema.String.annotate({
        description: "An IPv4 IPAM pool ID for the subnet.",
      }),
    ),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description: "An IPv4 netmask length for the subnet.",
      }).check(Schema.isInt()),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(
      Schema.String.annotate({
        description: "An IPv6 IPAM pool ID for the subnet.",
      }),
    ),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description: "An IPv6 netmask length for the subnet.",
      }).check(Schema.isInt()),
    ),
  }),
  AWSSubnetResourceSchema,
);

export type AWSSubnetOutputs = typeof AWSSubnetOutputsSchema.Type;

export const AWSSubnetOutputsSchema = Schema.Struct({
  NetworkAclAssociationId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  SubnetId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Ipv6CidrBlocks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  BlockPublicAccessStates: Schema.optionalKey(
    Schema.Struct({
      InternetGatewayBlockMode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The mode of VPC BPA. Options here are off, block-bidirectional, block-ingress ",
        }),
      ),
    }).annotate({ description: "" }),
  ),
});

export type AWSSubnetRequest = typeof AWSSubnetRequestSchema.Type;

export const AWSSubnetRequestSchema = Schema.Struct({
  AssignIpv6AddressOnCreation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether a network interface created in this subnet receives an IPv6 address. The default value is ``false``.\n If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
    }),
  ),
  VpcId: Schema.String.annotate({
    description:
      "The ID of the VPC the subnet is in.\n If you update this property, you must also update the ``CidrBlock`` property.",
  }),
  MapPublicIpOnLaunch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether instances launched in this subnet receive a public IPv4 address. The default value is ``false``.\n AWS charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [VPC pricing page](https://docs.aws.amazon.com/vpc/pricing/).",
    }),
  ),
  EnableLniAtDeviceIndex: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Indicates the device position for local network interfaces in this subnet. For example, ``1`` indicates local network interfaces in this subnet are the secondary network interface (eth1).",
    }).check(Schema.isInt()),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone of the subnet.\n If you update this property, you must also update the ``CidrBlock`` property.",
    }),
  ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.annotate({ description: "The AZ ID of the subnet." }),
  ),
  CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 CIDR block assigned to the subnet.\n If you update this property, we create a new subnet, and then delete the existing one.",
    }),
  ),
  Ipv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv6 CIDR block.\n If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
    }),
  ),
  OutpostArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Outpost.",
    }),
  ),
  Ipv6Native: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether this is an IPv6 only subnet. For more information, see [Subnet basics](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html#subnet-basics) in the *User Guide*.",
    }),
  ),
  EnableDns64: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet should return synthetic IPv6 addresses for IPv4-only destinations.\n  You must first configure a NAT gateway in a public subnet (separate from the subnet containing the IPv6-only workloads). For example, the subnet containing the NAT gateway should have a ``0.0.0.0/0`` route pointing to the internet gateway. For more information, see [Configure DNS64 and NAT64](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html#nat-gateway-nat64-dns64-walkthrough) in the *User Guide*.",
    }),
  ),
  PrivateDnsNameOptionsOnLaunch: Schema.optionalKey(ResourceInputProperties),
  Tags: Schema.optionalKey(ResourceInputItems),
  Ipv4IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description: "An IPv4 IPAM pool ID for the subnet.",
    }),
  ),
  Ipv4NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description: "An IPv4 netmask length for the subnet.",
    }).check(Schema.isInt()),
  ),
  Ipv6IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description: "An IPv6 IPAM pool ID for the subnet.",
    }),
  ),
  Ipv6NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description: "An IPv6 netmask length for the subnet.",
    }).check(Schema.isInt()),
  ),
});

/**
 * The AWSSubnetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubnetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("subnet"),
});

/**
 * The AWSSubnetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubnetResource<
  Props = AWSSubnetProps,
> extends ResourceDeclaration<typeof AWSSubnetResourceTypeSchema.Type, Props> {
  /**
   * The NetworkAclAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkAclAssociationId() {
    return this.readOutput(
      "NetworkAclAssociationId",
      Schema.requiredKey(AWSSubnetOutputsSchema.fields.NetworkAclAssociationId),
    );
  }
  /**
   * The SubnetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubnetId() {
    return this.readOutput(
      "SubnetId",
      Schema.requiredKey(AWSSubnetOutputsSchema.fields.SubnetId),
    );
  }
  /**
   * The Ipv6CidrBlocks getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ipv6CidrBlocks() {
    return this.readOutput(
      "Ipv6CidrBlocks",
      Schema.requiredKey(AWSSubnetOutputsSchema.fields.Ipv6CidrBlocks),
    );
  }
  /**
   * The BlockPublicAccessStates getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BlockPublicAccessStates() {
    return this.readOutput(
      "BlockPublicAccessStates",
      Schema.requiredKey(AWSSubnetOutputsSchema.fields.BlockPublicAccessStates),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubnetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSubnetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSubnetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubnetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSubnetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubnetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubnetResource(fields);
}

/**
 * The AWSSubnet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubnet = Effect.fn("AWSSubnet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubnetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSubnetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubnetResourceTypeSchema,
    {
      propsSchema: AWSSubnetPropsSchema,
      requestSchema: AWSSubnetRequestSchema,
      outputsSchema: AWSSubnetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubnetResource = createAWSSubnetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
