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
  new globalThis.RegExp(
    "^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const LoRaWANGateway = Schema.Struct({
  GatewayEui: Schema.String.check(resourcePattern_1),
  RfRegion: Schema.String.check(Schema.isMaxCodePoints(64)),
}).annotate({ identifier: "LoRaWANGateway" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of Wireless Gateway." }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of Wireless Gateway.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the gateway.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  LoRaWAN: LoRaWANGateway,
  ThingArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Thing Arn. Passed into Update to associate a Thing with the Wireless Gateway.",
    }),
  ),
  ThingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Thing Name. If there is a Thing created, this can be returned with a Get call.",
    }),
  ),
  LastUplinkReceivedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time when the most recent uplink was received.",
    }),
  ),
});

export type AWSWirelessGatewayProps = typeof AWSWirelessGatewayPropsSchema.Type;

export const AWSWirelessGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "wirelessgateway",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSWirelessGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWirelessGatewayResourceSchema,
);

export type AWSWirelessGatewayOutputs =
  typeof AWSWirelessGatewayOutputsSchema.Type;

export const AWSWirelessGatewayOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Id for Wireless Gateway. Returned upon successful create.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Arn for Wireless Gateway. Returned upon successful create.",
    }),
  ),
});

export type AWSWirelessGatewayRequest =
  typeof AWSWirelessGatewayRequestSchema.Type;

export const AWSWirelessGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSWirelessGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWirelessGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("wirelessgateway"),
});

/**
 * The AWSWirelessGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWirelessGatewayResource<
  Props = AWSWirelessGatewayProps,
> extends ResourceDeclaration<
  typeof AWSWirelessGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWirelessGatewayOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWirelessGatewayOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWirelessGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWirelessGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWirelessGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWirelessGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWirelessGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWirelessGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWirelessGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWirelessGatewayResource(fields);
}

/**
 * The AWSWirelessGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWirelessGateway = Effect.fn("AWSWirelessGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWirelessGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWirelessGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWirelessGatewayResourceTypeSchema,
      {
        propsSchema: AWSWirelessGatewayPropsSchema,
        requestSchema: AWSWirelessGatewayRequestSchema,
        outputsSchema: AWSWirelessGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWirelessGatewayResource =
      createAWSWirelessGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
