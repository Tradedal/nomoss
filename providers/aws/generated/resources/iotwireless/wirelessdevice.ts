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
  new globalThis.RegExp("[a-fA-F0-9]{32}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-fA-F0-9]{16}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-fA-F0-9]{8}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9-_]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-f0-9]{16}", "u"),
);

const OtaaV11 = Schema.Struct({
  AppKey: Schema.String.check(resourcePattern_1),
  NwkKey: Schema.String.check(resourcePattern_1),
  JoinEui: Schema.String.check(resourcePattern_2),
}).annotate({ identifier: "OtaaV11" });

const OtaaV10x = Schema.Struct({
  AppKey: Schema.String.check(resourcePattern_1),
  AppEui: Schema.String.check(resourcePattern_2),
}).annotate({ identifier: "OtaaV10x" });

const SessionKeysAbpV11 = Schema.Struct({
  FNwkSIntKey: Schema.String.check(resourcePattern_1),
  SNwkSIntKey: Schema.String.check(resourcePattern_1),
  NwkSEncKey: Schema.String.check(resourcePattern_1),
  AppSKey: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "SessionKeysAbpV11" });

const AbpV11 = Schema.Struct({
  DevAddr: Schema.String.check(resourcePattern_3),
  SessionKeys: SessionKeysAbpV11,
}).annotate({ identifier: "AbpV11" });

const SessionKeysAbpV10x = Schema.Struct({
  NwkSKey: Schema.String.check(resourcePattern_1),
  AppSKey: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "SessionKeysAbpV10x" });

const AbpV10x = Schema.Struct({
  DevAddr: Schema.String.check(resourcePattern_3),
  SessionKeys: SessionKeysAbpV10x,
}).annotate({ identifier: "AbpV10x" });

const Application = Schema.Struct({
  DestinationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_4),
  ),
  FPort: Schema.optionalKey(
    Schema.Number.annotate({ description: "The Fport value." }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(223),
    ),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      "SemtechGeolocation",
      "SemtechGNSS",
      "SemtechGNSSNG",
      "SemtechWiFi",
    ]).annotate({
      description:
        "Application type, which can be specified to obtain real-time position information of your LoRaWAN device.",
    }),
  ),
}).annotate({
  description:
    "LoRaWAN application configuration, which can be used to perform geolocation.",
  identifier: "Application",
});

const FPorts = Schema.Struct({
  Applications: Schema.optionalKey(
    Schema.Array(Application)
      .annotate({
        description:
          "A list of optional LoRaWAN application information, which can be used for geolocation.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({ identifier: "FPorts" });

const LoRaWANDevice = Schema.Union(
  [
    Schema.Struct({
      DevEui: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
      DeviceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      ServiceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      OtaaV11: OtaaV11,
      OtaaV10x: Schema.optionalKey(OtaaV10x),
      AbpV11: Schema.optionalKey(AbpV11),
      AbpV10x: Schema.optionalKey(AbpV10x),
      FPorts: Schema.optionalKey(FPorts),
    }),
    Schema.Struct({
      DevEui: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
      DeviceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      ServiceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      OtaaV11: Schema.optionalKey(OtaaV11),
      OtaaV10x: OtaaV10x,
      AbpV11: Schema.optionalKey(AbpV11),
      AbpV10x: Schema.optionalKey(AbpV10x),
      FPorts: Schema.optionalKey(FPorts),
    }),
    Schema.Struct({
      DevEui: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
      DeviceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      ServiceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      OtaaV11: Schema.optionalKey(OtaaV11),
      OtaaV10x: Schema.optionalKey(OtaaV10x),
      AbpV11: AbpV11,
      AbpV10x: Schema.optionalKey(AbpV10x),
      FPorts: Schema.optionalKey(FPorts),
    }),
    Schema.Struct({
      DevEui: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
      DeviceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      ServiceProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      OtaaV11: Schema.optionalKey(OtaaV11),
      OtaaV10x: Schema.optionalKey(OtaaV10x),
      AbpV11: Schema.optionalKey(AbpV11),
      AbpV10x: AbpV10x,
      FPorts: Schema.optionalKey(FPorts),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "LoRaWANDevice" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Type: Schema.Literals(["Sidewalk", "LoRaWAN"]).annotate({
    description: "Wireless device type, currently only Sidewalk and LoRa",
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Wireless device name" }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Wireless device description",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  DestinationName: Schema.String.annotate({
    description: "Wireless device destination name",
  }).check(Schema.isMaxCodePoints(128)),
  LoRaWAN: Schema.optionalKey(LoRaWANDevice),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the device. Currently not supported, will not create if tags are passed.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  ThingArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Thing arn. Passed into update to associate Thing with Wireless device.",
    }),
  ),
  LastUplinkReceivedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time when the most recent uplink was received.",
    }),
  ),
  Positioning: Schema.optionalKey(
    Schema.Literals(["Enabled", "Disabled"]).annotate({
      description:
        "FPort values for the GNSS, stream, and ClockSync functions of the positioning information.",
    }),
  ),
});

export type AWSWirelessDeviceProps = typeof AWSWirelessDevicePropsSchema.Type;

export const AWSWirelessDeviceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "wirelessdevice",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSWirelessDevicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWirelessDeviceResourceSchema,
);

export type AWSWirelessDeviceOutputs =
  typeof AWSWirelessDeviceOutputsSchema.Type;

export const AWSWirelessDeviceOutputsSchema = Schema.Struct({
  ThingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Thing Arn. If there is a Thing created, this can be returned with a Get call.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Wireless device Id. Returned after successful create.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Wireless device arn. Returned after successful create.",
    }),
  ),
});

export type AWSWirelessDeviceRequest =
  typeof AWSWirelessDeviceRequestSchema.Type;

export const AWSWirelessDeviceRequestSchema = ResourceInputProperties;

/**
 * The AWSWirelessDeviceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWirelessDeviceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("wirelessdevice"),
});

/**
 * The AWSWirelessDeviceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWirelessDeviceResource<
  Props = AWSWirelessDeviceProps,
> extends ResourceDeclaration<
  typeof AWSWirelessDeviceResourceTypeSchema.Type,
  Props
> {
  /**
   * The ThingName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ThingName() {
    return this.readOutput(
      "ThingName",
      Schema.requiredKey(AWSWirelessDeviceOutputsSchema.fields.ThingName),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWirelessDeviceOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWirelessDeviceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWirelessDeviceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWirelessDeviceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWirelessDeviceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWirelessDeviceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWirelessDeviceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWirelessDeviceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWirelessDeviceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWirelessDeviceResource(fields);
}

/**
 * The AWSWirelessDevice function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWirelessDevice = Effect.fn("AWSWirelessDevice")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWirelessDeviceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWirelessDevicePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWirelessDeviceResourceTypeSchema,
      {
        propsSchema: AWSWirelessDevicePropsSchema,
        requestSchema: AWSWirelessDeviceRequestSchema,
        outputsSchema: AWSWirelessDeviceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWirelessDeviceResource =
      createAWSWirelessDeviceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
