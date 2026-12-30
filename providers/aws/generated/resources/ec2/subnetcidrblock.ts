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

export type AWSSubnetCidrBlockProps = typeof AWSSubnetCidrBlockPropsSchema.Type;

export const AWSSubnetCidrBlockResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "subnetcidrblock",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Ipv6CidrBlock"],
        ["SubnetId"],
        ["Ipv6IpamPoolId"],
        ["Ipv6NetmaskLength"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSubnetCidrBlockPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Ipv6CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv6 network range for the subnet, in CIDR notation. The subnet size must use a /64 prefix length",
      }).check(Schema.isMaxCodePoints(42)),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an IPv6 Amazon VPC IP Address Manager (IPAM) pool from which to allocate, to get the subnet's CIDR",
      }),
    ),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The netmask length of the IPv6 CIDR to allocate to the subnet from an IPAM pool",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(128),
      ),
    ),
    SubnetId: Schema.Union([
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
      Schema.String.annotate({ description: "The ID of the subnet" }),
    ]),
  }),
  AWSSubnetCidrBlockResourceSchema,
);

export type AWSSubnetCidrBlockOutputs =
  typeof AWSSubnetCidrBlockOutputsSchema.Type;

export const AWSSubnetCidrBlockOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Information about the IPv6 association.",
    }),
  ),
  Ipv6AddressAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value denoting whether an IPv6 Subnet CIDR Block is public or private.",
    }),
  ),
  IpSource: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP Source of an IPv6 Subnet CIDR Block.",
    }),
  ),
});

export type AWSSubnetCidrBlockRequest =
  typeof AWSSubnetCidrBlockRequestSchema.Type;

export const AWSSubnetCidrBlockRequestSchema = Schema.Struct({
  Ipv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv6 network range for the subnet, in CIDR notation. The subnet size must use a /64 prefix length",
    }).check(Schema.isMaxCodePoints(42)),
  ),
  Ipv6IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an IPv6 Amazon VPC IP Address Manager (IPAM) pool from which to allocate, to get the subnet's CIDR",
    }),
  ),
  Ipv6NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The netmask length of the IPv6 CIDR to allocate to the subnet from an IPAM pool",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(128),
    ),
  ),
  SubnetId: Schema.String.annotate({ description: "The ID of the subnet" }),
});

/**
 * The AWSSubnetCidrBlockResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubnetCidrBlockResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("subnetcidrblock"),
});

/**
 * The AWSSubnetCidrBlockResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubnetCidrBlockResource<
  Props = AWSSubnetCidrBlockProps,
> extends ResourceDeclaration<
  typeof AWSSubnetCidrBlockResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSubnetCidrBlockOutputsSchema.fields.Id),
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
        AWSSubnetCidrBlockOutputsSchema.fields.Ipv6AddressAttribute,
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
      Schema.requiredKey(AWSSubnetCidrBlockOutputsSchema.fields.IpSource),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubnetCidrBlockOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSubnetCidrBlockOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSubnetCidrBlockDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubnetCidrBlockDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubnetCidrBlockResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetCidrBlockResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubnetCidrBlockResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubnetCidrBlockResource(fields);
}

/**
 * The AWSSubnetCidrBlock function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubnetCidrBlock = Effect.fn("AWSSubnetCidrBlock")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSubnetCidrBlockProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSubnetCidrBlockPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSubnetCidrBlockResourceTypeSchema,
      {
        propsSchema: AWSSubnetCidrBlockPropsSchema,
        requestSchema: AWSSubnetCidrBlockRequestSchema,
        outputsSchema: AWSSubnetCidrBlockOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSubnetCidrBlockResource =
      createAWSSubnetCidrBlockDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
