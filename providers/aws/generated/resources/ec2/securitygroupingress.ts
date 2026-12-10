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
export interface AWSSecurityGroupIngressProps {
  readonly CidrIp?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly GroupId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly GroupName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string;
  readonly IpProtocol: string;
  readonly SourcePrefixListId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "prefixlist";
      }>
    | string;
  readonly SourceSecurityGroupId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly SourceSecurityGroupName?: string;
  readonly SourceSecurityGroupOwnerId?: string;
  readonly ToPort?: number;
}
export const AWSSecurityGroupIngressResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "securitygroupingress",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["GroupName"],
        ["IpProtocol"],
        ["SourceSecurityGroupId"],
        ["SourcePrefixListId"],
        ["ToPort"],
        ["CidrIp"],
        ["SourceSecurityGroupName"],
        ["SourceSecurityGroupOwnerId"],
        ["FromPort"],
        ["GroupId"],
        ["CidrIpv6"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSSecurityGroupIngressPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CidrIp: Schema.optionalKey(
      Schema.Union([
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
                  source: ["CidrBlock"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "The IPv4 ranges" }),
      ]),
    ),
    CidrIpv6: Schema.optionalKey(
      Schema.String.annotate({ description: "[VPC only] The IPv6 ranges" }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously",
      }),
    ),
    FromPort: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The start of port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number. A value of -1 indicates all ICMP/ICMPv6 types. If you specify all ICMP/ICMPv6 types, you must specify all codes.\n\nUse this for ICMP and any protocol that uses ports.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    GroupId: Schema.optionalKey(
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
                  source: ["DefaultSecurityGroup"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the security group. You must specify either the security group ID or the security group name in the request. For security groups in a nondefault VPC, you must specify the security group ID.\n\nYou must specify the GroupName property or the GroupId property. For security groups that are in a VPC, you must use the GroupId property.",
        }),
      ]),
    ),
    GroupName: Schema.optionalKey(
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
          description: "The name of the security group.",
        }),
      ]),
    ),
    IpProtocol: Schema.String.annotate({
      description:
        "The IP protocol name (tcp, udp, icmp, icmpv6) or number (see Protocol Numbers).\n\n[VPC only] Use -1 to specify all protocols. When authorizing security group rules, specifying -1 or a protocol number other than tcp, udp, icmp, or icmpv6 allows traffic on all ports, regardless of any port range you specify. For tcp, udp, and icmp, you must specify a port range. For icmpv6, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.",
    }),
    SourcePrefixListId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("prefixlist"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["PrefixListId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "[EC2-VPC only] The ID of a prefix list.\n\n",
        }),
      ]),
    ),
    SourceSecurityGroupId: Schema.optionalKey(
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
                  source: ["DefaultSecurityGroup"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the security group. You must specify either the security group ID or the security group name. For security groups in a nondefault VPC, you must specify the security group ID.",
        }),
      ]),
    ),
    SourceSecurityGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "[EC2-Classic, default VPC] The name of the source security group.\n\nYou must specify the GroupName property or the GroupId property. For security groups that are in a VPC, you must use the GroupId property.",
      }),
    ),
    SourceSecurityGroupOwnerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "[nondefault VPC] The AWS account ID that owns the source security group. You can't specify this property with an IP address range.\n\nIf you specify SourceSecurityGroupName or SourceSecurityGroupId and that security group is owned by a different account than the account creating the stack, you must specify the SourceSecurityGroupOwnerId; otherwise, this property is optional.",
      }),
    ),
    ToPort: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The end of port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code. A value of -1 indicates all ICMP/ICMPv6 codes for the specified ICMP type. If you specify all ICMP/ICMPv6 types, you must specify all codes.\n\nUse this for ICMP and any protocol that uses ports.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
  }),
  AWSSecurityGroupIngressResourceSchema,
);
export interface AWSSecurityGroupIngressOutputs {
  readonly Id?: string;
}
export const AWSSecurityGroupIngressOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The Security Group Rule Id" }),
  ),
});
export interface AWSSecurityGroupIngressRequest {
  readonly CidrIp?: string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly GroupId?: string;
  readonly GroupName?: string;
  readonly IpProtocol: string;
  readonly SourcePrefixListId?: string;
  readonly SourceSecurityGroupId?: string;
  readonly SourceSecurityGroupName?: string;
  readonly SourceSecurityGroupOwnerId?: string;
  readonly ToPort?: number;
}
export const AWSSecurityGroupIngressRequestSchema = Schema.Struct({
  CidrIp: Schema.optionalKey(
    Schema.String.annotate({ description: "The IPv4 ranges" }),
  ),
  CidrIpv6: Schema.optionalKey(
    Schema.String.annotate({ description: "[VPC only] The IPv6 ranges" }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously",
    }),
  ),
  FromPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The start of port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number. A value of -1 indicates all ICMP/ICMPv6 types. If you specify all ICMP/ICMPv6 types, you must specify all codes.\n\nUse this for ICMP and any protocol that uses ports.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the security group. You must specify either the security group ID or the security group name in the request. For security groups in a nondefault VPC, you must specify the security group ID.\n\nYou must specify the GroupName property or the GroupId property. For security groups that are in a VPC, you must use the GroupId property.",
    }),
  ),
  GroupName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the security group." }),
  ),
  IpProtocol: Schema.String.annotate({
    description:
      "The IP protocol name (tcp, udp, icmp, icmpv6) or number (see Protocol Numbers).\n\n[VPC only] Use -1 to specify all protocols. When authorizing security group rules, specifying -1 or a protocol number other than tcp, udp, icmp, or icmpv6 allows traffic on all ports, regardless of any port range you specify. For tcp, udp, and icmp, you must specify a port range. For icmpv6, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.",
  }),
  SourcePrefixListId: Schema.optionalKey(
    Schema.String.annotate({
      description: "[EC2-VPC only] The ID of a prefix list.\n\n",
    }),
  ),
  SourceSecurityGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the security group. You must specify either the security group ID or the security group name. For security groups in a nondefault VPC, you must specify the security group ID.",
    }),
  ),
  SourceSecurityGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[EC2-Classic, default VPC] The name of the source security group.\n\nYou must specify the GroupName property or the GroupId property. For security groups that are in a VPC, you must use the GroupId property.",
    }),
  ),
  SourceSecurityGroupOwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[nondefault VPC] The AWS account ID that owns the source security group. You can't specify this property with an IP address range.\n\nIf you specify SourceSecurityGroupName or SourceSecurityGroupId and that security group is owned by a different account than the account creating the stack, you must specify the SourceSecurityGroupOwnerId; otherwise, this property is optional.",
    }),
  ),
  ToPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The end of port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code. A value of -1 indicates all ICMP/ICMPv6 codes for the specified ICMP type. If you specify all ICMP/ICMPv6 types, you must specify all codes.\n\nUse this for ICMP and any protocol that uses ports.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
});
/**
 * The AWSSecurityGroupIngressRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSecurityGroupIngressRelationshipIssues = [];
export const AWSSecurityGroupIngressResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("securitygroupingress"),
});
/**
 * The AWSSecurityGroupIngressResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSSecurityGroupIngressResource<
  Props = AWSSecurityGroupIngressProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "securitygroupingress";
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
        resource: "securitygroupingress",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSSecurityGroupIngressOutputs>["Id"] {
    const value: Required<AWSSecurityGroupIngressOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSSecurityGroupIngressOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSSecurityGroupIngressOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSecurityGroupIngressOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSSecurityGroupIngressDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupIngressResource<Props> {
  const resource: AWSSecurityGroupIngressResource<Props> =
    new AWSSecurityGroupIngressResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSSecurityGroupIngress resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSecurityGroupIngress = Effect.fn("AWSSecurityGroupIngress")(
  function* (input: {
    logicalId: string;
    props: AWSSecurityGroupIngressProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSSecurityGroupIngressPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSSecurityGroupIngressResourceTypeSchema,
      {
        propsSchema: AWSSecurityGroupIngressPropsSchema,
        requestSchema: AWSSecurityGroupIngressRequestSchema,
        outputsSchema: AWSSecurityGroupIngressOutputsSchema,
        props,
      },
    );
    const resource: AWSSecurityGroupIngressResource =
      createAWSSecurityGroupIngressDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
