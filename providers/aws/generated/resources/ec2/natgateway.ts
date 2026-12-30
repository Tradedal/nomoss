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

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The tags for the NAT gateway.",
});

const ResourceInputItems_1 = Schema.Array(Schema.String)
  .annotate({
    description:
      "Secondary EIP allocation IDs. For more information, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html) in the *Amazon VPC User Guide*.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_2 = Schema.Array(Schema.String)
  .annotate({
    description:
      "Secondary private IPv4 addresses. For more information about secondary addresses, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-creating) in the *Amazon Virtual Private Cloud User Guide*.\n ``SecondaryPrivateIpAddressCount`` and ``SecondaryPrivateIpAddresses`` cannot be set at the same time.",
  })
  .check(Schema.isUnique());

const AvailabilityZoneAddress = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For regional NAT gateways only: The Availability Zone where this specific NAT gateway configuration will be active. Each AZ in a regional NAT gateway has its own configuration to handle outbound NAT traffic from that AZ.\n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.",
    }),
  ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For regional NAT gateways only: The ID of the Availability Zone where this specific NAT gateway configuration will be active. Each AZ in a regional NAT gateway has its own configuration to handle outbound NAT traffic from that AZ. Use this instead of AvailabilityZone for consistent identification of AZs across AWS Regions.\n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.",
    }),
  ),
  AllocationIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "The allocation IDs of the Elastic IP addresses (EIPs) to be used for handling outbound NAT traffic in this specific Availability Zone.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "For regional NAT gateways only: The configuration specifying which Elastic IP address (EIP) to use for handling outbound NAT traffic from a specific Availability Zone.\n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.\n For more information, see [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html) in the *Amazon VPC User Guide*.",
  identifier: "AvailabilityZoneAddress",
});

const ResourceInputItems_3 = Schema.Array(AvailabilityZoneAddress)
  .annotate({
    description:
      "For regional NAT gateways only: Specifies which Availability Zones you want the NAT gateway to support and the Elastic IP addresses (EIPs) to use in each AZ. The regional NAT gateway uses these EIPs to handle outbound NAT traffic from their respective AZs. If not specified, the NAT gateway will automatically expand to new AZs and associate EIPs upon detection of an elastic network interface. If you specify this parameter, auto-expansion is disabled and you must manually manage AZ coverage.\n A regional NAT gateway is a single NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs in a Region.\n For more information, see [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html) in the *Amazon VPC User Guide*.",
  })
  .check(Schema.isUnique());

export type AWSNatGatewayProps = typeof AWSNatGatewayPropsSchema.Type;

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
    Tags: Schema.optionalKey(ResourceInputItems),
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
    SecondaryAllocationIds: Schema.optionalKey(ResourceInputItems_1),
    SecondaryPrivateIpAddresses: Schema.optionalKey(ResourceInputItems_2),
    SecondaryPrivateIpAddressCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "[Private NAT gateway only] The number of secondary private IPv4 addresses you want to assign to the NAT gateway. For more information about secondary addresses, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-creating) in the *Amazon Virtual Private Cloud User Guide*.\n ``SecondaryPrivateIpAddressCount`` and ``SecondaryPrivateIpAddresses`` cannot be set at the same time.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
    MaxDrainDurationSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum amount of time to wait (in seconds) before forcibly releasing the IP addresses if connections are still in progress. Default value is 350 seconds.",
      }).check(Schema.isInt()),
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
    AvailabilityZoneAddresses: Schema.optionalKey(ResourceInputItems_3),
  }),
  AWSNatGatewayResourceSchema,
);

export type AWSNatGatewayOutputs = typeof AWSNatGatewayOutputsSchema.Type;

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

export type AWSNatGatewayRequest = typeof AWSNatGatewayRequestSchema.Type;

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
  Tags: Schema.optionalKey(ResourceInputItems),
  AllocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Public NAT gateway only] The allocation ID of the Elastic IP address that's associated with the NAT gateway. This property is required for a public NAT gateway and cannot be specified with a private NAT gateway.",
    }),
  ),
  SecondaryAllocationIds: Schema.optionalKey(ResourceInputItems_1),
  SecondaryPrivateIpAddresses: Schema.optionalKey(ResourceInputItems_2),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Private NAT gateway only] The number of secondary private IPv4 addresses you want to assign to the NAT gateway. For more information about secondary addresses, see [Create a NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-creating) in the *Amazon Virtual Private Cloud User Guide*.\n ``SecondaryPrivateIpAddressCount`` and ``SecondaryPrivateIpAddresses`` cannot be set at the same time.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  MaxDrainDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of time to wait (in seconds) before forcibly releasing the IP addresses if connections are still in progress. Default value is 350 seconds.",
    }).check(Schema.isInt()),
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
  AvailabilityZoneAddresses: Schema.optionalKey(ResourceInputItems_3),
});

/**
 * The AWSNatGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNatGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("natgateway"),
});

/**
 * The AWSNatGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNatGatewayResource<
  Props = AWSNatGatewayProps,
> extends ResourceDeclaration<
  typeof AWSNatGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The NatGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NatGatewayId() {
    return this.readOutput(
      "NatGatewayId",
      Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.NatGatewayId),
    );
  }
  /**
   * The EniId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EniId() {
    return this.readOutput(
      "EniId",
      Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.EniId),
    );
  }
  /**
   * The AutoProvisionZones getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoProvisionZones() {
    return this.readOutput(
      "AutoProvisionZones",
      Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.AutoProvisionZones),
    );
  }
  /**
   * The AutoScalingIps getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingIps() {
    return this.readOutput(
      "AutoScalingIps",
      Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.AutoScalingIps),
    );
  }
  /**
   * The RouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteTableId() {
    return this.readOutput(
      "RouteTableId",
      Schema.requiredKey(AWSNatGatewayOutputsSchema.fields.RouteTableId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNatGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNatGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNatGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNatGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNatGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNatGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNatGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNatGatewayResource(fields);
}

/**
 * The AWSNatGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNatGateway = Effect.fn("AWSNatGateway")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNatGatewayProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNatGatewayPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNatGatewayResourceTypeSchema,
    {
      propsSchema: AWSNatGatewayPropsSchema,
      requestSchema: AWSNatGatewayRequestSchema,
      outputsSchema: AWSNatGatewayOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNatGatewayResource = createAWSNatGatewayDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
