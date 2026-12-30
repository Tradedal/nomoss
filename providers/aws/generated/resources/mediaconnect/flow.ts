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
    "^arn:(aws[a-zA-Z-]*):iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:bridge:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:source:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:entitlement:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const Encryption = Schema.Struct({
  Algorithm: Schema.optionalKey(
    Schema.Literals(["aes128", "aes192", "aes256"]).annotate({
      description:
        "The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).",
    }),
  ),
  ConstantInitializationVector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.",
    }),
  ),
  DeviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
  KeyType: Schema.optionalKey(
    Schema.Literals(["speke", "static-key", "srt-password"]).annotate({
      description:
        "The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).",
    }),
  ),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).",
  }).check(resourcePattern_1),
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        " The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.",
    }).check(resourcePattern_2),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
}).annotate({
  description: "Information about the encryption of the flow.",
  identifier: "Encryption",
});

const VpcInterfaceAttachment = Schema.Struct({
  VpcInterfaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the VPC interface to use for this resource.",
    }),
  ),
}).annotate({
  description: "The settings for attaching a VPC interface to an resource.",
  identifier: "VpcInterfaceAttachment",
});

const GatewayBridgeSource = Schema.Struct({
  BridgeArn: Schema.String.annotate({
    description: "The ARN of the bridge feeding this flow.",
  }).check(resourcePattern_3),
  VpcInterfaceAttachment: Schema.optionalKey(VpcInterfaceAttachment),
}).annotate({
  description:
    "The source configuration for cloud flows receiving a stream from a bridge.",
  identifier: "GatewayBridgeSource",
});

const Interface = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the VPC interface that you want to use for the media stream associated with the output.",
  }),
}).annotate({
  description:
    "The VPC interface that you want to use for the media stream associated with the output.",
  identifier: "Interface",
});

const InputConfiguration = Schema.Struct({
  InputPort: Schema.Number.annotate({
    description:
      "The port that the flow listens on for an incoming media stream.",
  }).check(Schema.isInt()),
  Interface: Interface,
}).annotate({
  description:
    "The transport parameters associated with an incoming media stream.",
  identifier: "InputConfiguration",
});

const MediaStreamSourceConfiguration = Schema.Struct({
  EncodingName: Schema.Literals(["jxsv", "raw", "smpte291", "pcm"]).annotate({
    description:
      "The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.",
  }),
  InputConfigurations: Schema.optionalKey(
    Schema.Array(InputConfiguration).annotate({
      description:
        "The media streams that you want to associate with the source.",
    }),
  ),
  MediaStreamName: Schema.String.annotate({
    description:
      "A name that helps you distinguish one media stream from another.",
  }),
}).annotate({
  description:
    "The media stream that is associated with the source, and the parameters for that association.",
  identifier: "MediaStreamSourceConfiguration",
});

const NdiSourceSettings = Schema.Struct({
  SourceName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NdiSourceSettings" });

const FlowTransitEncryptionKeyType = Schema.Literals([
  "SECRETS_MANAGER",
  "AUTOMATIC",
]).annotate({ identifier: "FlowTransitEncryptionKeyType" });

const SecretsManagerEncryptionKeyConfiguration = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description:
      "The ARN of the AWS Secrets Manager secret used for transit encryption from the router output.",
  }).check(resourcePattern_2),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role used for transit encryption from the router output using AWS Secrets Manager.",
  }).check(resourcePattern_1),
}).annotate({
  description:
    "The configuration settings for transit encryption of a flow source using AWS Secrets Manager, including the secret ARN and role ARN.",
  identifier: "SecretsManagerEncryptionKeyConfiguration",
});

const AutomaticEncryptionKeyConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description:
    "Configuration settings for automatic encryption key management, where MediaConnect handles key creation and rotation.",
  identifier: "AutomaticEncryptionKeyConfiguration",
});

