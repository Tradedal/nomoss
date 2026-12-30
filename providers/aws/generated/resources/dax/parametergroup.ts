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

export type AWSParameterGroupProps = typeof AWSParameterGroupPropsSchema.Type;

export const AWSParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dax",
    resource: "parametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ParameterGroupName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ParameterNameValues: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Description: Schema.optionalKey(Schema.String),
    ParameterGroupName: Schema.optionalKey(Schema.String),
  }),
  AWSParameterGroupResourceSchema,
);

export type AWSParameterGroupOutputs =
  typeof AWSParameterGroupOutputsSchema.Type;

export const AWSParameterGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSParameterGroupRequest =
  typeof AWSParameterGroupRequestSchema.Type;

export const AWSParameterGroupRequestSchema = Schema.Struct({
  ParameterNameValues: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Description: Schema.optionalKey(Schema.String),
  ParameterGroupName: Schema.optionalKey(Schema.String),
});

/**
 * The AWSParameterGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSParameterGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dax"),
  resource: Schema.tag("parametergroup"),
});

/**
 * The AWSParameterGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSParameterGroupResource<
  Props = AWSParameterGroupProps,
> extends ResourceDeclaration<
  typeof AWSParameterGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSParameterGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSParameterGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSParameterGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSParameterGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSParameterGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSParameterGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSParameterGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSParameterGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSParameterGroupResource(fields);
}

/**
 * The AWSParameterGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSParameterGroup = Effect.fn("AWSParameterGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSParameterGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSParameterGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSParameterGroupResourceTypeSchema,
      {
        propsSchema: AWSParameterGroupPropsSchema,
        requestSchema: AWSParameterGroupRequestSchema,
        outputsSchema: AWSParameterGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSParameterGroupResource =
      createAWSParameterGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
