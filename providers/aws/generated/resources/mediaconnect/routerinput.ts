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
    "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerNetworkInterface:[a-z0-9]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:output:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):medialive:[a-z0-9-]+:[0-9]{12}:channel:[a-zA-Z0-9]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerInput:[a-z0-9]{12}$",
    "u",
  ),
);

const ForwardErrorCorrectionState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ForwardErrorCorrectionState" });

const RtpRouterInputConfiguration = Schema.Struct({
  Port: Schema.Number.annotate({
    description:
      "The port number used for the RTP protocol in the router input configuration.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(3000),
    Schema.isLessThanOrEqualTo(30000),
  ),
  ForwardErrorCorrection: Schema.optionalKey(ForwardErrorCorrectionState),
}).annotate({
  description:
    "The configuration settings for a Router Input using the RTP (Real-Time Transport Protocol) protocol, including the port and forward error correction state.",
  identifier: "RtpRouterInputConfiguration",
});

const RistRouterInputConfiguration = Schema.Struct({
  Port: Schema.Number.annotate({
    description:
      "The port number used for the RIST protocol in the router input configuration.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(3000),
    Schema.isLessThanOrEqualTo(30000),
  ),
  RecoveryLatencyMilliseconds: Schema.Number.annotate({
    description:
      "The recovery latency in milliseconds for the RIST protocol in the router input configuration.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(10000),
  ),
}).annotate({
  description:
    "The configuration settings for a router input using the RIST (Reliable Internet Stream Transport) protocol, including the port and recovery latency.",
  identifier: "RistRouterInputConfiguration",
});

const SecretsManagerEncryptionKeyConfiguration = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description:
      "The ARN of the Secrets Manager secret used for transit encryption.",
  }).check(resourcePattern_1),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role assumed by MediaConnect to access the Secrets Manager secret.",
  }).check(resourcePattern_2),
}).annotate({
  description:
    "The configuration settings for transit encryption using Secrets Manager, including the secret ARN and role ARN.",
  identifier: "SecretsManagerEncryptionKeyConfiguration",
});

const SrtDecryptionConfiguration = Schema.Struct({
  EncryptionKey: SecretsManagerEncryptionKeyConfiguration,
}).annotate({
  description:
    "Contains the configuration settings for decrypting SRT streams, including the encryption key details and decryption parameters.",
  identifier: "SrtDecryptionConfiguration",
});

