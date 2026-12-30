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
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:source:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):medialive:[a-z0-9-]+:[0-9]{12}:input:[a-zA-Z0-9]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerOutput:[a-z0-9]{12}$",
    "u",
  ),
);

const ForwardErrorCorrectionState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ForwardErrorCorrectionState" });

const RtpRouterOutputConfiguration = Schema.Struct({
  DestinationAddress: Schema.String.annotate({
    description:
      "The destination IP address for the RTP protocol in the router output configuration.",
  }),
  DestinationPort: Schema.Number.annotate({
    description:
      "The destination port number for the RTP protocol in the router output configuration.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1024),
    Schema.isLessThanOrEqualTo(65531),
  ),
  ForwardErrorCorrection: Schema.optionalKey(ForwardErrorCorrectionState),
}).annotate({
  description:
    "The configuration settings for a router output using the RTP (Real-Time Transport Protocol) protocol, including the destination address and port, and forward error correction state.",
  identifier: "RtpRouterOutputConfiguration",
});

const RistRouterOutputConfiguration = Schema.Struct({
  DestinationAddress: Schema.String.annotate({
    description:
      "The destination IP address for the RIST protocol in the router output configuration.",
  }),
  DestinationPort: Schema.Number.annotate({
    description:
      "The destination port number for the RIST protocol in the router output configuration.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1024),
    Schema.isLessThanOrEqualTo(65535),
  ),
}).annotate({
  description:
    "The configuration settings for a router output using the RIST (Reliable Internet Stream Transport) protocol, including the destination address and port.",
  identifier: "RistRouterOutputConfiguration",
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

const SrtEncryptionConfiguration = Schema.Struct({
  EncryptionKey: SecretsManagerEncryptionKeyConfiguration,
}).annotate({
  description:
    "Contains the configuration settings for encrypting SRT streams, including the encryption key details and encryption parameters.",
  identifier: "SrtEncryptionConfiguration",
});

const SrtListenerRouterOutputConfiguration = Schema.Struct({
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
  EncryptionConfiguration: Schema.optionalKey(SrtEncryptionConfiguration),
}).annotate({
  description:
    "The configuration settings for a router output using the SRT (Secure Reliable Transport) protocol in listener mode, including the port, minimum latency, and encryption key configuration.",
  identifier: "SrtListenerRouterOutputConfiguration",
});

const SrtCallerRouterOutputConfiguration = Schema.Struct({
  DestinationAddress: Schema.String.annotate({
    description:
      "The destination IP address for the SRT protocol in caller mode.",
  }),
  DestinationPort: Schema.Number.annotate({
    description:
      "The destination port number for the SRT protocol in caller mode.",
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
  EncryptionConfiguration: Schema.optionalKey(SrtEncryptionConfiguration),
}).annotate({
  description:
    "The configuration settings for a router output using the SRT (Secure Reliable Transport) protocol in caller mode, including the destination address and port, minimum latency, stream ID, and encryption key configuration.",
  identifier: "SrtCallerRouterOutputConfiguration",
});

const RouterOutputProtocolConfiguration = Schema.Union(
  [
    Schema.Struct({ Rtp: RtpRouterOutputConfiguration }).annotate({
      title: "Rtp",
    }),
    Schema.Struct({ Rist: RistRouterOutputConfiguration }).annotate({
      title: "Rist",
    }),
    Schema.Struct({
      SrtListener: SrtListenerRouterOutputConfiguration,
    }).annotate({ title: "SrtListener" }),
    Schema.Struct({ SrtCaller: SrtCallerRouterOutputConfiguration }).annotate({
      title: "SrtCaller",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The protocol configuration settings for a router output.",
  identifier: "RouterOutputProtocolConfiguration",
});

const RouterOutputProtocol = Schema.Literals([
  "RTP",
  "RIST",
  "SRT_CALLER",
  "SRT_LISTENER",
]).annotate({ identifier: "RouterOutputProtocol" });

const StandardRouterOutputConfiguration = Schema.Struct({
  NetworkInterfaceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the network interface associated with the standard router output.",
  }).check(resourcePattern_3),
  ProtocolConfiguration: RouterOutputProtocolConfiguration,
  Protocol: Schema.optionalKey(RouterOutputProtocol),
}).annotate({
  description:
    "The configuration settings for a standard router output, including the protocol, protocol-specific configuration, network interface, and availability zone.",
  identifier: "StandardRouterOutputConfiguration",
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

const MediaConnectFlowRouterOutputConfiguration = Schema.Struct({
  FlowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the flow to connect to this router output.",
    }).check(resourcePattern_4),
  ),
  FlowSourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the flow source to connect to this router output.",
    }).check(resourcePattern_5),
  ),
  DestinationTransitEncryption: FlowTransitEncryption,
}).annotate({
  description:
    "Configuration settings for connecting a router output to a MediaConnect flow source.",
  identifier: "MediaConnectFlowRouterOutputConfiguration",
});

const MediaLiveInputPipelineId = Schema.Literals([
  "PIPELINE_0",
  "PIPELINE_1",
]).annotate({ identifier: "MediaLiveInputPipelineId" });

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

const MediaLiveInputRouterOutputConfiguration = Schema.Struct({
  MediaLiveInputArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the MediaLive input to connect to this router output.",
    }).check(resourcePattern_6),
  ),
  MediaLivePipelineId: Schema.optionalKey(MediaLiveInputPipelineId),
  DestinationTransitEncryption: MediaLiveTransitEncryption,
}).annotate({
  description:
    "Configuration settings for connecting a router output to a MediaLive input.",
  identifier: "MediaLiveInputRouterOutputConfiguration",
});

