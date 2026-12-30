// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  DBSubnetGroupDescription: Schema.String,
  SubnetIds: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSDBSubnetGroupProps = typeof AWSDBSubnetGroupPropsSchema.Type;

export const AWSDBSubnetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "docdb",
    resource: "dbsubnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DBSubnetGroupName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDBSubnetGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBSubnetGroupResourceSchema,
);

export type AWSDBSubnetGroupOutputs = typeof AWSDBSubnetGroupOutputsSchema.Type;

export const AWSDBSubnetGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDBSubnetGroupRequest = typeof AWSDBSubnetGroupRequestSchema.Type;

export const AWSDBSubnetGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSDBSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("docdb"),
  resource: Schema.tag("dbsubnetgroup"),
});

/**
 * The AWSDBSubnetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBSubnetGroupResource<
  Props = AWSDBSubnetGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBSubnetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDBSubnetGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBSubnetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBSubnetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBSubnetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBSubnetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBSubnetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBSubnetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBSubnetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBSubnetGroupResource(fields);
}

/**
 * The AWSDBSubnetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBSubnetGroup = Effect.fn("AWSDBSubnetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBSubnetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDBSubnetGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBSubnetGroupResourceTypeSchema,
      {
        propsSchema: AWSDBSubnetGroupPropsSchema,
        requestSchema: AWSDBSubnetGroupRequestSchema,
        outputsSchema: AWSDBSubnetGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBSubnetGroupResource =
      createAWSDBSubnetGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
