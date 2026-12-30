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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a device resource.",
  identifier: "Tag",
});

const AWSLocation = Schema.Struct({
  Zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.",
    }),
  ),
  SubnetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the subnet that the device is located in.",
    }),
  ),
}).annotate({
  description: "The Amazon Web Services location of the device, if applicable.",
  identifier: "AWSLocation",
});

const Location = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.String.annotate({ description: "The physical address." }),
  ),
  Latitude: Schema.optionalKey(
    Schema.String.annotate({ description: "The latitude." }),
  ),
  Longitude: Schema.optionalKey(
    Schema.String.annotate({ description: "The longitude." }),
  ),
}).annotate({ description: "The site location.", identifier: "Location" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the device." }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the device." })
      .check(Schema.isUnique()),
  ),
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  AWSLocation: Schema.optionalKey(AWSLocation),
  Location: Schema.optionalKey(Location),
  Model: Schema.optionalKey(
    Schema.String.annotate({ description: "The device model" }),
  ),
  SerialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "The device serial number." }),
  ),
  SiteId: Schema.optionalKey(
    Schema.String.annotate({ description: "The site ID." }),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ description: "The device type." }),
  ),
  Vendor: Schema.optionalKey(
    Schema.String.annotate({ description: "The device vendor." }),
  ),
});

export type AWSDeviceProps = typeof AWSDevicePropsSchema.Type;

export const AWSDeviceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "networkmanager",
  resource: "device",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["GlobalNetworkId"]],
  },
  primaryIdentifier: ["/properties/GlobalNetworkId", "/properties/DeviceId"],
});

export const AWSDevicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeviceResourceSchema,
);

export type AWSDeviceOutputs = typeof AWSDeviceOutputsSchema.Type;

export const AWSDeviceOutputsSchema = Schema.Struct({
  DeviceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the device." }),
  ),
  DeviceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the device.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the device." }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the device was created.",
    }),
  ),
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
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
  service: Schema.tag("networkmanager"),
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
   * The DeviceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeviceId() {
    return this.readOutput(
      "DeviceId",
      Schema.requiredKey(AWSDeviceOutputsSchema.fields.DeviceId),
    );
  }
  /**
   * The DeviceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeviceArn() {
    return this.readOutput(
      "DeviceArn",
      Schema.requiredKey(AWSDeviceOutputsSchema.fields.DeviceArn),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSDeviceOutputsSchema.fields.State),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDeviceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The GlobalNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalNetworkId() {
    return this.readOutput(
      "GlobalNetworkId",
      AWSDeviceOutputsSchema.fields.GlobalNetworkId,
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
