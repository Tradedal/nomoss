// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSProductPageResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("productpage"),
});

/**
 * The AWSProductPageResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSProductPageResource<
  Props = AWSProductPageProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "productpage";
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
        resource: "productpage",
      },
    });
  }
  /**
   * The ProductPageArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ProductPageArn(): Required<AWSProductPageOutputs>["ProductPageArn"] {
    const value: Required<AWSProductPageOutputs>["ProductPageArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProductPageArn",
        Schema.requiredKey(AWSProductPageOutputsSchema.fields.ProductPageArn),
      );
    return value;
  }
  /**
   * The ProductPageId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ProductPageId(): Required<AWSProductPageOutputs>["ProductPageId"] {
    const value: Required<AWSProductPageOutputs>["ProductPageId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProductPageId",
        Schema.requiredKey(AWSProductPageOutputsSchema.fields.ProductPageId),
      );
    return value;
  }
  /**
   * The PortalProductId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PortalProductId(): Required<AWSProductPageOutputs>["PortalProductId"] {
    const value: Required<AWSProductPageOutputs>["PortalProductId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PortalProductId",
        AWSProductPageOutputsSchema.fields.PortalProductId,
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
  output<Name extends keyof typeof AWSProductPageOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSProductPageOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSProductPageDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSProductPageDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProductPageResource<Props> {
  const resource: AWSProductPageResource<Props> =
    new AWSProductPageResource<Props>(key, props, binding);
  return resource;
}

export const AWSProductPage = Effect.fn("AWSProductPage")(function* (input: {
  logicalId: string;
  props: AWSProductPageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSProductPagePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSProductPageResourceTypeSchema, {
    propsSchema: AWSProductPagePropsSchema,
    requestSchema: AWSProductPageRequestSchema,
    outputsSchema: AWSProductPageOutputsSchema,
    props,
  });
  const resource: AWSProductPageResource = createAWSProductPageDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
