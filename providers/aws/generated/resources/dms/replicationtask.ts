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
  ReplicationTaskSettings: Schema.optionalKey(Schema.String),
  CdcStartPosition: Schema.optionalKey(Schema.String),
  CdcStopPosition: Schema.optionalKey(Schema.String),
  MigrationType: Schema.String,
  TargetEndpointArn: Schema.String,
  ReplicationInstanceArn: Schema.String,
  TaskData: Schema.optionalKey(Schema.String),
  CdcStartTime: Schema.optionalKey(Schema.Finite),
  ResourceIdentifier: Schema.optionalKey(Schema.String),
  TableMappings: Schema.String,
  ReplicationTaskIdentifier: Schema.optionalKey(Schema.String),
  SourceEndpointArn: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSReplicationTaskProps = typeof AWSReplicationTaskPropsSchema.Type;

export const AWSReplicationTaskResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "replicationtask",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ResourceIdentifier"],
        ["TargetEndpointArn"],
        ["ReplicationInstanceArn"],
        ["SourceEndpointArn"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSReplicationTaskPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReplicationTaskResourceSchema,
);

export type AWSReplicationTaskOutputs =
  typeof AWSReplicationTaskOutputsSchema.Type;

export const AWSReplicationTaskOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSReplicationTaskRequest =
  typeof AWSReplicationTaskRequestSchema.Type;

export const AWSReplicationTaskRequestSchema = ResourceInputProperties;

/**
 * The AWSReplicationTaskResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicationTaskResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("replicationtask"),
});

/**
 * The AWSReplicationTaskResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicationTaskResource<
  Props = AWSReplicationTaskProps,
> extends ResourceDeclaration<
  typeof AWSReplicationTaskResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSReplicationTaskOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReplicationTaskOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReplicationTaskOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReplicationTaskDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicationTaskDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicationTaskResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicationTaskResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicationTaskResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicationTaskResource(fields);
}

/**
 * The AWSReplicationTask function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicationTask = Effect.fn("AWSReplicationTask")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReplicationTaskProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReplicationTaskPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReplicationTaskResourceTypeSchema,
      {
        propsSchema: AWSReplicationTaskPropsSchema,
        requestSchema: AWSReplicationTaskRequestSchema,
        outputsSchema: AWSReplicationTaskOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReplicationTaskResource =
      createAWSReplicationTaskDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
