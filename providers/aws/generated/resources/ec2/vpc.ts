// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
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

export interface AWSVPCProps {
  readonly InstanceTenancy?: string;
  readonly Ipv4NetmaskLength?: number;
  readonly CidrBlock?: string;
  readonly Ipv4IpamPoolId?: string;
  readonly EnableDnsSupport?: boolean;
  readonly EnableDnsHostnames?: boolean;
  readonly Tags?: ReadonlyArray<Tag>;
}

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
  Schema.Struct({
    InstanceTenancy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The allowed tenancy of instances launched into the VPC.\n  +  ``default``: An instance launched into the VPC runs on shared hardware by default, unless you explicitly specify a different tenancy during instance launch.\n  +  ``dedicated``: An instance launched into the VPC runs on dedicated hardware by default, unless you explicitly specify a tenancy of ``host`` during instance launch. You cannot specify a tenancy of ``default`` during instance launch.\n  \n Updating ``InstanceTenancy`` requires no replacement only if you are updating its value from ``dedicated`` to ``default``. Updating ``InstanceTenancy`` from ``default`` to ``dedicated`` requires replacement.",
      }),
    ),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The netmask length of the IPv4 CIDR you want to allocate to this VPC from an Amazon VPC IP Address Manager (IPAM) pool. For more information about IPAM, see [What is IPAM?](https://docs.aws.amazon.com//vpc/latest/ipam/what-is-it-ipam.html) in the *Amazon VPC IPAM User Guide*.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
  }),
  AWSVPCResourceSchema,
);

export interface AWSVPCOutputs {
  readonly CidrBlockAssociations?: ReadonlyArray<string>;
  readonly DefaultNetworkAcl?: string;
  readonly DefaultSecurityGroup?: string;
  readonly Ipv6CidrBlocks?: ReadonlyArray<string>;
  readonly VpcId?: string;
}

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

export interface AWSVPCRequest {
  readonly InstanceTenancy?: string;
  readonly Ipv4NetmaskLength?: number;
  readonly CidrBlock?: string;
  readonly Ipv4IpamPoolId?: string;
  readonly EnableDnsSupport?: boolean;
  readonly EnableDnsHostnames?: boolean;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSVPCRequestSchema = Schema.Struct({
  InstanceTenancy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The allowed tenancy of instances launched into the VPC.\n  +  ``default``: An instance launched into the VPC runs on shared hardware by default, unless you explicitly specify a different tenancy during instance launch.\n  +  ``dedicated``: An instance launched into the VPC runs on dedicated hardware by default, unless you explicitly specify a tenancy of ``host`` during instance launch. You cannot specify a tenancy of ``default`` during instance launch.\n  \n Updating ``InstanceTenancy`` requires no replacement only if you are updating its value from ``dedicated`` to ``default``. Updating ``InstanceTenancy`` from ``default`` to ``dedicated`` requires replacement.",
    }),
  ),
  Ipv4NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The netmask length of the IPv4 CIDR you want to allocate to this VPC from an Amazon VPC IP Address Manager (IPAM) pool. For more information about IPAM, see [What is IPAM?](https://docs.aws.amazon.com//vpc/latest/ipam/what-is-it-ipam.html) in the *Amazon VPC IPAM User Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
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

/**
 * The AWSVPCRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSVPCRelationshipIssues = [];

export const AWSVPCResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("vpc"),
});

/**
 * The AWSVPCResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSVPCResource<Props = AWSVPCProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "vpc";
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
        resource: "vpc",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get CidrBlockAssociations(): Required<AWSVPCOutputs>["CidrBlockAssociations"] {
    const value: Required<AWSVPCOutputs>["CidrBlockAssociations"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CidrBlockAssociations",
        Schema.requiredKey(AWSVPCOutputsSchema.fields.CidrBlockAssociations),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DefaultNetworkAcl(): Required<AWSVPCOutputs>["DefaultNetworkAcl"] {
    const value: Required<AWSVPCOutputs>["DefaultNetworkAcl"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DefaultNetworkAcl",
        Schema.requiredKey(AWSVPCOutputsSchema.fields.DefaultNetworkAcl),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DefaultSecurityGroup(): Required<AWSVPCOutputs>["DefaultSecurityGroup"] {
    const value: Required<AWSVPCOutputs>["DefaultSecurityGroup"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DefaultSecurityGroup",
        Schema.requiredKey(AWSVPCOutputsSchema.fields.DefaultSecurityGroup),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Ipv6CidrBlocks(): Required<AWSVPCOutputs>["Ipv6CidrBlocks"] {
    const value: Required<AWSVPCOutputs>["Ipv6CidrBlocks"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Ipv6CidrBlocks",
        Schema.requiredKey(AWSVPCOutputsSchema.fields.Ipv6CidrBlocks),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get VpcId(): Required<AWSVPCOutputs>["VpcId"] {
    const value: Required<AWSVPCOutputs>["VpcId"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "VpcId",
      Schema.requiredKey(AWSVPCOutputsSchema.fields.VpcId),
    );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSVPCDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCResource<Props> {
  const resource: AWSVPCResource<Props> = new AWSVPCResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSVPC resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSVPC = Effect.fn("AWSVPC")(function* (input: {
  logicalId: string;
  props: AWSVPCProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSVPCPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSVPCResourceTypeSchema, {
    propsSchema: AWSVPCPropsSchema,
    requestSchema: AWSVPCRequestSchema,
    outputsSchema: AWSVPCOutputsSchema,
    props,
  });

  const resource: AWSVPCResource = createAWSVPCDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
