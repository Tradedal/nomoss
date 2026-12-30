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
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ReplicationSubnetGroupDescription: Schema.String,
  ReplicationSubnetGroupIdentifier: Schema.optionalKey(Schema.String),
  SubnetIds: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSReplicationSubnetGroupProps =
  typeof AWSReplicationSubnetGroupPropsSchema.Type;

export const AWSReplicationSubnetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "replicationsubnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ReplicationSubnetGroupIdentifier"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSReplicationSubnetGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReplicationSubnetGroupResourceSchema,
);

export type AWSReplicationSubnetGroupOutputs =
  typeof AWSReplicationSubnetGroupOutputsSchema.Type;

export const AWSReplicationSubnetGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSReplicationSubnetGroupRequest =
  typeof AWSReplicationSubnetGroupRequestSchema.Type;

export const AWSReplicationSubnetGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSReplicationSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicationSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("replicationsubnetgroup"),
});

/**
 * The AWSReplicationSubnetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicationSubnetGroupResource<
  Props = AWSReplicationSubnetGroupProps,
> extends ResourceDeclaration<
  typeof AWSReplicationSubnetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSReplicationSubnetGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSReplicationSubnetGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSReplicationSubnetGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSReplicationSubnetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicationSubnetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicationSubnetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicationSubnetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicationSubnetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicationSubnetGroupResource(fields);
}

/**
 * The AWSReplicationSubnetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicationSubnetGroup = Effect.fn("AWSReplicationSubnetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReplicationSubnetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSReplicationSubnetGroupPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReplicationSubnetGroupResourceTypeSchema,
      {
        propsSchema: AWSReplicationSubnetGroupPropsSchema,
        requestSchema: AWSReplicationSubnetGroupRequestSchema,
        outputsSchema: AWSReplicationSubnetGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReplicationSubnetGroupResource =
      createAWSReplicationSubnetGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
