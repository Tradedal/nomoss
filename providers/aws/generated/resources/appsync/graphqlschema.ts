// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSGraphQLSchemaResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("graphqlschema"),
});

/**
 * The AWSGraphQLSchemaResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSGraphQLSchemaResource<
  Props = AWSGraphQLSchemaProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "graphqlschema";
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
        service: "appsync",
        resource: "graphqlschema",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSGraphQLSchemaOutputs>["Id"] {
    const value: Required<AWSGraphQLSchemaOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSGraphQLSchemaOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSGraphQLSchemaOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSGraphQLSchemaOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSGraphQLSchemaDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSGraphQLSchemaDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGraphQLSchemaResource<Props> {
  const resource: AWSGraphQLSchemaResource<Props> =
    new AWSGraphQLSchemaResource<Props>(key, props, binding);
  return resource;
}

export const AWSGraphQLSchema = Effect.fn("AWSGraphQLSchema")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSGraphQLSchemaProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSGraphQLSchemaPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSGraphQLSchemaResourceTypeSchema, {
      propsSchema: AWSGraphQLSchemaPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSGraphQLSchemaRequestSchema,
      outputsSchema: AWSGraphQLSchemaOutputsSchema,
      props,
    });
    const resource: AWSGraphQLSchemaResource =
      createAWSGraphQLSchemaDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
