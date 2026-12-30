// Generated from the CloudFormation Registry resource schema. Do not edit.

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

/**
 * The AWSIntegrationResponseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntegrationResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("integrationresponse"),
});

/**
 * The AWSIntegrationResponseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntegrationResponseResource<
  Props = AWSIntegrationResponseProps,
> extends ResourceDeclaration<
  typeof AWSIntegrationResponseResourceTypeSchema.Type,
  Props
> {
  /**
   * The IntegrationResponseId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationResponseId() {
    return this.readOutput(
      "IntegrationResponseId",
      Schema.requiredKey(
        AWSIntegrationResponseOutputsSchema.fields.IntegrationResponseId,
      ),
    );
  }
  /**
   * The ApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiId() {
    return this.readOutput(
      "ApiId",
      AWSIntegrationResponseOutputsSchema.fields.ApiId,
    );
  }
  /**
   * The IntegrationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationId() {
    return this.readOutput(
      "IntegrationId",
      AWSIntegrationResponseOutputsSchema.fields.IntegrationId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIntegrationResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSIntegrationResponseOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIntegrationResponseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntegrationResponseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIntegrationResponseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationResponseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntegrationResponseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntegrationResponseResource(fields);
}

/**
 * The AWSIntegrationResponse function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntegrationResponse = Effect.fn("AWSIntegrationResponse")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIntegrationResponseProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIntegrationResponsePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIntegrationResponseResourceTypeSchema,
      {
        propsSchema: AWSIntegrationResponsePropsSchema,
        requestSchema: AWSIntegrationResponseRequestSchema,
        outputsSchema: AWSIntegrationResponseOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIntegrationResponseResource =
      createAWSIntegrationResponseDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
