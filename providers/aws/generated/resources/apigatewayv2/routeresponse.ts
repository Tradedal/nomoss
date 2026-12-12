// Generated from the CloudFormation Registry resource schema. Do not edit.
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

export const AWSRouteResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("routeresponse"),
});

/**
 * The AWSRouteResponseResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRouteResponseResource<
  Props = AWSRouteResponseProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "routeresponse";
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
        resource: "routeresponse",
      },
    });
  }
  /**
   * The RouteResponseId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RouteResponseId(): Required<AWSRouteResponseOutputs>["RouteResponseId"] {
    const value: Required<AWSRouteResponseOutputs>["RouteResponseId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RouteResponseId",
        Schema.requiredKey(
          AWSRouteResponseOutputsSchema.fields.RouteResponseId,
        ),
      );
    return value;
  }
  /**
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiId(): Required<AWSRouteResponseOutputs>["ApiId"] {
    const value: Required<AWSRouteResponseOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSRouteResponseOutputsSchema.fields.ApiId,
      );
    return value;
  }
  /**
   * The RouteId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RouteId(): Required<AWSRouteResponseOutputs>["RouteId"] {
    const value: Required<AWSRouteResponseOutputs>["RouteId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RouteId",
        AWSRouteResponseOutputsSchema.fields.RouteId,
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
  output<Name extends keyof typeof AWSRouteResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRouteResponseOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRouteResponseDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRouteResponseDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResponseResource<Props> {
  const resource: AWSRouteResponseResource<Props> =
    new AWSRouteResponseResource<Props>(key, props, binding);
  return resource;
}

export const AWSRouteResponse = Effect.fn("AWSRouteResponse")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSRouteResponseProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRouteResponsePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRouteResponseResourceTypeSchema, {
      propsSchema: AWSRouteResponsePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSRouteResponseRequestSchema,
      outputsSchema: AWSRouteResponseOutputsSchema,
      props,
    });
    const resource: AWSRouteResponseResource =
      createAWSRouteResponseDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