const SrtListenerRouterInputConfiguration = Schema.Struct({
  Port: Schema.Number.annotate({
    description: "The port number for the SRT protocol in listener mode.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(3000),
    Schema.isLessThanOrEqualTo(30000),
  ),
  MinimumLatencyMilliseconds: Schema.Number.annotate({
    description:
      "The minimum latency in milliseconds for the SRT protocol in listener mode.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(10000),
  ),
  DecryptionConfiguration: Schema.optionalKey(SrtDecryptionConfiguration),
}).annotate({
  description:
    "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in listener mode, including the port, minimum latency, and decryption key configuration.",
  identifier: "SrtListenerRouterInputConfiguration",
});

const SrtCallerRouterInputConfiguration = Schema.Struct({
  SourceAddress: Schema.String.annotate({
    description: "The source IP address for the SRT protocol in caller mode.",
  }),
  SourcePort: Schema.Number.annotate({
    description: "The source port number for the SRT protocol in caller mode.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1024),
    Schema.isLessThanOrEqualTo(65535),
  ),
  MinimumLatencyMilliseconds: Schema.Number.annotate({
    description:
      "The minimum latency in milliseconds for the SRT protocol in caller mode.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(10000),
  ),
  StreamId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The stream ID for the SRT protocol in caller mode.",
    }),
  ),
  DecryptionConfiguration: Schema.optionalKey(SrtDecryptionConfiguration),
}).annotate({
  description:
    "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in caller mode, including the source address and port, minimum latency, stream ID, and decryption key configuration.",
  identifier: "SrtCallerRouterInputConfiguration",
});

const RouterInputProtocolConfiguration = Schema.Union(
  [
    Schema.Struct({ Rtp: RtpRouterInputConfiguration }).annotate({
      title: "Rtp",
    }),
    Schema.Struct({ Rist: RistRouterInputConfiguration }).annotate({
      title: "Rist",
    }),
    Schema.Struct({
      SrtListener: SrtListenerRouterInputConfiguration,
    }).annotate({ title: "SrtListener" }),
    Schema.Struct({ SrtCaller: SrtCallerRouterInputConfiguration }).annotate({
      title: "SrtCaller",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The protocol configuration settings for a router input.",
  identifier: "RouterInputProtocolConfiguration",
});

const RouterInputProtocol = Schema.Literals([
  "RTP",
  "RIST",
  "SRT_CALLER",
  "SRT_LISTENER",
]).annotate({ identifier: "RouterInputProtocol" });

const StandardRouterInputConfiguration = Schema.Struct({
  NetworkInterfaceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the network interface associated with the standard router input.",
  }).check(resourcePattern_3),
  ProtocolConfiguration: RouterInputProtocolConfiguration,
  Protocol: Schema.optionalKey(RouterInputProtocol),
}).annotate({
  description:
    "The configuration settings for a standard router input, including the protocol, protocol-specific configuration, network interface, and availability zone.",
  identifier: "StandardRouterInputConfiguration",
});

const FailoverRouterInputProtocolConfiguration = Schema.Union(
  [
    Schema.Struct({ Rtp: RtpRouterInputConfiguration }).annotate({
      title: "Rtp",
    }),
    Schema.Struct({ Rist: RistRouterInputConfiguration }).annotate({
      title: "Rist",
    }),
    Schema.Struct({
      SrtListener: SrtListenerRouterInputConfiguration,
    }).annotate({ title: "SrtListener" }),
    Schema.Struct({ SrtCaller: SrtCallerRouterInputConfiguration }).annotate({
      title: "SrtCaller",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Protocol configuration settings for failover router inputs.",
  identifier: "FailoverRouterInputProtocolConfiguration",
});

const FailoverInputSourcePriorityMode = Schema.Literals([
  "NO_PRIORITY",
  "PRIMARY_SECONDARY",
]).annotate({ identifier: "FailoverInputSourcePriorityMode" });

const FailoverRouterInputConfiguration = Schema.Struct({
  NetworkInterfaceArn: Schema.String.annotate({
    description:
      "The ARN of the network interface to use for this failover router input.",
  }).check(resourcePattern_3),
  ProtocolConfigurations: Schema.Array(
    FailoverRouterInputProtocolConfiguration,
  ).annotate({
    description:
      "A list of exactly two protocol configurations for the failover input sources. Both must use the same protocol type.",
  }),
  SourcePriorityMode: FailoverInputSourcePriorityMode,
  PrimarySourceIndex: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The index (0 or 1) that specifies which source in the protocol configurations list is currently active. Used to control which of the two failover sources is currently selected. This field is ignored when sourcePriorityMode is set to NO_PRIORITY",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
}).annotate({
  description:
    "Configuration settings for a failover router input that allows switching between two input sources.",
  identifier: "FailoverRouterInputConfiguration",
});

const MergeRouterInputProtocolConfiguration = Schema.Union(
  [
    Schema.Struct({ Rtp: RtpRouterInputConfiguration }).annotate({
      title: "Rtp",
    }),
    Schema.Struct({ Rist: RistRouterInputConfiguration }).annotate({
      title: "Rist",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Protocol configuration settings for merge router inputs.",
  identifier: "MergeRouterInputProtocolConfiguration",
});

const MergeRouterInputConfiguration = Schema.Struct({
  NetworkInterfaceArn: Schema.String.annotate({
    description:
      "The ARN of the network interface to use for this merge router input.",
  }).check(resourcePattern_3),
  ProtocolConfigurations: Schema.Array(
    MergeRouterInputProtocolConfiguration,
  ).annotate({
    description:
      "A list of exactly two protocol configurations for the merge input sources. Both must use the same protocol type.",
  }),
  MergeRecoveryWindowMilliseconds: Schema.Number.annotate({
    description:
      "The time window in milliseconds for merging the two input sources.",
  }).check(Schema.isInt()),
}).annotate({
  description:
    "Configuration settings for a merge router input that combines two input sources.",
  identifier: "MergeRouterInputConfiguration",
});

const FlowTransitEncryptionKeyType = Schema.Literals([
  "SECRETS_MANAGER",
  "AUTOMATIC",
]).annotate({ identifier: "FlowTransitEncryptionKeyType" });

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

const MediaConnectFlowRouterInputConfiguration = Schema.Struct({
  FlowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the flow to connect to.",
    }).check(resourcePattern_4),
  ),
  FlowOutputArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the flow output to connect to this router input.",
    }).check(resourcePattern_5),
  ),
  SourceTransitDecryption: FlowTransitEncryption,
}).annotate({
  description:
    "Configuration settings for connecting a router input to a flow output.",
  identifier: "MediaConnectFlowRouterInputConfiguration",
});

