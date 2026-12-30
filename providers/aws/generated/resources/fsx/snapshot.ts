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
  VolumeId: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.String,
});

export type AWSSnapshotProps = typeof AWSSnapshotPropsSchema.Type;

export const AWSSnapshotResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "fsx",
  resource: "snapshot",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["VolumeId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSSnapshotPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSnapshotResourceSchema,
);

export type AWSSnapshotOutputs = typeof AWSSnapshotOutputsSchema.Type;

export const AWSSnapshotOutputsSchema = Schema.Struct({
  ResourceARN: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSnapshotRequest = typeof AWSSnapshotRequestSchema.Type;

export const AWSSnapshotRequestSchema = ResourceInputProperties;

/**
 * The AWSSnapshotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSnapshotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fsx"),
  resource: Schema.tag("snapshot"),
});

/**
 * The AWSSnapshotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSnapshotResource<
  Props = AWSSnapshotProps,
> extends ResourceDeclaration<
  typeof AWSSnapshotResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceARN() {
    return this.readOutput(
      "ResourceARN",
      Schema.requiredKey(AWSSnapshotOutputsSchema.fields.ResourceARN),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSnapshotOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSnapshotOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSnapshotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSnapshotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSnapshotDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSnapshotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSnapshotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSnapshotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSnapshotResource(fields);
}

/**
 * The AWSSnapshot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSnapshot = Effect.fn("AWSSnapshot")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSnapshotProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSnapshotPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSnapshotResourceTypeSchema,
    {
      propsSchema: AWSSnapshotPropsSchema,
      requestSchema: AWSSnapshotRequestSchema,
      outputsSchema: AWSSnapshotOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSnapshotResource = createAWSSnapshotDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
