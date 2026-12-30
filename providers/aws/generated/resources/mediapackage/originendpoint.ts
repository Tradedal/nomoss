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
  new globalThis.RegExp("^[0-9a-fA-F]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-_]+$", "u"),
);

const Authorization = Schema.Struct({
  SecretsRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.",
  }),
  CdnIdentifierSecret: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.",
  }),
}).annotate({
  description: "CDN Authorization credentials",
  identifier: "Authorization",
});

const AdsOnDeliveryRestrictions = Schema.Literals([
  "NONE",
  "RESTRICTED",
  "UNRESTRICTED",
  "BOTH",
]).annotate({
  description:
    'This setting allows the delivery restriction flags on SCTE-35 segmentation descriptors to determine whether a message signals an ad.  Choosing "NONE" means no SCTE-35 messages become ads.  Choosing "RESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that contain delivery restrictions will be treated as ads.  Choosing "UNRESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that do not contain delivery restrictions will be treated as ads.  Choosing "BOTH" means all SCTE-35 messages of the types specified in AdTriggers will be treated as ads.  Note that Splice Insert messages do not have these flags and are always treated as ads if specified in AdTriggers.',
  identifier: "AdsOnDeliveryRestrictions",
});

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

const SpekeKeyProvider = Schema.Struct({
  ResourceId: Schema.String.annotate({
    description: "The resource ID to include in key requests.",
  }),
  SystemIds: Schema.Array(Schema.String).annotate({
    description: "The system IDs to include in key requests.",
  }),
  Url: Schema.String.annotate({
    description: "The URL of the external key provider service.",
  }),
  RoleArn: Schema.String.annotate({
    description:
      "An Amazon Resource Name (ARN) of an IAM role that AWS Elemental MediaPackage will assume when accessing the key provider service.",
  }),
  CertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Amazon Resource Name (ARN) of a Certificate Manager certificate that MediaPackage will use for enforcing secure end-to-end data transfer with the key provider service.",
    }),
  ),
  EncryptionContractConfiguration: Schema.optionalKey(
    EncryptionContractConfiguration,
  ),
}).annotate({
  description:
    "A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.",
  identifier: "SpekeKeyProvider",
});

const HlsEncryption = Schema.Struct({
  EncryptionMethod: Schema.optionalKey(
    Schema.Literals(["AES_128", "SAMPLE_AES"]).annotate({
      description: "The encryption method to use.",
    }),
  ),
  ConstantInitializationVector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A constant initialization vector for encryption (optional). When not specified the initialization vector will be periodically rotated.",
    }),
  ),
  KeyRotationIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Interval (in seconds) between each encryption key rotation.",
    }).check(Schema.isInt()),
  ),
  RepeatExtXKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, the EXT-X-KEY tag will be repeated in output manifests.",
    }),
  ),
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description: "An HTTP Live Streaming (HLS) encryption configuration.",
  identifier: "HlsEncryption",
});

const StreamSelection = Schema.Struct({
  MinVideoBitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum video bitrate (bps) to include in output.",
    }).check(Schema.isInt()),
  ),
  MaxVideoBitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum video bitrate (bps) to include in output.",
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

