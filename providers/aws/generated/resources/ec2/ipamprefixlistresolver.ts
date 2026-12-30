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
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const IpamPrefixListResolverRuleCondition = Schema.Union(
  [
    Schema.Struct({
      Operation: Schema.Literals([
        "equals",
        "not-equals",
        "subnet-of",
      ]).annotate({
        description:
          "Equals, Not equals, or Subnet Of.  The subnet-of operation only applies to cidr conditions.",
      }),
      IpamPoolId: Schema.String.annotate({
        description:
          "Condition for the IPAM Pool CIDR rule type.  If not chosen, the resolver applies to all IPAM Pool CIDRs in the scope.",
      }),
      ResourceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  The unique ID of a resource (like vpc-1234567890abcdef0).",
        }),
      ),
      ResourceOwner: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource owner (like 111122223333).",
        }),
      ),
      ResourceRegion: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource region (like us-east-1).",
        }),
      ),
      Cidr: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  CIDR (like 10.24.34.0/23).",
        }),
      ),
      ResourceTag: Schema.optionalKey(Tag),
    }).annotate({
      description:
        "Two of the rule types allow you to add conditions to the rules. (1) For IPAM Pool CIDR rules, you can specify an ipamPoolId; if not specified, the rule will apply to all IPAM Pool CIDRs in the scope.  (2) For IPAM Resource CIDR rules, you can specify resourceId, resourceOwner, resourceRegion, cidr, or resourceTag.",
    }),
    Schema.Struct({
      Operation: Schema.Literals([
        "equals",
        "not-equals",
        "subnet-of",
      ]).annotate({
        description:
          "Equals, Not equals, or Subnet Of.  The subnet-of operation only applies to cidr conditions.",
      }),
      IpamPoolId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Pool CIDR rule type.  If not chosen, the resolver applies to all IPAM Pool CIDRs in the scope.",
        }),
      ),
      ResourceId: Schema.String.annotate({
        description:
          "Condition for the IPAM Resource CIDR rule type.  The unique ID of a resource (like vpc-1234567890abcdef0).",
      }),
      ResourceOwner: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource owner (like 111122223333).",
        }),
      ),
      ResourceRegion: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource region (like us-east-1).",
        }),
      ),
      Cidr: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  CIDR (like 10.24.34.0/23).",
        }),
      ),
      ResourceTag: Schema.optionalKey(Tag),
    }).annotate({
      description:
        "Two of the rule types allow you to add conditions to the rules. (1) For IPAM Pool CIDR rules, you can specify an ipamPoolId; if not specified, the rule will apply to all IPAM Pool CIDRs in the scope.  (2) For IPAM Resource CIDR rules, you can specify resourceId, resourceOwner, resourceRegion, cidr, or resourceTag.",
    }),
    Schema.Struct({
      Operation: Schema.Literals([
        "equals",
        "not-equals",
        "subnet-of",
      ]).annotate({
        description:
          "Equals, Not equals, or Subnet Of.  The subnet-of operation only applies to cidr conditions.",
      }),
      IpamPoolId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Pool CIDR rule type.  If not chosen, the resolver applies to all IPAM Pool CIDRs in the scope.",
        }),
      ),
      ResourceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  The unique ID of a resource (like vpc-1234567890abcdef0).",
        }),
      ),
      ResourceOwner: Schema.String.annotate({
        description:
          "Condition for the IPAM Resource CIDR rule type.  Resource owner (like 111122223333).",
      }),
      ResourceRegion: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource region (like us-east-1).",
        }),
      ),
      Cidr: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  CIDR (like 10.24.34.0/23).",
        }),
      ),
      ResourceTag: Schema.optionalKey(Tag),
    }).annotate({
      description:
        "Two of the rule types allow you to add conditions to the rules. (1) For IPAM Pool CIDR rules, you can specify an ipamPoolId; if not specified, the rule will apply to all IPAM Pool CIDRs in the scope.  (2) For IPAM Resource CIDR rules, you can specify resourceId, resourceOwner, resourceRegion, cidr, or resourceTag.",
    }),
    Schema.Struct({
      Operation: Schema.Literals([
        "equals",
        "not-equals",
        "subnet-of",
      ]).annotate({
        description:
          "Equals, Not equals, or Subnet Of.  The subnet-of operation only applies to cidr conditions.",
      }),
      IpamPoolId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Pool CIDR rule type.  If not chosen, the resolver applies to all IPAM Pool CIDRs in the scope.",
        }),
      ),
      ResourceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  The unique ID of a resource (like vpc-1234567890abcdef0).",
        }),
      ),
      ResourceOwner: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource owner (like 111122223333).",
        }),
      ),
      ResourceRegion: Schema.String.annotate({
        description:
          "Condition for the IPAM Resource CIDR rule type.  Resource region (like us-east-1).",
      }),
      Cidr: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  CIDR (like 10.24.34.0/23).",
        }),
      ),
      ResourceTag: Schema.optionalKey(Tag),
    }).annotate({
      description:
        "Two of the rule types allow you to add conditions to the rules. (1) For IPAM Pool CIDR rules, you can specify an ipamPoolId; if not specified, the rule will apply to all IPAM Pool CIDRs in the scope.  (2) For IPAM Resource CIDR rules, you can specify resourceId, resourceOwner, resourceRegion, cidr, or resourceTag.",
    }),
    Schema.Struct({
      Operation: Schema.Literals([
        "equals",
        "not-equals",
        "subnet-of",
      ]).annotate({
        description:
          "Equals, Not equals, or Subnet Of.  The subnet-of operation only applies to cidr conditions.",
      }),
      IpamPoolId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Pool CIDR rule type.  If not chosen, the resolver applies to all IPAM Pool CIDRs in the scope.",
        }),
      ),
      ResourceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  The unique ID of a resource (like vpc-1234567890abcdef0).",
        }),
      ),
      ResourceOwner: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource owner (like 111122223333).",
        }),
      ),
      ResourceRegion: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource region (like us-east-1).",
        }),
      ),
      Cidr: Schema.String.annotate({
        description:
          "Condition for the IPAM Resource CIDR rule type.  CIDR (like 10.24.34.0/23).",
      }),
      ResourceTag: Schema.optionalKey(Tag),
    }).annotate({
      description:
        "Two of the rule types allow you to add conditions to the rules. (1) For IPAM Pool CIDR rules, you can specify an ipamPoolId; if not specified, the rule will apply to all IPAM Pool CIDRs in the scope.  (2) For IPAM Resource CIDR rules, you can specify resourceId, resourceOwner, resourceRegion, cidr, or resourceTag.",
    }),
    Schema.Struct({
      Operation: Schema.Literals([
        "equals",
        "not-equals",
        "subnet-of",
      ]).annotate({
        description:
          "Equals, Not equals, or Subnet Of.  The subnet-of operation only applies to cidr conditions.",
      }),
      IpamPoolId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Pool CIDR rule type.  If not chosen, the resolver applies to all IPAM Pool CIDRs in the scope.",
        }),
      ),
      ResourceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  The unique ID of a resource (like vpc-1234567890abcdef0).",
        }),
      ),
      ResourceOwner: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource owner (like 111122223333).",
        }),
      ),
      ResourceRegion: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  Resource region (like us-east-1).",
        }),
      ),
      Cidr: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Condition for the IPAM Resource CIDR rule type.  CIDR (like 10.24.34.0/23).",
        }),
      ),
      ResourceTag: Tag,
    }).annotate({
      description:
        "Two of the rule types allow you to add conditions to the rules. (1) For IPAM Pool CIDR rules, you can specify an ipamPoolId; if not specified, the rule will apply to all IPAM Pool CIDRs in the scope.  (2) For IPAM Resource CIDR rules, you can specify resourceId, resourceOwner, resourceRegion, cidr, or resourceTag.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IpamPrefixListResolverRuleCondition" });

