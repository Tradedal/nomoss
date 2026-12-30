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

/**
 * The AWSRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("route"),
});

/**
 * The AWSRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteResource<
  Props = AWSRouteProps,
> extends ResourceDeclaration<typeof AWSRouteResourceTypeSchema.Type, Props> {
  /**
   * The CidrBlock getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CidrBlock() {
    return this.readOutput(
      "CidrBlock",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.CidrBlock),
    );
  }
  /**
   * The RouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteTableId() {
    return this.readOutput(
      "RouteTableId",
      AWSRouteOutputsSchema.fields.RouteTableId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRouteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteResource(fields);
}

/**
 * The AWSRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoute = Effect.fn("AWSRoute")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRoutePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRouteResourceTypeSchema, {
    propsSchema: AWSRoutePropsSchema,
    requestSchema: AWSRouteRequestSchema,
    outputsSchema: AWSRouteOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRouteResource = createAWSRouteDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
