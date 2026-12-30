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

const PreferredChannelPipeline = Schema.Literals([
  "CURRENTLY_ACTIVE",
  "PIPELINE_0",
  "PIPELINE_1",
]).annotate({
  description:
    'Indicates which pipeline is preferred by the multiplex for program ingest.\nIf set to \\"PIPELINE_0\\" or \\"PIPELINE_1\\" and an unhealthy ingest causes the multiplex to switch to the non-preferred pipeline,\nit will switch back once that ingest is healthy again. If set to \\"CURRENTLY_ACTIVE\\",\nit will not switch back to the other pipeline based on it recovering to a healthy state,\nit will only switch if the active pipeline becomes unhealthy.\n',
  identifier: "PreferredChannelPipeline",
});

const MultiplexProgramServiceDescriptor = Schema.Struct({
  ProviderName: Schema.String.annotate({
    description: "Name of the provider.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ServiceName: Schema.String.annotate({
    description: "Name of the service.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Transport stream service descriptor configuration for the Multiplex program.",
  identifier: "MultiplexProgramServiceDescriptor",
});

const MultiplexStatmuxVideoSettings = Schema.Struct({
  MaximumBitrate: Schema.optionalKey(
    Schema.Number.annotate({ description: "Maximum statmux bitrate." }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(100000),
      Schema.isLessThanOrEqualTo(100000000),
    ),
  ),
  MinimumBitrate: Schema.optionalKey(
    Schema.Number.annotate({ description: "Minimum statmux bitrate." }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(100000),
      Schema.isLessThanOrEqualTo(100000000),
    ),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The purpose of the priority is to use a combination of the\\nmultiplex rate control algorithm and the QVBR capability of the\\nencoder to prioritize the video quality of some channels in a\\nmultiplex over others.  Channels that have a higher priority will\\nget higher video quality at the expense of the video quality of\\nother channels in the multiplex with lower priority.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-5),
      Schema.isLessThanOrEqualTo(5),
    ),
  ),
}).annotate({
  description: "Statmux rate control settings",
  identifier: "MultiplexStatmuxVideoSettings",
});

const MultiplexVideoSettings = Schema.Union(
  [
    Schema.Struct({
      ConstantBitrate: Schema.Number.annotate({
        description:
          "The constant bitrate configuration for the video encode.\nWhen this field is defined, StatmuxSettings must be undefined.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(100000),
        Schema.isLessThanOrEqualTo(100000000),
      ),
    }).annotate({
      description: "The video configuration for each program in a multiplex.",
    }),
    Schema.Struct({ StatmuxSettings: MultiplexStatmuxVideoSettings }).annotate({
      description: "The video configuration for each program in a multiplex.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MultiplexVideoSettings" });

const MultiplexProgramSettings = Schema.Struct({
  PreferredChannelPipeline: Schema.optionalKey(PreferredChannelPipeline),
  ProgramNumber: Schema.Number.annotate({
    description: "Unique program number.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ),
  ServiceDescriptor: Schema.optionalKey(MultiplexProgramServiceDescriptor),
  VideoSettings: Schema.optionalKey(MultiplexVideoSettings),
}).annotate({
  description: "Multiplex Program settings configuration.",
  identifier: "MultiplexProgramSettings",
});

const MultiplexProgramPacketIdentifiersMap = Schema.Struct({
  AudioPids: Schema.optionalKey(Schema.Array(Schema.Int)),
  DvbSubPids: Schema.optionalKey(Schema.Array(Schema.Int)),
  DvbTeletextPid: Schema.optionalKey(Schema.Int),
  EtvPlatformPid: Schema.optionalKey(Schema.Int),
  EtvSignalPid: Schema.optionalKey(Schema.Int),
  KlvDataPids: Schema.optionalKey(Schema.Array(Schema.Int)),
  PcrPid: Schema.optionalKey(Schema.Int),
  PmtPid: Schema.optionalKey(Schema.Int),
  PrivateMetadataPid: Schema.optionalKey(Schema.Int),
  Scte27Pids: Schema.optionalKey(Schema.Array(Schema.Int)),
  Scte35Pid: Schema.optionalKey(Schema.Int),
  TimedMetadataPid: Schema.optionalKey(Schema.Int),
  VideoPid: Schema.optionalKey(Schema.Int),
}).annotate({
  description: "Packet identifiers map for a given Multiplex program.",
  identifier: "MultiplexProgramPacketIdentifiersMap",
});

const MultiplexProgramPipelineDetail = Schema.Struct({
  ActiveChannelPipeline: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifies the channel pipeline that is currently active for the pipeline (identified by PipelineId) in the multiplex.",
    }),
  ),
  PipelineId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifies a specific pipeline in the multiplex.",
    }),
  ),
}).annotate({
  description: "The current source for one of the pipelines in the multiplex.",
  identifier: "MultiplexProgramPipelineDetail",
});

