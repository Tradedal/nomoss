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
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9-_' ']+)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("\\*?[-a-zA-Z0-9.]+", "u"),
);

const ResourceName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp (?!^[0-9]+$)([a-zA-Z0-9-_' ']+)",
    identifier: "ResourceName",
  }),
);

const ResourceDescription = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "ResourceDescription",
  }),
);

const FirewallRuleAction = Schema.Literals([
  "ALLOW",
  "ALERT",
  "BLOCK",
]).annotate({ identifier: "FirewallRuleAction" });

const FirewallBlockResponse = Schema.Literals([
  "NODATA",
  "NXDOMAIN",
  "OVERRIDE",
]).annotate({ identifier: "FirewallBlockResponse" });

const BlockOverrideDnsQueryType = Schema.Literal("CNAME").annotate({
  identifier: "BlockOverrideDnsQueryType",
});

const Domain = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp \\*?[-a-zA-Z0-9.]+",
    identifier: "Domain",
  }),
);

const ConfidenceThreshold = Schema.Literals(["LOW", "MEDIUM", "HIGH"]).annotate(
  { identifier: "ConfidenceThreshold" },
);

const DnsAdvancedProtection = Schema.Literals([
  "DGA",
  "DNS_TUNNELING",
  "DICTIONARY_DGA",
]).annotate({ identifier: "DnsAdvancedProtection" });

const ResourceInputProperties = Schema.Struct({
  Name: ResourceName,
  Description: Schema.optionalKey(ResourceDescription),
  Action: FirewallRuleAction,
  BlockResponse: Schema.optionalKey(FirewallBlockResponse),
  BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsQueryType),
  BlockOverrideDomain: Schema.optionalKey(Domain),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
  DnsAdvancedProtection: Schema.optionalKey(DnsAdvancedProtection),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Priority: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  DnsViewId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  QType: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(16))),
  ClientToken: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
});

const CRResourceStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "UPDATING",
  "DELETING",
]).annotate({ identifier: "CRResourceStatus" });

export type AWSFirewallRuleProps = typeof AWSFirewallRulePropsSchema.Type;

export const AWSFirewallRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53globalresolver",
    resource: "firewallrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DnsViewId"],
        ["ClientToken"],
        ["FirewallDomainListId"],
        ["QType"],
      ],
    },
    primaryIdentifier: ["/properties/FirewallRuleId"],
  });

export const AWSFirewallRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFirewallRuleResourceSchema,
);

export type AWSFirewallRuleOutputs = typeof AWSFirewallRuleOutputsSchema.Type;

export const AWSFirewallRuleOutputsSchema = Schema.Struct({
  FirewallRuleId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(CRResourceStatus),
  QueryType: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(16)),
  ),
});

export type AWSFirewallRuleRequest = typeof AWSFirewallRuleRequestSchema.Type;

export const AWSFirewallRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSFirewallRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFirewallRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53globalresolver"),
  resource: Schema.tag("firewallrule"),
});

/**
 * The AWSFirewallRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFirewallRuleResource<
  Props = AWSFirewallRuleProps,
> extends ResourceDeclaration<
  typeof AWSFirewallRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The FirewallRuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FirewallRuleId() {
    return this.readOutput(
      "FirewallRuleId",
      Schema.requiredKey(AWSFirewallRuleOutputsSchema.fields.FirewallRuleId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSFirewallRuleOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSFirewallRuleOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSFirewallRuleOutputsSchema.fields.Status),
    );
  }
  /**
   * The QueryType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueryType() {
    return this.readOutput(
      "QueryType",
      Schema.requiredKey(AWSFirewallRuleOutputsSchema.fields.QueryType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFirewallRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFirewallRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFirewallRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFirewallRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFirewallRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFirewallRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFirewallRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFirewallRuleResource(fields);
}

/**
 * The AWSFirewallRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFirewallRule = Effect.fn("AWSFirewallRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFirewallRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFirewallRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFirewallRuleResourceTypeSchema,
    {
      propsSchema: AWSFirewallRulePropsSchema,
      requestSchema: AWSFirewallRuleRequestSchema,
      outputsSchema: AWSFirewallRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFirewallRuleResource = createAWSFirewallRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
