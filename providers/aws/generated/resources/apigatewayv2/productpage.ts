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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const DisplayContent = Schema.Struct({
  body: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32768),
  ),
  title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
}).annotate({ identifier: "DisplayContent" });

export type AWSProductPageProps = typeof AWSProductPagePropsSchema.Type;

export const AWSProductPageResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "apigatewayv2",
    resource: "productpage",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortalProductId"]],
    },
    stableOutputsOnUpdate: ["ProductPageId", "ProductPageArn"],
    primaryIdentifier: ["/properties/ProductPageId"],
  },
);

export const AWSProductPagePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DisplayContent: DisplayContent,
    PortalProductId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("portalproduct"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["PortalProductId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  }),
  AWSProductPageResourceSchema,
);

export type AWSProductPageOutputs = typeof AWSProductPageOutputsSchema.Type;

export const AWSProductPageOutputsSchema = Schema.Struct({
  ProductPageArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  ProductPageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(30),
      resourcePattern_1,
    ),
  ),
  PortalProductId: Schema.String,
});

export type AWSProductPageRequest = typeof AWSProductPageRequestSchema.Type;

export const AWSProductPageRequestSchema = Schema.Struct({
  DisplayContent: DisplayContent,
  PortalProductId: Schema.String,
});

/**
 * The AWSProductPageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProductPageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("productpage"),
});

/**
 * The AWSProductPageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProductPageResource<
  Props = AWSProductPageProps,
> extends ResourceDeclaration<
  typeof AWSProductPageResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProductPageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductPageArn() {
    return this.readOutput(
      "ProductPageArn",
      Schema.requiredKey(AWSProductPageOutputsSchema.fields.ProductPageArn),
    );
  }
  /**
   * The ProductPageId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductPageId() {
    return this.readOutput(
      "ProductPageId",
      Schema.requiredKey(AWSProductPageOutputsSchema.fields.ProductPageId),
    );
  }
  /**
   * The PortalProductId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalProductId() {
    return this.readOutput(
      "PortalProductId",
      AWSProductPageOutputsSchema.fields.PortalProductId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProductPageOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProductPageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProductPageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProductPageDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProductPageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProductPageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProductPageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProductPageResource(fields);
}

/**
 * The AWSProductPage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProductPage = Effect.fn("AWSProductPage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProductPageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProductPagePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProductPageResourceTypeSchema,
    {
      propsSchema: AWSProductPagePropsSchema,
      requestSchema: AWSProductPageRequestSchema,
      outputsSchema: AWSProductPageOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProductPageResource = createAWSProductPageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
