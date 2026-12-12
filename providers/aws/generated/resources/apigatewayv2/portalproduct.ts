// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSPortalProductResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("portalproduct"),
});

/**
 * The AWSPortalProductResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSPortalProductResource<
  Props = AWSPortalProductProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "portalproduct";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "apigatewayv2",
        resource: "portalproduct",
      },
    });
  }
  /**
   * The PortalProductArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PortalProductArn(): Required<AWSPortalProductOutputs>["PortalProductArn"] {
    const value: Required<AWSPortalProductOutputs>["PortalProductArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PortalProductArn",
        Schema.requiredKey(
          AWSPortalProductOutputsSchema.fields.PortalProductArn,
        ),
      );
    return value;
  }
  /**
   * The PortalProductId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PortalProductId(): Required<AWSPortalProductOutputs>["PortalProductId"] {
    const value: Required<AWSPortalProductOutputs>["PortalProductId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PortalProductId",
        Schema.requiredKey(
          AWSPortalProductOutputsSchema.fields.PortalProductId,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSPortalProductOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSPortalProductOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSPortalProductDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSPortalProductDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortalProductResource<Props> {
  const resource: AWSPortalProductResource<Props> =
    new AWSPortalProductResource<Props>(key, props, binding);
  return resource;
}

export const AWSPortalProduct = Effect.fn("AWSPortalProduct")(
  function* (input: { logicalId: string; props: AWSPortalProductProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSPortalProductPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSPortalProductResourceTypeSchema, {
      propsSchema: AWSPortalProductPropsSchema,
      requestSchema: AWSPortalProductRequestSchema,
      outputsSchema: AWSPortalProductOutputsSchema,
      props,
    });
    const resource: AWSPortalProductResource =
      createAWSPortalProductDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
