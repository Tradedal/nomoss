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

export type AWSGraphQLSchemaProps = typeof AWSGraphQLSchemaPropsSchema.Type;

export const AWSGraphQLSchemaResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appsync",
    resource: "graphqlschema",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"]],
    },
    stableOutputsOnUpdate: ["Id"],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSGraphQLSchemaPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Definition: Schema.optionalKey(Schema.String),
    DefinitionS3Location: Schema.optionalKey(Schema.String),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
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
      Schema.String,
    ]),
  }),
  AWSGraphQLSchemaResourceSchema,
);

export type AWSGraphQLSchemaOutputs = typeof AWSGraphQLSchemaOutputsSchema.Type;

export const AWSGraphQLSchemaOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSGraphQLSchemaRequest = typeof AWSGraphQLSchemaRequestSchema.Type;

export const AWSGraphQLSchemaRequestSchema = Schema.Struct({
  Definition: Schema.optionalKey(Schema.String),
  DefinitionS3Location: Schema.optionalKey(Schema.String),
  ApiId: Schema.String,
});

/**
 * The AWSGraphQLSchemaResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGraphQLSchemaResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("graphqlschema"),
});

/**
 * The AWSGraphQLSchemaResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGraphQLSchemaResource<
  Props = AWSGraphQLSchemaProps,
> extends ResourceDeclaration<
  typeof AWSGraphQLSchemaResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGraphQLSchemaOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGraphQLSchemaOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGraphQLSchemaOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGraphQLSchemaDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGraphQLSchemaDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGraphQLSchemaResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGraphQLSchemaResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGraphQLSchemaResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGraphQLSchemaResource(fields);
}

/**
 * The AWSGraphQLSchema function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGraphQLSchema = Effect.fn("AWSGraphQLSchema")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGraphQLSchemaProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGraphQLSchemaPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGraphQLSchemaResourceTypeSchema,
      {
        propsSchema: AWSGraphQLSchemaPropsSchema,
        requestSchema: AWSGraphQLSchemaRequestSchema,
        outputsSchema: AWSGraphQLSchemaOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGraphQLSchemaResource =
      createAWSGraphQLSchemaDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
