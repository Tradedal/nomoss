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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^rtb-gw-[a-z0-9-]{1,25}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^link-[a-z0-9-]{1,25}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9._~-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9._~*-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^\\/[A-Za-z0-9._~/-]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^rule-[a-z0-9-]{1,25}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+\\/link\\/[a-zA-Z0-9-]+\\/routing-rule\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const GatewayId = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^rtb-gw-[a-z0-9-]{1,25}$",
    identifier: "GatewayId",
  }),
);

const LinkId = Schema.String.check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^link-[a-z0-9-]{1,25}$",
    identifier: "LinkId",
  }),
);

const RulePriority = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(1000).annotate({
    expected: "a value less than or equal to 1000",
    identifier: "RulePriority",
  }),
);

const QueryStringKeyValuePair = Schema.Struct({
  Key: Schema.String.annotate({
    description: "Query string key — RFC 3986 unreserved characters.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description: "Query string value — RFC 3986 unreserved characters.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
}).annotate({ identifier: "QueryStringKeyValuePair" });

const RuleCondition = Schema.Struct({
  HostHeader: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Exact host match — RFC 3986 unreserved characters. Mutually exclusive with HostHeaderWildcard.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  HostHeaderWildcard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Wildcard host pattern (e.g., *.example.com) — RFC 3986 unreserved characters plus *. Mutually exclusive with HostHeader.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(255),
      resourcePattern_4,
    ),
  ),
  PathPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Path prefix matching — strict starts-with, must start with /. Mutually exclusive with PathExact.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  PathExact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Exact path match — must start with /. Mutually exclusive with PathPrefix.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  QueryStringEquals: Schema.optionalKey(QueryStringKeyValuePair),
  QueryStringExists: Schema.optionalKey(
    Schema.String.annotate({
      description: "Query string key presence check (any value accepted).",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
})
  .check(
    Schema.makeFilter(
      (input: object) =>
        !Object.hasOwn(input, "HostHeader") ||
        !Object.hasOwn(input, "HostHeaderWildcard"),
    ),
    Schema.makeFilter(
      (input: object) =>
        !Object.hasOwn(input, "PathPrefix") ||
        !Object.hasOwn(input, "PathExact"),
    ),
    Schema.makeFilter(
      (input: object) =>
        !Object.hasOwn(input, "QueryStringEquals") ||
        !Object.hasOwn(input, "QueryStringExists"),
    ),
  )
  .annotate({
    description:
      "Conditions for a routing rule. All non-null fields must match (AND logic). At least one field must be set. HostHeader and HostHeaderWildcard are mutually exclusive. PathPrefix and PathExact are mutually exclusive.",
    identifier: "RuleCondition",
  });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({ description: "Tags to assign to the LinkRoutingRule." })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  GatewayId: GatewayId,
  LinkId: LinkId,
  Priority: RulePriority,
  Conditions: RuleCondition,
  Tags: Schema.optionalKey(Tags),
});

const RuleId = Schema.String.check(
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^rule-[a-z0-9-]{1,25}$",
    identifier: "RuleId",
  }),
);

const Arn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+\\/link\\/[a-zA-Z0-9-]+\\/routing-rule\\/[a-zA-Z0-9-]+$",
    identifier: "Arn",
  }),
);

const RuleStatus = Schema.Literals([
  "CREATION_IN_PROGRESS",
  "ACTIVE",
  "UPDATE_IN_PROGRESS",
  "DELETION_IN_PROGRESS",
  "DELETED",
  "FAILED",
]).annotate({ identifier: "RuleStatus" });

const CreatedTimestamp = Schema.String.annotate({
  identifier: "CreatedTimestamp",
});

const UpdatedTimestamp = Schema.String.annotate({
  identifier: "UpdatedTimestamp",
});

export type AWSLinkRoutingRuleProps = typeof AWSLinkRoutingRulePropsSchema.Type;

export const AWSLinkRoutingRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rtbfabric",
    resource: "linkroutingrule",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSLinkRoutingRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLinkRoutingRuleResourceSchema,
);

export type AWSLinkRoutingRuleOutputs =
  typeof AWSLinkRoutingRuleOutputsSchema.Type;

export const AWSLinkRoutingRuleOutputsSchema = Schema.Struct({
  RuleId: Schema.optionalKey(RuleId),
  Arn: Schema.optionalKey(Arn),
  Status: Schema.optionalKey(RuleStatus),
  CreatedTimestamp: Schema.optionalKey(CreatedTimestamp),
  UpdatedTimestamp: Schema.optionalKey(UpdatedTimestamp),
});

export type AWSLinkRoutingRuleRequest =
  typeof AWSLinkRoutingRuleRequestSchema.Type;

export const AWSLinkRoutingRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSLinkRoutingRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLinkRoutingRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rtbfabric"),
  resource: Schema.tag("linkroutingrule"),
});

/**
 * The AWSLinkRoutingRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLinkRoutingRuleResource<
  Props = AWSLinkRoutingRuleProps,
> extends ResourceDeclaration<
  typeof AWSLinkRoutingRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleId() {
    return this.readOutput(
      "RuleId",
      Schema.requiredKey(AWSLinkRoutingRuleOutputsSchema.fields.RuleId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLinkRoutingRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSLinkRoutingRuleOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(
        AWSLinkRoutingRuleOutputsSchema.fields.CreatedTimestamp,
      ),
    );
  }
  /**
   * The UpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedTimestamp() {
    return this.readOutput(
      "UpdatedTimestamp",
      Schema.requiredKey(
        AWSLinkRoutingRuleOutputsSchema.fields.UpdatedTimestamp,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLinkRoutingRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLinkRoutingRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLinkRoutingRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLinkRoutingRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLinkRoutingRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLinkRoutingRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLinkRoutingRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLinkRoutingRuleResource(fields);
}

/**
 * The AWSLinkRoutingRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLinkRoutingRule = Effect.fn("AWSLinkRoutingRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLinkRoutingRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLinkRoutingRulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLinkRoutingRuleResourceTypeSchema,
      {
        propsSchema: AWSLinkRoutingRulePropsSchema,
        requestSchema: AWSLinkRoutingRuleRequestSchema,
        outputsSchema: AWSLinkRoutingRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLinkRoutingRuleResource =
      createAWSLinkRoutingRuleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
