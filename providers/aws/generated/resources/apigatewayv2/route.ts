// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Match, Schema, SchemaGetter } from "effect";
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

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "The authorization scopes supported by this route.",
});

export type AWSRouteProps = typeof AWSRoutePropsSchema.Type;

export const AWSRouteResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "route",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiId", "/properties/RouteId"],
});

export const AWSRoutePropsSchema = annotateResourceSchema(
  Schema.Struct({
    RouteResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The route response selection expression for the route. Supported only for WebSocket APIs.",
      }),
    ),
    RequestModels: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The request models for the route. Supported only for WebSocket APIs.",
      }),
    ),
    OperationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The operation name for the route.",
      }),
    ),
    AuthorizationScopes: Schema.optionalKey(ResourceInputItems),
    ApiKeyRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether an API key is required for the route. Supported only for WebSocket APIs.",
      }),
    ),
    RouteKey: Schema.String.annotate({
      description:
        "The route key for the route. For HTTP APIs, the route key can be either ``$default``, or a combination of an HTTP method and resource path, for example, ``GET /pets``.",
    }),
    AuthorizationType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The authorization type for the route. For WebSocket APIs, valid values are ``NONE`` for open access, ``AWS_IAM`` for using AWS IAM permissions, and ``CUSTOM`` for using a Lambda authorizer. For HTTP APIs, valid values are ``NONE`` for open access, ``JWT`` for using JSON Web Tokens, ``AWS_IAM`` for using AWS IAM permissions, and ``CUSTOM`` for using a Lambda authorizer.",
      }),
    ),
    ModelSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The model selection expression for the route. Supported only for WebSocket APIs.",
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
    RequestParameters: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The request parameters for the route. Supported only for WebSocket APIs.",
      }),
    ),
    Target: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigatewayv2"),
              resource: Schema.Literal("integration"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["IntegrationId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "The target for the route." }),
      ]),
    ),
    AuthorizerId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigatewayv2"),
              resource: Schema.Literal("authorizer"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["AuthorizerId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The identifier of the ``Authorizer`` resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.",
        }),
      ]),
    ),
  }),
  AWSRouteResourceSchema,
);

export type AWSRouteOutputs = typeof AWSRouteOutputsSchema.Type;

export const AWSRouteOutputsSchema = Schema.Struct({
  RouteId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});

export type AWSRouteRequest = typeof AWSRouteRequestSchema.Type;

export const AWSRouteRequestSchema = Schema.Struct({
  RouteResponseSelectionExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The route response selection expression for the route. Supported only for WebSocket APIs.",
    }),
  ),
  RequestModels: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The request models for the route. Supported only for WebSocket APIs.",
    }),
  ),
  OperationName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The operation name for the route.",
    }),
  ),
  AuthorizationScopes: Schema.optionalKey(ResourceInputItems),
  ApiKeyRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether an API key is required for the route. Supported only for WebSocket APIs.",
    }),
  ),
  RouteKey: Schema.String.annotate({
    description:
      "The route key for the route. For HTTP APIs, the route key can be either ``$default``, or a combination of an HTTP method and resource path, for example, ``GET /pets``.",
  }),
  AuthorizationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The authorization type for the route. For WebSocket APIs, valid values are ``NONE`` for open access, ``AWS_IAM`` for using AWS IAM permissions, and ``CUSTOM`` for using a Lambda authorizer. For HTTP APIs, valid values are ``NONE`` for open access, ``JWT`` for using JSON Web Tokens, ``AWS_IAM`` for using AWS IAM permissions, and ``CUSTOM`` for using a Lambda authorizer.",
    }),
  ),
  ModelSelectionExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The model selection expression for the route. Supported only for WebSocket APIs.",
    }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  RequestParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The request parameters for the route. Supported only for WebSocket APIs.",
    }),
  ),
  Target: Schema.optionalKey(
    Schema.String.annotate({ description: "The target for the route." }),
  ),
  AuthorizerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the ``Authorizer`` resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.",
    }),
  ),
});

/**
 * The AWSRouteRelationshipValueCodecs object normalizes IDs for planning.
 * AWS requests use the required prefix, and decoded values use the bare ID
 * so they match the declared relationship.
 */
export const AWSRouteRelationshipValueCodecs = {
  Target: Schema.String.pipe(
    Schema.decodeTo(Schema.String, {
      decode: SchemaGetter.transform((value) =>
        Match.value(value.startsWith("integrations/")).pipe(
          Match.when(true, () => value.substring(13)),
          Match.orElse(() => value),
        ),
      ),
      encode: SchemaGetter.transform((value) =>
        Match.value(value.startsWith("integrations/")).pipe(
          Match.when(true, () => value),
          Match.orElse(() => "integrations/".concat(value)),
        ),
      ),
    }),
  ),
};

/**
 * The AWSRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("route"),
});

/**
 * The AWSRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteResource<
  Props = AWSRouteProps,
> extends ResourceDeclaration<typeof AWSRouteResourceTypeSchema.Type, Props> {
  /**
   * The RouteId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteId() {
    return this.readOutput(
      "RouteId",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.RouteId),
    );
  }
  /**
   * The ApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiId() {
    return this.readOutput("ApiId", AWSRouteOutputsSchema.fields.ApiId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRouteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteResource(fields);
}

/**
 * The AWSRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoute = Effect.fn("AWSRoute")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRoutePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRouteResourceTypeSchema, {
    propsSchema: AWSRoutePropsSchema,
    requestSchema: AWSRouteRequestSchema,
    outputsSchema: AWSRouteOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRouteResource = createAWSRouteDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
