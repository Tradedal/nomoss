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

export type AWSSecurityGroupIngressProps =
  typeof AWSSecurityGroupIngressPropsSchema.Type;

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
      }).check(Schema.isInt()),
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
      }).check(Schema.isInt()),
    ),
  }),
  AWSSecurityGroupIngressResourceSchema,
);

export type AWSSecurityGroupIngressOutputs =
  typeof AWSSecurityGroupIngressOutputsSchema.Type;

export const AWSSecurityGroupIngressOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The Security Group Rule Id" }),
  ),
});

export type AWSSecurityGroupIngressRequest =
  typeof AWSSecurityGroupIngressRequestSchema.Type;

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
    }).check(Schema.isInt()),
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
    }).check(Schema.isInt()),
  ),
});

/**
 * The AWSSecurityGroupIngressResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityGroupIngressResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("securitygroupingress"),
});

/**
 * The AWSSecurityGroupIngressResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityGroupIngressResource<
  Props = AWSSecurityGroupIngressProps,
> extends ResourceDeclaration<
  typeof AWSSecurityGroupIngressResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSecurityGroupIngressOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityGroupIngressOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSSecurityGroupIngressOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSecurityGroupIngressDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityGroupIngressDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityGroupIngressResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupIngressResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityGroupIngressResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityGroupIngressResource(fields);
}

/**
 * The AWSSecurityGroupIngress function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityGroupIngress = Effect.fn("AWSSecurityGroupIngress")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityGroupIngressProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSecurityGroupIngressPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityGroupIngressResourceTypeSchema,
      {
        propsSchema: AWSSecurityGroupIngressPropsSchema,
        requestSchema: AWSSecurityGroupIngressRequestSchema,
        outputsSchema: AWSSecurityGroupIngressOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityGroupIngressResource =
      createAWSSecurityGroupIngressDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
