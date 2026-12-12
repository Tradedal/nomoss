// Generated from the CloudFormation Registry resource schema. Do not edit.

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

export type AWSIntegrationResponseProps =
  typeof AWSIntegrationResponsePropsSchema.Type;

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

export type AWSIntegrationResponseOutputs =
  typeof AWSIntegrationResponseOutputsSchema.Type;

export const AWSIntegrationResponseOutputsSchema = Schema.Struct({
  IntegrationResponseId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  IntegrationId: Schema.String.annotate({ description: "The integration ID." }),
});

export type AWSIntegrationResponseRequest =
  typeof AWSIntegrationResponseRequestSchema.Type;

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

export const AWSIntegrationResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("integrationresponse"),
});

/**
 * The AWSIntegrationResponseResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The IntegrationResponseId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The IntegrationId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSIntegrationResponseDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSIntegrationResponse = Effect.fn("AWSIntegrationResponse")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSIntegrationResponseProps;
  }) {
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
        retainOnDelete: input.retainOnDelete,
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
