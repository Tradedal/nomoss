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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSQueueInlinePolicyProps =
  typeof AWSQueueInlinePolicyPropsSchema.Type;

export const AWSQueueInlinePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sqs",
    resource: "queueinlinepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Queue"]],
    },
    primaryIdentifier: ["/properties/Queue"],
  });

export const AWSQueueInlinePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "A policy document that contains permissions to add to the specified SQS queue",
    }),
    Queue: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["QueueUrl"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The URL of the SQS queue." }),
    ]),
  }),
  AWSQueueInlinePolicyResourceSchema,
);

export type AWSQueueInlinePolicyOutputs =
  typeof AWSQueueInlinePolicyOutputsSchema.Type;

export const AWSQueueInlinePolicyOutputsSchema = Schema.Struct({
  Queue: Schema.String.annotate({ description: "The URL of the SQS queue." }),
});

export type AWSQueueInlinePolicyRequest =
  typeof AWSQueueInlinePolicyRequestSchema.Type;

export const AWSQueueInlinePolicyRequestSchema = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A policy document that contains permissions to add to the specified SQS queue",
  }),
  Queue: Schema.String.annotate({ description: "The URL of the SQS queue." }),
});

/**
 * The AWSQueueInlinePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueInlinePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sqs"),
  resource: Schema.tag("queueinlinepolicy"),
});

/**
 * The AWSQueueInlinePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueueInlinePolicyResource<
  Props = AWSQueueInlinePolicyProps,
> extends ResourceDeclaration<
  typeof AWSQueueInlinePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Queue getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Queue() {
    return this.readOutput(
      "Queue",
      AWSQueueInlinePolicyOutputsSchema.fields.Queue,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQueueInlinePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSQueueInlinePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQueueInlinePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueueInlinePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQueueInlinePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueInlinePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueueInlinePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueueInlinePolicyResource(fields);
}

/**
 * The AWSQueueInlinePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueueInlinePolicy = Effect.fn("AWSQueueInlinePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSQueueInlinePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSQueueInlinePolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSQueueInlinePolicyResourceTypeSchema,
      {
        propsSchema: AWSQueueInlinePolicyPropsSchema,
        requestSchema: AWSQueueInlinePolicyRequestSchema,
        outputsSchema: AWSQueueInlinePolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSQueueInlinePolicyResource =
      createAWSQueueInlinePolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