const FlowTransitEncryptionKeyConfiguration = Schema.Union(
  [
    Schema.Struct({
      SecretsManager: SecretsManagerEncryptionKeyConfiguration,
    }).annotate({ title: "SecretsManager" }),
    Schema.Struct({ Automatic: AutomaticEncryptionKeyConfiguration }).annotate({
      title: "Automatic",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Configuration settings for flow transit encryption keys.",
  identifier: "FlowTransitEncryptionKeyConfiguration",
});

const FlowTransitEncryption = Schema.Struct({
  EncryptionKeyType: Schema.optionalKey(FlowTransitEncryptionKeyType),
  EncryptionKeyConfiguration: FlowTransitEncryptionKeyConfiguration,
}).annotate({
  description:
    "The configuration that defines how content is encrypted during transit between the MediaConnect router and a MediaConnect flow.",
  identifier: "FlowTransitEncryption",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const Source = Schema.Struct({
  SourceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the source." }).check(
      resourcePattern_4,
    ),
  ),
  Decryption: Schema.optionalKey(Encryption),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.",
    }),
  ),
  EntitlementArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the entitlement that allows you to subscribe to content that comes from another AWS account. The entitlement is set by the content originator and the ARN is generated as part of the originator's flow.",
    }).check(resourcePattern_5),
  ),
  GatewayBridgeSource: Schema.optionalKey(GatewayBridgeSource),
  IngestIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address that the flow will be listening on for incoming content.",
    }),
  ),
  IngestPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port that the flow will be listening on for incoming content.",
    }).check(Schema.isInt()),
  ),
  MaxBitrate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The smoothing max bitrate for RIST, RTP, and RTP-FEC streams.",
    }).check(Schema.isInt()),
  ),
  MaxLatency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum latency in milliseconds. This parameter applies only to RIST-based and Zixi-based streams.",
    }).check(Schema.isInt()),
  ),
  MaxSyncBuffer: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the buffer (in milliseconds) to use to sync incoming source data.",
    }).check(Schema.isInt()),
  ),
  MediaStreamSourceConfigurations: Schema.optionalKey(
    Schema.Array(MediaStreamSourceConfiguration).annotate({
      description:
        "The media stream that is associated with the source, and the parameters for that association.",
    }),
  ),
  MinLatency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum latency in milliseconds.",
    }).check(Schema.isInt()),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the source." }),
  ),
  NdiSourceSettings: Schema.optionalKey(NdiSourceSettings),
  Protocol: Schema.optionalKey(
    Schema.Literals([
      "zixi-push",
      "rtp-fec",
      "rtp",
      "rist",
      "srt-listener",
      "srt-caller",
      "st2110-jpegxs",
      "cdi",
      "ndi-speed-hq",
    ]).annotate({ description: "The protocol that is used by the source." }),
  ),
  RouterIntegrationState: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]),
  ),
  RouterIntegrationTransitDecryption: Schema.optionalKey(FlowTransitEncryption),
  SenderIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address that the flow communicates with to initiate connection with the sender for fujitsu-qos protocol.",
    }),
  ),
  SenderControlPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port that the flow uses to send outbound requests to initiate connection with the sender for fujitsu-qos protocol.",
    }).check(Schema.isInt()),
  ),
  StreamId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The stream ID that you want to use for this transport. This parameter applies only to Zixi-based streams.",
    }),
  ),
  SourceIngestPort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The port that the flow will be listening on for incoming content.(ReadOnly)",
    }),
  ),
  SourceListenerAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "Source IP or domain name for SRT-caller protocol.",
    }),
  ),
  SourceListenerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Source port for SRT-caller protocol.",
    }).check(Schema.isInt()),
  ),
  VpcInterfaceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the VPC Interface this Source is configured with.",
    }),
  ),
  WhitelistCidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Key-value pairs that can be used to tag this source.",
    }),
  ),
}).annotate({
  description: "The settings for the source of the flow.",
  identifier: "Source",
});

const FailoverConfig = Schema.Struct({
  State: Schema.optionalKey(Schema.Literals(["ENABLED", "DISABLED"])),
  RecoveryWindow: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Search window time to look for dash-7 packets",
    }).check(Schema.isInt()),
  ),
  FailoverMode: Schema.optionalKey(
    Schema.Literals(["MERGE", "FAILOVER"]).annotate({
      description:
        "The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.",
    }),
  ),
  SourcePriority: Schema.optionalKey(
    Schema.Struct({
      PrimarySource: Schema.String.annotate({
        description:
          "The name of the source you choose as the primary source for this flow.",
      }),
    }).annotate({
      description:
        "The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.",
    }),
  ),
}).annotate({
  description: "The settings for source failover",
  identifier: "FailoverConfig",
});

