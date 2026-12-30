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
  new globalThis.RegExp("^(?!aws:).*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(([+-]\\d\\d:\\d\\d)|Z)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    "u",
  ),
);

const ResourceTag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name for the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "ResourceTag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  RuleVersion: Schema.Literal("CostCategoryExpression.v1"),
  Rules: Schema.String.annotate({
    description:
      "JSON array format of Expression in Billing and Cost Management API",
  }),
  SplitChargeRules: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Json array format of CostCategorySplitChargeRule in Billing and Cost Management API",
    }),
  ),
  DefaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "The default value for the cost category",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(ResourceTag)
      .annotate({ description: "Tags to assign to the cost category." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const ZonedDateTime = Schema.String.annotate({
  description: "ISO 8601 date time with offset format",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(25),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(([+-]\\d\\d:\\d\\d)|Z)$",
    identifier: "ZonedDateTime",
  }),
);

export type AWSCostCategoryProps = typeof AWSCostCategoryPropsSchema.Type;

export const AWSCostCategoryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ce",
    resource: "costcategory",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSCostCategoryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCostCategoryResourceSchema,
);

export type AWSCostCategoryOutputs = typeof AWSCostCategoryOutputsSchema.Type;

export const AWSCostCategoryOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Cost category ARN" }).check(
      resourcePattern_3,
    ),
  ),
  EffectiveStart: Schema.optionalKey(ZonedDateTime),
});

export type AWSCostCategoryRequest = typeof AWSCostCategoryRequestSchema.Type;

export const AWSCostCategoryRequestSchema = ResourceInputProperties;

/**
 * The AWSCostCategoryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCostCategoryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ce"),
  resource: Schema.tag("costcategory"),
});

/**
 * The AWSCostCategoryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCostCategoryResource<
  Props = AWSCostCategoryProps,
> extends ResourceDeclaration<
  typeof AWSCostCategoryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCostCategoryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The EffectiveStart getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EffectiveStart() {
    return this.readOutput(
      "EffectiveStart",
      Schema.requiredKey(AWSCostCategoryOutputsSchema.fields.EffectiveStart),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCostCategoryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCostCategoryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCostCategoryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCostCategoryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCostCategoryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCostCategoryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCostCategoryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCostCategoryResource(fields);
}

/**
 * The AWSCostCategory function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCostCategory = Effect.fn("AWSCostCategory")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCostCategoryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCostCategoryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCostCategoryResourceTypeSchema,
    {
      propsSchema: AWSCostCategoryPropsSchema,
      requestSchema: AWSCostCategoryRequestSchema,
      outputsSchema: AWSCostCategoryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCostCategoryResource = createAWSCostCategoryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
