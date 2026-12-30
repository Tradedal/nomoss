// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Location = Schema.Struct({
  Method: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Path: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  StatusCode: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Type: Schema.optionalKey(
    Schema.Literals([
      "API",
      "AUTHORIZER",
      "MODEL",
      "RESOURCE",
      "METHOD",
      "PATH_PARAMETER",
      "QUERY_PARAMETER",
      "REQUEST_HEADER",
      "REQUEST_BODY",
      "RESPONSE",
      "RESPONSE_HEADER",
      "RESPONSE_BODY",
    ]).annotate({ description: "" }),
  ),
}).annotate({
  description:
    "The ``Location`` property specifies the location of the Amazon API Gateway API entity that the documentation applies to. ``Location`` is a property of the [AWS::ApiGateway::DocumentationPart](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-documentationpart.html) resource.\n  For more information about each property, including constraints and valid values, see [DocumentationPart](https://docs.aws.amazon.com/apigateway/latest/api/API_DocumentationPartLocation.html) in the *Amazon API Gateway REST API Reference*.",
  identifier: "Location",
});

export type AWSDocumentationPartProps =
  typeof AWSDocumentationPartPropsSchema.Type;

export const AWSDocumentationPartResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "documentationpart",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Location"], ["RestApiId"]],
    },
    primaryIdentifier: [
      "/properties/DocumentationPartId",
      "/properties/RestApiId",
    ],
  });

export const AWSDocumentationPartPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Location: Location,
    Properties: Schema.String.annotate({ description: "" }),
    RestApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("restapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RestApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  }),
  AWSDocumentationPartResourceSchema,
);

export type AWSDocumentationPartOutputs =
  typeof AWSDocumentationPartOutputsSchema.Type;

export const AWSDocumentationPartOutputsSchema = Schema.Struct({
  DocumentationPartId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RestApiId: Schema.String.annotate({ description: "" }),
});

export type AWSDocumentationPartRequest =
  typeof AWSDocumentationPartRequestSchema.Type;

export const AWSDocumentationPartRequestSchema = Schema.Struct({
  Location: Location,
  Properties: Schema.String.annotate({ description: "" }),
  RestApiId: Schema.String.annotate({ description: "" }),
});

/**
 * The AWSDocumentationPartResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDocumentationPartResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("documentationpart"),
});

/**
 * The AWSDocumentationPartResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDocumentationPartResource<
  Props = AWSDocumentationPartProps,
> extends ResourceDeclaration<
  typeof AWSDocumentationPartResourceTypeSchema.Type,
  Props
> {
  /**
   * The DocumentationPartId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DocumentationPartId() {
    return this.readOutput(
      "DocumentationPartId",
      Schema.requiredKey(
        AWSDocumentationPartOutputsSchema.fields.DocumentationPartId,
      ),
    );
  }
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput(
      "RestApiId",
      AWSDocumentationPartOutputsSchema.fields.RestApiId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDocumentationPartOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDocumentationPartOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDocumentationPartDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDocumentationPartDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDocumentationPartResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDocumentationPartResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDocumentationPartResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDocumentationPartResource(fields);
}

/**
 * The AWSDocumentationPart function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDocumentationPart = Effect.fn("AWSDocumentationPart")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDocumentationPartProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDocumentationPartPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDocumentationPartResourceTypeSchema,
      {
        propsSchema: AWSDocumentationPartPropsSchema,
        requestSchema: AWSDocumentationPartRequestSchema,
        outputsSchema: AWSDocumentationPartOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDocumentationPartResource =
      createAWSDocumentationPartDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