const ResourceInputProperties = Schema.Struct({
  MultiplexId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the multiplex that the program belongs to.",
    }),
  ),
  MultiplexProgramSettings: Schema.optionalKey(MultiplexProgramSettings),
  PreferredChannelPipeline: Schema.optionalKey(PreferredChannelPipeline),
  PacketIdentifiersMap: Schema.optionalKey(
    MultiplexProgramPacketIdentifiersMap,
  ),
  PipelineDetails: Schema.optionalKey(
    Schema.Array(MultiplexProgramPipelineDetail).annotate({
      description:
        "Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.",
    }),
  ),
  ProgramName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the multiplex program.",
    }),
  ),
});

export type AWSMultiplexprogramProps =
  typeof AWSMultiplexprogramPropsSchema.Type;

export const AWSMultiplexprogramResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "medialive",
    resource: "multiplexprogram",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ProgramName"], ["MultiplexId"]],
    },
    primaryIdentifier: ["/properties/ProgramName", "/properties/MultiplexId"],
  });

export const AWSMultiplexprogramPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMultiplexprogramResourceSchema,
);

export type AWSMultiplexprogramOutputs =
  typeof AWSMultiplexprogramOutputsSchema.Type;

export const AWSMultiplexprogramOutputsSchema = Schema.Struct({
  ChannelId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MediaLive channel associated with the program.",
    }),
  ),
  ProgramName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the multiplex program.",
    }),
  ),
  MultiplexId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the multiplex that the program belongs to.",
    }),
  ),
});

export type AWSMultiplexprogramRequest =
  typeof AWSMultiplexprogramRequestSchema.Type;

export const AWSMultiplexprogramRequestSchema = ResourceInputProperties;

/**
 * The AWSMultiplexprogramResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMultiplexprogramResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("multiplexprogram"),
});

/**
 * The AWSMultiplexprogramResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMultiplexprogramResource<
  Props = AWSMultiplexprogramProps,
> extends ResourceDeclaration<
  typeof AWSMultiplexprogramResourceTypeSchema.Type,
  Props
> {
  /**
   * The ChannelId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelId() {
    return this.readOutput(
      "ChannelId",
      Schema.requiredKey(AWSMultiplexprogramOutputsSchema.fields.ChannelId),
    );
  }
  /**
   * The ProgramName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProgramName() {
    return this.readOutput(
      "ProgramName",
      Schema.requiredKey(AWSMultiplexprogramOutputsSchema.fields.ProgramName),
    );
  }
  /**
   * The MultiplexId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MultiplexId() {
    return this.readOutput(
      "MultiplexId",
      Schema.requiredKey(AWSMultiplexprogramOutputsSchema.fields.MultiplexId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMultiplexprogramOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMultiplexprogramOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMultiplexprogramDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMultiplexprogramDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMultiplexprogramResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMultiplexprogramResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMultiplexprogramResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMultiplexprogramResource(fields);
}

/**
 * The AWSMultiplexprogram function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMultiplexprogram = Effect.fn("AWSMultiplexprogram")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMultiplexprogramProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMultiplexprogramPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMultiplexprogramResourceTypeSchema,
      {
        propsSchema: AWSMultiplexprogramPropsSchema,
        requestSchema: AWSMultiplexprogramRequestSchema,
        outputsSchema: AWSMultiplexprogramOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMultiplexprogramResource =
      createAWSMultiplexprogramDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