const MediaLiveChannelPipelineId = Schema.Literals([
  "PIPELINE_0",
  "PIPELINE_1",
]).annotate({ identifier: "MediaLiveChannelPipelineId" });

const MediaLiveTransitEncryptionKeyType = Schema.Literals([
  "SECRETS_MANAGER",
  "AUTOMATIC",
]).annotate({ identifier: "MediaLiveTransitEncryptionKeyType" });

const MediaLiveTransitEncryptionKeyConfiguration = Schema.Union(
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
  description:
    "Configuration settings for the MediaLive transit encryption key.",
  identifier: "MediaLiveTransitEncryptionKeyConfiguration",
});

const MediaLiveTransitEncryption = Schema.Struct({
  EncryptionKeyType: Schema.optionalKey(MediaLiveTransitEncryptionKeyType),
  EncryptionKeyConfiguration: MediaLiveTransitEncryptionKeyConfiguration,
}).annotate({
  description:
    "The encryption configuration that defines how content is encrypted during transit between MediaConnect Router and MediaLive. This configuration determines whether encryption keys are automatically managed by the service or manually managed through Secrets Manager.",
  identifier: "MediaLiveTransitEncryption",
});

const MediaLiveChannelRouterInputConfiguration = Schema.Struct({
  MediaLiveChannelArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the MediaLive channel to connect to this router input.",
    }).check(resourcePattern_6),
  ),
  MediaLivePipelineId: Schema.optionalKey(MediaLiveChannelPipelineId),
  MediaLiveChannelOutputName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the MediaLive channel output to connect to this router input.",
    }),
  ),
  SourceTransitDecryption: MediaLiveTransitEncryption,
}).annotate({
  description:
    "Configuration settings for connecting a router input to a MediaLive channel output.",
  identifier: "MediaLiveChannelRouterInputConfiguration",
});

