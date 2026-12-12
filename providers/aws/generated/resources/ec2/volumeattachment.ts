// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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
      order: "createBeforeDestroy",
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

export const AWSVolumeAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("volumeattachment"),
});

/**
 * The AWSVolumeAttachmentResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSVolumeAttachmentResource<
  Props = AWSVolumeAttachmentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "volumeattachment";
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
        service: "ec2",
        resource: "volumeattachment",
      },
    });
  }
  /**
   * The VolumeId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get VolumeId(): Required<AWSVolumeAttachmentOutputs>["VolumeId"] {
    const value: Required<AWSVolumeAttachmentOutputs>["VolumeId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "VolumeId",
        AWSVolumeAttachmentOutputsSchema.fields.VolumeId,
      );
    return value;
  }
  /**
   * The InstanceId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get InstanceId(): Required<AWSVolumeAttachmentOutputs>["InstanceId"] {
    const value: Required<AWSVolumeAttachmentOutputs>["InstanceId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "InstanceId",
        AWSVolumeAttachmentOutputsSchema.fields.InstanceId,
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
  output<Name extends keyof typeof AWSVolumeAttachmentOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSVolumeAttachmentOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSVolumeAttachmentDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSVolumeAttachmentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVolumeAttachmentResource<Props> {
  const resource: AWSVolumeAttachmentResource<Props> =
    new AWSVolumeAttachmentResource<Props>(key, props, binding);
  return resource;
}

export const AWSVolumeAttachment = Effect.fn("AWSVolumeAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSVolumeAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSVolumeAttachmentPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSVolumeAttachmentResourceTypeSchema, {
      propsSchema: AWSVolumeAttachmentPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSVolumeAttachmentRequestSchema,
      outputsSchema: AWSVolumeAttachmentOutputsSchema,
      props,
    });
    const resource: AWSVolumeAttachmentResource =
      createAWSVolumeAttachmentDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
