// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\S\\s]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^((?!aws:)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$", "u"),
);

const Device = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the device" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(40),
      resourcePattern_1,
    ),
  ),
  DeviceName: Schema.String.annotate({
    description: "The name of the device",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_2,
  ),
  IotThingName: Schema.optionalKey(
    Schema.String.annotate({
      description: "AWS Internet of Things (IoT) object name.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_3),
  ),
}).annotate({
  description: "Edge device you want to create",
  identifier: "Device",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.annotate({
    description:
      "The key value of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_5),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DeviceFleetName: Schema.String.annotate({
    description: "The name of the edge device fleet",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_6,
  ),
  Device: Schema.optionalKey(Device),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Associate tags with the resource",
    }),
  ),
});

const Device_1 = Schema.Struct({
  DeviceName: Schema.String.annotate({
    description: "The name of the device",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_2,
  ),
}).annotate({
  description: "Edge device you want to create",
  identifier: "Device_1",
});

export type AWSDeviceProps = typeof AWSDevicePropsSchema.Type;

export const AWSDeviceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "device",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Device", "DeviceName"]],
  },
  primaryIdentifier: ["/properties/Device/DeviceName"],
});

export const AWSDevicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeviceResourceSchema,
);

export type AWSDeviceOutputs = typeof AWSDeviceOutputsSchema.Type;

export const AWSDeviceOutputsSchema = Schema.Struct({
  Device: Schema.optionalKey(Device_1),
});

export type AWSDeviceRequest = typeof AWSDeviceRequestSchema.Type;

export const AWSDeviceRequestSchema = ResourceInputProperties;

/**
 * The AWSDeviceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeviceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("device"),
});

/**
 * The AWSDeviceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeviceResource<
  Props = AWSDeviceProps,
> extends ResourceDeclaration<typeof AWSDeviceResourceTypeSchema.Type, Props> {
  /**
   * The Device getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Device() {
    return this.readOutput(
      "Device",
      Schema.requiredKey(AWSDeviceOutputsSchema.fields.Device),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeviceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDeviceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeviceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeviceDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDeviceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeviceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeviceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeviceResource(fields);
}

/**
 * The AWSDevice function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDevice = Effect.fn("AWSDevice")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeviceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDevicePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeviceResourceTypeSchema,
    {
      propsSchema: AWSDevicePropsSchema,
      requestSchema: AWSDeviceRequestSchema,
      outputsSchema: AWSDeviceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeviceResource = createAWSDeviceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
