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

interface AvailabilityZoneAddress {
  readonly AvailabilityZone?: string;
  readonly AvailabilityZoneId?: string;
  readonly AllocationIds: ReadonlyArray<string>;
}

const AvailabilityZoneAddress = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For regional NAT gateways only: The Availability Zone where this specific NAT gateway configuration will be active. Each AZ in a regional NAT gateway has its own configuration to handle outbound NAT traffic from that AZ. \n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.",
    }),
  ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For regional NAT gateways only: The ID of the Availability Zone where this specific NAT gateway configuration will be active. Each AZ in a regional NAT gateway has its own configuration to handle outbound NAT traffic from that AZ. Use this instead of AvailabilityZone for consistent identification of AZs across AWS Regions. \n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.",
    }),
  ),
  AllocationIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "The allocation IDs of the Elastic IP addresses (EIPs) to be used for handling outbound NAT traffic in this specific Availability Zone.",
    })
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
}).annotate({
  description:
    "For regional NAT gateways only: The configuration specifying which Elastic IP address (EIP) to use for handling outbound NAT traffic from a specific Availability Zone. \n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.\n For more information, see [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html) in the *Amazon VPC User Guide*.",
  identifier: "AvailabilityZoneAddress",
});

export interface AWSNatGatewayProps {
  readonly SubnetId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string;
  readonly ConnectivityType?: string;
  readonly PrivateIpAddress?: string;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AllocationId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "eip";
      }>
    | string;
  readonly SecondaryAllocationIds?: ReadonlyArray<string>;
  readonly SecondaryPrivateIpAddresses?: ReadonlyArray<string>;
  readonly SecondaryPrivateIpAddressCount?: number;
  readonly MaxDrainDurationSeconds?: number;
  readonly VpcId?: string;
  readonly AvailabilityMode?: string;
  readonly AvailabilityZoneAddresses?: ReadonlyArray<AvailabilityZoneAddress>;
}

export const AWSNatGatewayResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "natgateway",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["VpcId"],
      ["SubnetId"],
      ["ConnectivityType"],
      ["AllocationId"],
      ["PrivateIpAddress"],
      ["AvailabilityMode"],
    ],
  },
  primaryIdentifier: ["/properties/NatGatewayId"],
});

export const AWSNatGatewayPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SubnetId: Schema.optionalKey(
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
        Schema.String.annotate({
          description:
            "The ID of the subnet in which the NAT gateway is located.",
        }),
      ]),
    ),
    ConnectivityType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates whether the NAT gateway supports public or private connectivity. The default is public connectivity.",
      }),
    ),
    PrivateIpAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The private IPv4 address to assign to the NAT gateway. If you don't provide an address, a private IPv4 address will be automatically assigned.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).annotate({
        description: "The tags for the NAT gateway.",
      }),
    ),
    AllocationId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("eip"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["AllocationId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "[Public NAT gateway only] The allocation ID of the Elastic IP address that's associated with the NAT gateway. This property is required for a public NAT gateway and cannot be specified with a private NAT gateway.",
        }),
      ]),
    ),
    SecondaryAllocationIds: Schema.optionalKey(
      Schema.Array(Schema.String)
        .annotate({
          description:
            "Secondary EIP allocation IDs. For more information, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html) in the *Amazon VPC User Guide*.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    SecondaryPrivateIpAddresses: Schema.optionalKey(
      Schema.Array(Schema.String)
        .annotate({
          description:
            "Secondary private IPv4 addresses. For more information about secondary addresses, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-creating) in the *Amazon Virtual Private Cloud User Guide*.\n ``SecondaryPrivateIpAddressCount`` and ``SecondaryPrivateIpAddresses`` cannot be set at the same time.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    SecondaryPrivateIpAddressCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "[Private NAT gateway only] The number of secondary private IPv4 addresses you want to assign to the NAT gateway. For more information about secondary addresses, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-creating) in the *Amazon Virtual Private Cloud User Guide*.\n ``SecondaryPrivateIpAddressCount`` and ``SecondaryPrivateIpAddresses`` cannot be set at the same time.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    MaxDrainDurationSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum amount of time to wait (in seconds) before forcibly releasing the IP addresses if connections are still in progress. Default value is 350 seconds.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    VpcId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the VPC in which the NAT gateway is located.",
      }),
    ),
    AvailabilityMode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates whether this is a zonal (single-AZ) or regional (multi-AZ) NAT gateway.\n A zonal NAT gateway is a NAT Gateway that provides redundancy and scalability within a single availability zone. A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.\n For more information, see [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html) in the *Amazon VPC User Guide*.",
      }),
    ),
    AvailabilityZoneAddresses: Schema.optionalKey(
      Schema.Array(AvailabilityZoneAddress)
        .annotate({
          description:
            "For regional NAT gateways only: Specifies which Availability Zones you want the NAT gateway to support and the Elastic IP addresses (EIPs) to use in each AZ. The regional NAT gateway uses these EIPs to handle outbound NAT traffic from their respective AZs. If not specified, the NAT gateway will automatically expand to new AZs and associate EIPs upon detection of an elastic network interface. If you specify this parameter, auto-expansion is disabled and you must manually manage AZ coverage.\n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.\n For more information, see [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html) in the *Amazon VPC User Guide*.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
  }),
  AWSNatGatewayResourceSchema,
);

export interface AWSNatGatewayOutputs {
  readonly NatGatewayId?: string;
  readonly EniId?: string;
  readonly AutoProvisionZones?: string;
  readonly AutoScalingIps?: string;
  readonly RouteTableId?: string;
}

