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

export type AWSModelProps = typeof AWSModelPropsSchema.Type;

export const AWSModelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "model",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiId", "/properties/ModelId"],
});

export const AWSModelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "The description of the model." }),
    ),
    ContentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The content-type for the model, for example, "application/json".',
      }),
    ),
    Schema: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The schema for the model. For application/json models, this should be JSON schema draft 4 model.",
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
    Name: Schema.String.annotate({ description: "The name of the model." }),
  }),
  AWSModelResourceSchema,
);

export type AWSModelOutputs = typeof AWSModelOutputsSchema.Type;

export const AWSModelOutputsSchema = Schema.Struct({
  ModelId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});

export type AWSModelRequest = typeof AWSModelRequestSchema.Type;

export const AWSModelRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the model." }),
  ),
  ContentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content-type for the model, for example, "application/json".',
    }),
  ),
  Schema: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "The schema for the model. For application/json models, this should be JSON schema draft 4 model.",
  }),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  Name: Schema.String.annotate({ description: "The name of the model." }),
});

/**
 * The AWSModelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("model"),
});

/**
 * The AWSModelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelResource<
  Props = AWSModelProps,
> extends ResourceDeclaration<typeof AWSModelResourceTypeSchema.Type, Props> {
  /**
   * The ModelId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelId() {
    return this.readOutput(
      "ModelId",
      Schema.requiredKey(AWSModelOutputsSchema.fields.ModelId),
    );
  }
  /**
   * The ApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiId() {
    return this.readOutput("ApiId", AWSModelOutputsSchema.fields.ApiId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSModelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSModelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSModelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelResource(fields);
}

/**
 * The AWSModel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModel = Effect.fn("AWSModel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSModelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSModelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSModelResourceTypeSchema, {
    propsSchema: AWSModelPropsSchema,
    requestSchema: AWSModelRequestSchema,
    outputsSchema: AWSModelOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSModelResource = createAWSModelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