const HlsPackage = Schema.Struct({
  SegmentDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Duration (in seconds) of each fragment. Actual fragments will be rounded to the nearest multiple of the source fragment duration.",
    }).check(Schema.isInt()),
  ),
  PlaylistWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Time window (in seconds) contained in each parent manifest.",
    }).check(Schema.isInt()),
  ),
  PlaylistType: Schema.optionalKey(
    Schema.Literals(["NONE", "EVENT", "VOD"]).annotate({
      description:
        'The HTTP Live Streaming (HLS) playlist type. When either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE entry will be included in the media playlist.',
    }),
  ),
  AdMarkers: Schema.optionalKey(
    Schema.Literals([
      "NONE",
      "SCTE35_ENHANCED",
      "PASSTHROUGH",
      "DATERANGE",
    ]).annotate({
      description:
        'This setting controls how ad markers are included in the packaged OriginEndpoint. "NONE" will omit all SCTE-35 ad markers from the output. "PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad markers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest. "SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35 messages in the input source. "DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events in HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value that is greater than 0.',
    }),
  ),
  AdTriggers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "SPLICE_INSERT",
        "BREAK",
        "PROVIDER_ADVERTISEMENT",
        "DISTRIBUTOR_ADVERTISEMENT",
        "PROVIDER_PLACEMENT_OPPORTUNITY",
        "DISTRIBUTOR_PLACEMENT_OPPORTUNITY",
        "PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY",
        "DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY",
      ]),
    ).annotate({
      description:
        "A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no ad markers are output.  Specify multiple items to create ad markers for all of the included message types.",
    }),
  ),
  AdsOnDeliveryRestrictions: Schema.optionalKey(AdsOnDeliveryRestrictions),
  ProgramDateTimeIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag inserted into manifests. Additionally, when an interval is specified ID3Timed Metadata messages will be generated every 5 seconds using the ingest time of the content. If the interval is not specified, or set to 0, then no EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no ID3Timed Metadata messages will be generated. Note that irrespective of this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input, it will be passed through to HLS output.",
    }).check(Schema.isInt()),
  ),
  IncludeIframeOnlyStream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, an I-Frame only stream will be included in the output.",
    }),
  ),
  UseAudioRenditionGroup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, audio streams will be placed in rendition groups in the output.",
    }),
  ),
  IncludeDvbSubtitles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.",
    }),
  ),
  Encryption: Schema.optionalKey(HlsEncryption),
  StreamSelection: Schema.optionalKey(StreamSelection),
}).annotate({
  description: "An HTTP Live Streaming (HLS) packaging configuration.",
  identifier: "HlsPackage",
});

const DashEncryption = Schema.Struct({
  KeyRotationIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Time (in seconds) between each encryption key rotation.",
    }).check(Schema.isInt()),
  ),
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description:
    "A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.",
  identifier: "DashEncryption",
});

const DashPackage = Schema.Struct({
  SegmentDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Duration (in seconds) of each segment. Actual segments will be rounded to the nearest multiple of the source segment duration.",
    }).check(Schema.isInt()),
  ),
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Time window (in seconds) contained in each manifest.",
    }).check(Schema.isInt()),
  ),
  Profile: Schema.optionalKey(
    Schema.Literals([
      "NONE",
      "HBBTV_1_5",
      "HYBRIDCAST",
      "DVB_DASH_2014",
    ]).annotate({
      description:
        'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled.',
    }),
  ),
  MinUpdatePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).",
    }).check(Schema.isInt()),
  ),
  MinBufferTimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Minimum duration (in seconds) that a player will buffer media before starting the presentation.",
    }).check(Schema.isInt()),
  ),
  SuggestedPresentationDelaySeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Duration (in seconds) to delay live content before presentation.",
    }).check(Schema.isInt()),
  ),
  PeriodTriggers: Schema.optionalKey(
    Schema.Array(Schema.Literal("ADS")).annotate({
      description:
        'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not be partitioned into more than one period. If the list contains "ADS", new periods will be created where the Channel source contains SCTE-35 ad markers.',
    }),
  ),
  IncludeIframeOnlyStream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, an I-Frame only stream will be included in the output.",
    }),
  ),
  ManifestLayout: Schema.optionalKey(
    Schema.Literals(["FULL", "COMPACT", "DRM_TOP_LEVEL_COMPACT"]).annotate({
      description:
        "Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.",
    }),
  ),
  SegmentTemplateFormat: Schema.optionalKey(
    Schema.Literals([
      "NUMBER_WITH_TIMELINE",
      "TIME_WITH_TIMELINE",
      "NUMBER_WITH_DURATION",
    ]).annotate({
      description:
        "Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.",
    }),
  ),
  AdTriggers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "SPLICE_INSERT",
        "BREAK",
        "PROVIDER_ADVERTISEMENT",
        "DISTRIBUTOR_ADVERTISEMENT",
        "PROVIDER_PLACEMENT_OPPORTUNITY",
        "DISTRIBUTOR_PLACEMENT_OPPORTUNITY",
        "PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY",
        "DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY",
      ]),
    ).annotate({
      description:
        "A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no ad markers are output.  Specify multiple items to create ad markers for all of the included message types.",
    }),
  ),
  AdsOnDeliveryRestrictions: Schema.optionalKey(AdsOnDeliveryRestrictions),
  Encryption: Schema.optionalKey(DashEncryption),
  StreamSelection: Schema.optionalKey(StreamSelection),
  UtcTiming: Schema.optionalKey(
    Schema.Literals(["HTTP-XSDATE", "HTTP-ISO", "HTTP-HEAD", "NONE"]).annotate({
      description:
        "Determines the type of UTCTiming included in the Media Presentation Description (MPD)",
    }),
  ),
  UtcTimingUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE",
    }),
  ),
}).annotate({
  description:
    "A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.",
  identifier: "DashPackage",
});

