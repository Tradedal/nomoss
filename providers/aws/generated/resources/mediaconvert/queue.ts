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

export type AWSQueueProps = typeof AWSQueuePropsSchema.Type;

export const AWSQueueResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediaconvert",
  resource: "queue",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSQueuePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Status: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    PricingPlan: Schema.optionalKey(Schema.String),
    MaximumConcurrentFeeds: Schema.optionalKey(Schema.Int),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.optionalKey(Schema.String),
    ConcurrentJobs: Schema.optionalKey(Schema.Int),
  }),
  AWSQueueResourceSchema,
);

export type AWSQueueOutputs = typeof AWSQueueOutputsSchema.Type;

export const AWSQueueOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSQueueRequest = typeof AWSQueueRequestSchema.Type;

export const AWSQueueRequestSchema = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  PricingPlan: Schema.optionalKey(Schema.String),
  MaximumConcurrentFeeds: Schema.optionalKey(Schema.Int),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  ConcurrentJobs: Schema.optionalKey(Schema.Int),
});

/**
 * The AWSQueueResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconvert"),
  resource: Schema.tag("queue"),
});

/**
 * The AWSQueueResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueueResource<
  Props = AWSQueueProps,
> extends ResourceDeclaration<typeof AWSQueueResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQueueOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSQueueOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQueueDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueueDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSQueueResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueueResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueueResource(fields);
}

/**
 * The AWSQueue function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueue = Effect.fn("AWSQueue")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSQueueProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSQueuePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSQueueResourceTypeSchema, {
    propsSchema: AWSQueuePropsSchema,
    requestSchema: AWSQueueRequestSchema,
    outputsSchema: AWSQueueOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSQueueResource = createAWSQueueDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
