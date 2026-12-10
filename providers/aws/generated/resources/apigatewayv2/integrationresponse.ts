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
export interface AWSIntegrationResponseProps {
  readonly ResponseTemplates?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly TemplateSelectionExpression?: string;
  readonly ResponseParameters?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly ContentHandlingStrategy?: string;
  readonly IntegrationId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "integration";
      }>
    | string;
  readonly IntegrationResponseKey: string;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | string;
}
export const AWSIntegrationResponseResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigatewayv2",
    resource: "integrationresponse",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"], ["IntegrationId"]],
    },
    primaryIdentifier: [
      "/properties/ApiId",
      "/properties/IntegrationId",
      "/properties/IntegrationResponseId",
    ],
  });
export const AWSIntegrationResponsePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResponseTemplates: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.",
      }),
    ),
    TemplateSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The template selection expression for the integration response. Supported only for WebSocket APIs.",
      }),
    ),
    ResponseParameters: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of ``method.response.header.{name}``, where name is a valid and unique header name. The mapped non-static value must match the pattern of ``integration.response.header.{name}`` or ``integration.response.body.{JSON-expression}``, where ``{name}`` is a valid and unique response header name and ``{JSON-expression}`` is a valid JSON expression without the ``$`` prefix.",
      }),
    ),
    ContentHandlingStrategy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are ``CONVERT_TO_BINARY`` and ``CONVERT_TO_TEXT``, with the following behaviors:\n ``CONVERT_TO_BINARY``: Converts a response payload from a Base64-encoded string to the corresponding binary blob.\n ``CONVERT_TO_TEXT``: Converts a response payload from a binary blob to a Base64-encoded string.\n If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.",
      }),
    ),
    IntegrationId: Schema.Union([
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
      Schema.String.annotate({ description: "The integration ID." }),
    ]),
    IntegrationResponseKey: Schema.String.annotate({
      description: "The integration response key.",
    }),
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
  }),
  AWSIntegrationResponseResourceSchema,
);
export interface AWSIntegrationResponseOutputs {
  readonly IntegrationResponseId?: string;
  readonly ApiId: string;
  readonly IntegrationId: string;
}
export const AWSIntegrationResponseOutputsSchema = Schema.Struct({
  IntegrationResponseId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  IntegrationId: Schema.String.annotate({ description: "The integration ID." }),
});
export interface AWSIntegrationResponseRequest {
  readonly ResponseTemplates?: {
    readonly [x: string]: Schema.Json;
  };
  readonly TemplateSelectionExpression?: string;
  readonly ResponseParameters?: {
    readonly [x: string]: Schema.Json;
  };
  readonly ContentHandlingStrategy?: string;
  readonly IntegrationId: string;
  readonly IntegrationResponseKey: string;
  readonly ApiId: string;
}
export const AWSIntegrationResponseRequestSchema = Schema.Struct({
  ResponseTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.",
    }),
  ),
  TemplateSelectionExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The template selection expression for the integration response. Supported only for WebSocket APIs.",
    }),
  ),
  ResponseParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of ``method.response.header.{name}``, where name is a valid and unique header name. The mapped non-static value must match the pattern of ``integration.response.header.{name}`` or ``integration.response.body.{JSON-expression}``, where ``{name}`` is a valid and unique response header name and ``{JSON-expression}`` is a valid JSON expression without the ``$`` prefix.",
    }),
  ),
  ContentHandlingStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are ``CONVERT_TO_BINARY`` and ``CONVERT_TO_TEXT``, with the following behaviors:\n ``CONVERT_TO_BINARY``: Converts a response payload from a Base64-encoded string to the corresponding binary blob.\n ``CONVERT_TO_TEXT``: Converts a response payload from a binary blob to a Base64-encoded string.\n If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.",
    }),
  ),
  IntegrationId: Schema.String.annotate({ description: "The integration ID." }),
  IntegrationResponseKey: Schema.String.annotate({
    description: "The integration response key.",
  }),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});
/**
 * The AWSIntegrationResponseRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSIntegrationResponseRelationshipIssues = [];
export const AWSIntegrationResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("integrationresponse"),
});
/**
 * The AWSIntegrationResponseResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSIntegrationResponseResource<
  Props = AWSIntegrationResponseProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "integrationresponse";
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
        resource: "integrationresponse",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get IntegrationResponseId(): Required<AWSIntegrationResponseOutputs>["IntegrationResponseId"] {
    const value: Required<AWSIntegrationResponseOutputs>["IntegrationResponseId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "IntegrationResponseId",
        Schema.requiredKey(
          AWSIntegrationResponseOutputsSchema.fields.IntegrationResponseId,
        ),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiId(): Required<AWSIntegrationResponseOutputs>["ApiId"] {
    const value: Required<AWSIntegrationResponseOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSIntegrationResponseOutputsSchema.fields.ApiId,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get IntegrationId(): Required<AWSIntegrationResponseOutputs>["IntegrationId"] {
    const value: Required<AWSIntegrationResponseOutputs>["IntegrationId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "IntegrationId",
        AWSIntegrationResponseOutputsSchema.fields.IntegrationId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSIntegrationResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSIntegrationResponseOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSIntegrationResponseDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationResponseResource<Props> {
  const resource: AWSIntegrationResponseResource<Props> =
    new AWSIntegrationResponseResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSIntegrationResponse resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSIntegrationResponse = Effect.fn("AWSIntegrationResponse")(
  function* (input: { logicalId: string; props: AWSIntegrationResponseProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSIntegrationResponsePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(
      AWSIntegrationResponseResourceTypeSchema,
      {
        propsSchema: AWSIntegrationResponsePropsSchema,
        requestSchema: AWSIntegrationResponseRequestSchema,
        outputsSchema: AWSIntegrationResponseOutputsSchema,
        props,
      },
    );
    const resource: AWSIntegrationResponseResource =
      createAWSIntegrationResponseDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
