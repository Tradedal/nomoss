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
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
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
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:source:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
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

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  FlowArn: Schema.String.annotate({
    description: "The ARN of the flow.",
  }).check(resourcePattern_4),
  Decryption: Schema.optionalKey(Encryption),
  EntitlementArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the entitlement that allows you to subscribe to content that comes from another AWS account. The entitlement is set by the content originator and the ARN is generated as part of the originator's flow.",
    }).check(resourcePattern_5),
  ),
  Description: Schema.String.annotate({
    description:
      "A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.",
  }),
  GatewayBridgeSource: Schema.optionalKey(GatewayBridgeSource),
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
  MinLatency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum latency in milliseconds.",
    }).check(Schema.isInt()),
  ),
  Name: Schema.String.annotate({ description: "The name of the source." }),
  Protocol: Schema.optionalKey(
    Schema.Literals([
      "zixi-push",
      "rtp-fec",
      "rtp",
      "rist",
      "srt-listener",
      "srt-caller",
    ]).annotate({ description: "The protocol that is used by the source." }),
  ),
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
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Key-value pairs that can be used to tag and organize this flow source.",
    }),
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
});

export type AWSFlowSourceProps = typeof AWSFlowSourcePropsSchema.Type;

export const AWSFlowSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediaconnect",
  resource: "flowsource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["FlowArn"], ["Name"], ["Protocol"]],
  },
  primaryIdentifier: ["/properties/SourceArn"],
});

export const AWSFlowSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowSourceResourceSchema,
);

export type AWSFlowSourceOutputs = typeof AWSFlowSourceOutputsSchema.Type;

export const AWSFlowSourceOutputsSchema = Schema.Struct({
  IngestIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address that the flow will be listening on for incoming content.",
    }),
  ),
  SourceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the source." }).check(
      resourcePattern_6,
    ),
  ),
  SourceIngestPort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The port that the flow will be listening on for incoming content.(ReadOnly)",
    }),
  ),
});

export type AWSFlowSourceRequest = typeof AWSFlowSourceRequestSchema.Type;

export const AWSFlowSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("flowsource"),
});

/**
 * The AWSFlowSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowSourceResource<
  Props = AWSFlowSourceProps,
> extends ResourceDeclaration<
  typeof AWSFlowSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The IngestIp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IngestIp() {
    return this.readOutput(
      "IngestIp",
      Schema.requiredKey(AWSFlowSourceOutputsSchema.fields.IngestIp),
    );
  }
  /**
   * The SourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceArn() {
    return this.readOutput(
      "SourceArn",
      Schema.requiredKey(AWSFlowSourceOutputsSchema.fields.SourceArn),
    );
  }
  /**
   * The SourceIngestPort getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceIngestPort() {
    return this.readOutput(
      "SourceIngestPort",
      Schema.requiredKey(AWSFlowSourceOutputsSchema.fields.SourceIngestPort),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlowSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowSourceResource(fields);
}

/**
 * The AWSFlowSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowSource = Effect.fn("AWSFlowSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFlowSourceResourceTypeSchema,
    {
      propsSchema: AWSFlowSourcePropsSchema,
      requestSchema: AWSFlowSourceRequestSchema,
      outputsSchema: AWSFlowSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFlowSourceResource = createAWSFlowSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
