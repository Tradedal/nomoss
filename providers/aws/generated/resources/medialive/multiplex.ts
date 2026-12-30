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

const MultiplexOutputDestination = Schema.Struct({
  MultiplexMediaConnectOutputDestinationSettings: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        EntitlementArn: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The MediaConnect entitlement ARN available as a Flow source.",
          }).check(Schema.isMinLength(1)),
        ),
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]).annotate({
      description: "Multiplex MediaConnect output destination settings.",
    }),
  ),
}).annotate({
  description: "Multiplex MediaConnect output destination settings.",
  identifier: "MultiplexOutputDestination",
});

const MultiplexSettings = Schema.Struct({
  MaximumVideoBufferDelayMilliseconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum video buffer delay in milliseconds.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(800),
      Schema.isLessThanOrEqualTo(3000),
    ),
  ),
  TransportStreamBitrate: Schema.Number.annotate({
    description: "Transport stream bit rate.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1000000),
    Schema.isLessThanOrEqualTo(100000000),
  ),
  TransportStreamId: Schema.Number.annotate({
    description: "Transport stream ID.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ),
  TransportStreamReservedBitrate: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Transport stream reserved bit rate.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000000),
    ),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "MultiplexSettings",
});

const Tags = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  AvailabilityZones: Schema.Array(Schema.String).annotate({
    description: "A list of availability zones for the multiplex.",
  }),
  Destinations: Schema.optionalKey(
    Schema.Array(MultiplexOutputDestination).annotate({
      description: "A list of the multiplex output destinations.",
    }),
  ),
  MultiplexSettings: MultiplexSettings,
  Name: Schema.String.annotate({ description: "Name of multiplex." }),
  Tags: Schema.optionalKey(
    Schema.Array(Tags).annotate({
      description: "A collection of key-value pairs.",
    }),
  ),
});

export type AWSMultiplexProps = typeof AWSMultiplexPropsSchema.Type;

export const AWSMultiplexResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "multiplex",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AvailabilityZones"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSMultiplexPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMultiplexResourceSchema,
);

export type AWSMultiplexOutputs = typeof AWSMultiplexOutputsSchema.Type;

export const AWSMultiplexOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The unique arn of the multiplex." }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The unique id of the multiplex." }),
  ),
  PipelinesRunningCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of currently healthy pipelines.",
    }).check(Schema.isInt()),
  ),
  ProgramCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of programs in the multiplex.",
    }).check(Schema.isInt()),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "CREATE_FAILED",
      "IDLE",
      "STARTING",
      "RUNNING",
      "RECOVERING",
      "STOPPING",
      "DELETING",
      "DELETED",
    ]),
  ),
});

export type AWSMultiplexRequest = typeof AWSMultiplexRequestSchema.Type;

export const AWSMultiplexRequestSchema = ResourceInputProperties;

/**
 * The AWSMultiplexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMultiplexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("multiplex"),
});

/**
 * The AWSMultiplexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMultiplexResource<
  Props = AWSMultiplexProps,
> extends ResourceDeclaration<
  typeof AWSMultiplexResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMultiplexOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMultiplexOutputsSchema.fields.Id),
    );
  }
  /**
   * The PipelinesRunningCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PipelinesRunningCount() {
    return this.readOutput(
      "PipelinesRunningCount",
      Schema.requiredKey(
        AWSMultiplexOutputsSchema.fields.PipelinesRunningCount,
      ),
    );
  }
  /**
   * The ProgramCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProgramCount() {
    return this.readOutput(
      "ProgramCount",
      Schema.requiredKey(AWSMultiplexOutputsSchema.fields.ProgramCount),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSMultiplexOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMultiplexOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMultiplexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMultiplexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMultiplexDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMultiplexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMultiplexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMultiplexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMultiplexResource(fields);
}

/**
 * The AWSMultiplex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMultiplex = Effect.fn("AWSMultiplex")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMultiplexProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMultiplexPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMultiplexResourceTypeSchema,
    {
      propsSchema: AWSMultiplexPropsSchema,
      requestSchema: AWSMultiplexRequestSchema,
      outputsSchema: AWSMultiplexOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMultiplexResource = createAWSMultiplexDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
