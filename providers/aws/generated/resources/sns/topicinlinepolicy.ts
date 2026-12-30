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

export type AWSTopicInlinePolicyProps =
  typeof AWSTopicInlinePolicyPropsSchema.Type;

export const AWSTopicInlinePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sns",
    resource: "topicinlinepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TopicArn"]],
    },
    primaryIdentifier: ["/properties/TopicArn"],
  });

export const AWSTopicInlinePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "A policy document that contains permissions to add to the specified SNS topics.",
    }),
    TopicArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sns"),
            resource: Schema.Literal("topic"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TopicArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the topic to which you want to add the policy.",
      }),
    ]),
  }),
  AWSTopicInlinePolicyResourceSchema,
);

export type AWSTopicInlinePolicyOutputs =
  typeof AWSTopicInlinePolicyOutputsSchema.Type;

export const AWSTopicInlinePolicyOutputsSchema = Schema.Struct({
  TopicArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the topic to which you want to add the policy.",
  }),
});

export type AWSTopicInlinePolicyRequest =
  typeof AWSTopicInlinePolicyRequestSchema.Type;

export const AWSTopicInlinePolicyRequestSchema = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A policy document that contains permissions to add to the specified SNS topics.",
  }),
  TopicArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the topic to which you want to add the policy.",
  }),
});

/**
 * The AWSTopicInlinePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTopicInlinePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sns"),
  resource: Schema.tag("topicinlinepolicy"),
});

/**
 * The AWSTopicInlinePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTopicInlinePolicyResource<
  Props = AWSTopicInlinePolicyProps,
> extends ResourceDeclaration<
  typeof AWSTopicInlinePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The TopicArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TopicArn() {
    return this.readOutput(
      "TopicArn",
      AWSTopicInlinePolicyOutputsSchema.fields.TopicArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTopicInlinePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTopicInlinePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTopicInlinePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTopicInlinePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTopicInlinePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicInlinePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTopicInlinePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTopicInlinePolicyResource(fields);
}

/**
 * The AWSTopicInlinePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTopicInlinePolicy = Effect.fn("AWSTopicInlinePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTopicInlinePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTopicInlinePolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTopicInlinePolicyResourceTypeSchema,
      {
        propsSchema: AWSTopicInlinePolicyPropsSchema,
        requestSchema: AWSTopicInlinePolicyRequestSchema,
        outputsSchema: AWSTopicInlinePolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTopicInlinePolicyResource =
      createAWSTopicInlinePolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
