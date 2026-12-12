// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSRouteProps = typeof AWSRoutePropsSchema.Type;

export const AWSRouteResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "route",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["RouteTableId"],
      ["DestinationCidrBlock"],
      ["DestinationIpv6CidrBlock"],
      ["DestinationPrefixListId"],
    ],
  },
  primaryIdentifier: ["/properties/RouteTableId", "/properties/CidrBlock"],
});

export const AWSRoutePropsSchema = annotateResourceSchema(
  Schema.Struct({
    CarrierGatewayId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("carriergateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["CarrierGatewayId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the carrier gateway.\n You can only use this option when the VPC contains a subnet which is associated with a Wavelength Zone.",
        }),
      ]),
    ),
    CoreNetworkArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the core network.",
      }),
    ),
    DestinationCidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv4 CIDR address block used for the destination match. Routing decisions are based on the most specific match. We modify the specified CIDR block to its canonical form; for example, if you specify ``100.68.0.18/18``, we modify it to ``100.68.0.0/18``.",
      }),
    ),
    DestinationIpv6CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv6 CIDR block used for the destination match. Routing decisions are based on the most specific match.",
      }),
    ),
    DestinationPrefixListId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of a prefix list used for the destination match.",
      }),
    ),
    EgressOnlyInternetGatewayId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("egressonlyinternetgateway"),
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
        Schema.String.annotate({
          description:
            "[IPv6 traffic only] The ID of an egress-only internet gateway.",
        }),
      ]),
    ),
    GatewayId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("internetgateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InternetGatewayId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpngateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VPNGatewayId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of an internet gateway or virtual private gateway attached to your VPC.",
        }),
      ]),
    ),
    InstanceId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("instance"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InstanceId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of a NAT instance in your VPC. The operation fails if you specify an instance ID unless exactly one network interface is attached.",
        }),
      ]),
    ),
    LocalGatewayId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the local gateway." }),
    ),
    NatGatewayId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("natgateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["NatGatewayId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "[IPv4 traffic only] The ID of a NAT gateway.",
        }),
      ]),
    ),
    NetworkInterfaceId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of a network interface." }),
    ),
    RouteTableId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("routetable"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RouteTableId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The ID of the route table for the route.",
      }),
    ]),
    TransitGatewayId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("transitgateway"),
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
        Schema.String.annotate({ description: "The ID of a transit gateway." }),
      ]),
    ),
    VpcEndpointId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.",
      }),
    ),
    VpcPeeringConnectionId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpcpeeringconnection"),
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
        Schema.String.annotate({
          description: "The ID of a VPC peering connection.",
        }),
      ]),
    ),
    OdbNetworkArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the ODB network.",
      }),
    ),
  }),
  AWSRouteResourceSchema,
);

export type AWSRouteOutputs = typeof AWSRouteOutputsSchema.Type;

export const AWSRouteOutputsSchema = Schema.Struct({
  CidrBlock: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RouteTableId: Schema.String.annotate({
    description: "The ID of the route table for the route.",
  }),
});

export type AWSRouteRequest = typeof AWSRouteRequestSchema.Type;

export const AWSRouteRequestSchema = Schema.Struct({
  CarrierGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the carrier gateway.\n You can only use this option when the VPC contains a subnet which is associated with a Wavelength Zone.",
    }),
  ),
  CoreNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the core network.",
    }),
  ),
  DestinationCidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 CIDR address block used for the destination match. Routing decisions are based on the most specific match. We modify the specified CIDR block to its canonical form; for example, if you specify ``100.68.0.18/18``, we modify it to ``100.68.0.0/18``.",
    }),
  ),
  DestinationIpv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv6 CIDR block used for the destination match. Routing decisions are based on the most specific match.",
    }),
  ),
  DestinationPrefixListId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of a prefix list used for the destination match.",
    }),
  ),
  EgressOnlyInternetGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[IPv6 traffic only] The ID of an egress-only internet gateway.",
    }),
  ),
  GatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an internet gateway or virtual private gateway attached to your VPC.",
    }),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of a NAT instance in your VPC. The operation fails if you specify an instance ID unless exactly one network interface is attached.",
    }),
  ),
  LocalGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the local gateway." }),
  ),
  NatGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description: "[IPv4 traffic only] The ID of a NAT gateway.",
    }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of a network interface." }),
  ),
  RouteTableId: Schema.String.annotate({
    description: "The ID of the route table for the route.",
  }),
  TransitGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of a transit gateway." }),
  ),
  VpcEndpointId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.",
    }),
  ),
  VpcPeeringConnectionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of a VPC peering connection.",
    }),
  ),
  OdbNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the ODB network.",
    }),
  ),
});

export const AWSRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("route"),
});

/**
 * The AWSRouteResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRouteResource<Props = AWSRouteProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "route";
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
        resource: "route",
      },
    });
  }
  /**
   * The CidrBlock getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CidrBlock(): Required<AWSRouteOutputs>["CidrBlock"] {
    const value: Required<AWSRouteOutputs>["CidrBlock"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CidrBlock",
        Schema.requiredKey(AWSRouteOutputsSchema.fields.CidrBlock),
      );
    return value;
  }
  /**
   * The RouteTableId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RouteTableId(): Required<AWSRouteOutputs>["RouteTableId"] {
    const value: Required<AWSRouteOutputs>["RouteTableId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RouteTableId",
        AWSRouteOutputsSchema.fields.RouteTableId,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSRouteOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRouteOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRouteDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRouteDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResource<Props> {
  const resource: AWSRouteResource<Props> = new AWSRouteResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSRoute = Effect.fn("AWSRoute")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRoutePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRouteResourceTypeSchema, {
    propsSchema: AWSRoutePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRouteRequestSchema,
    outputsSchema: AWSRouteOutputsSchema,
    props,
  });
  const resource: AWSRouteResource = createAWSRouteDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
