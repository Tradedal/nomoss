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

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

export type AWSDBClusterParameterGroupProps =
  typeof AWSDBClusterParameterGroupPropsSchema.Type;

export const AWSDBClusterParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "docdb",
    resource: "dbclusterparametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Family"], ["Description"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDBClusterParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.String,
    Parameters: Schema.Record(Schema.String, ResourceInputJsonSchema),
    Family: Schema.String,
    Tags: Schema.optionalKey(ResourceInputItems),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSDBClusterParameterGroupResourceSchema,
);

export type AWSDBClusterParameterGroupOutputs =
  typeof AWSDBClusterParameterGroupOutputsSchema.Type;

export const AWSDBClusterParameterGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDBClusterParameterGroupRequest =
  typeof AWSDBClusterParameterGroupRequestSchema.Type;

export const AWSDBClusterParameterGroupRequestSchema = Schema.Struct({
  Description: Schema.String,
  Parameters: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Family: Schema.String,
  Tags: Schema.optionalKey(ResourceInputItems),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSDBClusterParameterGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBClusterParameterGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("docdb"),
  resource: Schema.tag("dbclusterparametergroup"),
});

/**
 * The AWSDBClusterParameterGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBClusterParameterGroupResource<
  Props = AWSDBClusterParameterGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBClusterParameterGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDBClusterParameterGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDBClusterParameterGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDBClusterParameterGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDBClusterParameterGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBClusterParameterGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBClusterParameterGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBClusterParameterGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBClusterParameterGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBClusterParameterGroupResource(fields);
}

/**
 * The AWSDBClusterParameterGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBClusterParameterGroup = Effect.fn(
  "AWSDBClusterParameterGroup",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBClusterParameterGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDBClusterParameterGroupPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBClusterParameterGroupResourceTypeSchema,
    {
      propsSchema: AWSDBClusterParameterGroupPropsSchema,
      requestSchema: AWSDBClusterParameterGroupRequestSchema,
      outputsSchema: AWSDBClusterParameterGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBClusterParameterGroupResource =
    createAWSDBClusterParameterGroupDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