const RouterOutputConfiguration = Schema.Union(
  [
    Schema.Struct({ Standard: StandardRouterOutputConfiguration }).annotate({
      title: "Standard",
    }),
    Schema.Struct({
      MediaConnectFlow: MediaConnectFlowRouterOutputConfiguration,
    }).annotate({ title: "MediaConnectFlow" }),
    Schema.Struct({
      MediaLiveInput: MediaLiveInputRouterOutputConfiguration,
    }).annotate({ title: "MediaLiveInput" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The configuration settings for a router output.",
  identifier: "RouterOutputConfiguration",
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

const RouterOutputTier = Schema.Literals([
  "OUTPUT_100",
  "OUTPUT_50",
  "OUTPUT_20",
]).annotate({ identifier: "RouterOutputTier" });

const ResourceInputProperties = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone where you want to create the router output. This must be a valid Availability Zone for the region specified by regionName, or the current region if no regionName is provided.",
    }),
  ),
  Configuration: RouterOutputConfiguration,
  MaintenanceConfiguration: Schema.optionalKey(MaintenanceConfiguration),
  MaximumBitrate: Schema.Number.annotate({
    description: "The maximum bitrate for the router output.",
  }).check(Schema.isInt()),
  Name: Schema.String.annotate({
    description: "The name of the router output.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Web Services Region for the router output. Defaults to the current region if not specified.",
    }),
  ),
  RoutingScope: RoutingScope,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Key-value pairs that can be used to tag this router output.",
    }),
  ),
  Tier: RouterOutputTier,
});

const MaintenanceType = Schema.Literals([
  "PREFERRED_DAY_TIME",
  "DEFAULT",
]).annotate({ identifier: "MaintenanceType" });

const RouterOutputType = Schema.Literals([
  "STANDARD",
  "MEDIACONNECT_FLOW",
  "MEDIALIVE_INPUT",
]).annotate({ identifier: "RouterOutputType" });

const RouterOutputRoutedState = Schema.Literals([
  "ROUTED",
  "ROUTING",
  "UNROUTED",
]).annotate({ identifier: "RouterOutputRoutedState" });

const RouterOutputState = Schema.Literals([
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
]).annotate({ identifier: "RouterOutputState" });

export type AWSRouterOutputProps = typeof AWSRouterOutputPropsSchema.Type;

export const AWSRouterOutputResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediaconnect",
    resource: "routeroutput",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Configuration", "Standard", "NetworkInterfaceArn"],
        ["AvailabilityZone"],
        ["RegionName"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRouterOutputPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouterOutputResourceSchema,
);

export type AWSRouterOutputOutputs = typeof AWSRouterOutputOutputsSchema.Type;

export const AWSRouterOutputOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the router output was created.",
      format: "date-time",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the router output.",
    }),
  ),
  IpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address of the router output.",
    }),
  ),
  MaintenanceType: Schema.optionalKey(MaintenanceType),
  OutputType: Schema.optionalKey(RouterOutputType),
  RoutedState: Schema.optionalKey(RouterOutputRoutedState),
  State: Schema.optionalKey(RouterOutputState),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the router output was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSRouterOutputRequest = typeof AWSRouterOutputRequestSchema.Type;

export const AWSRouterOutputRequestSchema = ResourceInputProperties;

/**
 * The AWSRouterOutputResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouterOutputResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("routeroutput"),
});

/**
 * The AWSRouterOutputResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouterOutputResource<
  Props = AWSRouterOutputProps,
> extends ResourceDeclaration<
  typeof AWSRouterOutputResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.Id),
    );
  }
  /**
   * The IpAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpAddress() {
    return this.readOutput(
      "IpAddress",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.IpAddress),
    );
  }
  /**
   * The MaintenanceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaintenanceType() {
    return this.readOutput(
      "MaintenanceType",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.MaintenanceType),
    );
  }
  /**
   * The OutputType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutputType() {
    return this.readOutput(
      "OutputType",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.OutputType),
    );
  }
  /**
   * The RoutedState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoutedState() {
    return this.readOutput(
      "RoutedState",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.RoutedState),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.State),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSRouterOutputOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouterOutputOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRouterOutputOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouterOutputDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouterOutputDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouterOutputResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouterOutputResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouterOutputResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouterOutputResource(fields);
}

/**
 * The AWSRouterOutput function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouterOutput = Effect.fn("AWSRouterOutput")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouterOutputProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRouterOutputPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRouterOutputResourceTypeSchema,
    {
      propsSchema: AWSRouterOutputPropsSchema,
      requestSchema: AWSRouterOutputRequestSchema,
      outputsSchema: AWSRouterOutputOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRouterOutputResource = createAWSRouterOutputDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
