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

const ResourceInputProperties = Schema.Struct({
  ClusterArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the MSK cluster",
  }),
  TopicName: Schema.String.annotate({ description: "The name of the topic" }),
  PartitionCount: Schema.Number.annotate({
    description: "The number of partitions for the topic",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ReplicationFactor: Schema.Number.annotate({
    description: "The replication factor for the topic",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  Configs: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64 encoded configuration properties of the topic",
    }),
  ),
});

export type AWSTopicProps = typeof AWSTopicPropsSchema.Type;

export const AWSTopicResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "msk",
  resource: "topic",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ClusterArn"], ["TopicName"], ["ReplicationFactor"]],
  },
  primaryIdentifier: ["/properties/TopicArn"],
});

export const AWSTopicPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTopicResourceSchema,
);

export type AWSTopicOutputs = typeof AWSTopicOutputsSchema.Type;

export const AWSTopicOutputsSchema = Schema.Struct({
  TopicArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the topic",
    }),
  ),
});

export type AWSTopicRequest = typeof AWSTopicRequestSchema.Type;

export const AWSTopicRequestSchema = ResourceInputProperties;

/**
 * The AWSTopicResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTopicResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("topic"),
});

/**
 * The AWSTopicResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTopicResource<
  Props = AWSTopicProps,
> extends ResourceDeclaration<typeof AWSTopicResourceTypeSchema.Type, Props> {
  /**
   * The TopicArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TopicArn() {
    return this.readOutput(
      "TopicArn",
      Schema.requiredKey(AWSTopicOutputsSchema.fields.TopicArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTopicOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTopicOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTopicDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTopicDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTopicResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTopicResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTopicResource(fields);
}

/**
 * The AWSTopic function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTopic = Effect.fn("AWSTopic")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTopicProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTopicPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTopicResourceTypeSchema, {
    propsSchema: AWSTopicPropsSchema,
    requestSchema: AWSTopicRequestSchema,
    outputsSchema: AWSTopicOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTopicResource = createAWSTopicDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
