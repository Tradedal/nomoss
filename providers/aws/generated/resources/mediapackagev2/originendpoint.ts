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
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*[a-zA-Z0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_/-]*[a-zA-Z0-9]$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z_-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:([^:\\n]+):acm:([^:\\n]+):([0-9]+):certificate\\/[a-zA-Z0-9-_]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-fA-F]+$", "u"),
);

const ContainerType = Schema.Literals(["TS", "CMAF", "ISM"]).annotate({
  identifier: "ContainerType",
});

const FilterConfiguration = Schema.Struct({
  ManifestFilter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Optionally specify one or more manifest filters for all of your manifest egress requests. When you include a manifest filter, note that you cannot use an identical manifest filter query parameter for this manifest's endpoint URL.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  DrmSettings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Optionally specify one or more DRM settings for all of your manifest egress requests. When you include a DRM setting, note that you cannot use an identical DRM setting query parameter for this manifest's endpoint URL.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Optionally specify the start time for all of your manifest egress requests. When you include start time, note that you cannot use start time query parameters for this manifest's endpoint URL.</p>",
      format: "date-time",
    }),
  ),
  End: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Optionally specify the end time for all of your manifest egress requests. When you include end time, note that you cannot use end time query parameters for this manifest's endpoint URL.</p>",
      format: "date-time",
    }),
  ),
  TimeDelaySeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Optionally specify the time delay for all of your manifest egress requests. Enter a value that is smaller than your endpoint's startover window. When you include time delay, note that you cannot use time delay query parameters for this manifest's endpoint URL.</p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1209600),
    ),
  ),
  ClipStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Optionally specify the clip start time for all of your manifest egress requests. When you include clip start time, note that you cannot use clip start time query parameters for this manifest's endpoint URL.</p>",
      format: "date-time",
    }),
  ),
}).annotate({
  description:
    "<p>Filter configuration includes settings for manifest filtering, start and end times, and time delay that apply to all of your egress requests for this manifest. </p>",
  identifier: "FilterConfiguration",
});

const DashSegmentTemplateFormat = Schema.Literal(
  "NUMBER_WITH_TIMELINE",
).annotate({ identifier: "DashSegmentTemplateFormat" });

const DashPeriodTrigger = Schema.Literals([
  "AVAILS",
  "DRM_KEY_ROTATION",
  "SOURCE_CHANGES",
  "SOURCE_DISRUPTIONS",
  "NONE",
]).annotate({ identifier: "DashPeriodTrigger" });

const AdMarkerDash = Schema.Literals(["BINARY", "XML"]).annotate({
  identifier: "AdMarkerDash",
});

const ScteInManifests = Schema.Literals(["ALL", "MATCHES_FILTER"]).annotate({
  identifier: "ScteInManifests",
});

const ScteDash = Schema.Struct({
  AdMarkerDash: Schema.optionalKey(AdMarkerDash),
  ScteInManifests: Schema.optionalKey(ScteInManifests),
}).annotate({
  description: "<p>The SCTE configuration.</p>",
  identifier: "ScteDash",
});

const DashDrmSignaling = Schema.Literals(["INDIVIDUAL", "REFERENCED"]).annotate(
  { identifier: "DashDrmSignaling" },
);

const DashUtcTimingMode = Schema.Literals([
  "HTTP_HEAD",
  "HTTP_ISO",
  "HTTP_XSDATE",
  "UTC_DIRECT",
]).annotate({ identifier: "DashUtcTimingMode" });

const DashUtcTiming = Schema.Struct({
  TimingMode: Schema.optionalKey(DashUtcTimingMode),
  TimingSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The the method that the player uses to synchronize to coordinated universal time (UTC) wall clock time.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({
  description:
    "<p>Determines the type of UTC timing included in the DASH Media Presentation Description (MPD).</p>",
  identifier: "DashUtcTiming",
});

const DashProfile = Schema.Literal("DVB_DASH").annotate({
  identifier: "DashProfile",
});

const DashBaseUrl = Schema.Struct({
  Url: Schema.String.annotate({
    description: "<p>A source location for segments.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ServiceLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The name of the source location.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  DvbPriority: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>For use with DVB-DASH profiles only. The priority of this location for servings segments. The lower the number, the higher the priority.</p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(15000),
    ),
  ),
  DvbWeight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>For use with DVB-DASH profiles only. The weighting for source locations that have the same priority. </p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(15000),
    ),
  ),
}).annotate({
  description:
    "<p>The base URLs to use for retrieving segments. You can specify multiple locations and indicate the priority and weight for when each should be used, for use in mutli-CDN workflows.</p>",
  identifier: "DashBaseUrl",
});