const IpamPrefixListResolverRule = Schema.Struct({
  RuleType: Schema.Literals([
    "static-cidr",
    "ipam-resource-cidr",
    "ipam-pool-cidr",
  ]).annotate({
    description:
      "There are three rule types: (1) Static CIDR: A fixed list of CIDRs that don't change (like a manual list replicated across Regions). (2) IPAM pool CIDR: CIDRs from specific IPAM pools (like all CIDRs from your IPAM production pool).  (3) IPAM resource CIDR: CIDRs for AWS resources like VPCs, subnets, and EIPs within a specific IPAM scope.",
  }),
  StaticCidr: Schema.optionalKey(
    Schema.String.annotate({ description: "A fixed CIDR that doesn't change" }),
  ),
  IpamScopeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This rule will only match resources that are in this IPAM Scope.",
    }),
  ),
  ResourceType: Schema.optionalKey(
    Schema.Literals(["vpc", "subnet", "eip", "public-ipv4-pool"]).annotate({
      description:
        "The resourceType property only applies to ipam-resource-cidr rules; this property specifies what type of resources this rule will apply to, such as VPCs or Subnets.",
    }),
  ),
  Conditions: Schema.optionalKey(
    Schema.Array(IpamPrefixListResolverRuleCondition).annotate({
      description:
        "Two of the rule types allow you to add conditions to the rules. (1) For IPAM Pool CIDR rules, you can specify an ipamPoolId; if not specified, the rule will apply to all IPAM Pool CIDRs in the scope.  (2) For IPAM Resource CIDR rules, you can specify resourceId, resourceOwner, resourceRegion, cidr, or resourceTag.",
    }),
  ),
}).annotate({
  description:
    "CIDR selection rules define the business logic for selecting CIDRs from IPAM.  If a CIDR matches any of the rules, it will be included. If a rule has multiple conditions, the CIDR has to match every condition of that rule. You can create a prefix list resolver without rules, but you'll need to add at least one rule before it can actually automate your prefix list updates.",
  identifier: "IpamPrefixListResolverRule",
});

