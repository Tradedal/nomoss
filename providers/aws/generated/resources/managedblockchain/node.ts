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

const NodeConfiguration = Schema.Struct({
  InstanceType: Schema.String,
  AvailabilityZone: Schema.String,
}).annotate({ identifier: "NodeConfiguration" });

const ResourceInputProperties = Schema.Struct({
  MemberId: Schema.optionalKey(Schema.String),
  NetworkId: Schema.String,
  NodeConfiguration: NodeConfiguration,
});

export type AWSNodeProps = typeof AWSNodePropsSchema.Type;

export const AWSNodeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "managedblockchain",
  resource: "node",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/NodeId"],
});

export const AWSNodePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNodeResourceSchema,
);

export type AWSNodeOutputs = typeof AWSNodeOutputsSchema.Type;

export const AWSNodeOutputsSchema = Schema.Struct({
  NodeId: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSNodeRequest = typeof AWSNodeRequestSchema.Type;

export const AWSNodeRequestSchema = ResourceInputProperties;

/**
 * The AWSNodeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNodeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("managedblockchain"),
  resource: Schema.tag("node"),
});

/**
 * The AWSNodeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNodeResource<Props = AWSNodeProps> extends ResourceDeclaration<
  typeof AWSNodeResourceTypeSchema.Type,
  Props
> {
  /**
   * The NodeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NodeId() {
    return this.readOutput(
      "NodeId",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.NodeId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNodeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSNodeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNodeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNodeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSNodeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNodeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNodeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNodeResource(fields);
}

/**
 * The AWSNode function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNode = Effect.fn("AWSNode")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNodeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNodePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSNodeResourceTypeSchema, {
    propsSchema: AWSNodePropsSchema,
    requestSchema: AWSNodeRequestSchema,
    outputsSchema: AWSNodeOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSNodeResource = createAWSNodeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