const DashProgramInformation = Schema.Struct({
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The title for the manifest.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Source: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>Information about the content provider.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Copyright: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>A copyright statement about the content.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  LanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The language code for this manifest.</p>",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(5),
      resourcePattern_1,
    ),
  ),
  MoreInformationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>An absolute URL that contains more information about this content.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description:
    "<p>Details about the content that you want MediaPackage to pass through in the manifest to the playback device.</p>",
  identifier: "DashProgramInformation",
});

const DashDvbFontDownload = Schema.Struct({
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The URL for downloading fonts for subtitles.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  MimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>The <code>mimeType</code> of the resource that\'s at the font download URL.</p> <p>For information about font MIME types, see the <a href="https://dvb.org/wp-content/uploads/2021/06/A168r4_MPEG-DASH-Profile-for-Transport-of-ISO-BMFF-Based-DVB-Services_Draft-ts_103-285-v140_November_2021.pdf">MPEG-DASH Profile for Transport of ISO BMFF Based DVB Services over IP Based Networks</a> document. </p>',
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
  FontFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>The <code>fontFamily</code> name for subtitles, as described in <a href="https://tech.ebu.ch/publications/tech3380">EBU-TT-D Subtitling Distribution Format</a>. </p>',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "<p>For use with DVB-DASH profiles only. The settings for font downloads that you want Elemental MediaPackage to pass through to the manifest.</p>",
  identifier: "DashDvbFontDownload",
});

