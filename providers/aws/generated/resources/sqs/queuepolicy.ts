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
    "The URLs of the queues to which you want to add the policy. You can use the ``Ref`` function to specify an ``AWS::SQS::Queue`` resource.",
});

export type AWSQueuePolicyProps = typeof AWSQueuePolicyPropsSchema.Type;

export const AWSQueuePolicyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "sqs",
    resource: "queuepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSQueuePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyDocument: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "A policy document that contains the permissions for the specified SQS queues. For more information about SQS policies, see [Using custom policies with the access policy language](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-creating-custom-policies.html) in the *Developer Guide*.",
    }),
    Queues: ResourceInputItems,
  }),
  AWSQueuePolicyResourceSchema,
);

export type AWSQueuePolicyOutputs = typeof AWSQueuePolicyOutputsSchema.Type;

export const AWSQueuePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSQueuePolicyRequest = typeof AWSQueuePolicyRequestSchema.Type;

export const AWSQueuePolicyRequestSchema = Schema.Struct({
  PolicyDocument: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "A policy document that contains the permissions for the specified SQS queues. For more information about SQS policies, see [Using custom policies with the access policy language](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-creating-custom-policies.html) in the *Developer Guide*.",
  }),
  Queues: ResourceInputItems,
});

/**
 * The AWSQueuePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueuePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sqs"),
  resource: Schema.tag("queuepolicy"),
});

/**
 * The AWSQueuePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueuePolicyResource<
  Props = AWSQueuePolicyProps,
> extends ResourceDeclaration<
  typeof AWSQueuePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSQueuePolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQueuePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSQueuePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQueuePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueuePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQueuePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueuePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueuePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueuePolicyResource(fields);
}

/**
 * The AWSQueuePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueuePolicy = Effect.fn("AWSQueuePolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSQueuePolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSQueuePolicyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSQueuePolicyResourceTypeSchema,
    {
      propsSchema: AWSQueuePolicyPropsSchema,
      requestSchema: AWSQueuePolicyRequestSchema,
      outputsSchema: AWSQueuePolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSQueuePolicyResource = createAWSQueuePolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
