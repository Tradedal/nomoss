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

const EncryptionContractConfiguration = Schema.Struct({
  PresetSpeke20Audio: Schema.Literals([
    "PRESET-AUDIO-1",
    "PRESET-AUDIO-2",
    "PRESET-AUDIO-3",
    "SHARED",
    "UNENCRYPTED",
  ]).annotate({ description: "A collection of audio encryption presets." }),
  PresetSpeke20Video: Schema.Literals([
    "PRESET-VIDEO-1",
    "PRESET-VIDEO-2",
    "PRESET-VIDEO-3",
    "PRESET-VIDEO-4",
    "PRESET-VIDEO-5",
    "PRESET-VIDEO-6",
    "PRESET-VIDEO-7",
    "PRESET-VIDEO-8",
    "SHARED",
    "UNENCRYPTED",
  ]).annotate({ description: "A collection of video encryption presets." }),
}).annotate({
  description:
    "The configuration to use for encrypting one or more content tracks separately for endpoints that use SPEKE 2.0.",
  identifier: "EncryptionContractConfiguration",
});

const RoleArn = Schema.String.annotate({
  description:
    "An Amazon Resource Name (ARN) of an IAM role that AWS Elemental MediaPackage will assume when accessing the key provider service.",
  identifier: "RoleArn",
});

const SpekeKeyProvider = Schema.Struct({
  EncryptionContractConfiguration: Schema.optionalKey(
    EncryptionContractConfiguration,
  ),
  RoleArn: RoleArn,
  SystemIds: Schema.Array(Schema.String).annotate({
    description: "The system IDs to include in key requests.",
  }),
  Url: Schema.String.annotate({
    description: "The URL of the external key provider service.",
  }),
}).annotate({
  description:
    "A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.",
  identifier: "SpekeKeyProvider",
});

const CmafEncryption = Schema.Struct({
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description: "A CMAF encryption configuration.",
  identifier: "CmafEncryption",
});

const ManifestName = Schema.String.annotate({
  description: "An optional string to include in the name of the manifest.",
  identifier: "ManifestName",
});

const StreamSelection = Schema.Struct({
  MaxVideoBitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum video bitrate (bps) to include in output.",
    }).check(Schema.isInt()),
  ),
  MinVideoBitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum video bitrate (bps) to include in output.",
    }).check(Schema.isInt()),
  ),
  StreamOrder: Schema.optionalKey(
    Schema.Literals([
      "ORIGINAL",
      "VIDEO_BITRATE_ASCENDING",
      "VIDEO_BITRATE_DESCENDING",
    ]).annotate({
      description:
        "A directive that determines the order of streams in the output.",
    }),
  ),
}).annotate({
  description: "A StreamSelection configuration.",
  identifier: "StreamSelection",
});

const HlsManifest = Schema.Struct({
  AdMarkers: Schema.optionalKey(
    Schema.Literals(["NONE", "SCTE35_ENHANCED", "PASSTHROUGH"]).annotate({
      description:
        'This setting controls how ad markers are included in the packaged OriginEndpoint. "NONE" will omit all SCTE-35 ad markers from the output. "PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad markers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest. "SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35 messages in the input source.',
    }),
  ),
  IncludeIframeOnlyStream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, an I-Frame only stream will be included in the output.",
    }),
  ),
  ManifestName: Schema.optionalKey(ManifestName),
  ProgramDateTimeIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag inserted into manifests. Additionally, when an interval is specified ID3Timed Metadata messages will be generated every 5 seconds using the ingest time of the content. If the interval is not specified, or set to 0, then no EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no ID3Timed Metadata messages will be generated. Note that irrespective of this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input, it will be passed through to HLS output.",
    }).check(Schema.isInt()),
  ),
  RepeatExtXKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, the EXT-X-KEY tag will be repeated in output manifests.",
    }),
  ),
  StreamSelection: Schema.optionalKey(StreamSelection),
}).annotate({
  description: "An HTTP Live Streaming (HLS) manifest configuration.",
  identifier: "HlsManifest",
});

const SegmentDurationSeconds = Schema.Number.annotate({
  description:
    "Duration (in seconds) of each fragment. Actual fragments will be rounded to the nearest multiple of the source fragment duration.",
}).check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "SegmentDurationSeconds",
  }),
);

const CmafPackage = Schema.Struct({
  Encryption: Schema.optionalKey(CmafEncryption),
  HlsManifests: Schema.Array(HlsManifest).annotate({
    description: "A list of HLS manifest configurations.",
  }),
  SegmentDurationSeconds: Schema.optionalKey(SegmentDurationSeconds),
  IncludeEncoderConfigurationInSegments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.",
    }),
  ),
}).annotate({
  description: "A CMAF packaging configuration.",
  identifier: "CmafPackage",
});

const DashManifest = Schema.Struct({
  ManifestLayout: Schema.optionalKey(
    Schema.Literals(["FULL", "COMPACT"]).annotate({
      description:
        "Determines the position of some tags in the Media Presentation Description (MPD). When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation. When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.",
    }),
  ),
  ManifestName: Schema.optionalKey(ManifestName),
  MinBufferTimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Minimum duration (in seconds) that a player will buffer media before starting the presentation.",
    }).check(Schema.isInt()),
  ),
  Profile: Schema.optionalKey(
    Schema.Literals(["NONE", "HBBTV_1_5"]).annotate({
      description:
        'The Dynamic Adaptive Streaming over HTTP (DASH) profile type. When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled.',
    }),
  ),
  ScteMarkersSource: Schema.optionalKey(
    Schema.Literals(["SEGMENTS", "MANIFEST"]).annotate({
      description:
        "The source of scte markers used. When set to SEGMENTS, the scte markers are sourced from the segments of the ingested content. When set to MANIFEST, the scte markers are sourced from the manifest of the ingested content.",
    }),
  ),
  StreamSelection: Schema.optionalKey(StreamSelection),
}).annotate({
  description: "A DASH manifest configuration.",
  identifier: "DashManifest",
});