const DashDvbMetricsReporting = Schema.Struct({
  ReportingUrl: Schema.String.annotate({
    description: "<p>The URL where playback devices send error reports.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  Probability: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The number of playback devices per 1000 that will send error reports to the reporting URL. This represents the probability that a playback device will be a reporting player for this session.</p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({
  description:
    "<p>For use with DVB-DASH profiles only. The settings for error reporting from the playback device that you want Elemental MediaPackage to pass through to the manifest.</p>",
  identifier: "DashDvbMetricsReporting",
});

const DashDvbSettings = Schema.Struct({
  FontDownload: Schema.optionalKey(DashDvbFontDownload),
  ErrorMetrics: Schema.optionalKey(
    Schema.Array(DashDvbMetricsReporting)
      .annotate({
        description: "<p>Playback device error reporting settings.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
}).annotate({
  description:
    "<p>For endpoints that use the DVB-DASH profile only. The font download and error reporting information that you want MediaPackage to pass through to the manifest.</p>",
  identifier: "DashDvbSettings",
});

const DashCompactness = Schema.Literals(["STANDARD", "NONE"]).annotate({
  identifier: "DashCompactness",
});

const DashAudioTimelinePattern = Schema.Literals([
  "NONE",
  "PATTERNED",
]).annotate({ identifier: "DashAudioTimelinePattern" });

const DashTtmlProfile = Schema.Literals(["IMSC_1", "EBU_TT_D_101"]).annotate({
  identifier: "DashTtmlProfile",
});

const DashTtmlConfiguration = Schema.Struct({
  TtmlProfile: DashTtmlProfile,
}).annotate({
  description: "<p>The settings for TTML subtitles.</p>",
  identifier: "DashTtmlConfiguration",
});

const DashSubtitleConfiguration = Schema.Struct({
  TtmlConfiguration: Schema.optionalKey(DashTtmlConfiguration),
}).annotate({
  description: "<p>The configuration for DASH subtitles.</p>",
  identifier: "DashSubtitleConfiguration",
});

const UriPathType = Schema.Literals(["LEAF", "ROOT"]).annotate({
  identifier: "UriPathType",
});

const DashAvailabilityStartTimeConfiguration = Schema.Union(
  [
    Schema.Struct({
      FixedAvailabilityStartTime: Schema.String.annotate({
        format: "date-time",
      }),
    }).annotate({ title: "FixedAvailabilityStartTime" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DashAvailabilityStartTimeConfiguration" });

const DashManifestConfiguration = Schema.Struct({
  ManifestName: Schema.String.annotate({
    description:
      "<p>A short string that's appended to the endpoint URL. The manifest name creates a unique path to this endpoint. If you don't enter a value, MediaPackage uses the default manifest name, index. </p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The total duration (in seconds) of the manifest's content.</p>",
    }).check(Schema.isInt()),
  ),
  FilterConfiguration: Schema.optionalKey(FilterConfiguration),
  MinUpdatePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Minimum amount of time (in seconds) that the player should wait before requesting updates to the manifest.</p>",
    }).check(Schema.isInt()),
  ),
  MinBufferTimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Minimum amount of content (in seconds) that a player must keep available in the buffer.</p>",
    }).check(Schema.isInt()),
  ),
  SuggestedPresentationDelaySeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The amount of time (in seconds) that the player should be from the end of the manifest.</p>",
    }).check(Schema.isInt()),
  ),
  SegmentTemplateFormat: Schema.optionalKey(DashSegmentTemplateFormat),
  PeriodTriggers: Schema.optionalKey(
    Schema.Array(DashPeriodTrigger)
      .annotate({
        description:
          '<p>A list of triggers that controls when AWS Elemental MediaPackage separates the MPEG-DASH manifest into multiple periods. Leave this value empty to indicate that the manifest is contained all in one period. For more information about periods in the DASH manifest, see <a href="https://docs.aws.amazon.com/mediapackage/latest/userguide/multi-period.html">Multi-period DASH in AWS Elemental MediaPackage</a>.</p>',
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  ScteDash: Schema.optionalKey(ScteDash),
  DrmSignaling: Schema.optionalKey(DashDrmSignaling),
  UtcTiming: Schema.optionalKey(DashUtcTiming),
  Profiles: Schema.optionalKey(
    Schema.Array(DashProfile)
      .annotate({
        description: "<p>The profile that the output is compliant with.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  BaseUrls: Schema.optionalKey(
    Schema.Array(DashBaseUrl)
      .annotate({
        description: "<p>The base URL to use for retrieving segments.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  ProgramInformation: Schema.optionalKey(DashProgramInformation),
  DvbSettings: Schema.optionalKey(DashDvbSettings),
  Compactness: Schema.optionalKey(DashCompactness),
  AudioTimelinePattern: Schema.optionalKey(DashAudioTimelinePattern),
  SubtitleConfiguration: Schema.optionalKey(DashSubtitleConfiguration),
  UriPathType: Schema.optionalKey(UriPathType),
  AvailabilityStartTimeConfiguration: Schema.optionalKey(
    DashAvailabilityStartTimeConfiguration,
  ),
}).annotate({
  description: "<p>Retrieve the DASH manifest configuration.</p>",
  identifier: "DashManifestConfiguration",
});

const EndpointErrorCondition = Schema.Literals([
  "STALE_MANIFEST",
  "INCOMPLETE_MANIFEST",
  "MISSING_DRM_KEY",
  "SLATE_INPUT",
]).annotate({ identifier: "EndpointErrorCondition" });

const ForceEndpointErrorConfiguration = Schema.Struct({
  EndpointErrorConditions: Schema.optionalKey(
    Schema.Array(EndpointErrorCondition).annotate({
      description:
        "<p>The failover conditions for the endpoint. The options are:</p> <ul> <li> <p> <code>STALE_MANIFEST</code> - The manifest stalled and there are no new segments or parts.</p> </li> <li> <p> <code>INCOMPLETE_MANIFEST</code> - There is a gap in the manifest.</p> </li> <li> <p> <code>MISSING_DRM_KEY</code> - Key rotation is enabled but we're unable to fetch the key for the current key period.</p> </li> <li> <p> <code>SLATE_INPUT</code> - The segments which contain slate content are considered to be missing content.</p> </li> </ul>",
    }),
  ),
}).annotate({
  description: "<p>The failover settings for the endpoint.</p>",
  identifier: "ForceEndpointErrorConfiguration",
});

const AdMarkerHls = Schema.Literals(["DATERANGE", "SCTE35_ENHANCED"]).annotate({
  identifier: "AdMarkerHls",
});

const ScteHls = Schema.Struct({
  AdMarkerHls: Schema.optionalKey(AdMarkerHls),
  ScteInManifests: Schema.optionalKey(ScteInManifests),
}).annotate({
  description: "<p>The SCTE configuration.</p>",
  identifier: "ScteHls",
});

const StartTag = Schema.Struct({
  TimeOffset: Schema.Number.annotate({
    description:
      "<p>Specify the value for TIME-OFFSET within your EXT-X-START tag. Enter a signed floating point value which, if positive, must be less than the configured manifest duration minus three times the configured segment target duration. If negative, the absolute value must be larger than three times the configured segment target duration, and the absolute value must be smaller than the configured manifest duration.</p>",
  }).check(Schema.isFinite()),
  Precise: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>Specify the value for PRECISE within your EXT-X-START tag. Leave blank, or choose false, to use the default value NO. Choose yes to use the value YES.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>To insert an EXT-X-START tag in your HLS playlist, specify a StartTag configuration object with a valid TimeOffset. When you do, you can also optionally specify whether to include a PRECISE value in the EXT-X-START tag.</p>",
  identifier: "StartTag",
});

const HlsManifestConfiguration = Schema.Struct({
  ManifestName: Schema.String.annotate({
    description:
      "<p>A short short string that's appended to the endpoint URL. The manifest name creates a unique path to this endpoint. If you don't enter a value, MediaPackage uses the default manifest name, index. MediaPackage automatically inserts the format extension, such as .m3u8. You can't use the same manifest name if you use HLS manifest and low-latency HLS manifest. The manifestName on the HLSManifest object overrides the manifestName you provided on the originEndpoint object.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The egress domain URL for stream delivery from MediaPackage.</p>",
    }),
  ),
  ChildManifestName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>A short string that's appended to the endpoint URL. The child manifest name creates a unique path to this endpoint. If you don't enter a value, MediaPackage uses the default child manifest name, index_1. The manifestName on the HLSManifest object overrides the manifestName you provided on the originEndpoint object.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The total duration (in seconds) of the manifest's content.</p>",
    }).check(Schema.isInt()),
  ),
  ProgramDateTimeIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Inserts EXT-X-PROGRAM-DATE-TIME tags in the output manifest at the interval that you specify. If you don't enter an interval, EXT-X-PROGRAM-DATE-TIME tags aren't included in the manifest. The tags sync the stream to the wall clock so that viewers can seek to a specific time in the playback timeline on the player.</p> <p>Irrespective of this parameter, if any ID3Timed metadata is in the HLS input, it is passed through to the HLS output.</p>",
    }).check(Schema.isInt()),
  ),
  ScteHls: Schema.optionalKey(ScteHls),
  FilterConfiguration: Schema.optionalKey(FilterConfiguration),
  StartTag: Schema.optionalKey(StartTag),
  UrlEncodeChildManifest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '<p>When enabled, MediaPackage URL-encodes the query string for API requests for HLS child manifests to comply with Amazon Web Services Signature Version 4 (SigV4) signature signing protocol. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html">Amazon Web Services Signature Version 4 for API requests</a> in <i>Identity and Access Management User Guide</i>.</p>',
    }),
  ),
  UriPathType: Schema.optionalKey(UriPathType),
}).annotate({
  description:
    "<p>Retrieve the HTTP live streaming (HLS) manifest configuration.</p>",
  identifier: "HlsManifestConfiguration",
});