const RouterInputConfiguration = Schema.Union(
  [
    Schema.Struct({ Standard: StandardRouterInputConfiguration }).annotate({
      title: "Standard",
    }),
    Schema.Struct({ Failover: FailoverRouterInputConfiguration }).annotate({
      title: "Failover",
    }),
    Schema.Struct({ Merge: MergeRouterInputConfiguration }).annotate({
      title: "Merge",
    }),
    Schema.Struct({
      MediaConnectFlow: MediaConnectFlowRouterInputConfiguration,
    }).annotate({ title: "MediaConnectFlow" }),
    Schema.Struct({
      MediaLiveChannel: MediaLiveChannelRouterInputConfiguration,
    }).annotate({ title: "MediaLiveChannel" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The configuration settings for a router input.",
  identifier: "RouterInputConfiguration",
});

const ContentQualityAnalysisState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ContentQualityAnalysisState" });

const BlackFramesConfiguration = Schema.Struct({
  State: ContentQualityAnalysisState,
  ThresholdSeconds: Schema.Number.annotate({
    description:
      "The number of consecutive seconds of black frames that MediaConnect must detect before it reports an issue.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(60),
  ),
}).annotate({
  description:
    "Detects black frames in the router input's source content and reports them through a CloudWatch metric, an EventBridge event, and a router input message.",
  identifier: "BlackFramesConfiguration",
});

const FrozenFramesConfiguration = Schema.Struct({
  State: ContentQualityAnalysisState,
  ThresholdSeconds: Schema.Number.annotate({
    description:
      "The number of consecutive seconds of a frozen frame that MediaConnect must detect before it reports an issue.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(60),
  ),
}).annotate({
  description:
    "Detects frozen video frames in the router input's source content and reports them through a CloudWatch metric, an EventBridge event, and a router input message.",
  identifier: "FrozenFramesConfiguration",
});

const SilentAudioConfiguration = Schema.Struct({
  State: ContentQualityAnalysisState,
  ThresholdSeconds: Schema.Number.annotate({
    description:
      "The number of consecutive seconds of silence that MediaConnect must detect before it reports an issue.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(60),
  ),
}).annotate({
  description:
    "Detects silent audio in the router input's source content and reports it through a CloudWatch metric, an EventBridge event, and a router input message.",
  identifier: "SilentAudioConfiguration",
});

const ContentQualityAnalysisFeatureConfiguration = Schema.Struct({
  BlackFrames: Schema.optionalKey(BlackFramesConfiguration),
  FrozenFrames: Schema.optionalKey(FrozenFramesConfiguration),
  SilentAudio: Schema.optionalKey(SilentAudioConfiguration),
}).annotate({
  description:
    "Configures the content quality analysis features for the router input.",
  identifier: "ContentQualityAnalysisFeatureConfiguration",
});

const RouterContentQualityAnalysisConfiguration = Schema.Union(
  [
    Schema.Struct({
      ContentLevel: ContentQualityAnalysisFeatureConfiguration,
    }).annotate({ title: "ContentLevel" }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "The content quality analysis configuration for the router input. The content quality analysis feature only monitors the first video stream and the first audio stream it encounters within the router input source.",
  identifier: "RouterContentQualityAnalysisConfiguration",
});

const Day = Schema.Literals([
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
]).annotate({ identifier: "Day" });

const PreferredDayTimeMaintenanceConfiguration = Schema.Struct({
  Day: Day,
  Time: Schema.String.annotate({
    description: "The preferred time for maintenance operations.",
  }),
}).annotate({
  description: "Configuration for preferred day and time maintenance settings.",
  identifier: "PreferredDayTimeMaintenanceConfiguration",
});

const DefaultMaintenanceConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Configuration settings for default maintenance scheduling.",
  identifier: "DefaultMaintenanceConfiguration",
});

const MaintenanceConfiguration = Schema.Union(
  [
    Schema.Struct({
      PreferredDayTime: PreferredDayTimeMaintenanceConfiguration,
    }).annotate({ title: "PreferredDayTime" }),
    Schema.Struct({ Default: DefaultMaintenanceConfiguration }).annotate({
      title: "Default",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "The configuration settings for maintenance operations, including preferred maintenance windows and schedules.",
  identifier: "MaintenanceConfiguration",
});

const RoutingScope = Schema.Literals(["REGIONAL", "GLOBAL"]).annotate({
  identifier: "RoutingScope",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const RouterInputTier = Schema.Literals([
  "INPUT_100",
  "INPUT_50",
  "INPUT_20",
]).annotate({ identifier: "RouterInputTier" });

const RouterInputTransitEncryptionKeyType = Schema.Literals([
  "SECRETS_MANAGER",
  "AUTOMATIC",
]).annotate({ identifier: "RouterInputTransitEncryptionKeyType" });

const RouterInputTransitEncryptionKeyConfiguration = Schema.Union(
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
  description:
    "Defines the configuration settings for transit encryption keys.",
  identifier: "RouterInputTransitEncryptionKeyConfiguration",
});

const RouterInputTransitEncryption = Schema.Struct({
  EncryptionKeyType: Schema.optionalKey(RouterInputTransitEncryptionKeyType),
  EncryptionKeyConfiguration: RouterInputTransitEncryptionKeyConfiguration,
}).annotate({
  description: "The transit encryption settings for a router input.",
  identifier: "RouterInputTransitEncryption",
});

const ResourceInputProperties = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone where you want to create the router input. This must be a valid Availability Zone for the region specified by regionName, or the current region if no regionName is provided.",
    }),
  ),
  Configuration: RouterInputConfiguration,
  ContentQualityAnalysisConfiguration: Schema.optionalKey(
    RouterContentQualityAnalysisConfiguration,
  ),
  MaintenanceConfiguration: Schema.optionalKey(MaintenanceConfiguration),
  MaximumBitrate: Schema.Number.annotate({
    description: "The maximum bitrate for the router input.",
  }).check(Schema.isInt()),
  Name: Schema.String.annotate({
    description: "The name of the router input.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Web Services Region for the router input. Defaults to the current region if not specified.",
    }),
  ),
  RoutingScope: RoutingScope,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Key-value pairs that can be used to tag and organize this router input.",
    }),
  ),
  Tier: RouterInputTier,
  TransitEncryption: Schema.optionalKey(RouterInputTransitEncryption),
});

