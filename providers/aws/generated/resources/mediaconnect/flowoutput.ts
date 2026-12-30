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
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:output:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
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
  KeyType: Schema.optionalKey(
    Schema.Literals(["static-key", "srt-password"]).annotate({
      description:
        "The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).",
  }).check(resourcePattern_1),
  SecretArn: Schema.String.annotate({
    description:
      " The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.",
  }).check(resourcePattern_2),
}).annotate({
  description: "Information about the encryption of the flow.",
  identifier: "Encryption",
});

const VpcInterfaceAttachment = Schema.Struct({
  VpcInterfaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the VPC interface to use for this output.",
    }),
  ),
}).annotate({
  description: "The settings for attaching a VPC interface to an output.",
  identifier: "VpcInterfaceAttachment",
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

const DestinationConfiguration = Schema.Struct({
  DestinationIp: Schema.String.annotate({
    description:
      "The IP address where contents of the media stream will be sent.",
  }),
  DestinationPort: Schema.Number.annotate({
    description:
      "The port to use when the content of the media stream is distributed to the output.",
  }).check(Schema.isInt()),
  Interface: Interface,
}).annotate({
  description:
    "The definition of a media stream that is associated with the output.",
  identifier: "DestinationConfiguration",
});

const EncodingParameters = Schema.Struct({
  CompressionFactor: Schema.Number.annotate({
    description:
      "A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are in the range of 3.0 to 10.0, inclusive.",
  }).check(Schema.isFinite()),
  EncoderProfile: Schema.optionalKey(
    Schema.Literals(["main", "high"]).annotate({
      description:
        "A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol.",
    }),
  ),
}).annotate({
  description:
    "A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.",
  identifier: "EncodingParameters",
});

const MediaStreamOutputConfiguration = Schema.Struct({
  EncodingName: Schema.Literals(["jxsv", "raw", "smpte291", "pcm"]).annotate({
    description:
      "The format that will be used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video streams on sources or outputs that use the CDI protocol, set the encoding name to raw. For video streams on sources or outputs that use the ST 2110 JPEG XS protocol, set the encoding name to jxsv.",
  }),
  DestinationConfigurations: Schema.optionalKey(
    Schema.Array(DestinationConfiguration).annotate({
      description:
        "The media streams that you want to associate with the output.",
    }),
  ),
  MediaStreamName: Schema.String.annotate({
    description:
      "A name that helps you distinguish one media stream from another.",
  }),
  EncodingParameters: Schema.optionalKey(EncodingParameters),
}).annotate({
  description:
    "The media stream that is associated with the output, and the parameters for that association.",
  identifier: "MediaStreamOutputConfiguration",
});

const FlowTransitEncryptionKeyType = Schema.Literals([
  "SECRETS_MANAGER",
  "AUTOMATIC",
]).annotate({ identifier: "FlowTransitEncryptionKeyType" });

const SecretsManagerEncryptionKeyConfiguration = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description:
      "The ARN of the AWS Secrets Manager secret used for transit encryption to the router input.",
  }).check(resourcePattern_2),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role used for transit encryption to the router input using AWS Secrets Manager.",
  }).check(resourcePattern_1),
}).annotate({
  description:
    "The configuration settings for transit encryption of a flow output using AWS Secrets Manager, including the secret ARN and role ARN.",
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

const ResourceInputProperties = Schema.Struct({
  FlowArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN), a unique identifier for any AWS resource, of the flow.",
  }).check(resourcePattern_3),
  CidrAllowList: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.",
    }),
  ),
  Encryption: Schema.optionalKey(Encryption),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the output." }),
  ),
  Destination: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address where you want to send the output.",
    }),
  ),
  MaxLatency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum latency in milliseconds. This parameter applies only to RIST-based and Zixi-based streams.",
    }).check(Schema.isInt()),
  ),
  MinLatency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum latency in milliseconds.",
    }).check(Schema.isInt()),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the output. This value must be unique within the current flow.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port to use when content is distributed to this output.",
    }).check(Schema.isInt()),
  ),
  Protocol: Schema.optionalKey(
    Schema.Literals([
      "zixi-push",
      "rtp-fec",
      "rtp",
      "zixi-pull",
      "rist",
      "srt-listener",
      "srt-caller",
      "st2110-jpegxs",
      "cdi",
      "ndi-speed-hq",
    ]).annotate({
      description: "The protocol that is used by the source or output.",
    }),
  ),
  RemoteId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The remote ID for the Zixi-pull stream.",
    }),
  ),
  SmoothingLatency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.",
    }).check(Schema.isInt()),
  ),
  StreamId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The stream ID that you want to use for this transport. This parameter applies only to Zixi-based streams.",
    }),
  ),
  VpcInterfaceAttachment: Schema.optionalKey(VpcInterfaceAttachment),
  MediaStreamOutputConfigurations: Schema.optionalKey(
    Schema.Array(MediaStreamOutputConfiguration).annotate({
      description:
        "The definition for each media stream that is associated with the output.",
    }),
  ),
  OutputStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "An indication of whether the output should transmit data or not.",
    }),
  ),
  NdiProgramName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A suffix for the names of the NDI sources that the flow creates. If a custom name isn't specified, MediaConnect uses the output name.",
    }),
  ),
  NdiSpeedHqQuality: Schema.optionalKey(
    Schema.Number.annotate({
      description: "A quality setting for the NDI Speed HQ encoder.",
    }).check(Schema.isInt()),
  ),
  NdiOutputTimecodeSource: Schema.optionalKey(
    Schema.Literals(["EMBEDDED_TIMECODE", "UTC_SYSTEM_TIME"]).annotate({
      description: "The timecode source for the NDI output.",
    }),
  ),
  RouterIntegrationState: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]),
  ),
  RouterIntegrationTransitEncryption: Schema.optionalKey(FlowTransitEncryption),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Key-value pairs that can be used to tag and organize this flow output.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSFlowOutputProps = typeof AWSFlowOutputPropsSchema.Type;

export const AWSFlowOutputResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediaconnect",
  resource: "flowoutput",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["FlowArn"]],
  },
  primaryIdentifier: ["/properties/OutputArn"],
});

export const AWSFlowOutputPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowOutputResourceSchema,
);

export type AWSFlowOutputOutputs = typeof AWSFlowOutputOutputsSchema.Type;

export const AWSFlowOutputOutputsSchema = Schema.Struct({
  OutputArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the output." }).check(
      resourcePattern_4,
    ),
  ),
});

export type AWSFlowOutputRequest = typeof AWSFlowOutputRequestSchema.Type;

export const AWSFlowOutputRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowOutputResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowOutputResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("flowoutput"),
});

/**
 * The AWSFlowOutputResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowOutputResource<
  Props = AWSFlowOutputProps,
> extends ResourceDeclaration<
  typeof AWSFlowOutputResourceTypeSchema.Type,
  Props
> {
  /**
   * The OutputArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutputArn() {
    return this.readOutput(
      "OutputArn",
      Schema.requiredKey(AWSFlowOutputOutputsSchema.fields.OutputArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowOutputOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlowOutputOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowOutputDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowOutputDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowOutputResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowOutputResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowOutputResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowOutputResource(fields);
}

/**
 * The AWSFlowOutput function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowOutput = Effect.fn("AWSFlowOutput")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowOutputProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowOutputPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFlowOutputResourceTypeSchema,
    {
      propsSchema: AWSFlowOutputPropsSchema,
      requestSchema: AWSFlowOutputRequestSchema,
      outputsSchema: AWSFlowOutputOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFlowOutputResource = createAWSFlowOutputDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
