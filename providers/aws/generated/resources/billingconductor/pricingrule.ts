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
  new globalThis.RegExp("[a-zA-Z0-9_\\+=\\.\\-@]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\.\\-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\S+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-cn)?:billingconductor::[0-9]{12}:pricingrule\\/[a-zA-Z0-9]{10}",
    "u",
  ),
);

const FreeTier = Schema.Struct({ Activated: Schema.Boolean }).annotate({
  description: "The possible customizable free tier configurations.",
  identifier: "FreeTier",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Pricing rule name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Pricing rule description" }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  Scope: Schema.Literals([
    "GLOBAL",
    "SERVICE",
    "BILLING_ENTITY",
    "SKU",
  ]).annotate({
    description: "A term used to categorize the granularity of a Pricing Rule.",
  }),
  Type: Schema.Literals(["MARKUP", "DISCOUNT", "TIERING"]).annotate({
    description:
      "One of MARKUP, DISCOUNT or TIERING that describes the behaviour of the pricing rule.",
  }),
  ModifierPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Pricing rule modifier percentage",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  Service: Schema.optionalKey(
    Schema.String.annotate({
      description: "The service which a pricing rule is applied on",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  BillingEntity: Schema.optionalKey(
    Schema.Literals(["AWS", "AWS Marketplace", "AISPL"]).annotate({
      description:
        "The seller of services provided by AWS, their affiliates, or third-party providers selling services via AWS Marketplaces. Supported billing entities are AWS, AWS Marketplace, and AISPL.",
    }),
  ),
  Tiering: Schema.optionalKey(
    Schema.Struct({ FreeTier: Schema.optionalKey(FreeTier) }).annotate({
      description: "The set of tiering configurations for the pricing rule.",
    }),
  ),
  UsageType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The UsageType which a SKU pricing rule is modifying",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Operation: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Operation which a SKU pricing rule is modifying",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSPricingRuleProps = typeof AWSPricingRulePropsSchema.Type;

export const AWSPricingRuleResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "billingconductor",
    resource: "pricingrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Scope"],
        ["Service"],
        ["BillingEntity"],
        ["UsageType"],
        ["Operation"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSPricingRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPricingRuleResourceSchema,
);

export type AWSPricingRuleOutputs = typeof AWSPricingRuleOutputsSchema.Type;

export const AWSPricingRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Pricing rule ARN" }).check(
      resourcePattern_4,
    ),
  ),
  AssociatedPricingPlanCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of pricing plans associated with pricing rule",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Creation timestamp in UNIX epoch time format",
    }).check(Schema.isInt()),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Latest modified timestamp in UNIX epoch time format",
    }).check(Schema.isInt()),
  ),
});

export type AWSPricingRuleRequest = typeof AWSPricingRuleRequestSchema.Type;

export const AWSPricingRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSPricingRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPricingRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("billingconductor"),
  resource: Schema.tag("pricingrule"),
});

/**
 * The AWSPricingRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPricingRuleResource<
  Props = AWSPricingRuleProps,
> extends ResourceDeclaration<
  typeof AWSPricingRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPricingRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AssociatedPricingPlanCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedPricingPlanCount() {
    return this.readOutput(
      "AssociatedPricingPlanCount",
      Schema.requiredKey(
        AWSPricingRuleOutputsSchema.fields.AssociatedPricingPlanCount,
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
      Schema.requiredKey(AWSPricingRuleOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSPricingRuleOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPricingRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPricingRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPricingRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPricingRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPricingRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPricingRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPricingRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPricingRuleResource(fields);
}

/**
 * The AWSPricingRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPricingRule = Effect.fn("AWSPricingRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPricingRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPricingRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPricingRuleResourceTypeSchema,
    {
      propsSchema: AWSPricingRulePropsSchema,
      requestSchema: AWSPricingRuleRequestSchema,
      outputsSchema: AWSPricingRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPricingRuleResource = createAWSPricingRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