const ResourceInputProperties = Schema.Struct({
  IpamId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Id of the IPAM this Prefix List Resolver is a part of.",
    }),
  ),
  AddressFamily: Schema.String.annotate({
    description:
      "The address family of the address space in this Prefix List Resolver. Either IPv4 or IPv6.",
  }),
  Description: Schema.optionalKey(Schema.String),
  Rules: Schema.optionalKey(
    Schema.Array(IpamPrefixListResolverRule).annotate({
      description:
        "Rules define the business logic for selecting CIDRs from IPAM.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSIPAMPrefixListResolverProps =
  typeof AWSIPAMPrefixListResolverPropsSchema.Type;

export const AWSIPAMPrefixListResolverResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "ipamprefixlistresolver",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IpamId"], ["AddressFamily"]],
    },
    primaryIdentifier: ["/properties/IpamPrefixListResolverId"],
  });

export const AWSIPAMPrefixListResolverPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPAMPrefixListResolverResourceSchema,
);

export type AWSIPAMPrefixListResolverOutputs =
  typeof AWSIPAMPrefixListResolverOutputsSchema.Type;

export const AWSIPAMPrefixListResolverOutputsSchema = Schema.Struct({
  IpamArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IPAM this Prefix List Resolver is a part of.",
    }),
  ),
  IpamPrefixListResolverId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Id of the IPAM Prefix List Resolver.",
    }),
  ),
  IpamPrefixListResolverArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IPAM Prefix List Resolver",
    }),
  ),
});

export type AWSIPAMPrefixListResolverRequest =
  typeof AWSIPAMPrefixListResolverRequestSchema.Type;

export const AWSIPAMPrefixListResolverRequestSchema = ResourceInputProperties;

/**
 * The AWSIPAMPrefixListResolverResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMPrefixListResolverResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipamprefixlistresolver"),
});

/**
 * The AWSIPAMPrefixListResolverResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMPrefixListResolverResource<
  Props = AWSIPAMPrefixListResolverProps,
> extends ResourceDeclaration<
  typeof AWSIPAMPrefixListResolverResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamArn() {
    return this.readOutput(
      "IpamArn",
      Schema.requiredKey(AWSIPAMPrefixListResolverOutputsSchema.fields.IpamArn),
    );
  }
  /**
   * The IpamPrefixListResolverId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPrefixListResolverId() {
    return this.readOutput(
      "IpamPrefixListResolverId",
      Schema.requiredKey(
        AWSIPAMPrefixListResolverOutputsSchema.fields.IpamPrefixListResolverId,
      ),
    );
  }
  /**
   * The IpamPrefixListResolverArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPrefixListResolverArn() {
    return this.readOutput(
      "IpamPrefixListResolverArn",
      Schema.requiredKey(
        AWSIPAMPrefixListResolverOutputsSchema.fields.IpamPrefixListResolverArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIPAMPrefixListResolverOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIPAMPrefixListResolverOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIPAMPrefixListResolverDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMPrefixListResolverDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIPAMPrefixListResolverResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMPrefixListResolverResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMPrefixListResolverResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMPrefixListResolverResource(fields);
}

/**
 * The AWSIPAMPrefixListResolver function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMPrefixListResolver = Effect.fn("AWSIPAMPrefixListResolver")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIPAMPrefixListResolverProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSIPAMPrefixListResolverPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIPAMPrefixListResolverResourceTypeSchema,
      {
        propsSchema: AWSIPAMPrefixListResolverPropsSchema,
        requestSchema: AWSIPAMPrefixListResolverRequestSchema,
        outputsSchema: AWSIPAMPrefixListResolverOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIPAMPrefixListResolverResource =
      createAWSIPAMPrefixListResolverDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
