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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("player_params\\.\\w+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const StreamingMediaFileConditioning = Schema.Literals([
  "TRANSCODE",
  "NONE",
]).annotate({ identifier: "StreamingMediaFileConditioning" });

const AdConditioningConfiguration = Schema.Struct({
  StreamingMediaFileConditioning: StreamingMediaFileConditioning,
}).annotate({
  description:
    "<p>The setting that indicates what conditioning MediaTailor will perform on ads that the ad decision server (ADS) returns.</p>",
  identifier: "AdConditioningConfiguration",
});

const AvailSuppression = Schema.Struct({
  Mode: Schema.optionalKey(
    Schema.Literals(["OFF", "BEHIND_LIVE_EDGE", "AFTER_LIVE_EDGE"]).annotate({
      description:
        "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to BEHIND_LIVE_EDGE, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window. When Mode is set to AFTER_LIVE_EDGE, ad suppression is active and MediaTailor won't fill ad breaks that are within the live edge plus the avail suppression value.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
    }),
  ),
  FillPolicy: Schema.optionalKey(
    Schema.Literals(["PARTIAL_AVAIL", "FULL_AVAIL_ONLY"]).annotate({
      description:
        "Defines the policy to apply to the avail suppression mode. BEHIND_LIVE_EDGE will always use the full avail suppression policy. AFTER_LIVE_EDGE mode can be used to invoke partial ad break fills when a session starts mid-break. Valid values are FULL_AVAIL_ONLY and PARTIAL_AVAIL",
    }),
  ),
}).annotate({
  description:
    "The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see Ad Suppression (https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html).",
  identifier: "AvailSuppression",
});

const Bumper = Schema.Struct({
  StartUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL for the start bumper asset.",
    }),
  ),
  EndUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL for the end bumper asset.",
    }),
  ),
}).annotate({
  description:
    "The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see Bumpers (https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html).",
  identifier: "Bumper",
});

const CdnConfiguration = Schema.Struct({
  AdSegmentUrlPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.&lt;region>.amazonaws.com. Then specify the rule's name in this AdSegmentUrlPrefix. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
    }),
  ),
  ContentSegmentUrlPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A content delivery network (CDN) to cache content segments, so that content requests don't always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this ContentSegmentUrlPrefix. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
    }),
  ),
}).annotate({
  description:
    "The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.",
  identifier: "CdnConfiguration",
});

const ConfigurationAliases = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({
  description: "The predefined aliases for dynamic variables.",
  identifier: "ConfigurationAliases",
});

const DashConfiguration = Schema.Struct({
  MpdLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are DISABLED and EMT_DEFAULT. The EMT_DEFAULT setting enables the inclusion of the tag and is the default value.",
    }),
  ),
  OriginManifestType: Schema.optionalKey(
    Schema.Literals(["SINGLE_PERIOD", "MULTI_PERIOD"]).annotate({
      description:
        "The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to SINGLE_PERIOD. The default setting is MULTI_PERIOD. For multi-period manifests, omit this setting or set it to MULTI_PERIOD.",
    }),
  ),
  ManifestEndpointPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL generated by MediaTailor to initiate a DASH playback session. The session uses server-side reporting.",
    }),
  ),
}).annotate({
  description: "The configuration for DASH PUT operations.",
  identifier: "DashConfiguration",
});

const InsertionMode = Schema.Literals([
  "STITCHED_ONLY",
  "PLAYER_SELECT",
]).annotate({ identifier: "InsertionMode" });

const LivePreRollConfiguration = Schema.Struct({
  AdDecisionServerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.",
    }),
  ),
  MaxDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "The configuration for pre-roll ad insertion.",
  identifier: "LivePreRollConfiguration",
});

const AdMarkerPassthrough = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables ad marker passthrough for your configuration.",
    }),
  ),
}).annotate({
  description:
    "For HLS, when set to true, MediaTailor passes through EXT-X-CUE-IN, EXT-X-CUE-OUT, and EXT-X-SPLICEPOINT-SCTE35 ad markers from the origin manifest to the MediaTailor personalized manifest. No logic is applied to these ad markers. For example, if EXT-X-CUE-OUT has a value of 60, but no ads are filled for that ad break, MediaTailor will not set the value to 0.",
  identifier: "AdMarkerPassthrough",
});

const ManifestProcessingRules = Schema.Struct({
  AdMarkerPassthrough: Schema.optionalKey(AdMarkerPassthrough),
}).annotate({
  description:
    "The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.",
  identifier: "ManifestProcessingRules",
});

const HlsConfiguration = Schema.Struct({
  ManifestEndpointPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that is used to initiate a playback session for devices that support Apple HLS. The session uses server-side reporting.",
    }),
  ),
}).annotate({ identifier: "HlsConfiguration" });

const AdsInteractionLog = Schema.Struct({
  ExcludeEventTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Indicates that MediaTailor won't emit the selected events in the logs for playback sessions that are initialized with this configuration.",
    }),
  ),
  PublishOptInEventTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Indicates that MediaTailor emits RAW_ADS_RESPONSE logs for playback sessions that are initialized with this configuration.",
    }),
  ),
}).annotate({ identifier: "AdsInteractionLog" });

