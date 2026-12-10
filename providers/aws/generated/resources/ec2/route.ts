// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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
export interface AWSRouteProps {
  readonly CarrierGatewayId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "carriergateway";
      }>
    | string;
  readonly CoreNetworkArn?: string;
  readonly DestinationCidrBlock?: string;
  readonly DestinationIpv6CidrBlock?: string;
  readonly DestinationPrefixListId?: string;
  readonly EgressOnlyInternetGatewayId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "egressonlyinternetgateway";
      }>
    | string;
  readonly GatewayId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "internetgateway";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpngateway";
      }>
    | string;
  readonly InstanceId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "instance";
      }>
    | string;
  readonly LocalGatewayId?: string;
  readonly NatGatewayId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "natgateway";
      }>
    | string;
  readonly NetworkInterfaceId?: string;
  readonly RouteTableId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "routetable";
      }>
    | string;
  readonly TransitGatewayId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "transitgateway";
      }>
    | string;
  readonly VpcEndpointId?: string;
  readonly VpcPeeringConnectionId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpcpeeringconnection";
      }>
    | string;
  readonly OdbNetworkArn?: string;
}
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
export interface AWSRouteOutputs {
  readonly CidrBlock?: string;
  readonly RouteTableId: string;
}
export const AWSRouteOutputsSchema = Schema.Struct({
  CidrBlock: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RouteTableId: Schema.String.annotate({
    description: "The ID of the route table for the route.",
  }),
});
export interface AWSRouteRequest {
  readonly CarrierGatewayId?: string;
  readonly CoreNetworkArn?: string;
  readonly DestinationCidrBlock?: string;
  readonly DestinationIpv6CidrBlock?: string;
  readonly DestinationPrefixListId?: string;
  readonly EgressOnlyInternetGatewayId?: string;
  readonly GatewayId?: string;
  readonly InstanceId?: string;
  readonly LocalGatewayId?: string;
  readonly NatGatewayId?: string;
  readonly NetworkInterfaceId?: string;
  readonly RouteTableId: string;
  readonly TransitGatewayId?: string;
  readonly VpcEndpointId?: string;
  readonly VpcPeeringConnectionId?: string;
  readonly OdbNetworkArn?: string;
}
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
 * The AWSRouteRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRouteRelationshipIssues = [];
export const AWSRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("route"),
});
/**
 * The AWSRouteResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRoute resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRoute = Effect.fn("AWSRoute")(function* (input: {
  logicalId: string;
  props: AWSRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRoutePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRouteResourceTypeSchema, {
    propsSchema: AWSRoutePropsSchema,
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
