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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputItems = Schema.Array(Schema.String);

export type AWSCustomEntityTypeProps =
  typeof AWSCustomEntityTypePropsSchema.Type;

export const AWSCustomEntityTypeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "customentitytype",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCustomEntityTypePropsSchema = annotateResourceSchema(
  Schema.Struct({
    RegexString: Schema.optionalKey(Schema.String),
    ContextWords: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSCustomEntityTypeResourceSchema,
);

export type AWSCustomEntityTypeOutputs =
  typeof AWSCustomEntityTypeOutputsSchema.Type;

export const AWSCustomEntityTypeOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSCustomEntityTypeRequest =
  typeof AWSCustomEntityTypeRequestSchema.Type;

export const AWSCustomEntityTypeRequestSchema = Schema.Struct({
  RegexString: Schema.optionalKey(Schema.String),
  ContextWords: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSCustomEntityTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomEntityTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("customentitytype"),
});

/**
 * The AWSCustomEntityTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomEntityTypeResource<
  Props = AWSCustomEntityTypeProps,
> extends ResourceDeclaration<
  typeof AWSCustomEntityTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCustomEntityTypeOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomEntityTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomEntityTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomEntityTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomEntityTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomEntityTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomEntityTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomEntityTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomEntityTypeResource(fields);
}

/**
 * The AWSCustomEntityType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomEntityType = Effect.fn("AWSCustomEntityType")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomEntityTypeProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCustomEntityTypePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomEntityTypeResourceTypeSchema,
      {
        propsSchema: AWSCustomEntityTypePropsSchema,
        requestSchema: AWSCustomEntityTypeRequestSchema,
        outputsSchema: AWSCustomEntityTypeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomEntityTypeResource =
      createAWSCustomEntityTypeDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
