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

/**
 * The AWSTopicPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTopicPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sns"),
  resource: Schema.tag("topicpolicy"),
});

/**
 * The AWSTopicPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTopicPolicyResource<
  Props = AWSTopicPolicyProps,
> extends ResourceDeclaration<
  typeof AWSTopicPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTopicPolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTopicPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTopicPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTopicPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTopicPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTopicPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTopicPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTopicPolicyResource(fields);
}

/**
 * The AWSTopicPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTopicPolicy = Effect.fn("AWSTopicPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTopicPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTopicPolicyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTopicPolicyResourceTypeSchema,
    {
      propsSchema: AWSTopicPolicyPropsSchema,
      requestSchema: AWSTopicPolicyRequestSchema,
      outputsSchema: AWSTopicPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTopicPolicyResource = createAWSTopicPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