const ManifestServiceInteractionLog = Schema.Struct({
  ExcludeEventTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Indicates that MediaTailor won't emit the selected events in the logs for playback sessions that are initialized with this configuration.",
    }),
  ),
}).annotate({ identifier: "ManifestServiceInteractionLog" });

const LogConfiguration = Schema.Struct({
  AdsInteractionLog: Schema.optionalKey(AdsInteractionLog),
  EnabledLoggingStrategies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The method used for collecting logs from AWS Elemental MediaTailor. To configure MediaTailor to send logs directly to Amazon CloudWatch Logs, choose LEGACY_CLOUDWATCH. To configure MediaTailor to send logs to CloudWatch, which then vends the logs to your destination of choice, choose VENDED_LOGS. Supported destinations are CloudWatch Logs log group, Amazon S3 bucket, and Amazon Data Firehose stream. To use vended logs, you must configure the delivery destination in Amazon CloudWatch",
    }),
  ),
  ManifestServiceInteractionLog: Schema.optionalKey(
    ManifestServiceInteractionLog,
  ),
  PercentEnabled: Schema.Number.annotate({
    description:
      "The percentage of session logs that MediaTailor sends to your CloudWatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to 60, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the debug log mode.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({ identifier: "LogConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "The tags to assign to the playback configuration.",
  })
  .check(Schema.isUnique());

const ResourceInputAlternatives = Schema.Literals(["GET", "POST"]).annotate({
  description:
    "Supported HTTP Methods for the request to the Ad Decision Server URL.",
});

const AdDecisionServerConfigurationHttpHeaders = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description:
    "The headers in the request sent to the Ad Decision Server URL. The max length is 10,000 characters.",
  identifier: "AdDecisionServerConfigurationHttpHeaders",
});

const ResourceInputAlternatives_1 = Schema.Literals(["NONE", "GZIP"]).annotate({
  description:
    "The compression type of the request sent to the Ad Decision Server URL. Only the POST HTTP Method permits compression other than NONE.",
});

const HttpRequest = Schema.Struct({
  HttpMethod: Schema.optionalKey(ResourceInputAlternatives),
  Body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The body of the request to the Ad Decision Server URL. The maximum length is 100,000 characters.",
    }),
  ),
  Headers: Schema.optionalKey(AdDecisionServerConfigurationHttpHeaders),
  CompressRequest: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({
  description:
    "The configuration for the request to the Ad Decision Server URL.",
  identifier: "HttpRequest",
});

const AdDecisionServerConfiguration = Schema.Struct({
  HttpRequest: HttpRequest,
}).annotate({
  description:
    "The configuration for the request to the specified Ad Decision Server URL.",
  identifier: "AdDecisionServerConfiguration",
});

const AdDecisionServerConfigurationHttpHeaders_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String,
).annotate({
  description:
    "The headers in the request sent to the Ad Decision Server URL. The max length is 10,000 characters.",
  identifier: "AdDecisionServerConfigurationHttpHeaders_1",
});

const HttpRequest_1 = Schema.Struct({
  HttpMethod: Schema.optionalKey(ResourceInputAlternatives),
  Body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The body of the request to the Ad Decision Server URL. The maximum length is 100,000 characters.",
    }),
  ),
  Headers: Schema.optionalKey(AdDecisionServerConfigurationHttpHeaders_1),
  CompressRequest: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({
  description:
    "The configuration for the request to the Ad Decision Server URL.",
  identifier: "HttpRequest_1",
});

const AdDecisionServerConfiguration_1 = Schema.Struct({
  HttpRequest: HttpRequest_1,
}).annotate({
  description:
    "The configuration for the request to the specified Ad Decision Server URL.",
  identifier: "AdDecisionServerConfiguration_1",
});

export type AWSPlaybackConfigurationProps =
  typeof AWSPlaybackConfigurationPropsSchema.Type;

export const AWSPlaybackConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediatailor",
    resource: "playbackconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSPlaybackConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdConditioningConfiguration: Schema.optionalKey(
      AdConditioningConfiguration,
    ),
    AdDecisionServerUrl: Schema.String.annotate({
      description:
        "The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.",
    }),
    AvailSuppression: Schema.optionalKey(AvailSuppression),
    Bumper: Schema.optionalKey(Bumper),
    CdnConfiguration: Schema.optionalKey(CdnConfiguration),
    ConfigurationAliases: Schema.optionalKey(ConfigurationAliases),
    DashConfiguration: Schema.optionalKey(DashConfiguration),
    InsertionMode: Schema.optionalKey(InsertionMode),
    LivePreRollConfiguration: Schema.optionalKey(LivePreRollConfiguration),
    ManifestProcessingRules: Schema.optionalKey(ManifestProcessingRules),
    Name: Schema.String.annotate({
      description: "The identifier for the playback configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
    PersonalizationThresholdSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to ad replacement in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see Ad Behavior in AWS Elemental MediaTailor (https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html).",
      }).check(Schema.isInt()),
    ),
    HlsConfiguration: Schema.optionalKey(HlsConfiguration),
    LogConfiguration: Schema.optionalKey(LogConfiguration),
    SlateAdUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    TranscodeProfileName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.",
      }),
    ),
    VideoContentSourceUrl: Schema.String.annotate({
      description:
        "The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.",
    }),
    AdDecisionServerConfiguration: Schema.optionalKey(
      AdDecisionServerConfiguration,
    ),
    FunctionMapping: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "A map of event names to function identifiers for custom processing during session lifecycle events.",
      }),
    ),
  }),
  AWSPlaybackConfigurationResourceSchema,
);

