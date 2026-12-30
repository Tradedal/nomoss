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
  FlowArn: Schema.String.annotate({
    description: "The ARN of the cloud flow used as a source of this bridge.",
  }),
  FlowVpcInterfaceAttachment: Schema.optionalKey(VpcInterfaceAttachment),
}).annotate({
  description:
    "The source of the bridge. A flow source originates in MediaConnect as an existing cloud flow.",
  identifier: "BridgeFlowSource",
});

const ProtocolEnum = Schema.Literals(["rtp-fec", "rtp", "udp"]).annotate({
  identifier: "ProtocolEnum",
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

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the source." }),
  BridgeArn: Schema.String.annotate({
    description: "The Amazon Resource Number (ARN) of the bridge.",
  }),
  FlowSource: Schema.optionalKey(BridgeFlowSource),
  NetworkSource: Schema.optionalKey(BridgeNetworkSource),
});

export type AWSBridgeSourceProps = typeof AWSBridgeSourcePropsSchema.Type;

export const AWSBridgeSourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediaconnect",
    resource: "bridgesource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BridgeArn"], ["Name"]],
    },
    primaryIdentifier: ["/properties/BridgeArn", "/properties/Name"],
  });

export const AWSBridgeSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBridgeSourceResourceSchema,
);

export type AWSBridgeSourceOutputs = typeof AWSBridgeSourceOutputsSchema.Type;

export const AWSBridgeSourceOutputsSchema = Schema.Struct({
  BridgeArn: Schema.String.annotate({
    description: "The Amazon Resource Number (ARN) of the bridge.",
  }),
  Name: Schema.String.annotate({ description: "The name of the source." }),
});

export type AWSBridgeSourceRequest = typeof AWSBridgeSourceRequestSchema.Type;

export const AWSBridgeSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSBridgeSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBridgeSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("bridgesource"),
});

/**
 * The AWSBridgeSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBridgeSourceResource<
  Props = AWSBridgeSourceProps,
> extends ResourceDeclaration<
  typeof AWSBridgeSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The BridgeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BridgeArn() {
    return this.readOutput(
      "BridgeArn",
      AWSBridgeSourceOutputsSchema.fields.BridgeArn,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSBridgeSourceOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBridgeSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBridgeSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBridgeSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBridgeSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBridgeSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBridgeSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBridgeSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBridgeSourceResource(fields);
}

/**
 * The AWSBridgeSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBridgeSource = Effect.fn("AWSBridgeSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBridgeSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBridgeSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBridgeSourceResourceTypeSchema,
    {
      propsSchema: AWSBridgeSourcePropsSchema,
      requestSchema: AWSBridgeSourceRequestSchema,
      outputsSchema: AWSBridgeSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBridgeSourceResource = createAWSBridgeSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
