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

const LoRaWAN = Schema.Struct({
  StartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "FUOTA task LoRaWAN start time",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  RfRegion: Schema.String.annotate({
    description: "FUOTA task LoRaWAN RF region",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
}).annotate({ identifier: "LoRaWAN" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of FUOTA task" }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "FUOTA task description" }).check(
      Schema.isMaxCodePoints(2048),
    ),
  ),
  LoRaWAN: LoRaWAN,
  FirmwareUpdateImage: Schema.String.annotate({
    description: "FUOTA task firmware update image binary S3 link",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  FirmwareUpdateRole: Schema.String.annotate({
    description: "FUOTA task firmware IAM role for reading S3",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the FUOTA task.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  AssociateWirelessDevice: Schema.optionalKey(
    Schema.String.annotate({
      description: "Wireless device to associate. Only for update request.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  DisassociateWirelessDevice: Schema.optionalKey(
    Schema.String.annotate({
      description: "Wireless device to disassociate. Only for update request.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  AssociateMulticastGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: "Multicast group to associate. Only for update request.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  DisassociateMulticastGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: "Multicast group to disassociate. Only for update request.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
});

export type AWSFuotaTaskProps = typeof AWSFuotaTaskPropsSchema.Type;

export const AWSFuotaTaskResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotwireless",
  resource: "fuotatask",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSFuotaTaskPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFuotaTaskResourceSchema,
);

export type AWSFuotaTaskOutputs = typeof AWSFuotaTaskOutputsSchema.Type;

export const AWSFuotaTaskOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "FUOTA task arn. Returned after successful create.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "FUOTA task id. Returned after successful create.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  FuotaTaskStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "FUOTA task status. Returned after successful read.",
    }),
  ),
});

export type AWSFuotaTaskRequest = typeof AWSFuotaTaskRequestSchema.Type;

export const AWSFuotaTaskRequestSchema = ResourceInputProperties;

/**
 * The AWSFuotaTaskResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFuotaTaskResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("fuotatask"),
});

/**
 * The AWSFuotaTaskResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFuotaTaskResource<
  Props = AWSFuotaTaskProps,
> extends ResourceDeclaration<
  typeof AWSFuotaTaskResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFuotaTaskOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFuotaTaskOutputsSchema.fields.Id),
    );
  }
  /**
   * The FuotaTaskStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FuotaTaskStatus() {
    return this.readOutput(
      "FuotaTaskStatus",
      Schema.requiredKey(AWSFuotaTaskOutputsSchema.fields.FuotaTaskStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFuotaTaskOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFuotaTaskOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFuotaTaskDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFuotaTaskDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFuotaTaskResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFuotaTaskResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFuotaTaskResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFuotaTaskResource(fields);
}

/**
 * The AWSFuotaTask function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFuotaTask = Effect.fn("AWSFuotaTask")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFuotaTaskProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFuotaTaskPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFuotaTaskResourceTypeSchema,
    {
      propsSchema: AWSFuotaTaskPropsSchema,
      requestSchema: AWSFuotaTaskRequestSchema,
      outputsSchema: AWSFuotaTaskOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFuotaTaskResource = createAWSFuotaTaskDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