const RouterContentQualityAnalysisType = Schema.Literal(
  "CONTENT_LEVEL",
).annotate({ identifier: "RouterContentQualityAnalysisType" });

const RouterInputType = Schema.Literals([
  "STANDARD",
  "FAILOVER",
  "MERGE",
  "MEDIACONNECT_FLOW",
  "MEDIALIVE_CHANNEL",
]).annotate({ identifier: "RouterInputType" });

const MaintenanceType = Schema.Literals([
  "PREFERRED_DAY_TIME",
  "DEFAULT",
]).annotate({ identifier: "MaintenanceType" });

const RouterInputState = Schema.Literals([
  "CREATING",
  "STANDBY",
  "STARTING",
  "ACTIVE",
  "STOPPING",
  "DELETING",
  "UPDATING",
  "ERROR",
  "RECOVERING",
  "MIGRATING",
]).annotate({ identifier: "RouterInputState" });

export type AWSRouterInputProps = typeof AWSRouterInputPropsSchema.Type;

export const AWSRouterInputResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "mediaconnect",
    resource: "routerinput",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Configuration", "Standard", "NetworkInterfaceArn"],
        ["Configuration", "Merge", "NetworkInterfaceArn"],
        ["Configuration", "Failover", "NetworkInterfaceArn"],
        ["AvailabilityZone"],
        ["RegionName"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSRouterInputPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouterInputResourceSchema,
);

export type AWSRouterInputOutputs = typeof AWSRouterInputOutputsSchema.Type;

export const AWSRouterInputOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  ContentQualityAnalysisType: Schema.optionalKey(
    RouterContentQualityAnalysisType,
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the router input was created.",
      format: "date-time",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the router input.",
    }),
  ),
  InputType: Schema.optionalKey(RouterInputType),
  IpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address of the router input.",
    }),
  ),
  MaintenanceType: Schema.optionalKey(MaintenanceType),
  RoutedOutputs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of router outputs associated with the router input.",
    }).check(Schema.isInt()),
  ),
  State: Schema.optionalKey(RouterInputState),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the router input was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSRouterInputRequest = typeof AWSRouterInputRequestSchema.Type;

export const AWSRouterInputRequestSchema = ResourceInputProperties;

/**
 * The AWSRouterInputResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouterInputResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("routerinput"),
});

/**
 * The AWSRouterInputResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouterInputResource<
  Props = AWSRouterInputProps,
> extends ResourceDeclaration<
  typeof AWSRouterInputResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ContentQualityAnalysisType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContentQualityAnalysisType() {
    return this.readOutput(
      "ContentQualityAnalysisType",
      Schema.requiredKey(
        AWSRouterInputOutputsSchema.fields.ContentQualityAnalysisType,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.Id),
    );
  }
  /**
   * The InputType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InputType() {
    return this.readOutput(
      "InputType",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.InputType),
    );
  }
  /**
   * The IpAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpAddress() {
    return this.readOutput(
      "IpAddress",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.IpAddress),
    );
  }
  /**
   * The MaintenanceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaintenanceType() {
    return this.readOutput(
      "MaintenanceType",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.MaintenanceType),
    );
  }
  /**
   * The RoutedOutputs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoutedOutputs() {
    return this.readOutput(
      "RoutedOutputs",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.RoutedOutputs),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.State),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSRouterInputOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouterInputOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRouterInputOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouterInputDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouterInputDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouterInputResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouterInputResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouterInputResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouterInputResource(fields);
}

/**
 * The AWSRouterInput function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouterInput = Effect.fn("AWSRouterInput")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouterInputProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRouterInputPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRouterInputResourceTypeSchema,
    {
      propsSchema: AWSRouterInputPropsSchema,
      requestSchema: AWSRouterInputRequestSchema,
      outputsSchema: AWSRouterInputOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRouterInputResource = createAWSRouterInputDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
