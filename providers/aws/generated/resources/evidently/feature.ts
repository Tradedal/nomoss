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
  new globalThis.RegExp("[-a-zA-Z0-9._]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "([-a-zA-Z0-9._]*)|(arn:[^:]*:[^:]*:[^:]*:[^:]*:project\\/[-a-zA-Z0-9._]*)",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[^:]*:[^:]*:[^:]*:[^:]*:project\\/[-a-zA-Z0-9._]*\\/feature\\/[-a-zA-Z0-9._]*",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "ALL_RULES",
  "DEFAULT_VARIATION",
]);

const VariationObject = Schema.Union(
  [
    Schema.Struct({
      VariationName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(127),
        resourcePattern_1,
      ),
      BooleanValue: Schema.optionalKey(Schema.Boolean),
      StringValue: Schema.String.check(Schema.isMaxCodePoints(512)),
      LongValue: Schema.optionalKey(Schema.Finite),
      DoubleValue: Schema.optionalKey(Schema.Finite),
    }),
    Schema.Struct({
      VariationName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(127),
        resourcePattern_1,
      ),
      BooleanValue: Schema.Boolean,
      StringValue: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(512)),
      ),
      LongValue: Schema.optionalKey(Schema.Finite),
      DoubleValue: Schema.optionalKey(Schema.Finite),
    }),
    Schema.Struct({
      VariationName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(127),
        resourcePattern_1,
      ),
      BooleanValue: Schema.optionalKey(Schema.Boolean),
      StringValue: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(512)),
      ),
      LongValue: Schema.Finite,
      DoubleValue: Schema.optionalKey(Schema.Finite),
    }),
    Schema.Struct({
      VariationName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(127),
        resourcePattern_1,
      ),
      BooleanValue: Schema.optionalKey(Schema.Boolean),
      StringValue: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(512)),
      ),
      LongValue: Schema.optionalKey(Schema.Finite),
      DoubleValue: Schema.Finite,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "VariationObject" });

const ResourceInputItems = Schema.Array(VariationObject).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5),
  Schema.isUnique(),
);

const EntityOverride = Schema.Struct({
  EntityId: Schema.optionalKey(Schema.String),
  Variation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "EntityOverride" });

const ResourceInputItems_1 = Schema.Array(EntityOverride).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(2500),
  Schema.isUnique(),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

export type AWSFeatureProps = typeof AWSFeaturePropsSchema.Type;

export const AWSFeatureResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "evidently",
  resource: "feature",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Project"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFeaturePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Project: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("evidently"),
            resource: Schema.Literal("project"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_3),
    ]),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(160)),
    ),
    EvaluationStrategy: Schema.optionalKey(ResourceInputAlternatives),
    Variations: ResourceInputItems,
    DefaultVariation: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(127),
        resourcePattern_1,
      ),
    ),
    EntityOverrides: Schema.optionalKey(ResourceInputItems_1),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSFeatureResourceSchema,
);

export type AWSFeatureOutputs = typeof AWSFeatureOutputsSchema.Type;

export const AWSFeatureOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
});

export type AWSFeatureRequest = typeof AWSFeatureRequestSchema.Type;

export const AWSFeatureRequestSchema = Schema.Struct({
  Project: Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(160)),
  ),
  EvaluationStrategy: Schema.optionalKey(ResourceInputAlternatives),
  Variations: ResourceInputItems,
  DefaultVariation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
  EntityOverrides: Schema.optionalKey(ResourceInputItems_1),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSFeatureResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFeatureResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("evidently"),
  resource: Schema.tag("feature"),
});

/**
 * The AWSFeatureResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFeatureResource<
  Props = AWSFeatureProps,
> extends ResourceDeclaration<typeof AWSFeatureResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFeatureOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFeatureOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFeatureOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFeatureDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFeatureDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFeatureResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFeatureResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFeatureResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFeatureResource(fields);
}

/**
 * The AWSFeature function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFeature = Effect.fn("AWSFeature")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFeatureProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFeaturePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFeatureResourceTypeSchema,
    {
      propsSchema: AWSFeaturePropsSchema,
      requestSchema: AWSFeatureRequestSchema,
      outputsSchema: AWSFeatureOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFeatureResource = createAWSFeatureDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
