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
export interface AWSSecurityGroupEgressProps {
  readonly CidrIp?: string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly ToPort?: number;
  readonly IpProtocol: string;
  readonly DestinationSecurityGroupId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string;
  readonly DestinationPrefixListId?: string;
  readonly GroupId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string;
}
export const AWSSecurityGroupEgressResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "securitygroupegress",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["IpProtocol"],
        ["DestinationSecurityGroupId"],
        ["ToPort"],
        ["CidrIp"],
        ["FromPort"],
        ["GroupId"],
        ["CidrIpv6"],
        ["DestinationPrefixListId"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSSecurityGroupEgressPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CidrIp: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv4 address range, in CIDR format.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.\n For examples of rules that you can add to security groups for specific access scenarios, see [Security group rules for different use cases](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html) in the *User Guide*.",
      }),
    ),
    CidrIpv6: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv6 address range, in CIDR format.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.\n For examples of rules that you can add to security groups for specific access scenarios, see [Security group rules for different use cases](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html) in the *User Guide*.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The description of an egress (outbound) security group rule.\n Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=;{}!$*",
      }),
    ),
    FromPort: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP type or -1 (all ICMP types).",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    ToPort: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP code or -1 (all ICMP codes). If the start port is -1 (all ICMP types), then the end port must be -1 (all ICMP codes).",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    IpProtocol: Schema.String.annotate({
      description:
        "The IP protocol name (``tcp``, ``udp``, ``icmp``, ``icmpv6``) or number (see [Protocol Numbers](https://docs.aws.amazon.com/http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml)).\n Use ``-1`` to specify all protocols. When authorizing security group rules, specifying ``-1`` or a protocol number other than ``tcp``, ``udp``, ``icmp``, or ``icmpv6`` allows traffic on all ports, regardless of any port range you specify. For ``tcp``, ``udp``, and ``icmp``, you must specify a port range. For ``icmpv6``, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.",
    }),
    DestinationSecurityGroupId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("securitygroup"),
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
            "The ID of the security group.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.",
        }),
      ]),
    ),
    DestinationPrefixListId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The prefix list IDs for an AWS service. This is the AWS service to access through a VPC endpoint from instances associated with the security group.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.",
      }),
    ),
    GroupId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("securitygroup"),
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
          "The ID of the security group. You must specify either the security group ID or the security group name in the request. For security groups in a nondefault VPC, you must specify the security group ID.",
      }),
    ]),
  }),
  AWSSecurityGroupEgressResourceSchema,
);
export interface AWSSecurityGroupEgressOutputs {
  readonly Id?: string;
}
export const AWSSecurityGroupEgressOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSSecurityGroupEgressRequest {
  readonly CidrIp?: string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly ToPort?: number;
  readonly IpProtocol: string;
  readonly DestinationSecurityGroupId?: string;
  readonly DestinationPrefixListId?: string;
  readonly GroupId: string;
}
export const AWSSecurityGroupEgressRequestSchema = Schema.Struct({
  CidrIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 address range, in CIDR format.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.\n For examples of rules that you can add to security groups for specific access scenarios, see [Security group rules for different use cases](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html) in the *User Guide*.",
    }),
  ),
  CidrIpv6: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv6 address range, in CIDR format.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.\n For examples of rules that you can add to security groups for specific access scenarios, see [Security group rules for different use cases](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html) in the *User Guide*.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of an egress (outbound) security group rule.\n Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=;{}!$*",
    }),
  ),
  FromPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP type or -1 (all ICMP types).",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ToPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP code or -1 (all ICMP codes). If the start port is -1 (all ICMP types), then the end port must be -1 (all ICMP codes).",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  IpProtocol: Schema.String.annotate({
    description:
      "The IP protocol name (``tcp``, ``udp``, ``icmp``, ``icmpv6``) or number (see [Protocol Numbers](https://docs.aws.amazon.com/http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml)).\n Use ``-1`` to specify all protocols. When authorizing security group rules, specifying ``-1`` or a protocol number other than ``tcp``, ``udp``, ``icmp``, or ``icmpv6`` allows traffic on all ports, regardless of any port range you specify. For ``tcp``, ``udp``, and ``icmp``, you must specify a port range. For ``icmpv6``, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.",
  }),
  DestinationSecurityGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the security group.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.",
    }),
  ),
  DestinationPrefixListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The prefix list IDs for an AWS service. This is the AWS service to access through a VPC endpoint from instances associated with the security group.\n You must specify exactly one of the following: ``CidrIp``, ``CidrIpv6``, ``DestinationPrefixListId``, or ``DestinationSecurityGroupId``.",
    }),
  ),
  GroupId: Schema.String.annotate({
    description:
      "The ID of the security group. You must specify either the security group ID or the security group name in the request. For security groups in a nondefault VPC, you must specify the security group ID.",
  }),
});
/**
 * The AWSSecurityGroupEgressRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSecurityGroupEgressRelationshipIssues = [];
export const AWSSecurityGroupEgressResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("securitygroupegress"),
});
/**
 * The AWSSecurityGroupEgressResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSSecurityGroupEgressResource<
  Props = AWSSecurityGroupEgressProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "securitygroupegress";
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
        resource: "securitygroupegress",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSSecurityGroupEgressOutputs>["Id"] {
    const value: Required<AWSSecurityGroupEgressOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSSecurityGroupEgressOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSSecurityGroupEgressOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSecurityGroupEgressOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSSecurityGroupEgressDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupEgressResource<Props> {
  const resource: AWSSecurityGroupEgressResource<Props> =
    new AWSSecurityGroupEgressResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSSecurityGroupEgress resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSecurityGroupEgress = Effect.fn("AWSSecurityGroupEgress")(
  function* (input: { logicalId: string; props: AWSSecurityGroupEgressProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSSecurityGroupEgressPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(
      AWSSecurityGroupEgressResourceTypeSchema,
      {
        propsSchema: AWSSecurityGroupEgressPropsSchema,
        requestSchema: AWSSecurityGroupEgressRequestSchema,
        outputsSchema: AWSSecurityGroupEgressOutputsSchema,
        props,
      },
    );
    const resource: AWSSecurityGroupEgressResource =
      createAWSSecurityGroupEgressDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
