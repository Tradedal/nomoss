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

const PortRange = Schema.Struct({
  From: Schema.optionalKey(Schema.Int),
  To: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "PortRange" });

const Icmp = Schema.Struct({
  Type: Schema.optionalKey(Schema.Int),
  Code: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "Icmp" });

export type AWSNetworkAclEntryProps = typeof AWSNetworkAclEntryPropsSchema.Type;

export const AWSNetworkAclEntryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkaclentry",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Egress"], ["RuleNumber"], ["NetworkAclId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSNetworkAclEntryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PortRange: Schema.optionalKey(PortRange),
    NetworkAclId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("networkacl"),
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
      Schema.String.annotate({ description: "The ID of the network ACL" }),
    ]),
    RuleAction: Schema.String.annotate({
      description:
        "Indicates whether to allow or deny the traffic that matches the rule",
    }),
    CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv4 CIDR range to allow or deny, in CIDR notation (for example, 172.16.0.0/24). Requirement is conditional: You must specify the CidrBlock or Ipv6CidrBlock property",
      }),
    ),
    Egress: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether this is an egress rule (rule is applied to traffic leaving the subnet)",
      }),
    ),
    RuleNumber: Schema.Number.annotate({
      description:
        "Rule number to assign to the entry, such as 100. ACL entries are processed in ascending order by rule number. Entries can't use the same rule number unless one is an egress rule and the other is an ingress rule",
    }).check(Schema.isInt()),
    Ipv6CidrBlock: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv6 network range to allow or deny, in CIDR notation (for example 2001:db8:1234:1a00::/64)",
      }),
    ),
    Protocol: Schema.Number.annotate({
      description:
        'The protocol number. A value of "-1" means all protocols. If you specify "-1" or a protocol number other than "6" (TCP), "17" (UDP), or "1" (ICMP), traffic on all ports is allowed, regardless of any ports or ICMP types or codes that you specify. If you specify protocol "58" (ICMPv6) and specify an IPv4 CIDR block, traffic for all ICMP types and codes allowed, regardless of any that you specify. If you specify protocol "58" (ICMPv6) and specify an IPv6 CIDR block, you must specify an ICMP type and code',
    }).check(Schema.isInt()),
    Icmp: Schema.optionalKey(Icmp),
  }),
  AWSNetworkAclEntryResourceSchema,
);

export type AWSNetworkAclEntryOutputs =
  typeof AWSNetworkAclEntryOutputsSchema.Type;

export const AWSNetworkAclEntryOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSNetworkAclEntryRequest =
  typeof AWSNetworkAclEntryRequestSchema.Type;

export const AWSNetworkAclEntryRequestSchema = Schema.Struct({
  PortRange: Schema.optionalKey(PortRange),
  NetworkAclId: Schema.String.annotate({
    description: "The ID of the network ACL",
  }),
  RuleAction: Schema.String.annotate({
    description:
      "Indicates whether to allow or deny the traffic that matches the rule",
  }),
  CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 CIDR range to allow or deny, in CIDR notation (for example, 172.16.0.0/24). Requirement is conditional: You must specify the CidrBlock or Ipv6CidrBlock property",
    }),
  ),
  Egress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether this is an egress rule (rule is applied to traffic leaving the subnet)",
    }),
  ),
  RuleNumber: Schema.Number.annotate({
    description:
      "Rule number to assign to the entry, such as 100. ACL entries are processed in ascending order by rule number. Entries can't use the same rule number unless one is an egress rule and the other is an ingress rule",
  }).check(Schema.isInt()),
  Ipv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv6 network range to allow or deny, in CIDR notation (for example 2001:db8:1234:1a00::/64)",
    }),
  ),
  Protocol: Schema.Number.annotate({
    description:
      'The protocol number. A value of "-1" means all protocols. If you specify "-1" or a protocol number other than "6" (TCP), "17" (UDP), or "1" (ICMP), traffic on all ports is allowed, regardless of any ports or ICMP types or codes that you specify. If you specify protocol "58" (ICMPv6) and specify an IPv4 CIDR block, traffic for all ICMP types and codes allowed, regardless of any that you specify. If you specify protocol "58" (ICMPv6) and specify an IPv6 CIDR block, you must specify an ICMP type and code',
  }).check(Schema.isInt()),
  Icmp: Schema.optionalKey(Icmp),
});

/**
 * The AWSNetworkAclEntryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkAclEntryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkaclentry"),
});

/**
 * The AWSNetworkAclEntryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkAclEntryResource<
  Props = AWSNetworkAclEntryProps,
> extends ResourceDeclaration<
  typeof AWSNetworkAclEntryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNetworkAclEntryOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNetworkAclEntryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNetworkAclEntryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNetworkAclEntryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkAclEntryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkAclEntryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkAclEntryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkAclEntryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkAclEntryResource(fields);
}

/**
 * The AWSNetworkAclEntry function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkAclEntry = Effect.fn("AWSNetworkAclEntry")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNetworkAclEntryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNetworkAclEntryPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNetworkAclEntryResourceTypeSchema,
      {
        propsSchema: AWSNetworkAclEntryPropsSchema,
        requestSchema: AWSNetworkAclEntryRequestSchema,
        outputsSchema: AWSNetworkAclEntryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNetworkAclEntryResource =
      createAWSNetworkAclEntryDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
