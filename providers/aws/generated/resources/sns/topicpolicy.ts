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

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The Amazon Resource Names (ARN) of the topics to which you want to add the policy. You can use the ``Ref`` function to specify an ``AWS::SNS::Topic`` resource.",
});

export type AWSTopicPolicyProps = typeof AWSTopicPolicyPropsSchema.Type;

export const AWSTopicPolicyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "sns",
    resource: "topicpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSTopicPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Topics: ResourceInputItems,
    PolicyDocument: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "A policy document that contains permissions to add to the specified SNS topics.",
    }),
  }),
  AWSTopicPolicyResourceSchema,
);

export type AWSTopicPolicyOutputs = typeof AWSTopicPolicyOutputsSchema.Type;

export const AWSTopicPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSTopicPolicyRequest = typeof AWSTopicPolicyRequestSchema.Type;

export const AWSTopicPolicyRequestSchema = Schema.Struct({
  Topics: ResourceInputItems,
  PolicyDocument: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "A policy document that contains permissions to add to the specified SNS topics.",
  }),
});

export const AWSTopicPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sns"),
  resource: Schema.Literal("topicpolicy"),
});

/**
 * The AWSTopicPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSTopicPolicyResource<
  Props = AWSTopicPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sns";
  readonly resource: "topicpolicy";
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
        resource: "topicpolicy",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSTopicPolicyOutputs>["Id"] {
    const value: Required<AWSTopicPolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSTopicPolicyOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSTopicPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSTopicPolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSTopicPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSTopicPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicPolicyResource<Props> {
  const resource: AWSTopicPolicyResource<Props> =
    new AWSTopicPolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSTopicPolicy = Effect.fn("AWSTopicPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSTopicPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSTopicPolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSTopicPolicyResourceTypeSchema, {
    propsSchema: AWSTopicPolicyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSTopicPolicyRequestSchema,
    outputsSchema: AWSTopicPolicyOutputsSchema,
    props,
  });
  const resource: AWSTopicPolicyResource = createAWSTopicPolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
