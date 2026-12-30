// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ConfigSnapshotDeliveryProperties = Schema.Struct({
  DeliveryFrequency: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ConfigSnapshotDeliveryProperties" });

const ResourceInputProperties = Schema.Struct({
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  ConfigSnapshotDeliveryProperties: Schema.optionalKey(
    ConfigSnapshotDeliveryProperties,
  ),
  S3BucketName: Schema.String,
  SnsTopicARN: Schema.optionalKey(Schema.String),
  S3KmsKeyArn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
});

export type AWSDeliveryChannelProps = typeof AWSDeliveryChannelPropsSchema.Type;

export const AWSDeliveryChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "deliverychannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDeliveryChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeliveryChannelResourceSchema,
);

export type AWSDeliveryChannelOutputs =
  typeof AWSDeliveryChannelOutputsSchema.Type;

export const AWSDeliveryChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDeliveryChannelRequest =
  typeof AWSDeliveryChannelRequestSchema.Type;

export const AWSDeliveryChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSDeliveryChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeliveryChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("deliverychannel"),
});

/**
 * The AWSDeliveryChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeliveryChannelResource<
  Props = AWSDeliveryChannelProps,
> extends ResourceDeclaration<
  typeof AWSDeliveryChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDeliveryChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeliveryChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeliveryChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeliveryChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeliveryChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeliveryChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeliveryChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeliveryChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeliveryChannelResource(fields);
}

/**
 * The AWSDeliveryChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeliveryChannel = Effect.fn("AWSDeliveryChannel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeliveryChannelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeliveryChannelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeliveryChannelResourceTypeSchema,
      {
        propsSchema: AWSDeliveryChannelPropsSchema,
        requestSchema: AWSDeliveryChannelRequestSchema,
        outputsSchema: AWSDeliveryChannelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeliveryChannelResource =
      createAWSDeliveryChannelDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
