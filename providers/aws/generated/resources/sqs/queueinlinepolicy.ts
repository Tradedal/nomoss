// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSQueueInlinePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sqs"),
  resource: Schema.Literal("queueinlinepolicy"),
});

/**
 * The AWSQueueInlinePolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSQueueInlinePolicyResource<
  Props = AWSQueueInlinePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sqs";
  readonly resource: "queueinlinepolicy";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "sqs",
        resource: "queueinlinepolicy",
      },
    });
  }
  /**
   * The Queue getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Queue(): Required<AWSQueueInlinePolicyOutputs>["Queue"] {
    const value: Required<AWSQueueInlinePolicyOutputs>["Queue"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Queue",
        AWSQueueInlinePolicyOutputsSchema.fields.Queue,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSQueueInlinePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSQueueInlinePolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSQueueInlinePolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSQueueInlinePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueInlinePolicyResource<Props> {
  const resource: AWSQueueInlinePolicyResource<Props> =
    new AWSQueueInlinePolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSQueueInlinePolicy = Effect.fn("AWSQueueInlinePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSQueueInlinePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSQueueInlinePolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSQueueInlinePolicyResourceTypeSchema, {
      propsSchema: AWSQueueInlinePolicyPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSQueueInlinePolicyRequestSchema,
      outputsSchema: AWSQueueInlinePolicyOutputsSchema,
      props,
    });
    const resource: AWSQueueInlinePolicyResource =
      createAWSQueueInlinePolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
