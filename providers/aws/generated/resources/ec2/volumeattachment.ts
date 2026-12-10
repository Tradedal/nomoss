// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

type VolumeId = string;
const VolumeId = Schema.String.annotate({
  description: "The ID of the Amazon EBS volume",
  identifier: "VolumeId",
});
type InstanceId = string;
const InstanceId = Schema.String.annotate({
  description: "The ID of the instance to which the volume attaches",
  identifier: "InstanceId",
});
type Device = string;
const Device = Schema.String.annotate({
  description: "The device name",
  identifier: "Device",
});
type EbsCardIndex = number;
const EbsCardIndex = Schema.Number.annotate({
  description:
    "The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card index is 0.",
}).check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "EbsCardIndex",
  }),
);
export interface AWSVolumeAttachmentProps {
  readonly VolumeId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "volume";
      }>
    | VolumeId;
  readonly InstanceId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "instance";
      }>
    | InstanceId;
  readonly Device?: Device;
  readonly EbsCardIndex?: EbsCardIndex;
}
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
export interface AWSVolumeAttachmentOutputs {
  readonly VolumeId: VolumeId;
  readonly InstanceId: InstanceId;
}
export const AWSVolumeAttachmentOutputsSchema = Schema.Struct({
  VolumeId: VolumeId,
  InstanceId: InstanceId,
});
export interface AWSVolumeAttachmentRequest {
  readonly VolumeId: VolumeId;
  readonly InstanceId: InstanceId;
  readonly Device?: Device;
  readonly EbsCardIndex?: EbsCardIndex;
}
export const AWSVolumeAttachmentRequestSchema = Schema.Struct({
  VolumeId: VolumeId,
  InstanceId: InstanceId,
  Device: Schema.optionalKey(Device),
  EbsCardIndex: Schema.optionalKey(EbsCardIndex),
});
/**
 * The AWSVolumeAttachmentRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSVolumeAttachmentRelationshipIssues = [];
export const AWSVolumeAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("volumeattachment"),
});
/**
 * The AWSVolumeAttachmentResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSVolumeAttachment resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSVolumeAttachment = Effect.fn("AWSVolumeAttachment")(
  function* (input: { logicalId: string; props: AWSVolumeAttachmentProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSVolumeAttachmentPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSVolumeAttachmentResourceTypeSchema, {
      propsSchema: AWSVolumeAttachmentPropsSchema,
      requestSchema: AWSVolumeAttachmentRequestSchema,
      outputsSchema: AWSVolumeAttachmentOutputsSchema,
      props,
    });
    const resource: AWSVolumeAttachmentResource =
      createAWSVolumeAttachmentDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