const VpcInterface = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "Immutable and has to be a unique against other VpcInterfaces in this Flow.",
  }),
  NetworkInterfaceType: Schema.optionalKey(
    Schema.Literals(["ena", "efa"]).annotate({
      description:
        "The type of network adapter that you want MediaConnect to use on this interface. If you don't set this value, it defaults to ENA.",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "Role Arn MediaConnect can assume to create ENIs in customer's account.",
  }).check(resourcePattern_1),
  SecurityGroupIds: Schema.Array(Schema.String).annotate({
    description: "Security Group IDs to be used on ENI.",
  }),
  SubnetId: Schema.String.annotate({
    description: "Subnet must be in the AZ of the Flow",
  }),
  NetworkInterfaceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "IDs of the network interfaces created in customer's account by MediaConnect.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Key-value pairs that can be used to tag this VPC interface.",
    }),
  ),
}).annotate({
  description: "The details of a VPC interface.",
  identifier: "VpcInterface",
});

const Fmtp = Schema.Struct({
  ExactFramerate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The frame rate for the video stream, in frames/second. For example: 60000/1001.",
    }),
  ),
  Colorimetry: Schema.optionalKey(
    Schema.Literals([
      "BT601",
      "BT709",
      "BT2020",
      "BT2100",
      "ST2065-1",
      "ST2065-3",
      "XYZ",
    ]).annotate({
      description: "The format used for the representation of color.",
    }),
  ),
  ScanMode: Schema.optionalKey(
    Schema.Literals([
      "progressive",
      "interlace",
      "progressive-segmented-frame",
    ]).annotate({
      description:
        "The type of compression that was used to smooth the video's appearance.",
    }),
  ),
  Tcs: Schema.optionalKey(
    Schema.Literals([
      "SDR",
      "PQ",
      "HLG",
      "LINEAR",
      "BT2100LINPQ",
      "BT2100LINHLG",
      "ST2065-1",
      "ST428-1",
      "DENSITY",
    ]).annotate({
      description:
        "The transfer characteristic system (TCS) that is used in the video.",
    }),
  ),
  Range: Schema.optionalKey(
    Schema.Literals(["NARROW", "FULL", "FULLPROTECT"]).annotate({
      description: "The encoding range of the video.",
    }),
  ),
  Par: Schema.optionalKey(
    Schema.String.annotate({
      description: "The pixel aspect ratio (PAR) of the video.",
    }),
  ),
  ChannelOrder: Schema.optionalKey(
    Schema.String.annotate({ description: "The format of the audio channel." }),
  ),
}).annotate({
  description: "A set of parameters that define the media stream.",
  identifier: "Fmtp",
});

const MediaStreamAttributes = Schema.Struct({
  Fmtp: Schema.optionalKey(Fmtp),
  Lang: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The audio language, in a format that is recognized by the receiver.",
    }),
  ),
}).annotate({
  description: "Attributes that are related to the media stream.",
  identifier: "MediaStreamAttributes",
});

const MediaStream = Schema.Struct({
  MediaStreamId: Schema.Number.annotate({
    description: "A unique identifier for the media stream.",
  }).check(Schema.isInt()),
  MediaStreamType: Schema.Literals([
    "video",
    "audio",
    "ancillary-data",
  ]).annotate({ description: "The type of media stream." }),
  VideoFormat: Schema.optionalKey(
    Schema.Literals(["2160p", "1080p", "1080i", "720p", "480p"]).annotate({
      description: "The resolution of the video.",
    }),
  ),
  MediaStreamName: Schema.String.annotate({
    description:
      "A name that helps you distinguish one media stream from another.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description that can help you quickly identify what your media stream is used for.",
    }),
  ),
  Attributes: Schema.optionalKey(MediaStreamAttributes),
  ClockRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The sample rate for the stream. This value in measured in kHz.",
    }).check(Schema.isInt()),
  ),
  Fmt: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The format type number (sometimes referred to as RTP payload type) of the media stream. MediaConnect assigns this value to the media stream. For ST 2110 JPEG XS outputs, you need to provide this value to the receiver.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Key-value pairs that can be used to tag this media stream.",
    }),
  ),
}).annotate({
  description:
    "A single track or stream of media that contains video, audio, or ancillary data. After you add a media stream to a flow, you can associate it with sources and outputs on that flow, as long as they use the CDI protocol or the ST 2110 JPEG XS protocol. Each source or output can consist of one or many media streams.",
  identifier: "MediaStream",
});

