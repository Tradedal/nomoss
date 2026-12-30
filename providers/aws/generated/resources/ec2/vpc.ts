// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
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

const ResourceInputProperties = Schema.Struct({
  InstanceTenancy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The allowed tenancy of instances launched into the VPC.\n  +  ``default``: An instance launched into the VPC runs on shared hardware by default, unless you explicitly specify a different tenancy during instance launch.\n  +  ``dedicated``: An instance launched into the VPC runs on dedicated hardware by default, unless you explicitly specify a tenancy of ``host`` during instance launch. You cannot specify a tenancy of ``default`` during instance launch.\n\n Updating ``InstanceTenancy`` requires no replacement only if you are updating its value from ``dedicated`` to ``default``. Updating ``InstanceTenancy`` from ``default`` to ``dedicated`` requires replacement.",
    }),
  ),
  Ipv4NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The netmask length of the IPv4 CIDR you want to allocate to this VPC from an Amazon VPC IP Address Manager (IPAM) pool. For more information about IPAM, see [What is IPAM?](https://docs.aws.amazon.com//vpc/latest/ipam/what-is-it-ipam.html) in the *Amazon VPC IPAM User Guide*.",
    }).check(Schema.isInt()),
  ),
  CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 network range for the VPC, in CIDR notation. For example, ``10.0.0.0/16``. We modify the specified CIDR block to its canonical form; for example, if you specify ``100.68.0.18/18``, we modify it to ``100.68.0.0/18``.\n You must specify either``CidrBlock`` or ``Ipv4IpamPoolId``.",
    }),
  ),
  Ipv4IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an IPv4 IPAM pool you want to use for allocating this VPC's CIDR. For more information, see [What is IPAM?](https://docs.aws.amazon.com//vpc/latest/ipam/what-is-it-ipam.html) in the *Amazon VPC IPAM User Guide*.\n You must specify either``CidrBlock`` or ``Ipv4IpamPoolId``.",
    }),
  ),
  EnableDnsSupport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the DNS resolution is supported for the VPC. If enabled, queries to the Amazon provided DNS server at the 169.254.169.253 IP address, or the reserved IP address at the base of the VPC network range "plus two" succeed. If disabled, the Amazon provided DNS service in the VPC that resolves public DNS hostnames to IP addresses is not enabled. Enabled by default. For more information, see [DNS attributes in your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-dns.html#vpc-dns-support).',
    }),
  ),
  EnableDnsHostnames: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the instances launched in the VPC get DNS hostnames. If enabled, instances in the VPC get DNS hostnames; otherwise, they do not. Disabled by default for nondefault VPCs. For more information, see [DNS attributes in your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-dns.html#vpc-dns-support).\n You can only enable DNS hostnames if you've enabled DNS support.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "The tags for the VPC." }),
  ),
});

export type AWSVPCProps = typeof AWSVPCPropsSchema.Type;

export const AWSVPCResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "vpc",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["CidrBlock"], ["Ipv4IpamPoolId"], ["Ipv4NetmaskLength"]],
  },
  primaryIdentifier: ["/properties/VpcId"],
});

export const AWSVPCPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVPCResourceSchema,
);

export type AWSVPCOutputs = typeof AWSVPCOutputsSchema.Type;

export const AWSVPCOutputsSchema = Schema.Struct({
  CidrBlockAssociations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  DefaultNetworkAcl: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DefaultSecurityGroup: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Ipv6CidrBlocks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  VpcId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSVPCRequest = typeof AWSVPCRequestSchema.Type;

export const AWSVPCRequestSchema = ResourceInputProperties;

/**
 * The AWSVPCResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpc"),
});

/**
 * The AWSVPCResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCResource<Props = AWSVPCProps> extends ResourceDeclaration<
  typeof AWSVPCResourceTypeSchema.Type,
  Props
> {
  /**
   * The CidrBlockAssociations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CidrBlockAssociations() {
    return this.readOutput(
      "CidrBlockAssociations",
      Schema.requiredKey(AWSVPCOutputsSchema.fields.CidrBlockAssociations),
    );
  }
  /**
   * The DefaultNetworkAcl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultNetworkAcl() {
    return this.readOutput(
      "DefaultNetworkAcl",
      Schema.requiredKey(AWSVPCOutputsSchema.fields.DefaultNetworkAcl),
    );
  }
  /**
   * The DefaultSecurityGroup getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultSecurityGroup() {
    return this.readOutput(
      "DefaultSecurityGroup",
      Schema.requiredKey(AWSVPCOutputsSchema.fields.DefaultSecurityGroup),
    );
  }
  /**
   * The Ipv6CidrBlocks getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ipv6CidrBlocks() {
    return this.readOutput(
      "Ipv6CidrBlocks",
      Schema.requiredKey(AWSVPCOutputsSchema.fields.Ipv6CidrBlocks),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(AWSVPCOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPCOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSVPCOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVPCDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSVPCResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCResource(fields);
}

/**
 * The AWSVPC function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPC = Effect.fn("AWSVPC")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPCProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVPCPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSVPCResourceTypeSchema, {
    propsSchema: AWSVPCPropsSchema,
    requestSchema: AWSVPCRequestSchema,
    outputsSchema: AWSVPCOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSVPCResource = createAWSVPCDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