const DashEncryption = Schema.Struct({
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description:
    "A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.",
  identifier: "DashEncryption",
});

const DashPackage = Schema.Struct({
  DashManifests: Schema.Array(DashManifest).annotate({
    description: "A list of DASH manifest configurations.",
  }),
  Encryption: Schema.optionalKey(DashEncryption),
  PeriodTriggers: Schema.optionalKey(
    Schema.Array(Schema.Literal("ADS")).annotate({
      description:
        'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not be partitioned into more than one period. If the list contains "ADS", new periods will be created where the Asset contains SCTE-35 ad markers.',
    }),
  ),
  SegmentDurationSeconds: Schema.optionalKey(SegmentDurationSeconds),
  SegmentTemplateFormat: Schema.optionalKey(
    Schema.Literals([
      "NUMBER_WITH_TIMELINE",
      "TIME_WITH_TIMELINE",
      "NUMBER_WITH_DURATION",
    ]).annotate({
      description:
        "Determines the type of SegmentTemplate included in the Media Presentation Description (MPD). When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs. When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.",
    }),
  ),
  IncludeEncoderConfigurationInSegments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.",
    }),
  ),
  IncludeIframeOnlyStream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, an I-Frame only stream will be included in the output.",
    }),
  ),
}).annotate({
  description:
    "A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.",
  identifier: "DashPackage",
});

const HlsEncryption = Schema.Struct({
  ConstantInitializationVector: Schema.optionalKey(
    Schema.String.annotate({
      description: "An HTTP Live Streaming (HLS) encryption configuration.",
    }),
  ),
  EncryptionMethod: Schema.optionalKey(
    Schema.Literals(["AES_128", "SAMPLE_AES"]).annotate({
      description: "The encryption method to use.",
    }),
  ),
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description: "An HTTP Live Streaming (HLS) encryption configuration.",
  identifier: "HlsEncryption",
});

const HlsPackage = Schema.Struct({
  Encryption: Schema.optionalKey(HlsEncryption),
  HlsManifests: Schema.Array(HlsManifest).annotate({
    description: "A list of HLS manifest configurations.",
  }),
  IncludeDvbSubtitles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.",
    }),
  ),
  SegmentDurationSeconds: Schema.optionalKey(SegmentDurationSeconds),
  UseAudioRenditionGroup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, audio streams will be placed in rendition groups in the output.",
    }),
  ),
}).annotate({
  description: "An HTTP Live Streaming (HLS) packaging configuration.",
  identifier: "HlsPackage",
});

const MssEncryption = Schema.Struct({
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description: "A CMAF encryption configuration.",
  identifier: "MssEncryption",
});

const MssManifest = Schema.Struct({
  ManifestName: Schema.optionalKey(ManifestName),
  StreamSelection: Schema.optionalKey(StreamSelection),
}).annotate({
  description: "A Microsoft Smooth Streaming (MSS) manifest configuration.",
  identifier: "MssManifest",
});

const MssPackage = Schema.Struct({
  Encryption: Schema.optionalKey(MssEncryption),
  MssManifests: Schema.Array(MssManifest).annotate({
    description: "A list of MSS manifest configurations.",
  }),
  SegmentDurationSeconds: Schema.optionalKey(SegmentDurationSeconds),
}).annotate({
  description: "A Microsoft Smooth Streaming (MSS) PackagingConfiguration.",
  identifier: "MssPackage",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The ID of the PackagingConfiguration.",
  }),
  PackagingGroupId: Schema.String.annotate({
    description: "The ID of a PackagingGroup.",
  }),
  CmafPackage: Schema.optionalKey(CmafPackage),
  DashPackage: Schema.optionalKey(DashPackage),
  HlsPackage: Schema.optionalKey(HlsPackage),
  MssPackage: Schema.optionalKey(MssPackage),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A collection of tags associated with a resource",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSPackagingConfigurationProps =
  typeof AWSPackagingConfigurationPropsSchema.Type;

export const AWSPackagingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediapackage",
    resource: "packagingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Id"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSPackagingConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPackagingConfigurationResourceSchema,
);

export type AWSPackagingConfigurationOutputs =
  typeof AWSPackagingConfigurationOutputsSchema.Type;

export const AWSPackagingConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the PackagingConfiguration.",
    }),
  ),
  Id: Schema.String.annotate({
    description: "The ID of the PackagingConfiguration.",
  }),
});

export type AWSPackagingConfigurationRequest =
  typeof AWSPackagingConfigurationRequestSchema.Type;

export const AWSPackagingConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSPackagingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPackagingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediapackage"),
  resource: Schema.tag("packagingconfiguration"),
});

/**
 * The AWSPackagingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPackagingConfigurationResource<
  Props = AWSPackagingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSPackagingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPackagingConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      AWSPackagingConfigurationOutputsSchema.fields.Id,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPackagingConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPackagingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPackagingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPackagingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPackagingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPackagingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPackagingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPackagingConfigurationResource(fields);
}

/**
 * The AWSPackagingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPackagingConfiguration = Effect.fn("AWSPackagingConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPackagingConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPackagingConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPackagingConfigurationResourceTypeSchema,
      {
        propsSchema: AWSPackagingConfigurationPropsSchema,
        requestSchema: AWSPackagingConfigurationRequestSchema,
        outputsSchema: AWSPackagingConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPackagingConfigurationResource =
      createAWSPackagingConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