const Maintenance = Schema.Struct({
  MaintenanceDay: Schema.Literals([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).annotate({
    description:
      "A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.",
  }),
  MaintenanceStartHour: Schema.String.annotate({
    description:
      "UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.",
  }),
}).annotate({
  description: "The maintenance setting of a flow.",
  identifier: "Maintenance",
});

const SilentAudio = Schema.Struct({
  State: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Indicates whether the SilentAudio metric is enabled or disabled.",
    }),
  ),
  ThresholdSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of consecutive seconds of silence that triggers an event or alert.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Configures settings for the SilentAudio metric.",
  identifier: "SilentAudio",
});

const AudioMonitoringSetting = Schema.Struct({
  SilentAudio: Schema.optionalKey(SilentAudio),
}).annotate({
  description:
    "Specifies the configuration for audio stream metrics monitoring.",
  identifier: "AudioMonitoringSetting",
});

const BlackFrames = Schema.Struct({
  State: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Indicates whether the BlackFrames metric is enabled or disabled.",
    }),
  ),
  ThresholdSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of consecutive seconds of black frames that triggers an event or alert.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Configures settings for the BlackFrames metric.",
  identifier: "BlackFrames",
});

const FrozenFrames = Schema.Struct({
  State: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Indicates whether the FrozenFrames metric is enabled or disabled.",
    }),
  ),
  ThresholdSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of consecutive seconds of a static image that triggers an event or alert.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Configures settings for the FrozenFrames metric.",
  identifier: "FrozenFrames",
});

const VideoMonitoringSetting = Schema.Struct({
  BlackFrames: Schema.optionalKey(BlackFrames),
  FrozenFrames: Schema.optionalKey(FrozenFrames),
}).annotate({
  description:
    "Specifies the configuration for video stream metrics monitoring.",
  identifier: "VideoMonitoringSetting",
});

const SourceMonitoringConfig = Schema.Struct({
  ThumbnailState: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description: "The state of thumbnail monitoring.",
    }),
  ),
  ContentQualityAnalysisState: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Indicates whether content quality analysis is enabled or disabled.",
    }),
  ),
  AudioMonitoringSettings: Schema.optionalKey(
    Schema.Array(AudioMonitoringSetting).annotate({
      description: "Contains the settings for audio stream metrics monitoring.",
    }),
  ),
  VideoMonitoringSettings: Schema.optionalKey(
    Schema.Array(VideoMonitoringSetting).annotate({
      description: "Contains the settings for video stream metrics monitoring.",
    }),
  ),
}).annotate({
  description: "The settings for source monitoring.",
  identifier: "SourceMonitoringConfig",
});

const NdiDiscoveryServerConfig = Schema.Struct({
  VpcInterfaceAdapter: Schema.String.annotate({
    description:
      "The identifier for the Virtual Private Cloud (VPC) network interface used by the flow.",
  }),
  DiscoveryServerAddress: Schema.String.annotate({
    description: "The unique network address of the NDI discovery server.",
  }),
  DiscoveryServerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port for the NDI discovery server. Defaults to 5959 if a custom port isn't specified.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Specifies the configuration settings for individual NDI discovery servers. A maximum of 3 servers is allowed.",
  identifier: "NdiDiscoveryServerConfig",
});

const NdiState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "NdiState",
});

const NdiConfig = Schema.Struct({
  NdiDiscoveryServers: Schema.optionalKey(
    Schema.Array(NdiDiscoveryServerConfig).annotate({
      description:
        "A list of up to three NDI discovery server configurations. While not required by the API, this configuration is necessary for NDI functionality to work properly.",
    }),
  ),
  NdiState: Schema.optionalKey(NdiState),
  MachineName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A prefix for the names of the NDI sources that the flow creates. If a custom name isn't specified, MediaConnect generates a unique 12-character ID as the prefix.",
    }),
  ),
}).annotate({
  description:
    "Specifies the configuration settings for NDI sources and outputs. Required when the flow includes NDI sources or outputs.",
  identifier: "NdiConfig",
});