const LowLatencyHlsManifestConfiguration = Schema.Struct({
  ManifestName: Schema.String.annotate({
    description:
      "<p>A short short string that's appended to the endpoint URL. The manifest name creates a unique path to this endpoint. If you don't enter a value, MediaPackage uses the default manifest name, index. MediaPackage automatically inserts the format extension, such as .m3u8. You can't use the same manifest name if you use HLS manifest and low-latency HLS manifest. The manifestName on the HLSManifest object overrides the manifestName you provided on the originEndpoint object.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The egress domain URL for stream delivery from MediaPackage.</p>",
    }),
  ),
  ChildManifestName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>A short string that's appended to the endpoint URL. The child manifest name creates a unique path to this endpoint. If you don't enter a value, MediaPackage uses the default child manifest name, index_1. The manifestName on the HLSManifest object overrides the manifestName you provided on the originEndpoint object.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The total duration (in seconds) of the manifest's content.</p>",
    }).check(Schema.isInt()),
  ),
  ProgramDateTimeIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Inserts EXT-X-PROGRAM-DATE-TIME tags in the output manifest at the interval that you specify. If you don't enter an interval, EXT-X-PROGRAM-DATE-TIME tags aren't included in the manifest. The tags sync the stream to the wall clock so that viewers can seek to a specific time in the playback timeline on the player.</p> <p>Irrespective of this parameter, if any ID3Timed metadata is in the HLS input, it is passed through to the HLS output.</p>",
    }).check(Schema.isInt()),
  ),
  ScteHls: Schema.optionalKey(ScteHls),
  FilterConfiguration: Schema.optionalKey(FilterConfiguration),
  StartTag: Schema.optionalKey(StartTag),
  UrlEncodeChildManifest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '<p>When enabled, MediaPackage URL-encodes the query string for API requests for LL-HLS child manifests to comply with Amazon Web Services Signature Version 4 (SigV4) signature signing protocol. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html">Amazon Web Services Signature Version 4 for API requests</a> in <i>Identity and Access Management User Guide</i>.</p>',
    }),
  ),
  UriPathType: Schema.optionalKey(UriPathType),
}).annotate({
  description:
    "<p>Retrieve the low-latency HTTP live streaming (HLS) manifest configuration.</p>",
  identifier: "LowLatencyHlsManifestConfiguration",
});

