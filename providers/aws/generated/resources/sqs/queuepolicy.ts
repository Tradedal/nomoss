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

export const AWSQueuePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sqs"),
  resource: Schema.Literal("queuepolicy"),
});

/**
 * The AWSQueuePolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSQueuePolicyResource<
  Props = AWSQueuePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sqs";
  readonly resource: "queuepolicy";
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
        resource: "queuepolicy",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSQueuePolicyOutputs>["Id"] {
    const value: Required<AWSQueuePolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSQueuePolicyOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSQueuePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSQueuePolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSQueuePolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSQueuePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueuePolicyResource<Props> {
  const resource: AWSQueuePolicyResource<Props> =
    new AWSQueuePolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSQueuePolicy = Effect.fn("AWSQueuePolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSQueuePolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSQueuePolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSQueuePolicyResourceTypeSchema, {
    propsSchema: AWSQueuePolicyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSQueuePolicyRequestSchema,
    outputsSchema: AWSQueuePolicyOutputsSchema,
    props,
  });
  const resource: AWSQueuePolicyResource = createAWSQueuePolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