export const AWSNatGatewayOutputsSchema = Schema.Struct({
  NatGatewayId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  EniId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AutoProvisionZones: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  AutoScalingIps: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RouteTableId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export interface AWSNatGatewayRequest {
  readonly SubnetId?: string;
  readonly ConnectivityType?: string;
  readonly PrivateIpAddress?: string;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AllocationId?: string;
  readonly SecondaryAllocationIds?: ReadonlyArray<string>;
  readonly SecondaryPrivateIpAddresses?: ReadonlyArray<string>;
  readonly SecondaryPrivateIpAddressCount?: number;
  readonly MaxDrainDurationSeconds?: number;
  readonly VpcId?: string;
  readonly AvailabilityMode?: string;
  readonly AvailabilityZoneAddresses?: ReadonlyArray<AvailabilityZoneAddress>;
}

export const AWSNatGatewayRequestSchema = Schema.Struct({
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the subnet in which the NAT gateway is located.",
    }),
  ),
  ConnectivityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether the NAT gateway supports public or private connectivity. The default is public connectivity.",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The private IPv4 address to assign to the NAT gateway. If you don't provide an address, a private IPv4 address will be automatically assigned.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags for the NAT gateway.",
    }),
  ),
  AllocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Public NAT gateway only] The allocation ID of the Elastic IP address that's associated with the NAT gateway. This property is required for a public NAT gateway and cannot be specified with a private NAT gateway.",
    }),
  ),
  SecondaryAllocationIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Secondary EIP allocation IDs. For more information, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html) in the *Amazon VPC User Guide*.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  SecondaryPrivateIpAddresses: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Secondary private IPv4 addresses. For more information about secondary addresses, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-creating) in the *Amazon Virtual Private Cloud User Guide*.\n ``SecondaryPrivateIpAddressCount`` and ``SecondaryPrivateIpAddresses`` cannot be set at the same time.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Private NAT gateway only] The number of secondary private IPv4 addresses you want to assign to the NAT gateway. For more information about secondary addresses, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-creating) in the *Amazon Virtual Private Cloud User Guide*.\n ``SecondaryPrivateIpAddressCount`` and ``SecondaryPrivateIpAddresses`` cannot be set at the same time.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  MaxDrainDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of time to wait (in seconds) before forcibly releasing the IP addresses if connections are still in progress. Default value is 350 seconds.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the VPC in which the NAT gateway is located.",
    }),
  ),
  AvailabilityMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether this is a zonal (single-AZ) or regional (multi-AZ) NAT gateway.\n A zonal NAT gateway is a NAT Gateway that provides redundancy and scalability within a single availability zone. A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.\n For more information, see [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html) in the *Amazon VPC User Guide*.",
    }),
  ),
  AvailabilityZoneAddresses: Schema.optionalKey(
    Schema.Array(AvailabilityZoneAddress)
      .annotate({
        description:
          "For regional NAT gateways only: Specifies which Availability Zones you want the NAT gateway to support and the Elastic IP addresses (EIPs) to use in each AZ. The regional NAT gateway uses these EIPs to handle outbound NAT traffic from their respective AZs. If not specified, the NAT gateway will automatically expand to new AZs and associate EIPs upon detection of an elastic network interface. If you specify this parameter, auto-expansion is disabled and you must manually manage AZ coverage.\n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.\n For more information, see [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html) in the *Amazon VPC User Guide*.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
});

/**
 * The AWSNatGatewayRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSNatGatewayRelationshipIssues = [];

export const AWSNatGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("natgateway"),
});

/**
 * The AWSNatGatewayResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSNatGatewayResource<
  Props = AWSNatGatewayProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "natgateway";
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
        resource: "natgateway",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get NatGatewayId(): Required<AWSNatGatewayOutputs>["NatGatewayId"] {
    const value: Required<AWSNatGatewayOutputs>["NatGatewayId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "NatGatewayId",
        Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.NatGatewayId),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get EniId(): Required<AWSNatGatewayOutputs>["EniId"] {
    const value: Required<AWSNatGatewayOutputs>["EniId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "EniId",
        Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.EniId),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AutoProvisionZones(): Required<AWSNatGatewayOutputs>["AutoProvisionZones"] {
    const value: Required<AWSNatGatewayOutputs>["AutoProvisionZones"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AutoProvisionZones",
        Schema.requiredKey(
          AWSNatGatewayOutputsSchema.fields.AutoProvisionZones,
        ),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingIps(): Required<AWSNatGatewayOutputs>["AutoScalingIps"] {
    const value: Required<AWSNatGatewayOutputs>["AutoScalingIps"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AutoScalingIps",
        Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.AutoScalingIps),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RouteTableId(): Required<AWSNatGatewayOutputs>["RouteTableId"] {
    const value: Required<AWSNatGatewayOutputs>["RouteTableId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RouteTableId",
        Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.RouteTableId),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSNatGatewayDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNatGatewayResource<Props> {
  const resource: AWSNatGatewayResource<Props> =
    new AWSNatGatewayResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSNatGateway resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSNatGateway = Effect.fn("AWSNatGateway")(function* (input: {
  logicalId: string;
  props: AWSNatGatewayProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSNatGatewayPropsSchema)(
    input.props,
  );

  yield* declaration.registerEntity(AWSNatGatewayResourceTypeSchema, {
    propsSchema: AWSNatGatewayPropsSchema,
    requestSchema: AWSNatGatewayRequestSchema,
    outputsSchema: AWSNatGatewayOutputsSchema,
    props,
  });

  const resource: AWSNatGatewayResource = createAWSNatGatewayDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