const MssManifestLayout = Schema.Literals(["FULL", "COMPACT"]).annotate({
  identifier: "MssManifestLayout",
});

const MssManifestConfiguration = Schema.Struct({
  ManifestName: Schema.String.annotate({
    description:
      "<p>The name of the MSS manifest. This name is appended to the origin endpoint URL to create the unique path for accessing this specific MSS manifest.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
  FilterConfiguration: Schema.optionalKey(FilterConfiguration),
  ManifestWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The duration (in seconds) of the manifest window. This represents the total amount of content available in the manifest at any given time.</p>",
    }).check(Schema.isInt()),
  ),
  ManifestLayout: Schema.optionalKey(MssManifestLayout),
}).annotate({
  description:
    "<p>Configuration details for a Microsoft Smooth Streaming (MSS) manifest associated with an origin endpoint. This includes all the settings and properties that define how the MSS content is packaged and delivered.</p>",
  identifier: "MssManifestConfiguration",
});

const ScteFilter = Schema.Literals([
  "SPLICE_INSERT",
  "BREAK",
  "PROVIDER_ADVERTISEMENT",
  "DISTRIBUTOR_ADVERTISEMENT",
  "PROVIDER_PLACEMENT_OPPORTUNITY",
  "DISTRIBUTOR_PLACEMENT_OPPORTUNITY",
  "PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY",
  "DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY",
  "PROGRAM",
  "CHAPTER",
  "UNSCHEDULED_EVENT",
  "ALTERNATE_CONTENT_OPPORTUNITY",
  "NETWORK",
  "PROVIDER_PROMO",
  "DISTRIBUTOR_PROMO",
  "PROVIDER_AD_BLOCK",
  "DISTRIBUTOR_AD_BLOCK",
  "CONTENT_IDENTIFICATION",
  "CALL_AD_SERVER",
]).annotate({ identifier: "ScteFilter" });

const ScteInSegments = Schema.Literals([
  "NONE",
  "ALL",
  "MATCHES_FILTER",
]).annotate({ identifier: "ScteInSegments" });

