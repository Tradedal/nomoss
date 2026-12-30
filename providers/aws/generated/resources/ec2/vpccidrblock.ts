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

export type AWSVPCCidrBlockProps = typeof AWSVPCCidrBlockPropsSchema.Type;

export const AWSVPCCidrBlockResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpccidrblock",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Ipv6Pool"],
        ["VpcId"],
        ["AmazonProvidedIpv6CidrBlock"],
        ["Ipv6CidrBlock"],
        ["CidrBlock"],
        ["Ipv4IpamPoolId"],
        ["Ipv4NetmaskLength"],
        ["Ipv6IpamPoolId"],
        ["Ipv6NetmaskLength"],
        ["Ipv6CidrBlockNetworkBorderGroup"],
      ],
    },
    primaryIdentifier: ["/properties/Id", "/properties/VpcId"],
  });

export const AWSVPCCidrBlockPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description: "An IPv4 CIDR block to associate with the VPC.",
      }),
    ),
    Ipv6Pool: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an IPv6 address pool from which to allocate the IPv6 CIDR block.",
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
      Schema.String.annotate({ description: "The ID of the VPC." }),
    ]),
    Ipv6CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description: "An IPv6 CIDR block from the IPv6 address pool.",
      }),
    ),
    Ipv4IpamPoolId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the IPv4 IPAM pool to Associate a CIDR from to a VPC.",
      }),
    ),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The netmask length of the IPv4 CIDR you would like to associate from an Amazon VPC IP Address Manager (IPAM) pool.",
      }).check(Schema.isInt()),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the IPv6 IPAM pool to Associate a CIDR from to a VPC.",
      }),
    ),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The netmask length of the IPv6 CIDR you would like to associate from an Amazon VPC IP Address Manager (IPAM) pool.",
      }).check(Schema.isInt()),
    ),
    AmazonProvidedIpv6CidrBlock: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Requests an Amazon-provided IPv6 CIDR block with a /56 prefix length for the VPC. You cannot specify the range of IPv6 addresses, or the size of the CIDR block.",
      }),
    ),
    Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the location from which we advertise the IPV6 CIDR block.",
      }),
    ),
  }),
  AWSVPCCidrBlockResourceSchema,
);

export type AWSVPCCidrBlockOutputs = typeof AWSVPCCidrBlockOutputsSchema.Type;

export const AWSVPCCidrBlockOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Id of the VPC associated CIDR Block.",
    }),
  ),
  Ipv6AddressAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value denoting whether an IPv6 VPC CIDR Block is public or private.",
    }),
  ),
  IpSource: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP Source of an IPv6 VPC CIDR Block.",
    }),
  ),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
});

export type AWSVPCCidrBlockRequest = typeof AWSVPCCidrBlockRequestSchema.Type;

export const AWSVPCCidrBlockRequestSchema = Schema.Struct({
  CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description: "An IPv4 CIDR block to associate with the VPC.",
    }),
  ),
  Ipv6Pool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an IPv6 address pool from which to allocate the IPv6 CIDR block.",
    }),
  ),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
  Ipv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description: "An IPv6 CIDR block from the IPv6 address pool.",
    }),
  ),
  Ipv4IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the IPv4 IPAM pool to Associate a CIDR from to a VPC.",
    }),
  ),
  Ipv4NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The netmask length of the IPv4 CIDR you would like to associate from an Amazon VPC IP Address Manager (IPAM) pool.",
    }).check(Schema.isInt()),
  ),
  Ipv6IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the IPv6 IPAM pool to Associate a CIDR from to a VPC.",
    }),
  ),
  Ipv6NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The netmask length of the IPv6 CIDR you would like to associate from an Amazon VPC IP Address Manager (IPAM) pool.",
    }).check(Schema.isInt()),
  ),
  AmazonProvidedIpv6CidrBlock: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Requests an Amazon-provided IPv6 CIDR block with a /56 prefix length for the VPC. You cannot specify the range of IPv6 addresses, or the size of the CIDR block.",
    }),
  ),
  Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the location from which we advertise the IPV6 CIDR block.",
    }),
  ),
});

/**
 * The AWSVPCCidrBlockResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCCidrBlockResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpccidrblock"),
});

/**
 * The AWSVPCCidrBlockResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCCidrBlockResource<
  Props = AWSVPCCidrBlockProps,
> extends ResourceDeclaration<
  typeof AWSVPCCidrBlockResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVPCCidrBlockOutputsSchema.fields.Id),
    );
  }
  /**
   * The Ipv6AddressAttribute getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ipv6AddressAttribute() {
    return this.readOutput(
      "Ipv6AddressAttribute",
      Schema.requiredKey(
        AWSVPCCidrBlockOutputsSchema.fields.Ipv6AddressAttribute,
      ),
    );
  }
  /**
   * The IpSource getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpSource() {
    return this.readOutput(
      "IpSource",
      Schema.requiredKey(AWSVPCCidrBlockOutputsSchema.fields.IpSource),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput("VpcId", AWSVPCCidrBlockOutputsSchema.fields.VpcId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPCCidrBlockOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVPCCidrBlockOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVPCCidrBlockDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCCidrBlockDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPCCidrBlockResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCCidrBlockResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCCidrBlockResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCCidrBlockResource(fields);
}

/**
 * The AWSVPCCidrBlock function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCCidrBlock = Effect.fn("AWSVPCCidrBlock")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPCCidrBlockProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVPCCidrBlockPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVPCCidrBlockResourceTypeSchema,
    {
      propsSchema: AWSVPCCidrBlockPropsSchema,
      requestSchema: AWSVPCCidrBlockRequestSchema,
      outputsSchema: AWSVPCCidrBlockOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVPCCidrBlockResource = createAWSVPCCidrBlockDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
