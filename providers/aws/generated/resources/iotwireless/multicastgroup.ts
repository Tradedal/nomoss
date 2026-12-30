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
  RfRegion: Schema.String.annotate({
    description: "Multicast group LoRaWAN RF region",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  DlClass: Schema.String.annotate({
    description: "Multicast group LoRaWAN DL Class",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  NumberOfDevicesRequested: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Multicast group number of devices requested. Returned after successful read.",
    }).check(Schema.isInt()),
  ),
  NumberOfDevicesInGroup: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Multicast group number of devices in group. Returned after successful read.",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "LoRaWAN" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of Multicast group" }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Multicast group description",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  LoRaWAN: LoRaWAN,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the Multicast group.",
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
});

export type AWSMulticastGroupProps = typeof AWSMulticastGroupPropsSchema.Type;

export const AWSMulticastGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "multicastgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSMulticastGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMulticastGroupResourceSchema,
);

export type AWSMulticastGroupOutputs =
  typeof AWSMulticastGroupOutputsSchema.Type;

export const AWSMulticastGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Multicast group arn. Returned after successful create.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Multicast group id. Returned after successful create.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "Multicast group status. Returned after successful read.",
    }),
  ),
});

export type AWSMulticastGroupRequest =
  typeof AWSMulticastGroupRequestSchema.Type;

export const AWSMulticastGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSMulticastGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMulticastGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("multicastgroup"),
});

/**
 * The AWSMulticastGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMulticastGroupResource<
  Props = AWSMulticastGroupProps,
> extends ResourceDeclaration<
  typeof AWSMulticastGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMulticastGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMulticastGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSMulticastGroupOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMulticastGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMulticastGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMulticastGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMulticastGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMulticastGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMulticastGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMulticastGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMulticastGroupResource(fields);
}

/**
 * The AWSMulticastGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMulticastGroup = Effect.fn("AWSMulticastGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMulticastGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMulticastGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMulticastGroupResourceTypeSchema,
      {
        propsSchema: AWSMulticastGroupPropsSchema,
        requestSchema: AWSMulticastGroupRequestSchema,
        outputsSchema: AWSMulticastGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMulticastGroupResource =
      createAWSMulticastGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
