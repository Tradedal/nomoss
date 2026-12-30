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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:channel\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals(["NORMAL", "LOW"]).annotate({
  description: "Channel latency mode.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "STANDARD",
  "BASIC",
  "ADVANCED_SD",
  "ADVANCED_HD",
]).annotate({
  description:
    "Channel type, which determines the allowable resolution and bitrate. If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of key-value pairs that contain metadata for the asset model.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ResourceInputAlternatives_2 = Schema.Literals([
  "",
  "HIGHER_BANDWIDTH_DELIVERY",
  "CONSTRAINED_BANDWIDTH_DELIVERY",
]).annotate({
  description:
    'Optional transcode preset for the channel. This is selectable only for ADVANCED_HD and ADVANCED_SD channel types. For those channel types, the default preset is HIGHER_BANDWIDTH_DELIVERY. For other channel types (BASIC and STANDARD), preset is the empty string ("").',
});

const MultitrackInputConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether multitrack input is enabled. Can be set to true only if channel type is STANDARD. Setting enabled to true with any other channel type will cause an exception. If true, then policy, maximumResolution, and containerFormat are required, and containerFormat must be set to FRAGMENTED_MP4. Default: false.",
    }),
  ),
  MaximumResolution: Schema.optionalKey(
    Schema.Literals(["SD", "HD", "FULL_HD"]).annotate({
      description:
        "Maximum resolution for multitrack input. Required if enabled is true.",
    }),
  ),
  Policy: Schema.optionalKey(
    Schema.Literals(["ALLOW", "REQUIRE"]).annotate({
      description:
        "Indicates whether multitrack input is allowed or required. Required if enabled is true.",
    }),
  ),
}).annotate({ identifier: "MultitrackInputConfiguration" });

const ResourceInputAlternatives_3 = Schema.Literals([
  "TS",
  "FRAGMENTED_MP4",
]).annotate({
  description:
    "Indicates which content-packaging format is used (MPEG-TS or fMP4). If multitrackInputConfiguration is specified and enabled is true, then containerFormat is required and must be set to FRAGMENTED_MP4. Otherwise, containerFormat may be set to TS or FRAGMENTED_MP4. Default: TS.",
});

export type AWSChannelProps = typeof AWSChannelPropsSchema.Type;

export const AWSChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ivs",
  resource: "channel",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSChannelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "Channel" }).check(
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    Authorized: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the channel is authorized.",
      }),
    ),
    InsecureIngest: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the channel allows insecure ingest.",
      }),
    ),
    LatencyMode: Schema.optionalKey(ResourceInputAlternatives),
    Type: Schema.optionalKey(ResourceInputAlternatives_1),
    Tags: Schema.optionalKey(ResourceInputItems),
    RecordingConfigurationArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ivs"),
              resource: Schema.Literal("recordingconfiguration"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            'Recording Configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (recording is disabled).',
        }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
      ]),
    ),
    Preset: Schema.optionalKey(ResourceInputAlternatives_2),
    MultitrackInputConfiguration: Schema.optionalKey(
      MultitrackInputConfiguration,
    ),
    ContainerFormat: Schema.optionalKey(ResourceInputAlternatives_3),
  }),
  AWSChannelResourceSchema,
);

export type AWSChannelOutputs = typeof AWSChannelOutputsSchema.Type;

export const AWSChannelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Channel ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  PlaybackUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "Channel Playback URL." }),
  ),
  IngestEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Channel ingest endpoint, part of the definition of an ingest server, used when you set up streaming software.",
    }),
  ),
});

export type AWSChannelRequest = typeof AWSChannelRequestSchema.Type;

export const AWSChannelRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Channel" }).check(
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  Authorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the channel is authorized.",
    }),
  ),
  InsecureIngest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the channel allows insecure ingest.",
    }),
  ),
  LatencyMode: Schema.optionalKey(ResourceInputAlternatives),
  Type: Schema.optionalKey(ResourceInputAlternatives_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  RecordingConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Recording Configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (recording is disabled).',
    }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  ),
  Preset: Schema.optionalKey(ResourceInputAlternatives_2),
  MultitrackInputConfiguration: Schema.optionalKey(
    MultitrackInputConfiguration,
  ),
  ContainerFormat: Schema.optionalKey(ResourceInputAlternatives_3),
});

/**
 * The AWSChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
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
   * The PlaybackUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PlaybackUrl() {
    return this.readOutput(
      "PlaybackUrl",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.PlaybackUrl),
    );
  }
  /**
   * The IngestEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IngestEndpoint() {
    return this.readOutput(
      "IngestEndpoint",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.IngestEndpoint),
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
