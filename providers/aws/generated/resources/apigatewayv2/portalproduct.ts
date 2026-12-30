// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const Tags = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

const Tags_1 = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags_1",
  }),
);

export type AWSPortalProductProps = typeof AWSPortalProductPropsSchema.Type;

export const AWSPortalProductResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigatewayv2",
    resource: "portalproduct",
    operation: "create",
    stateSecretOutputKeys: [],
    stableOutputsOnUpdate: ["PortalProductId", "PortalProductArn"],
    primaryIdentifier: ["/properties/PortalProductId"],
  });

export const AWSPortalProductPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1024)),
    ),
    DisplayName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSPortalProductResourceSchema,
);

export type AWSPortalProductOutputs = typeof AWSPortalProductOutputsSchema.Type;

export const AWSPortalProductOutputsSchema = Schema.Struct({
  PortalProductArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  PortalProductId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(30),
      resourcePattern_1,
    ),
  ),
});

export type AWSPortalProductRequest = typeof AWSPortalProductRequestSchema.Type;

export const AWSPortalProductRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSPortalProductResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortalProductResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("portalproduct"),
});

/**
 * The AWSPortalProductResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortalProductResource<
  Props = AWSPortalProductProps,
> extends ResourceDeclaration<
  typeof AWSPortalProductResourceTypeSchema.Type,
  Props
> {
  /**
   * The PortalProductArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalProductArn() {
    return this.readOutput(
      "PortalProductArn",
      Schema.requiredKey(AWSPortalProductOutputsSchema.fields.PortalProductArn),
    );
  }
  /**
   * The PortalProductId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalProductId() {
    return this.readOutput(
      "PortalProductId",
      Schema.requiredKey(AWSPortalProductOutputsSchema.fields.PortalProductId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPortalProductOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPortalProductOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPortalProductDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortalProductDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPortalProductResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortalProductResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortalProductResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortalProductResource(fields);
}

/**
 * The AWSPortalProduct function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortalProduct = Effect.fn("AWSPortalProduct")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPortalProductProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPortalProductPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPortalProductResourceTypeSchema,
      {
        propsSchema: AWSPortalProductPropsSchema,
        requestSchema: AWSPortalProductRequestSchema,
        outputsSchema: AWSPortalProductOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPortalProductResource =
      createAWSPortalProductDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
