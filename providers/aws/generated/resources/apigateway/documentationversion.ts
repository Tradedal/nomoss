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

export type AWSDocumentationVersionProps =
  typeof AWSDocumentationVersionPropsSchema.Type;

export const AWSDocumentationVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "documentationversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DocumentationVersion"], ["RestApiId"]],
    },
    primaryIdentifier: [
      "/properties/DocumentationVersion",
      "/properties/RestApiId",
    ],
  });

export const AWSDocumentationVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    DocumentationVersion: Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
    ),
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
      Schema.String.annotate({ description: "" }).check(Schema.isMinLength(1)),
    ]),
  }),
  AWSDocumentationVersionResourceSchema,
);

export type AWSDocumentationVersionOutputs =
  typeof AWSDocumentationVersionOutputsSchema.Type;

export const AWSDocumentationVersionOutputsSchema = Schema.Struct({
  DocumentationVersion: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
  ),
  RestApiId: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
  ),
});

export type AWSDocumentationVersionRequest =
  typeof AWSDocumentationVersionRequestSchema.Type;

export const AWSDocumentationVersionRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DocumentationVersion: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
  ),
  RestApiId: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
  ),
});

/**
 * The AWSDocumentationVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDocumentationVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("documentationversion"),
});

/**
 * The AWSDocumentationVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDocumentationVersionResource<
  Props = AWSDocumentationVersionProps,
> extends ResourceDeclaration<
  typeof AWSDocumentationVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The DocumentationVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DocumentationVersion() {
    return this.readOutput(
      "DocumentationVersion",
      AWSDocumentationVersionOutputsSchema.fields.DocumentationVersion,
    );
  }
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput(
      "RestApiId",
      AWSDocumentationVersionOutputsSchema.fields.RestApiId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDocumentationVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDocumentationVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDocumentationVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDocumentationVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDocumentationVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDocumentationVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDocumentationVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDocumentationVersionResource(fields);
}

/**
 * The AWSDocumentationVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDocumentationVersion = Effect.fn("AWSDocumentationVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDocumentationVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDocumentationVersionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDocumentationVersionResourceTypeSchema,
      {
        propsSchema: AWSDocumentationVersionPropsSchema,
        requestSchema: AWSDocumentationVersionRequestSchema,
        outputsSchema: AWSDocumentationVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDocumentationVersionResource =
      createAWSDocumentationVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