const MssEncryption = Schema.Struct({
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description: "A Microsoft Smooth Streaming (MSS) encryption configuration.",
  identifier: "MssEncryption",
});

const MssPackage = Schema.Struct({
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The time window (in seconds) contained in each manifest.",
    }).check(Schema.isInt()),
  ),
  SegmentDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The duration (in seconds) of each segment.",
    }).check(Schema.isInt()),
  ),
  Encryption: Schema.optionalKey(MssEncryption),
  StreamSelection: Schema.optionalKey(StreamSelection),
}).annotate({
  description: "A Microsoft Smooth Streaming (MSS) packaging configuration.",
  identifier: "MssPackage",
});

const CmafEncryption = Schema.Struct({
  KeyRotationIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Time (in seconds) between each encryption key rotation.",
    }).check(Schema.isInt()),
  ),
  SpekeKeyProvider: SpekeKeyProvider,
  ConstantInitializationVector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting blocks. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).",
    }).check(
      Schema.isMinCodePoints(32),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
  ),
  EncryptionMethod: Schema.optionalKey(
    Schema.Literals(["SAMPLE_AES", "AES_CTR"]).annotate({
      description: "The encryption method used",
    }),
  ),
}).annotate({
  description:
    "A Common Media Application Format (CMAF) encryption configuration.",
  identifier: "CmafEncryption",
});

const HlsManifest = Schema.Struct({
  Id: Schema.String.annotate({
    description:
      "The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.",
  }),
  ManifestName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.",
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the packaged OriginEndpoint for consumption.",
    }),
  ),
  PlaylistWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Time window (in seconds) contained in each parent manifest.",
    }).check(Schema.isInt()),
  ),
  PlaylistType: Schema.optionalKey(
    Schema.Literals(["NONE", "EVENT", "VOD"]).annotate({
      description:
        'The HTTP Live Streaming (HLS) playlist type. When either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE entry will be included in the media playlist.',
    }),
  ),
  AdMarkers: Schema.optionalKey(
    Schema.Literals([
      "NONE",
      "SCTE35_ENHANCED",
      "PASSTHROUGH",
      "DATERANGE",
    ]).annotate({
      description:
        'This setting controls how ad markers are included in the packaged OriginEndpoint. "NONE" will omit all SCTE-35 ad markers from the output. "PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad markers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest. "SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35 messages in the input source. "DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events in HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value that is greater than 0.',
    }),
  ),
  ProgramDateTimeIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag inserted into manifests. Additionally, when an interval is specified ID3Timed Metadata messages will be generated every 5 seconds using the ingest time of the content. If the interval is not specified, or set to 0, then no EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no ID3Timed Metadata messages will be generated. Note that irrespective of this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input, it will be passed through to HLS output.",
    }).check(Schema.isInt()),
  ),
  IncludeIframeOnlyStream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled, an I-Frame only stream will be included in the output.",
    }),
  ),
  AdTriggers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "SPLICE_INSERT",
        "BREAK",
        "PROVIDER_ADVERTISEMENT",
        "DISTRIBUTOR_ADVERTISEMENT",
        "PROVIDER_PLACEMENT_OPPORTUNITY",
        "DISTRIBUTOR_PLACEMENT_OPPORTUNITY",
        "PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY",
        "DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY",
      ]),
    ).annotate({
      description:
        "A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no ad markers are output.  Specify multiple items to create ad markers for all of the included message types.",
    }),
  ),
  AdsOnDeliveryRestrictions: Schema.optionalKey(AdsOnDeliveryRestrictions),
}).annotate({
  description: "A HTTP Live Streaming (HLS) manifest configuration.",
  identifier: "HlsManifest",
});

