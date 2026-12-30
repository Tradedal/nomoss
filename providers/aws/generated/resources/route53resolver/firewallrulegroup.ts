// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "ALLOW",
  "BLOCK",
  "ALERT",
]).annotate({ description: "Rule Action" });

const ResourceInputAlternatives_1 = Schema.Literals([
  "NODATA",
  "NXDOMAIN",
  "OVERRIDE",
]).annotate({ description: "BlockResponse" });

const ResourceInputAlternatives_2 = Schema.Literals([
  "LOW",
  "MEDIUM",
  "HIGH",
]).annotate({ description: "ConfidenceThreshold" });

const ResourceInputAlternatives_3 = Schema.Literals([
  "DGA",
  "DNS_TUNNELING",
  "DICTIONARY_DGA",
]).annotate({ description: "DnsThreatProtection" });

const ResourceInputAlternatives_4 = Schema.Literals([
  "INSPECT_REDIRECTION_DOMAIN",
  "TRUST_REDIRECTION_DOMAIN",
]).annotate({ description: "FirewallDomainRedirectionAction" });

const PartnerThreatProtectionConfig = Schema.Struct({
  Partner: Schema.String.annotate({
    description: "The partner identifier value.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Configuration for a partner threat protection rule type.",
  identifier: "PartnerThreatProtectionConfig",
});

const FirewallAdvancedContentCategoryConfig = Schema.Struct({
  Category: Schema.String.annotate({
    description: "The content category value.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Configuration for an advanced content category rule type.",
  identifier: "FirewallAdvancedContentCategoryConfig",
});

const FirewallAdvancedThreatCategoryConfig = Schema.Struct({
  Category: Schema.String.annotate({
    description: "The threat category value.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Configuration for an advanced threat category rule type.",
  identifier: "FirewallAdvancedThreatCategoryConfig",
});

const FirewallRuleType = Schema.Union(
  [
    Schema.Struct({
      PartnerThreatProtection: PartnerThreatProtectionConfig,
      FirewallAdvancedContentCategory: Schema.optionalKey(
        FirewallAdvancedContentCategoryConfig,
      ),
      FirewallAdvancedThreatCategory: Schema.optionalKey(
        FirewallAdvancedThreatCategoryConfig,
      ),
    }).annotate({
      description:
        "Firewall rule type union. Exactly one member must be set. Mutually exclusive with FirewallDomainListId and DnsThreatProtection/ConfidenceThreshold.",
    }),
    Schema.Struct({
      PartnerThreatProtection: Schema.optionalKey(
        PartnerThreatProtectionConfig,
      ),
      FirewallAdvancedContentCategory: FirewallAdvancedContentCategoryConfig,
      FirewallAdvancedThreatCategory: Schema.optionalKey(
        FirewallAdvancedThreatCategoryConfig,
      ),
    }).annotate({
      description:
        "Firewall rule type union. Exactly one member must be set. Mutually exclusive with FirewallDomainListId and DnsThreatProtection/ConfidenceThreshold.",
    }),
    Schema.Struct({
      PartnerThreatProtection: Schema.optionalKey(
        PartnerThreatProtectionConfig,
      ),
      FirewallAdvancedContentCategory: Schema.optionalKey(
        FirewallAdvancedContentCategoryConfig,
      ),
      FirewallAdvancedThreatCategory: FirewallAdvancedThreatCategoryConfig,
    }).annotate({
      description:
        "Firewall rule type union. Exactly one member must be set. Mutually exclusive with FirewallDomainListId and DnsThreatProtection/ConfidenceThreshold.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FirewallRuleType" });

const ResourceInputAlternatives_5 = Schema.Literals([
  "COMPLETE",
  "CREATING",
  "CREATION_FAILED",
]).annotate({ description: "The status of the firewall rule." });

const FirewallRule = Schema.Struct({
  FirewallDomainListId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("route53resolver"),
            resource: Schema.Literal("firewalldomainlist"),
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
      Schema.String.annotate({ description: "ResourceId" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
      ),
    ]),
  ),
  FirewallThreatProtectionId: Schema.optionalKey(
    Schema.String.annotate({ description: "ResourceId" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  Priority: Schema.Number.annotate({ description: "Rule Priority" }).check(
    Schema.isInt(),
  ),
  Action: ResourceInputAlternatives,
  BlockResponse: Schema.optionalKey(ResourceInputAlternatives_1),
  BlockOverrideDomain: Schema.optionalKey(
    Schema.String.annotate({ description: "BlockOverrideDomain" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
  BlockOverrideDnsType: Schema.optionalKey(
    Schema.Literal("CNAME").annotate({ description: "BlockOverrideDnsType" }),
  ),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Number.annotate({ description: "BlockOverrideTtl" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  Qtype: Schema.optionalKey(
    Schema.String.annotate({ description: "Qtype" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16),
    ),
  ),
  ConfidenceThreshold: Schema.optionalKey(ResourceInputAlternatives_2),
  DnsThreatProtection: Schema.optionalKey(ResourceInputAlternatives_3),
  FirewallDomainRedirectionAction: Schema.optionalKey(
    ResourceInputAlternatives_4,
  ),
  FirewallRuleType: Schema.optionalKey(FirewallRuleType),
  Status: Schema.optionalKey(ResourceInputAlternatives_5),
}).annotate({
  description:
    "Firewall Rule associating the Rule Group to a Domain List or advanced rule type",
  identifier: "FirewallRule",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "Tags" })
  .check(Schema.isUnique());

const FirewallRule_1 = Schema.Struct({
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.annotate({ description: "ResourceId" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  FirewallThreatProtectionId: Schema.optionalKey(
    Schema.String.annotate({ description: "ResourceId" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  Priority: Schema.Number.annotate({ description: "Rule Priority" }).check(
    Schema.isInt(),
  ),
  Action: ResourceInputAlternatives,
  BlockResponse: Schema.optionalKey(ResourceInputAlternatives_1),
  BlockOverrideDomain: Schema.optionalKey(
    Schema.String.annotate({ description: "BlockOverrideDomain" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
  BlockOverrideDnsType: Schema.optionalKey(
    Schema.Literal("CNAME").annotate({ description: "BlockOverrideDnsType" }),
  ),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Number.annotate({ description: "BlockOverrideTtl" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  Qtype: Schema.optionalKey(
    Schema.String.annotate({ description: "Qtype" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16),
    ),
  ),
  ConfidenceThreshold: Schema.optionalKey(ResourceInputAlternatives_2),
  DnsThreatProtection: Schema.optionalKey(ResourceInputAlternatives_3),
  FirewallDomainRedirectionAction: Schema.optionalKey(
    ResourceInputAlternatives_4,
  ),
  FirewallRuleType: Schema.optionalKey(FirewallRuleType),
  Status: Schema.optionalKey(ResourceInputAlternatives_5),
}).annotate({
  description:
    "Firewall Rule associating the Rule Group to a Domain List or advanced rule type",
  identifier: "FirewallRule_1",
});

export type AWSFirewallRuleGroupProps =
  typeof AWSFirewallRuleGroupPropsSchema.Type;

export const AWSFirewallRuleGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "firewallrulegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFirewallRuleGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "FirewallRuleGroupName" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_1,
      ),
    ),
    FirewallRules: Schema.optionalKey(
      Schema.Array(FirewallRule)
        .annotate({ description: "FirewallRules" })
        .check(Schema.isUnique()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSFirewallRuleGroupResourceSchema,
);

export type AWSFirewallRuleGroupOutputs =
  typeof AWSFirewallRuleGroupOutputsSchema.Type;

export const AWSFirewallRuleGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "ResourceId" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(600),
    ),
  ),
  RuleCount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Count" }).check(Schema.isInt()),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "COMPLETE",
      "DELETING",
      "UPDATING",
      "INACTIVE_OWNER_ACCOUNT_CLOSED",
    ]).annotate({
      description:
        "ResolverFirewallRuleGroupAssociation, possible values are COMPLETE, DELETING, UPDATING, and INACTIVE_OWNER_ACCOUNT_CLOSED.",
    }),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({ description: "FirewallRuleGroupStatus" }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({ description: "AccountId" }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(32),
    ),
  ),
  ShareStatus: Schema.optionalKey(
    Schema.Literals(["NOT_SHARED", "SHARED_WITH_ME", "SHARED_BY_ME"]).annotate({
      description:
        "ShareStatus, possible values are NOT_SHARED, SHARED_WITH_ME, SHARED_BY_ME.",
    }),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the creator request.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Rfc3339TimeString" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(40),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Rfc3339TimeString" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(40),
    ),
  ),
});

export type AWSFirewallRuleGroupRequest =
  typeof AWSFirewallRuleGroupRequestSchema.Type;

export const AWSFirewallRuleGroupRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "FirewallRuleGroupName" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  FirewallRules: Schema.optionalKey(
    Schema.Array(FirewallRule_1)
      .annotate({ description: "FirewallRules" })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSFirewallRuleGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFirewallRuleGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("firewallrulegroup"),
});

/**
 * The AWSFirewallRuleGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFirewallRuleGroupResource<
  Props = AWSFirewallRuleGroupProps,
> extends ResourceDeclaration<
  typeof AWSFirewallRuleGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFirewallRuleGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFirewallRuleGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The RuleCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleCount() {
    return this.readOutput(
      "RuleCount",
      Schema.requiredKey(AWSFirewallRuleGroupOutputsSchema.fields.RuleCount),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSFirewallRuleGroupOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(
        AWSFirewallRuleGroupOutputsSchema.fields.StatusMessage,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSFirewallRuleGroupOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The ShareStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ShareStatus() {
    return this.readOutput(
      "ShareStatus",
      Schema.requiredKey(AWSFirewallRuleGroupOutputsSchema.fields.ShareStatus),
    );
  }
  /**
   * The CreatorRequestId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatorRequestId() {
    return this.readOutput(
      "CreatorRequestId",
      Schema.requiredKey(
        AWSFirewallRuleGroupOutputsSchema.fields.CreatorRequestId,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSFirewallRuleGroupOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The ModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModificationTime() {
    return this.readOutput(
      "ModificationTime",
      Schema.requiredKey(
        AWSFirewallRuleGroupOutputsSchema.fields.ModificationTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFirewallRuleGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFirewallRuleGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFirewallRuleGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFirewallRuleGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFirewallRuleGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFirewallRuleGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFirewallRuleGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFirewallRuleGroupResource(fields);
}

/**
 * The AWSFirewallRuleGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFirewallRuleGroup = Effect.fn("AWSFirewallRuleGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFirewallRuleGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFirewallRuleGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFirewallRuleGroupResourceTypeSchema,
      {
        propsSchema: AWSFirewallRuleGroupPropsSchema,
        requestSchema: AWSFirewallRuleGroupRequestSchema,
        outputsSchema: AWSFirewallRuleGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFirewallRuleGroupResource =
      createAWSFirewallRuleGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
