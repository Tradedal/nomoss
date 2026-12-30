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

export type AWSChannelPolicyProps = typeof AWSChannelPolicyPropsSchema.Type;

export const AWSChannelPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediatailor",
    resource: "channelpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ChannelName"]],
    },
    primaryIdentifier: ["/properties/ChannelName"],
  });

export const AWSChannelPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ChannelName: Schema.String,
    Policy: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "<p>The IAM policy for the channel. IAM policies are used to control access to your channel.</p>",
    }),
  }),
  AWSChannelPolicyResourceSchema,
);

export type AWSChannelPolicyOutputs = typeof AWSChannelPolicyOutputsSchema.Type;

export const AWSChannelPolicyOutputsSchema = Schema.Struct({
  ChannelName: Schema.String,
});

export type AWSChannelPolicyRequest = typeof AWSChannelPolicyRequestSchema.Type;

export const AWSChannelPolicyRequestSchema = Schema.Struct({
  ChannelName: Schema.String,
  Policy: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "<p>The IAM policy for the channel. IAM policies are used to control access to your channel.</p>",
  }),
});

/**
 * The AWSChannelPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediatailor"),
  resource: Schema.tag("channelpolicy"),
});

/**
 * The AWSChannelPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelPolicyResource<
  Props = AWSChannelPolicyProps,
> extends ResourceDeclaration<
  typeof AWSChannelPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The ChannelName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelName() {
    return this.readOutput(
      "ChannelName",
      AWSChannelPolicyOutputsSchema.fields.ChannelName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChannelPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSChannelPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSChannelPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelPolicyResource(fields);
}

/**
 * The AWSChannelPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannelPolicy = Effect.fn("AWSChannelPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSChannelPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSChannelPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSChannelPolicyResourceTypeSchema,
      {
        propsSchema: AWSChannelPolicyPropsSchema,
        requestSchema: AWSChannelPolicyRequestSchema,
        outputsSchema: AWSChannelPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSChannelPolicyResource =
      createAWSChannelPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
