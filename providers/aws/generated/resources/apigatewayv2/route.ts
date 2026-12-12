// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Match, Schema, SchemaGetter } from "effect";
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

export const AWSRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("route"),
});

/**
 * The AWSRouteResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRouteResource<Props = AWSRouteProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "route";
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
        resource: "route",
      },
    });
  }
  /**
   * The RouteId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RouteId(): Required<AWSRouteOutputs>["RouteId"] {
    const value: Required<AWSRouteOutputs>["RouteId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RouteId",
        Schema.requiredKey(AWSRouteOutputsSchema.fields.RouteId),
      );
    return value;
  }
  /**
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiId(): Required<AWSRouteOutputs>["ApiId"] {
    const value: Required<AWSRouteOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSRouteOutputsSchema.fields.ApiId,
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
  output<Name extends keyof typeof AWSRouteOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRouteOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRouteDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRouteDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResource<Props> {
  const resource: AWSRouteResource<Props> = new AWSRouteResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSRoute = Effect.fn("AWSRoute")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRoutePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRouteResourceTypeSchema, {
    propsSchema: AWSRoutePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRouteRequestSchema,
    outputsSchema: AWSRouteOutputsSchema,
    props,
  });
  const resource: AWSRouteResource = createAWSRouteDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
