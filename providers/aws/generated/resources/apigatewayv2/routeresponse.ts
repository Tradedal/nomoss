// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));
interface ParameterConstraints {
  readonly Required: boolean;
}
const ParameterConstraints = Schema.Struct({
  Required: Schema.Boolean.annotate({
    description: "Specifies whether the parameter is required.",
  }),
}).annotate({
  description: "Specifies whether the parameter is required.",
  identifier: "ParameterConstraints",
});
type RouteParameters =
  | null
  | string
  | number
  | boolean
  | {
      readonly [x: string]: ParameterConstraints;
    }
  | globalThis.ReadonlyArray<Schema.Json>;
const RouteParameters = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(
    Schema.String.check(
      resourcePattern_1.annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
    ParameterConstraints,
  ),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "RouteParameters" });
export interface AWSRouteResponseProps {
  readonly RouteResponseKey: string;
  readonly ResponseParameters?: RouteParameters;
  readonly RouteId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "route";
      }>
    | string;
  readonly ModelSelectionExpression?: string;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | string;
  readonly ResponseModels?: {
    readonly [x: string]: ResourceInputJson;
  };
}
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
export interface AWSRouteResponseOutputs {
  readonly RouteResponseId?: string;
  readonly ApiId: string;
  readonly RouteId: string;
}
export const AWSRouteResponseOutputsSchema = Schema.Struct({
  RouteResponseId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  RouteId: Schema.String.annotate({ description: "The route ID." }),
});
export interface AWSRouteResponseRequest {
  readonly RouteResponseKey: string;
  readonly ResponseParameters?: RouteParameters;
  readonly RouteId: string;
  readonly ModelSelectionExpression?: string;
  readonly ApiId: string;
  readonly ResponseModels?: {
    readonly [x: string]: Schema.Json;
  };
}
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
 * The AWSRouteResponseRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRouteResponseRelationshipIssues = [];
export const AWSRouteResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("routeresponse"),
});
/**
 * The AWSRouteResponseResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRouteResponse resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRouteResponse = Effect.fn("AWSRouteResponse")(
  function* (input: { logicalId: string; props: AWSRouteResponseProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRouteResponsePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRouteResponseResourceTypeSchema, {
      propsSchema: AWSRouteResponsePropsSchema,
      requestSchema: AWSRouteResponseRequestSchema,
      outputsSchema: AWSRouteResponseOutputsSchema,
      props,
    });
    const resource: AWSRouteResponseResource =
      createAWSRouteResponseDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