const CmafPackage = Schema.Struct({
  SegmentDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Duration (in seconds) of each segment. Actual segments will be rounded to the nearest multiple of the source segment duration.",
    }).check(Schema.isInt()),
  ),
  SegmentPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.",
    }),
  ),
  Encryption: Schema.optionalKey(CmafEncryption),
  StreamSelection: Schema.optionalKey(StreamSelection),
  HlsManifests: Schema.optionalKey(
    Schema.Array(HlsManifest).annotate({
      description: "A list of HLS manifest configurations",
    }),
  ),
}).annotate({
  description:
    "A Common Media Application Format (CMAF) packaging configuration.",
  identifier: "CmafPackage",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The ID of the OriginEndpoint.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  ChannelId: Schema.String.annotate({
    description: "The ID of the Channel the OriginEndpoint is associated with.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A short text description of the OriginEndpoint.",
    }),
  ),
  Whitelist: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.",
    }),
  ),
  StartoverWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum duration (seconds) of content to retain for startover playback. If not specified, startover playback will be disabled for the OriginEndpoint.",
    }).check(Schema.isInt()),
  ),
  TimeDelaySeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Amount of delay (seconds) to enforce on the playback of live content. If not specified, there will be no time delay in effect for the OriginEndpoint.",
    }).check(Schema.isInt()),
  ),
  ManifestName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A short string appended to the end of the OriginEndpoint URL.",
    }),
  ),
  Origination: Schema.optionalKey(
    Schema.Literals(["ALLOW", "DENY"]).annotate({
      description:
        "Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint may by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be requested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination",
    }),
  ),
  Authorization: Schema.optionalKey(Authorization),
  HlsPackage: Schema.optionalKey(HlsPackage),
  DashPackage: Schema.optionalKey(DashPackage),
  MssPackage: Schema.optionalKey(MssPackage),
  CmafPackage: Schema.optionalKey(CmafPackage),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A collection of tags associated with a resource",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSOriginEndpointProps = typeof AWSOriginEndpointPropsSchema.Type;

export const AWSOriginEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediapackage",
    resource: "originendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Id"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSOriginEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOriginEndpointResourceSchema,
);

export type AWSOriginEndpointOutputs =
  typeof AWSOriginEndpointOutputsSchema.Type;

export const AWSOriginEndpointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) assigned to the OriginEndpoint.",
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the packaged OriginEndpoint for consumption.",
    }),
  ),
  Id: Schema.String.annotate({
    description: "The ID of the OriginEndpoint.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
});

export type AWSOriginEndpointRequest =
  typeof AWSOriginEndpointRequestSchema.Type;

export const AWSOriginEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSOriginEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOriginEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediapackage"),
  resource: Schema.tag("originendpoint"),
});

/**
 * The AWSOriginEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOriginEndpointResource<
  Props = AWSOriginEndpointProps,
> extends ResourceDeclaration<
  typeof AWSOriginEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOriginEndpointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSOriginEndpointOutputsSchema.fields.Url),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput("Id", AWSOriginEndpointOutputsSchema.fields.Id);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOriginEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOriginEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOriginEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOriginEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOriginEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOriginEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOriginEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOriginEndpointResource(fields);
}

/**
 * The AWSOriginEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOriginEndpoint = Effect.fn("AWSOriginEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOriginEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSOriginEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOriginEndpointResourceTypeSchema,
      {
        propsSchema: AWSOriginEndpointPropsSchema,
        requestSchema: AWSOriginEndpointRequestSchema,
        outputsSchema: AWSOriginEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOriginEndpointResource =
      createAWSOriginEndpointDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