const CustomAdType = Schema.Literals([
  "PROGRAM",
  "CHAPTER",
  "UNSCHEDULED_EVENT",
  "ALTERNATE_CONTENT_OPPORTUNITY",
  "NETWORK",
]).annotate({ identifier: "CustomAdType" });

const Scte = Schema.Struct({
  ScteFilter: Schema.optionalKey(
    Schema.Array(ScteFilter)
      .annotate({
        description:
          "<p>The SCTE-35 message types that you want to be treated as ad markers in the output.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  ScteInSegments: Schema.optionalKey(ScteInSegments),
  CustomAdTypes: Schema.optionalKey(
    Schema.Array(CustomAdType)
      .annotate({
        description:
          "<p>A list of additional non-Ad SCTE-35 event types to treat as advertisements. When configured, events matching these types produce ad markers (such as <code>SCTE35-OUT</code> and <code>SCTE35-IN</code> in HLS DATERANGE tags) in manifests.</p> <p>Valid values: <code>PROGRAM</code> | <code>CHAPTER</code> | <code>UNSCHEDULED_EVENT</code> | <code>ALTERNATE_CONTENT_OPPORTUNITY</code> | <code>NETWORK</code> </p> <p>If you don't specify any values, the default is empty (only default ad types are used).</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(25)),
  ),
}).annotate({
  description: "<p>The SCTE configuration.</p>",
  identifier: "Scte",
});

const TsEncryptionMethod = Schema.Literals(["AES_128", "SAMPLE_AES"]).annotate({
  identifier: "TsEncryptionMethod",
});

const CmafEncryptionMethod = Schema.Literals(["CENC", "CBCS"]).annotate({
  identifier: "CmafEncryptionMethod",
});

const IsmEncryptionMethod = Schema.Literal("CENC").annotate({
  identifier: "IsmEncryptionMethod",
});

const EncryptionMethod = Schema.Struct({
  TsEncryptionMethod: Schema.optionalKey(TsEncryptionMethod),
  CmafEncryptionMethod: Schema.optionalKey(CmafEncryptionMethod),
  IsmEncryptionMethod: Schema.optionalKey(IsmEncryptionMethod),
}).annotate({
  description: "<p>The encryption type.</p>",
  identifier: "EncryptionMethod",
});

const PresetSpeke20Audio = Schema.Literals([
  "PRESET_AUDIO_1",
  "PRESET_AUDIO_2",
  "PRESET_AUDIO_3",
  "SHARED",
  "UNENCRYPTED",
]).annotate({ identifier: "PresetSpeke20Audio" });

const PresetSpeke20Video = Schema.Literals([
  "PRESET_VIDEO_1",
  "PRESET_VIDEO_2",
  "PRESET_VIDEO_3",
  "PRESET_VIDEO_4",
  "PRESET_VIDEO_5",
  "PRESET_VIDEO_6",
  "PRESET_VIDEO_7",
  "PRESET_VIDEO_8",
  "SHARED",
  "UNENCRYPTED",
]).annotate({ identifier: "PresetSpeke20Video" });

const EncryptionContractConfiguration = Schema.Struct({
  PresetSpeke20Audio: PresetSpeke20Audio,
  PresetSpeke20Video: PresetSpeke20Video,
}).annotate({
  description:
    "<p>Configure one or more content encryption keys for your endpoints that use SPEKE Version 2.0. The encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. To configure the encryption contract, specify which audio and video encryption presets to use.</p>",
  identifier: "EncryptionContractConfiguration",
});

const DrmSystem = Schema.Literals([
  "CLEAR_KEY_AES_128",
  "FAIRPLAY",
  "PLAYREADY",
  "WIDEVINE",
  "IRDETO",
]).annotate({ identifier: "DrmSystem" });

const SpekeKeyProvider = Schema.Struct({
  EncryptionContractConfiguration: EncryptionContractConfiguration,
  ResourceId: Schema.String.annotate({
    description:
      "<p>The unique identifier for the content. The service sends this to the key server to identify the current endpoint. How unique you make this depends on how fine-grained you want access controls to be. The service does not permit you to use the same ID for two simultaneous encryption processes. The resource ID is also known as the content ID.</p> <p>The following example shows a resource ID: <code>MovieNight20171126093045</code> </p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_5,
  ),
  DrmSystems: Schema.Array(DrmSystem)
    .annotate({
      description:
        "<p>The DRM solution provider you're using to protect your content during distribution.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(4)),
  RoleArn: Schema.String.annotate({
    description:
      "<p>The ARN for the IAM role granted by the key provider that provides access to the key provider API. This role must have a trust policy that allows MediaPackage to assume the role, and it must have a sufficient permissions policy to allow access to the specific key retrieval URL. Get this from your DRM solution provider.</p> <p>Valid format: <code>arn:aws:iam::{accountID}:role/{name}</code>. The following example shows a role ARN: <code>arn:aws:iam::444455556666:role/SpekeAccess</code> </p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  Url: Schema.String.annotate({
    description:
      "<p>The URL of the API Gateway proxy that you set up to talk to your key server. The API Gateway proxy must reside in the same AWS Region as MediaPackage and must start with https://.</p> <p>The following example shows a URL: <code>https://1wm2dx1f33.execute-api.us-west-2.amazonaws.com/SpekeSample/copyProtection</code> </p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  CertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The ARN for the certificate that you imported to Amazon Web Services Certificate Manager to add content key encryption to this endpoint. For this feature to work, your DRM key provider must support content key encryption.</p>",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
}).annotate({
  description: "<p>The parameters for the SPEKE key provider.</p>",
  identifier: "SpekeKeyProvider",
});

const Encryption = Schema.Struct({
  ConstantInitializationVector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>A 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting content. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).</p>",
    }).check(
      Schema.isMinCodePoints(32),
      Schema.isMaxCodePoints(32),
      resourcePattern_7,
    ),
  ),
  EncryptionMethod: EncryptionMethod,
  KeyRotationIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The frequency (in seconds) of key changes for live workflows, in which content is streamed real time. The service retrieves content keys before the live content begins streaming, and then retrieves them as needed over the lifetime of the workflow. By default, key rotation is set to 300 seconds (5 minutes), the minimum rotation interval, which is equivalent to setting it to 300. If you don't enter an interval, content keys aren't rotated.</p> <p>The following example setting causes the service to rotate keys every thirty minutes: <code>1800</code> </p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(31536000),
    ),
  ),
  CmafExcludeSegmentDrmMetadata: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>Excludes SEIG and SGPD boxes from segment metadata in CMAF containers.</p> <p>When set to <code>true</code>, MediaPackage omits these DRM metadata boxes from CMAF segments, which can improve compatibility with certain devices and players that don't support these boxes.</p> <p>Important considerations:</p> <ul> <li> <p>This setting only affects CMAF container formats</p> </li> <li> <p>Key rotation can still be handled through media playlist signaling</p> </li> <li> <p>PSSH and TENC boxes remain unaffected</p> </li> <li> <p>Default behavior is preserved when this setting is disabled</p> </li> </ul> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>",
    }),
  ),
  SpekeKeyProvider: SpekeKeyProvider,
}).annotate({
  description: "<p>The parameters for encrypting content.</p>",
  identifier: "Encryption",
});

const Segment = Schema.Struct({
  SegmentDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The duration (in seconds) of each segment. Enter a value equal to, or a multiple of, the input segment duration. If the value that you enter is different from the input segment duration, MediaPackage rounds segments to the nearest multiple of the input segment duration.</p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(30),
    ),
  ),
  SegmentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The name that describes the segment. The name is the base name of the segment used in all content manifests inside of the endpoint. You can't use spaces in the name.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  TsUseAudioRenditionGroup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>When selected, MediaPackage bundles all audio tracks in a rendition group. All other tracks in the stream can be used with any audio rendition from the group.</p>",
    }),
  ),
  IncludeIframeOnlyStreams: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>When selected, the stream set includes an additional I-frame only stream, along with the other tracks. If false, this extra stream is not included. MediaPackage generates an I-frame only stream from the first rendition in the manifest. The service inserts EXT-I-FRAMES-ONLY tags in the output manifest, and then generates and includes an I-frames only playlist in the stream. This playlist permits player functionality like fast forward and rewind.</p>",
    }),
  ),
  TsIncludeDvbSubtitles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>By default, MediaPackage excludes all digital video broadcasting (DVB) subtitles from the output. When selected, MediaPackage passes through DVB subtitles into the output.</p>",
    }),
  ),
  Scte: Schema.optionalKey(Scte),
  Encryption: Schema.optionalKey(Encryption),
}).annotate({
  description:
    "<p>The segment configuration, including the segment name, duration, and other configuration values.</p>",
  identifier: "Segment",
});

