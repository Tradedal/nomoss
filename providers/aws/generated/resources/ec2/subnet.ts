// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Tag {
  readonly Value: string;
  readonly Key: string;
}

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

export interface AWSSubnetProps {
  readonly AssignIpv6AddressOnCreation?: boolean;
  readonly VpcId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly MapPublicIpOnLaunch?: boolean;
  readonly EnableLniAtDeviceIndex?: number;
  readonly AvailabilityZone?: string;
  readonly AvailabilityZoneId?: string;
  readonly CidrBlock?: string;
  readonly Ipv6CidrBlock?: string;
  readonly OutpostArn?: string;
  readonly Ipv6Native?: boolean;
  readonly EnableDns64?: boolean;
  readonly PrivateDnsNameOptionsOnLaunch?: {
    readonly HostnameType?: string;
    readonly EnableResourceNameDnsARecord?: boolean;
    readonly EnableResourceNameDnsAAAARecord?: boolean;
  };
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Ipv4IpamPoolId?: string;
  readonly Ipv4NetmaskLength?: number;
  readonly Ipv6IpamPoolId?: string;
  readonly Ipv6NetmaskLength?: number;
}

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
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
    PrivateDnsNameOptionsOnLaunch: Schema.optionalKey(
      Schema.Struct({
        HostnameType: Schema.optionalKey(Schema.String),
        EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
        EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
      }).annotate({
        description:
          "The hostname type for EC2 instances launched into this subnet and how DNS A and AAAA record queries to the instances should be handled. For more information, see [Amazon EC2 instance hostname types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *User Guide*.\n Available options:\n  +  EnableResourceNameDnsAAAARecord (true | false)\n  +  EnableResourceNameDnsARecord (true | false)\n  +  HostnameType (ip-name | resource-name)",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).annotate({
        description: "Any tags assigned to the subnet.",
      }),
    ),
    Ipv4IpamPoolId: Schema.optionalKey(
      Schema.String.annotate({
        description: "An IPv4 IPAM pool ID for the subnet.",
      }),
    ),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description: "An IPv4 netmask length for the subnet.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(
      Schema.String.annotate({
        description: "An IPv6 IPAM pool ID for the subnet.",
      }),
    ),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description: "An IPv6 netmask length for the subnet.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
  }),
  AWSSubnetResourceSchema,
);

export interface AWSSubnetOutputs {
  readonly NetworkAclAssociationId?: string;
  readonly SubnetId?: string;
  readonly Ipv6CidrBlocks?: ReadonlyArray<string>;
  readonly BlockPublicAccessStates?: {
    readonly InternetGatewayBlockMode?: string;
  };
}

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

export interface AWSSubnetRequest {
  readonly AssignIpv6AddressOnCreation?: boolean;
  readonly VpcId: string;
  readonly MapPublicIpOnLaunch?: boolean;
  readonly EnableLniAtDeviceIndex?: number;
  readonly AvailabilityZone?: string;
  readonly AvailabilityZoneId?: string;
  readonly CidrBlock?: string;
  readonly Ipv6CidrBlock?: string;
  readonly OutpostArn?: string;
  readonly Ipv6Native?: boolean;
  readonly EnableDns64?: boolean;
  readonly PrivateDnsNameOptionsOnLaunch?: {
    readonly HostnameType?: string;
    readonly EnableResourceNameDnsARecord?: boolean;
    readonly EnableResourceNameDnsAAAARecord?: boolean;
  };
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Ipv4IpamPoolId?: string;
  readonly Ipv4NetmaskLength?: number;
  readonly Ipv6IpamPoolId?: string;
  readonly Ipv6NetmaskLength?: number;
}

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
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
  PrivateDnsNameOptionsOnLaunch: Schema.optionalKey(
    Schema.Struct({
      HostnameType: Schema.optionalKey(Schema.String),
      EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
      EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      description:
        "The hostname type for EC2 instances launched into this subnet and how DNS A and AAAA record queries to the instances should be handled. For more information, see [Amazon EC2 instance hostname types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *User Guide*.\n Available options:\n  +  EnableResourceNameDnsAAAARecord (true | false)\n  +  EnableResourceNameDnsARecord (true | false)\n  +  HostnameType (ip-name | resource-name)",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags assigned to the subnet.",
    }),
  ),
  Ipv4IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description: "An IPv4 IPAM pool ID for the subnet.",
    }),
  ),
  Ipv4NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description: "An IPv4 netmask length for the subnet.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Ipv6IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description: "An IPv6 IPAM pool ID for the subnet.",
    }),
  ),
  Ipv6NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description: "An IPv6 netmask length for the subnet.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
});

/**
 * The AWSSubnetRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSubnetRelationshipIssues = [];

export const AWSSubnetResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("subnet"),
});

/**
 * The AWSSubnetResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSSubnetResource<Props = AWSSubnetProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "subnet";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ec2",
        resource: "subnet",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get NetworkAclAssociationId(): Required<AWSSubnetOutputs>["NetworkAclAssociationId"] {
    const value: Required<AWSSubnetOutputs>["NetworkAclAssociationId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "NetworkAclAssociationId",
        Schema.requiredKey(
          AWSSubnetOutputsSchema.fields.NetworkAclAssociationId,
        ),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get SubnetId(): Required<AWSSubnetOutputs>["SubnetId"] {
    const value: Required<AWSSubnetOutputs>["SubnetId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SubnetId",
        Schema.requiredKey(AWSSubnetOutputsSchema.fields.SubnetId),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Ipv6CidrBlocks(): Required<AWSSubnetOutputs>["Ipv6CidrBlocks"] {
    const value: Required<AWSSubnetOutputs>["Ipv6CidrBlocks"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Ipv6CidrBlocks",
        Schema.requiredKey(AWSSubnetOutputsSchema.fields.Ipv6CidrBlocks),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get BlockPublicAccessStates(): Required<AWSSubnetOutputs>["BlockPublicAccessStates"] {
    const value: Required<AWSSubnetOutputs>["BlockPublicAccessStates"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "BlockPublicAccessStates",
        Schema.requiredKey(
          AWSSubnetOutputsSchema.fields.BlockPublicAccessStates,
        ),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSSubnetDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetResource<Props> {
  const resource: AWSSubnetResource<Props> = new AWSSubnetResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSSubnet resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSubnet = Effect.fn("AWSSubnet")(function* (input: {
  logicalId: string;
  props: AWSSubnetProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSSubnetPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSSubnetResourceTypeSchema, {
    propsSchema: AWSSubnetPropsSchema,
    requestSchema: AWSSubnetRequestSchema,
    outputsSchema: AWSSubnetOutputsSchema,
    props,
  });

  const resource: AWSSubnetResource = createAWSSubnetDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
