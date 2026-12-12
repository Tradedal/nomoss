// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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
    TopicArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the topic to which you want to add the policy.",
    }),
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

export const AWSTopicInlinePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sns"),
  resource: Schema.Literal("topicinlinepolicy"),
});

/**
 * The AWSTopicInlinePolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSTopicInlinePolicyResource<
  Props = AWSTopicInlinePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sns";
  readonly resource: "topicinlinepolicy";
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
        service: "sns",
        resource: "topicinlinepolicy",
      },
    });
  }
  /**
   * The TopicArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get TopicArn(): Required<AWSTopicInlinePolicyOutputs>["TopicArn"] {
    const value: Required<AWSTopicInlinePolicyOutputs>["TopicArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TopicArn",
        AWSTopicInlinePolicyOutputsSchema.fields.TopicArn,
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
  output<Name extends keyof typeof AWSTopicInlinePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSTopicInlinePolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSTopicInlinePolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSTopicInlinePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicInlinePolicyResource<Props> {
  const resource: AWSTopicInlinePolicyResource<Props> =
    new AWSTopicInlinePolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSTopicInlinePolicy = Effect.fn("AWSTopicInlinePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSTopicInlinePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSTopicInlinePolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSTopicInlinePolicyResourceTypeSchema, {
      propsSchema: AWSTopicInlinePolicyPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSTopicInlinePolicyRequestSchema,
      outputsSchema: AWSTopicInlinePolicyOutputsSchema,
      props,
    });
    const resource: AWSTopicInlinePolicyResource =
      createAWSTopicInlinePolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
