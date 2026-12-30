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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const ParameterConstraints = Schema.Struct({
  Required: Schema.Boolean.annotate({
    description: "Specifies whether the parameter is required.",
  }),
}).annotate({
  description: "Specifies whether the parameter is required.",
  identifier: "ParameterConstraints",
});

const RouteParameters = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(Schema.String.check(resourcePattern_1), ParameterConstraints),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "RouteParameters" });

export type AWSRouteResponseProps = typeof AWSRouteResponsePropsSchema.Type;

export const AWSRouteResponseResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigatewayv2",
    resource: "routeresponse",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"], ["RouteId"]],
    },
    primaryIdentifier: [
      "/properties/ApiId",
      "/properties/RouteId",
      "/properties/RouteResponseId",
    ],
  });

export const AWSRouteResponsePropsSchema = annotateResourceSchema(
  Schema.Struct({
    RouteResponseKey: Schema.String.annotate({
      description: "The route response key.",
    }),
    ResponseParameters: Schema.optionalKey(RouteParameters),
    RouteId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("route"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RouteId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The route ID." }),
    ]),
    ModelSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The model selection expression for the route response. Supported only for WebSocket APIs.",
      }),
    ),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The API identifier." }),
    ]),
    ResponseModels: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "The response models for the route response.",
      }),
    ),
  }),
  AWSRouteResponseResourceSchema,
);

export type AWSRouteResponseOutputs = typeof AWSRouteResponseOutputsSchema.Type;

export const AWSRouteResponseOutputsSchema = Schema.Struct({
  RouteResponseId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  RouteId: Schema.String.annotate({ description: "The route ID." }),
});

export type AWSRouteResponseRequest = typeof AWSRouteResponseRequestSchema.Type;

export const AWSRouteResponseRequestSchema = Schema.Struct({
  RouteResponseKey: Schema.String.annotate({
    description: "The route response key.",
  }),
  ResponseParameters: Schema.optionalKey(RouteParameters),
  RouteId: Schema.String.annotate({ description: "The route ID." }),
  ModelSelectionExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The model selection expression for the route response. Supported only for WebSocket APIs.",
    }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  ResponseModels: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "The response models for the route response." }),
  ),
});

/**
 * The AWSRouteResponseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("routeresponse"),
});

/**
 * The AWSRouteResponseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteResponseResource<
  Props = AWSRouteResponseProps,
> extends ResourceDeclaration<
  typeof AWSRouteResponseResourceTypeSchema.Type,
  Props
> {
  /**
   * The RouteResponseId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteResponseId() {
    return this.readOutput(
      "RouteResponseId",
      Schema.requiredKey(AWSRouteResponseOutputsSchema.fields.RouteResponseId),
    );
  }
  /**
   * The ApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiId() {
    return this.readOutput("ApiId", AWSRouteResponseOutputsSchema.fields.ApiId);
  }
  /**
   * The RouteId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteId() {
    return this.readOutput(
      "RouteId",
      AWSRouteResponseOutputsSchema.fields.RouteId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRouteResponseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteResponseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteResponseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteResponseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResponseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteResponseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteResponseResource(fields);
}

/**
 * The AWSRouteResponse function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteResponse = Effect.fn("AWSRouteResponse")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRouteResponseProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRouteResponsePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRouteResponseResourceTypeSchema,
      {
        propsSchema: AWSRouteResponsePropsSchema,
        requestSchema: AWSRouteResponseRequestSchema,
        outputsSchema: AWSRouteResponseOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRouteResponseResource =
      createAWSRouteResponseDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
