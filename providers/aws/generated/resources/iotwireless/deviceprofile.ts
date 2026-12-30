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

const FactoryPresetFreq = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1000000),
  Schema.isLessThanOrEqualTo(16700000).annotate({
    expected: "a value less than or equal to 16700000",
    identifier: "FactoryPresetFreq",
  }),
);

const LoRaWANDeviceProfile = Schema.Struct({
  SupportsClassB: Schema.optionalKey(Schema.Boolean),
  ClassBTimeout: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  PingSlotPeriod: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(128),
      Schema.isLessThanOrEqualTo(4096),
    ),
  ),
  PingSlotDr: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
  PingSlotFreq: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1000000),
      Schema.isLessThanOrEqualTo(16700000),
    ),
  ),
  SupportsClassC: Schema.optionalKey(Schema.Boolean),
  ClassCTimeout: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  MacVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(64)),
  ),
  RegParamsRevision: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(64)),
  ),
  RxDelay1: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
  RxDrOffset1: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(7),
    ),
  ),
  RxFreq2: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1000000),
      Schema.isLessThanOrEqualTo(16700000),
    ),
  ),
  RxDataRate2: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
  FactoryPresetFreqsList: Schema.optionalKey(
    Schema.Array(FactoryPresetFreq).check(Schema.isMaxLength(20)),
  ),
  MaxEirp: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
  MaxDutyCycle: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  SupportsJoin: Schema.optionalKey(Schema.Boolean),
  RfRegion: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(64))),
  Supports32BitFCnt: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LoRaWANDeviceProfile" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of service profile" }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
  LoRaWAN: Schema.optionalKey(LoRaWANDeviceProfile),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the device profile.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSDeviceProfileProps = typeof AWSDeviceProfilePropsSchema.Type;

export const AWSDeviceProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "deviceprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["LoRaWAN"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDeviceProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeviceProfileResourceSchema,
);

export type AWSDeviceProfileOutputs = typeof AWSDeviceProfileOutputsSchema.Type;

export const AWSDeviceProfileOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Service profile Arn. Returned after successful create.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Service profile Id. Returned after successful create.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
});

export type AWSDeviceProfileRequest = typeof AWSDeviceProfileRequestSchema.Type;

export const AWSDeviceProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSDeviceProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeviceProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("deviceprofile"),
});

/**
 * The AWSDeviceProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeviceProfileResource<
  Props = AWSDeviceProfileProps,
> extends ResourceDeclaration<
  typeof AWSDeviceProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDeviceProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDeviceProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeviceProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeviceProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeviceProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeviceProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeviceProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeviceProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeviceProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeviceProfileResource(fields);
}

/**
 * The AWSDeviceProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeviceProfile = Effect.fn("AWSDeviceProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeviceProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeviceProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeviceProfileResourceTypeSchema,
      {
        propsSchema: AWSDeviceProfilePropsSchema,
        requestSchema: AWSDeviceProfileRequestSchema,
        outputsSchema: AWSDeviceProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeviceProfileResource =
      createAWSDeviceProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
