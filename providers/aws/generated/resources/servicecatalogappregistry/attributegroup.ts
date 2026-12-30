// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("\\w+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-z0-9]{12}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/attribute-groups\\/[a-z0-9]+",
    "u",
  ),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "Tags",
  }),
);

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).check(
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "Tags_1",
  }),
);

export type AWSAttributeGroupProps = typeof AWSAttributeGroupPropsSchema.Type;

export const AWSAttributeGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalogappregistry",
    resource: "attributegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSAttributeGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the attribute group. ",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the attribute group. ",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    Attributes: Schema.Record(Schema.String, ResourceInputJsonSchema),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSAttributeGroupResourceSchema,
);

export type AWSAttributeGroupOutputs =
  typeof AWSAttributeGroupOutputsSchema.Type;

export const AWSAttributeGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
});

export type AWSAttributeGroupRequest =
  typeof AWSAttributeGroupRequestSchema.Type;

export const AWSAttributeGroupRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the attribute group. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the attribute group. ",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Attributes: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSAttributeGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAttributeGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalogappregistry"),
  resource: Schema.tag("attributegroup"),
});

/**
 * The AWSAttributeGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAttributeGroupResource<
  Props = AWSAttributeGroupProps,
> extends ResourceDeclaration<
  typeof AWSAttributeGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAttributeGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAttributeGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAttributeGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAttributeGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAttributeGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAttributeGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAttributeGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAttributeGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAttributeGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAttributeGroupResource(fields);
}

/**
 * The AWSAttributeGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAttributeGroup = Effect.fn("AWSAttributeGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAttributeGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAttributeGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAttributeGroupResourceTypeSchema,
      {
        propsSchema: AWSAttributeGroupPropsSchema,
        requestSchema: AWSAttributeGroupRequestSchema,
        outputsSchema: AWSAttributeGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAttributeGroupResource =
      createAWSAttributeGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
