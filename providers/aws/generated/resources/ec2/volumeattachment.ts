// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const VolumeId = Schema.String.annotate({
  description: "The ID of the Amazon EBS volume",
  identifier: "VolumeId",
});

const InstanceId = Schema.String.annotate({
  description: "The ID of the instance to which the volume attaches",
  identifier: "InstanceId",
});

const Device = Schema.String.annotate({
  description: "The device name",
  identifier: "Device",
});

const EbsCardIndex = Schema.Number.annotate({
  description:
    "The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card index is 0.",
}).check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "EbsCardIndex",
  }),
);

export type AWSVolumeAttachmentProps =
  typeof AWSVolumeAttachmentPropsSchema.Type;

export const AWSVolumeAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "volumeattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["Device"], ["InstanceId"], ["VolumeId"], ["EbsCardIndex"]],
    },
    primaryIdentifier: ["/properties/VolumeId", "/properties/InstanceId"],
  });

export const AWSVolumeAttachmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    VolumeId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("volume"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VolumeId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      VolumeId,
    ]),
    InstanceId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["InstanceId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      InstanceId,
    ]),
    Device: Schema.optionalKey(Device),
    EbsCardIndex: Schema.optionalKey(EbsCardIndex),
  }),
  AWSVolumeAttachmentResourceSchema,
);

export type AWSVolumeAttachmentOutputs =
  typeof AWSVolumeAttachmentOutputsSchema.Type;

export const AWSVolumeAttachmentOutputsSchema = Schema.Struct({
  VolumeId: VolumeId,
  InstanceId: InstanceId,
});

export type AWSVolumeAttachmentRequest =
  typeof AWSVolumeAttachmentRequestSchema.Type;

export const AWSVolumeAttachmentRequestSchema = Schema.Struct({
  VolumeId: VolumeId,
  InstanceId: InstanceId,
  Device: Schema.optionalKey(Device),
  EbsCardIndex: Schema.optionalKey(EbsCardIndex),
});

/**
 * The AWSVolumeAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVolumeAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("volumeattachment"),
});

/**
 * The AWSVolumeAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVolumeAttachmentResource<
  Props = AWSVolumeAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSVolumeAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The VolumeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VolumeId() {
    return this.readOutput(
      "VolumeId",
      AWSVolumeAttachmentOutputsSchema.fields.VolumeId,
    );
  }
  /**
   * The InstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceId() {
    return this.readOutput(
      "InstanceId",
      AWSVolumeAttachmentOutputsSchema.fields.InstanceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVolumeAttachmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVolumeAttachmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVolumeAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVolumeAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVolumeAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVolumeAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVolumeAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVolumeAttachmentResource(fields);
}

/**
 * The AWSVolumeAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVolumeAttachment = Effect.fn("AWSVolumeAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVolumeAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVolumeAttachmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVolumeAttachmentResourceTypeSchema,
      {
        propsSchema: AWSVolumeAttachmentPropsSchema,
        requestSchema: AWSVolumeAttachmentRequestSchema,
        outputsSchema: AWSVolumeAttachmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVolumeAttachmentResource =
      createAWSVolumeAttachmentDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
