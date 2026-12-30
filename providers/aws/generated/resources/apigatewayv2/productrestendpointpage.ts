// Generated from the native AWS SDK schemas. Do not edit.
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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSProductRestEndpointPageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProductRestEndpointPageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("productrestendpointpage"),
});

/**
 * The AWSProductRestEndpointPageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProductRestEndpointPageResource<
  Props = AWSProductRestEndpointPageProps,
> extends ResourceDeclaration<
  typeof AWSProductRestEndpointPageResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProductRestEndpointPageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductRestEndpointPageArn() {
    return this.readOutput(
      "ProductRestEndpointPageArn",
      Schema.requiredKey(
        AWSProductRestEndpointPageOutputsSchema.fields
          .ProductRestEndpointPageArn,
      ),
    );
  }
  /**
   * The ProductRestEndpointPageId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductRestEndpointPageId() {
    return this.readOutput(
      "ProductRestEndpointPageId",
      Schema.requiredKey(
        AWSProductRestEndpointPageOutputsSchema.fields
          .ProductRestEndpointPageId,
      ),
    );
  }
  /**
   * The PortalProductId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalProductId() {
    return this.readOutput(
      "PortalProductId",
      AWSProductRestEndpointPageOutputsSchema.fields.PortalProductId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSProductRestEndpointPageOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSProductRestEndpointPageOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSProductRestEndpointPageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProductRestEndpointPageDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProductRestEndpointPageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProductRestEndpointPageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProductRestEndpointPageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProductRestEndpointPageResource(fields);
}

/**
 * The AWSProductRestEndpointPage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProductRestEndpointPage = Effect.fn(
  "AWSProductRestEndpointPage",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProductRestEndpointPageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSProductRestEndpointPagePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProductRestEndpointPageResourceTypeSchema,
    {
      propsSchema: AWSProductRestEndpointPagePropsSchema,
      requestSchema: AWSProductRestEndpointPageRequestSchema,
      outputsSchema: AWSProductRestEndpointPageOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProductRestEndpointPageResource =
    createAWSProductRestEndpointPageDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