const UriSeparator = Schema.Literals(["UNDERSCORE", "HYPHEN"]).annotate({
  identifier: "UriSeparator",
});

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ChannelGroupName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  ChannelName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  ContainerType: ContainerType,
  DashManifests: Schema.optionalKey(
    Schema.Array(DashManifestConfiguration).annotate({
      description: "<p>A DASH manifest configuration.</p>",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Enter any descriptive text that helps you to identify the origin endpoint.</p>",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ForceEndpointErrorConfiguration: Schema.optionalKey(
    ForceEndpointErrorConfiguration,
  ),
  HlsManifests: Schema.optionalKey(
    Schema.Array(HlsManifestConfiguration).annotate({
      description:
        "<p>An HTTP live streaming (HLS) manifest configuration.</p>",
    }),
  ),
  LowLatencyHlsManifests: Schema.optionalKey(
    Schema.Array(LowLatencyHlsManifestConfiguration).annotate({
      description: "<p>A low-latency HLS manifest configuration.</p>",
    }),
  ),
  MssManifests: Schema.optionalKey(
    Schema.Array(MssManifestConfiguration).annotate({
      description:
        "<p>The Microsoft Smooth Streaming (MSS) manifest configurations associated with this origin endpoint.</p>",
    }),
  ),
  OriginEndpointName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Segment: Schema.optionalKey(Segment),
  StartoverWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The size of the window (in seconds) to create a window of the live stream that's available for on-demand viewing. Viewers can start-over or catch-up on content that falls within the window. The maximum startover window is 1,209,600 seconds (14 days).</p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1209600),
    ),
  ),
  UriSeparator: Schema.optionalKey(UriSeparator),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSOriginEndpointProps = typeof AWSOriginEndpointPropsSchema.Type;

