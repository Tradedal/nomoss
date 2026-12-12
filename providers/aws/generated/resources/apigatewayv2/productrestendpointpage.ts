// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const None = Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
  identifier: "None",
});

const DisplayContentOverrides = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32768)),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  operationName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "DisplayContentOverrides" });

const EndpointDisplayContent = Schema.Struct({
  none: Schema.optionalKey(None),
  overrides: Schema.optionalKey(DisplayContentOverrides),
}).annotate({ identifier: "EndpointDisplayContent" });

const IdentifierParts = Schema.Struct({
  method: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
  ),
  path: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  restApiId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  stage: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({ identifier: "IdentifierParts" });

const RestEndpointIdentifier = Schema.Struct({
  identifierParts: Schema.optionalKey(IdentifierParts),
}).annotate({ identifier: "RestEndpointIdentifier" });

const TryItState = Schema.String.annotate({ identifier: "TryItState" });

const None_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "None_1" });

const EndpointDisplayContent_1 = Schema.Struct({
  none: Schema.optionalKey(None_1),
  overrides: Schema.optionalKey(DisplayContentOverrides),
}).annotate({ identifier: "EndpointDisplayContent_1" });

export type AWSProductRestEndpointPageProps =
  typeof AWSProductRestEndpointPagePropsSchema.Type;

export const AWSProductRestEndpointPageResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigatewayv2",
    resource: "productrestendpointpage",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortalProductId"], ["RestEndpointIdentifier"]],
    },
    stableOutputsOnUpdate: [
      "ProductRestEndpointPageId",
      "ProductRestEndpointPageArn",
    ],
    primaryIdentifier: ["/properties/ProductRestEndpointPageId"],
  });

export const AWSProductRestEndpointPagePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DisplayContent: Schema.optionalKey(EndpointDisplayContent),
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
    RestEndpointIdentifier: RestEndpointIdentifier,
    TryItState: Schema.optionalKey(TryItState),
  }),
  AWSProductRestEndpointPageResourceSchema,
);

export type AWSProductRestEndpointPageOutputs =
  typeof AWSProductRestEndpointPageOutputsSchema.Type;

export const AWSProductRestEndpointPageOutputsSchema = Schema.Struct({
  ProductRestEndpointPageArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  ProductRestEndpointPageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(30),
      resourcePattern_1,
    ),
  ),
  PortalProductId: Schema.String,
});

export type AWSProductRestEndpointPageRequest =
  typeof AWSProductRestEndpointPageRequestSchema.Type;

export const AWSProductRestEndpointPageRequestSchema = Schema.Struct({
  DisplayContent: Schema.optionalKey(EndpointDisplayContent_1),
  PortalProductId: Schema.String,
  RestEndpointIdentifier: RestEndpointIdentifier,
  TryItState: Schema.optionalKey(TryItState),
});

export const AWSProductRestEndpointPageResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("productrestendpointpage"),
});

/**
 * The AWSProductRestEndpointPageResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSProductRestEndpointPageResource<
  Props = AWSProductRestEndpointPageProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "productrestendpointpage";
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
        resource: "productrestendpointpage",
      },
    });
  }
  /**
   * The ProductRestEndpointPageArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ProductRestEndpointPageArn(): Required<AWSProductRestEndpointPageOutputs>["ProductRestEndpointPageArn"] {
    const value: Required<AWSProductRestEndpointPageOutputs>["ProductRestEndpointPageArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProductRestEndpointPageArn",
        Schema.requiredKey(
          AWSProductRestEndpointPageOutputsSchema.fields
            .ProductRestEndpointPageArn,
        ),
      );
    return value;
  }
  /**
   * The ProductRestEndpointPageId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ProductRestEndpointPageId(): Required<AWSProductRestEndpointPageOutputs>["ProductRestEndpointPageId"] {
    const value: Required<AWSProductRestEndpointPageOutputs>["ProductRestEndpointPageId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProductRestEndpointPageId",
        Schema.requiredKey(
          AWSProductRestEndpointPageOutputsSchema.fields
            .ProductRestEndpointPageId,
        ),
      );
    return value;
  }
  /**
   * The PortalProductId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PortalProductId(): Required<AWSProductRestEndpointPageOutputs>["PortalProductId"] {
    const value: Required<AWSProductRestEndpointPageOutputs>["PortalProductId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PortalProductId",
        AWSProductRestEndpointPageOutputsSchema.fields.PortalProductId,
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
  output<
    Name extends keyof typeof AWSProductRestEndpointPageOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSProductRestEndpointPageOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSProductRestEndpointPageDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSProductRestEndpointPageDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProductRestEndpointPageResource<Props> {
  const resource: AWSProductRestEndpointPageResource<Props> =
    new AWSProductRestEndpointPageResource<Props>(key, props, binding);
  return resource;
}

export const AWSProductRestEndpointPage = Effect.fn(
  "AWSProductRestEndpointPage",
)(function* (input: {
  logicalId: string;
  props: AWSProductRestEndpointPageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSProductRestEndpointPagePropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSProductRestEndpointPageResourceTypeSchema,
    {
      propsSchema: AWSProductRestEndpointPagePropsSchema,
      requestSchema: AWSProductRestEndpointPageRequestSchema,
      outputsSchema: AWSProductRestEndpointPageOutputsSchema,
      props,
    },
  );
  const resource: AWSProductRestEndpointPageResource =
    createAWSProductRestEndpointPageDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});
