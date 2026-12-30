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

const FailoverConfigStateEnum = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "FailoverConfigStateEnum" });

const FailoverModeEnum = Schema.Literal("FAILOVER").annotate({
  identifier: "FailoverModeEnum",
});

const SourcePriority = Schema.Struct({
  PrimarySource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the source you choose as the primary source for this flow.",
    }),
  ),
}).annotate({
  description:
    "The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.",
  identifier: "SourcePriority",
});

const FailoverConfig = Schema.Struct({
  State: Schema.optionalKey(FailoverConfigStateEnum),
  FailoverMode: FailoverModeEnum,
  SourcePriority: Schema.optionalKey(SourcePriority),
}).annotate({
  description: "The settings for source failover.",
  identifier: "FailoverConfig",
});

const ProtocolEnum = Schema.Literals(["rtp-fec", "rtp", "udp"]).annotate({
  identifier: "ProtocolEnum",
});

const BridgeNetworkOutput = Schema.Struct({
  Name: Schema.String.annotate({ description: "The network output name." }),
  Protocol: ProtocolEnum,
  IpAddress: Schema.String.annotate({
    description: "The network output IP Address.",
  }),
  Port: Schema.Number.annotate({
    description: "The network output port.",
  }).check(Schema.isInt()),
  NetworkName: Schema.String.annotate({
    description: "The network output's gateway network name.",
  }),
  Ttl: Schema.Number.annotate({ description: "The network output TTL." }).check(
    Schema.isInt(),
  ),
}).annotate({
  description:
    "The output of the bridge. A network output is delivered to your premises.",
  identifier: "BridgeNetworkOutput",
});

const BridgeOutput = Schema.Struct({
  NetworkOutput: Schema.optionalKey(BridgeNetworkOutput),
}).annotate({
  description: "The output of the bridge.",
  identifier: "BridgeOutput",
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

const BridgeFlowSource = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the flow source." }),
  FlowArn: Schema.String.annotate({
    description: "The ARN of the cloud flow used as a source of this bridge.",
  }),
  FlowVpcInterfaceAttachment: Schema.optionalKey(VpcInterfaceAttachment),
}).annotate({
  description:
    "The source of the bridge. A flow source originates in MediaConnect as an existing cloud flow.",
  identifier: "BridgeFlowSource",
});

const MulticastSourceSettings = Schema.Struct({
  MulticastSourceIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address of the source for source-specific multicast (SSM).",
    }),
  ),
}).annotate({
  description: "The settings related to the multicast source.",
  identifier: "MulticastSourceSettings",
});

const BridgeNetworkSource = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the network source.",
  }),
  Protocol: ProtocolEnum,
  MulticastIp: Schema.String.annotate({
    description: "The network source multicast IP.",
  }),
  MulticastSourceSettings: Schema.optionalKey(MulticastSourceSettings),
  Port: Schema.Number.annotate({
    description: "The network source port.",
  }).check(Schema.isInt()),
  NetworkName: Schema.String.annotate({
    description: "The network source's gateway network name.",
  }),
}).annotate({
  description:
    "The source of the bridge. A network source originates at your premises.",
  identifier: "BridgeNetworkSource",
});

const BridgeSource = Schema.Struct({
  FlowSource: Schema.optionalKey(BridgeFlowSource),
  NetworkSource: Schema.optionalKey(BridgeNetworkSource),
}).annotate({
  description: "The bridge's source.",
  identifier: "BridgeSource",
});

const IngressGatewayBridge = Schema.Struct({
  MaxBitrate: Schema.Number.annotate({
    description: "The maximum expected bitrate of the ingress bridge.",
  }).check(Schema.isInt()),
  MaxOutputs: Schema.Number.annotate({
    description: "The maximum number of outputs on the ingress bridge.",
  }).check(Schema.isInt()),
}).annotate({ identifier: "IngressGatewayBridge" });

const EgressGatewayBridge = Schema.Struct({
  MaxBitrate: Schema.Number.annotate({
    description: "The maximum expected bitrate of the egress bridge.",
  }).check(Schema.isInt()),
}).annotate({ identifier: "EgressGatewayBridge" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the bridge." }),
  PlacementArn: Schema.String.annotate({
    description: "The placement Amazon Resource Number (ARN) of the bridge.",
  }),
  SourceFailoverConfig: Schema.optionalKey(FailoverConfig),
  Outputs: Schema.optionalKey(
    Schema.Array(BridgeOutput)
      .annotate({ description: "The outputs on this bridge." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(2)),
  ),
  Sources: Schema.Array(BridgeSource)
    .annotate({ description: "The sources on this bridge." })
    .check(Schema.isMinLength(0), Schema.isMaxLength(2)),
  IngressGatewayBridge: Schema.optionalKey(IngressGatewayBridge),
  EgressGatewayBridge: Schema.optionalKey(EgressGatewayBridge),
});

const BridgeStateEnum = Schema.Literals([
  "CREATING",
  "STANDBY",
  "STARTING",
  "DEPLOYING",
  "ACTIVE",
  "STOPPING",
  "DELETING",
  "DELETED",
  "START_FAILED",
  "START_PENDING",
  "UPDATING",
]).annotate({ identifier: "BridgeStateEnum" });

export type AWSBridgeProps = typeof AWSBridgePropsSchema.Type;

export const AWSBridgeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediaconnect",
  resource: "bridge",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/BridgeArn"],
});

export const AWSBridgePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBridgeResourceSchema,
);

export type AWSBridgeOutputs = typeof AWSBridgeOutputsSchema.Type;

export const AWSBridgeOutputsSchema = Schema.Struct({
  BridgeArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Number (ARN) of the bridge.",
    }),
  ),
  BridgeState: Schema.optionalKey(BridgeStateEnum),
});

export type AWSBridgeRequest = typeof AWSBridgeRequestSchema.Type;

export const AWSBridgeRequestSchema = ResourceInputProperties;

/**
 * The AWSBridgeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBridgeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("bridge"),
});

/**
 * The AWSBridgeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBridgeResource<
  Props = AWSBridgeProps,
> extends ResourceDeclaration<typeof AWSBridgeResourceTypeSchema.Type, Props> {
  /**
   * The BridgeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BridgeArn() {
    return this.readOutput(
      "BridgeArn",
      Schema.requiredKey(AWSBridgeOutputsSchema.fields.BridgeArn),
    );
  }
  /**
   * The BridgeState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BridgeState() {
    return this.readOutput(
      "BridgeState",
      Schema.requiredKey(AWSBridgeOutputsSchema.fields.BridgeState),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBridgeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBridgeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBridgeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBridgeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBridgeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBridgeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBridgeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBridgeResource(fields);
}

/**
 * The AWSBridge function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBridge = Effect.fn("AWSBridge")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBridgeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBridgePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBridgeResourceTypeSchema,
    {
      propsSchema: AWSBridgePropsSchema,
      requestSchema: AWSBridgeRequestSchema,
      outputsSchema: AWSBridgeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBridgeResource = createAWSBridgeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