const EncodingProfile = Schema.Literals([
  "DISTRIBUTION_H264_DEFAULT",
  "CONTRIBUTION_H264_DEFAULT",
]).annotate({
  description:
    "The encoding profile to use when transcoding the NDI source to a Transport Stream. You can change this value while a flow is running.",
  identifier: "EncodingProfile",
});

const EncodingConfig = Schema.Struct({
  EncodingProfile: Schema.optionalKey(EncodingProfile),
  VideoMaxBitrate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum video bitrate to use when transcoding the NDI source to a Transport Stream. This parameter enables you to override the default video bitrate within the encoding profile's supported range. The supported range is 10,000,000 - 50,000,000 bits per second (bps). If you do not specify a value, MediaConnect uses the default value of 20,000,000 bps.",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "EncodingConfig" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the flow." }),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS.",
    }),
  ),
  Source: Source,
  SourceFailoverConfig: Schema.optionalKey(FailoverConfig),
  VpcInterfaces: Schema.optionalKey(
    Schema.Array(VpcInterface).annotate({
      description: "The VPC interfaces that you added to this flow.",
    }),
  ),
  MediaStreams: Schema.optionalKey(
    Schema.Array(MediaStream).annotate({
      description:
        "The media streams associated with the flow. You can associate any of these media streams with sources and outputs on the flow.",
    }),
  ),
  Maintenance: Schema.optionalKey(Maintenance),
  SourceMonitoringConfig: Schema.optionalKey(SourceMonitoringConfig),
  FlowSize: Schema.optionalKey(
    Schema.Literals(["MEDIUM", "LARGE", "LARGE_4X"]).annotate({
      description:
        "Determines the processing capacity and feature set of the flow. Set this optional parameter to LARGE if you want to enable NDI sources or outputs on the flow.",
    }),
  ),
  NdiConfig: Schema.optionalKey(NdiConfig),
  EncodingConfig: Schema.optionalKey(EncodingConfig),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Key-value pairs that can be used to tag this flow.",
    }),
  ),
});

export type AWSFlowProps = typeof AWSFlowPropsSchema.Type;

export const AWSFlowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediaconnect",
  resource: "flow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["AvailabilityZone"], ["Source", "Name"]],
  },
  primaryIdentifier: ["/properties/FlowArn"],
});

export const AWSFlowPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowResourceSchema,
);

export type AWSFlowOutputs = typeof AWSFlowOutputsSchema.Type;

export const AWSFlowOutputsSchema = Schema.Struct({
  FlowArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN), a unique identifier for any AWS resource, of the flow.",
    }).check(resourcePattern_6),
  ),
  FlowAvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS.(ReadOnly)",
    }),
  ),
  EgressIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address from which video will be sent to output destinations.",
    }),
  ),
  FlowNdiMachineName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A prefix for the names of the NDI sources that the flow creates.(ReadOnly)",
    }),
  ),
});

export type AWSFlowRequest = typeof AWSFlowRequestSchema.Type;

export const AWSFlowRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("flow"),
});

/**
 * The AWSFlowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowResource<Props = AWSFlowProps> extends ResourceDeclaration<
  typeof AWSFlowResourceTypeSchema.Type,
  Props
> {
  /**
   * The FlowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowArn() {
    return this.readOutput(
      "FlowArn",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.FlowArn),
    );
  }
  /**
   * The FlowAvailabilityZone getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowAvailabilityZone() {
    return this.readOutput(
      "FlowAvailabilityZone",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.FlowAvailabilityZone),
    );
  }
  /**
   * The EgressIp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EgressIp() {
    return this.readOutput(
      "EgressIp",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.EgressIp),
    );
  }
  /**
   * The FlowNdiMachineName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowNdiMachineName() {
    return this.readOutput(
      "FlowNdiMachineName",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.FlowNdiMachineName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFlowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFlowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowResource(fields);
}

/**
 * The AWSFlow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlow = Effect.fn("AWSFlow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFlowResourceTypeSchema, {
    propsSchema: AWSFlowPropsSchema,
    requestSchema: AWSFlowRequestSchema,
    outputsSchema: AWSFlowOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFlowResource = createAWSFlowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
