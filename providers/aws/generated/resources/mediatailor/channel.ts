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

const SlateSource = Schema.Struct({
  SourceLocationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The name of the source location where the slate VOD source is stored.</p>",
    }),
  ),
  VodSourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.</p>",
    }),
  ),
}).annotate({
  description: "<p>Slate VOD source configuration.</p>",
  identifier: "SlateSource",
});

const LogType = Schema.Literal("AS_RUN").annotate({ identifier: "LogType" });

const LogConfigurationForChannel = Schema.Struct({
  LogTypes: Schema.optionalKey(
    Schema.Array(LogType).annotate({ description: "<p>The log types.</p>" }),
  ),
}).annotate({
  description: "<p>The log configuration for the channel.</p>",
  identifier: "LogConfigurationForChannel",
});

const DashPlaylistSettings = Schema.Struct({
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.</p>",
    }).check(Schema.isFinite()),
  ),
  MinBufferTimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Minimum amount of content (measured in seconds) that a player must keep available in the buffer. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.</p>",
    }).check(Schema.isFinite()),
  ),
  MinUpdatePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Minimum amount of time (in seconds) that the player should wait before requesting updates to the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.</p>",
    }).check(Schema.isFinite()),
  ),
  SuggestedPresentationDelaySeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Amount of time (in seconds) that the player should be from the live point at the end of the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.</p>",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "<p>Dash manifest configuration parameters.</p>",
  identifier: "DashPlaylistSettings",
});

const AdMarkupType = Schema.Literals(["DATERANGE", "SCTE35_ENHANCED"]).annotate(
  { identifier: "AdMarkupType" },
);

const HlsPlaylistSettings = Schema.Struct({
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.</p>",
    }).check(Schema.isFinite()),
  ),
  AdMarkupType: Schema.optionalKey(
    Schema.Array(AdMarkupType).annotate({
      description:
        "<p>Determines the type of SCTE 35 tags to use in ad markup. Specify <code>DATERANGE</code> to use <code>DATERANGE</code> tags (for live or VOD content). Specify <code>SCTE35_ENHANCED</code> to use <code>EXT-X-CUE-OUT</code> and <code>EXT-X-CUE-IN</code> tags (for VOD content only).</p>",
    }),
  ),
}).annotate({
  description: "<p>HLS playlist configuration parameters.</p>",
  identifier: "HlsPlaylistSettings",
});

const RequestOutputItem = Schema.Struct({
  DashPlaylistSettings: Schema.optionalKey(DashPlaylistSettings),
  HlsPlaylistSettings: Schema.optionalKey(HlsPlaylistSettings),
  ManifestName: Schema.String.annotate({
    description:
      "<p>The name of the manifest for the channel. The name appears in the <code>PlaybackUrl</code>.</p>",
  }),
  SourceGroup: Schema.String.annotate({
    description:
      "<p>A string used to match which <code>HttpPackageConfiguration</code> is used for each <code>VodSource</code>.</p>",
  }),
}).annotate({
  description: "<p>The output configuration for this channel.</p>",
  identifier: "RequestOutputItem",
});

const PlaybackMode = Schema.Literals(["LOOP", "LINEAR"]).annotate({
  identifier: "PlaybackMode",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const Tier = Schema.Literals(["BASIC", "STANDARD"]).annotate({
  identifier: "Tier",
});

const TimeShiftConfiguration = Schema.Struct({
  MaxTimeDelaySeconds: Schema.Number.annotate({
    description:
      "<p>The maximum time delay for time-shifted viewing. The minimum allowed maximum time delay is 0 seconds, and the maximum allowed maximum time delay is 21600 seconds (6 hours).</p>",
  }).check(Schema.isFinite()),
}).annotate({
  description: "<p>The configuration for time-shifted viewing.</p>",
  identifier: "TimeShiftConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  Audiences: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "<p>The list of audiences defined in channel.</p>",
    }),
  ),
  ChannelName: Schema.String,
  FillerSlate: Schema.optionalKey(SlateSource),
  LogConfiguration: Schema.optionalKey(LogConfigurationForChannel),
  Outputs: Schema.Array(RequestOutputItem).annotate({
    description: "<p>The channel's output properties.</p>",
  }),
  PlaybackMode: PlaybackMode,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to assign to the channel." })
      .check(Schema.isUnique()),
  ),
  Tier: Schema.optionalKey(Tier),
  TimeShiftConfiguration: Schema.optionalKey(TimeShiftConfiguration),
});

export type AWSChannelProps = typeof AWSChannelPropsSchema.Type;

export const AWSChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediatailor",
  resource: "channel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ChannelName"], ["Tier"]],
  },
  primaryIdentifier: ["/properties/ChannelName"],
});

export const AWSChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSChannelResourceSchema,
);

export type AWSChannelOutputs = typeof AWSChannelOutputsSchema.Type;

export const AWSChannelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>The ARN of the channel.</p>" }),
  ),
  ChannelName: Schema.String,
});

export type AWSChannelRequest = typeof AWSChannelRequestSchema.Type;

export const AWSChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediatailor"),
  resource: Schema.tag("channel"),
});

/**
 * The AWSChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelResource<
  Props = AWSChannelProps,
> extends ResourceDeclaration<typeof AWSChannelResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ChannelName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelName() {
    return this.readOutput(
      "ChannelName",
      AWSChannelOutputsSchema.fields.ChannelName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChannelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelResource(fields);
}

/**
 * The AWSChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannel = Effect.fn("AWSChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSChannelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSChannelResourceTypeSchema,
    {
      propsSchema: AWSChannelPropsSchema,
      requestSchema: AWSChannelRequestSchema,
      outputsSchema: AWSChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSChannelResource = createAWSChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
