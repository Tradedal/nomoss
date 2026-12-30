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
  new globalThis.RegExp(
    "arn:aws(-cn)?:billingconductor::[0-9]{12}:pricingrule\\/[a-zA-Z0-9]{10}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\+=\\.\\-@]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-cn)?:billingconductor::(aws|[0-9]{12}):pricingplan\\/(BasicPricingPlan|Passthrough|[a-zA-Z0-9]{10})",
    "u",
  ),
);

const PricingRuleArn = Schema.String.annotate({
  description: "Pricing Rule ARN",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:aws(-cn)?:billingconductor::[0-9]{12}:pricingrule\\/[a-zA-Z0-9]{10}",
    identifier: "PricingRuleArn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  PricingRuleArns: Schema.optionalKey(Schema.Array(PricingRuleArn)),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSPricingPlanProps = typeof AWSPricingPlanPropsSchema.Type;

export const AWSPricingPlanResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "billingconductor",
    resource: "pricingplan",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSPricingPlanPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPricingPlanResourceSchema,
);

export type AWSPricingPlanOutputs = typeof AWSPricingPlanOutputsSchema.Type;

export const AWSPricingPlanOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Pricing Plan ARN" }).check(
      resourcePattern_3,
    ),
  ),
  Size: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number of associated pricing rules",
    }).check(Schema.isInt()),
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

export type AWSPricingPlanRequest = typeof AWSPricingPlanRequestSchema.Type;

export const AWSPricingPlanRequestSchema = ResourceInputProperties;

/**
 * The AWSPricingPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPricingPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("billingconductor"),
  resource: Schema.tag("pricingplan"),
});

/**
 * The AWSPricingPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPricingPlanResource<
  Props = AWSPricingPlanProps,
> extends ResourceDeclaration<
  typeof AWSPricingPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPricingPlanOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Size getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Size() {
    return this.readOutput(
      "Size",
      Schema.requiredKey(AWSPricingPlanOutputsSchema.fields.Size),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSPricingPlanOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSPricingPlanOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPricingPlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPricingPlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPricingPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPricingPlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPricingPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPricingPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPricingPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPricingPlanResource(fields);
}

/**
 * The AWSPricingPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPricingPlan = Effect.fn("AWSPricingPlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPricingPlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPricingPlanPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPricingPlanResourceTypeSchema,
    {
      propsSchema: AWSPricingPlanPropsSchema,
      requestSchema: AWSPricingPlanRequestSchema,
      outputsSchema: AWSPricingPlanOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPricingPlanResource = createAWSPricingPlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