export type AWSPlaybackConfigurationOutputs =
  typeof AWSPlaybackConfigurationOutputsSchema.Type;

export const AWSPlaybackConfigurationOutputsSchema = Schema.Struct({
  SessionInitializationEndpointPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that the player uses to initialize a session that uses client-side reporting.",
    }),
  ),
  PlaybackConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the playback configuration.",
    }),
  ),
  PlaybackEndpointPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that the player accesses to get a manifest from MediaTailor. This session will use server-side reporting.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The identifier for the playback configuration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
});

export type AWSPlaybackConfigurationRequest =
  typeof AWSPlaybackConfigurationRequestSchema.Type;

export const AWSPlaybackConfigurationRequestSchema = Schema.Struct({
  AdConditioningConfiguration: Schema.optionalKey(AdConditioningConfiguration),
  AdDecisionServerUrl: Schema.String.annotate({
    description:
      "The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.",
  }),
  AvailSuppression: Schema.optionalKey(AvailSuppression),
  Bumper: Schema.optionalKey(Bumper),
  CdnConfiguration: Schema.optionalKey(CdnConfiguration),
  ConfigurationAliases: Schema.optionalKey(ConfigurationAliases),
  DashConfiguration: Schema.optionalKey(DashConfiguration),
  InsertionMode: Schema.optionalKey(InsertionMode),
  LivePreRollConfiguration: Schema.optionalKey(LivePreRollConfiguration),
  ManifestProcessingRules: Schema.optionalKey(ManifestProcessingRules),
  Name: Schema.String.annotate({
    description: "The identifier for the playback configuration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  PersonalizationThresholdSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to ad replacement in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see Ad Behavior in AWS Elemental MediaTailor (https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html).",
    }).check(Schema.isInt()),
  ),
  HlsConfiguration: Schema.optionalKey(HlsConfiguration),
  LogConfiguration: Schema.optionalKey(LogConfiguration),
  SlateAdUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  TranscodeProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.",
    }),
  ),
  VideoContentSourceUrl: Schema.String.annotate({
    description:
      "The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.",
  }),
  AdDecisionServerConfiguration: Schema.optionalKey(
    AdDecisionServerConfiguration_1,
  ),
  FunctionMapping: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({
      description:
        "A map of event names to function identifiers for custom processing during session lifecycle events.",
    }),
  ),
});

/**
 * The AWSPlaybackConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPlaybackConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediatailor"),
  resource: Schema.tag("playbackconfiguration"),
});

/**
 * The AWSPlaybackConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPlaybackConfigurationResource<
  Props = AWSPlaybackConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSPlaybackConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The SessionInitializationEndpointPrefix getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SessionInitializationEndpointPrefix() {
    return this.readOutput(
      "SessionInitializationEndpointPrefix",
      Schema.requiredKey(
        AWSPlaybackConfigurationOutputsSchema.fields
          .SessionInitializationEndpointPrefix,
      ),
    );
  }
  /**
   * The PlaybackConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PlaybackConfigurationArn() {
    return this.readOutput(
      "PlaybackConfigurationArn",
      Schema.requiredKey(
        AWSPlaybackConfigurationOutputsSchema.fields.PlaybackConfigurationArn,
      ),
    );
  }
  /**
   * The PlaybackEndpointPrefix getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PlaybackEndpointPrefix() {
    return this.readOutput(
      "PlaybackEndpointPrefix",
      Schema.requiredKey(
        AWSPlaybackConfigurationOutputsSchema.fields.PlaybackEndpointPrefix,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSPlaybackConfigurationOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPlaybackConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPlaybackConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPlaybackConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPlaybackConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPlaybackConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPlaybackConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPlaybackConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPlaybackConfigurationResource(fields);
}

/**
 * The AWSPlaybackConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlaybackConfiguration = Effect.fn("AWSPlaybackConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPlaybackConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPlaybackConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPlaybackConfigurationResourceTypeSchema,
      {
        propsSchema: AWSPlaybackConfigurationPropsSchema,
        requestSchema: AWSPlaybackConfigurationRequestSchema,
        outputsSchema: AWSPlaybackConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPlaybackConfigurationResource =
      createAWSPlaybackConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