export const AWSOriginEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediapackagev2",
    resource: "originendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ChannelGroupName"],
        ["ChannelName"],
        ["OriginEndpointName"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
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
        "<p>The Amazon Resource Name (ARN) associated with the resource.</p>",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time the origin endpoint was created.</p>",
      format: "date-time",
    }),
  ),
  DashManifestUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  MssManifestUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  HlsManifestUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  LowLatencyHlsManifestUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time the origin endpoint was modified.</p>",
      format: "date-time",
    }),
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
  service: Schema.tag("mediapackagev2"),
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
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSOriginEndpointOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DashManifestUrls getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DashManifestUrls() {
    return this.readOutput(
      "DashManifestUrls",
      Schema.requiredKey(
        AWSOriginEndpointOutputsSchema.fields.DashManifestUrls,
      ),
    );
  }
  /**
   * The MssManifestUrls getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MssManifestUrls() {
    return this.readOutput(
      "MssManifestUrls",
      Schema.requiredKey(AWSOriginEndpointOutputsSchema.fields.MssManifestUrls),
    );
  }
  /**
   * The HlsManifestUrls getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HlsManifestUrls() {
    return this.readOutput(
      "HlsManifestUrls",
      Schema.requiredKey(AWSOriginEndpointOutputsSchema.fields.HlsManifestUrls),
    );
  }
  /**
   * The LowLatencyHlsManifestUrls getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LowLatencyHlsManifestUrls() {
    return this.readOutput(
      "LowLatencyHlsManifestUrls",
      Schema.requiredKey(
        AWSOriginEndpointOutputsSchema.fields.LowLatencyHlsManifestUrls,
      ),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSOriginEndpointOutputsSchema.fields.ModifiedAt),
    );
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
