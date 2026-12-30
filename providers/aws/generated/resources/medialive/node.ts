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

const NodeInterfaceMapping = Schema.Struct({
  LogicalInterfaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The logical name for this interface.",
    }),
  ),
  NetworkInterfaceMode: Schema.optionalKey(
    Schema.Literals(["NAT", "BRIDGE"]).annotate({
      description: "The network interface mode.",
    }),
  ),
  PhysicalInterfaceName: Schema.optionalKey(
    Schema.String.annotate({ description: "The physical interface name." }),
  ),
}).annotate({
  description: "Node interface mapping.",
  identifier: "NodeInterfaceMapping",
});

const NodeRole = Schema.Literals(["BACKUP", "ACTIVE"]).annotate({
  description:
    "The role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a redundant Node and might get used if an ACTIVE Node fails.",
  identifier: "NodeRole",
});

const SdiSourceMapping = Schema.Struct({
  CardNumber: Schema.optionalKey(
    Schema.Number.annotate({ description: "The card number." }).check(
      Schema.isInt(),
    ),
  ),
  ChannelNumber: Schema.optionalKey(
    Schema.Number.annotate({ description: "The channel number." }).check(
      Schema.isInt(),
    ),
  ),
  SdiSource: Schema.optionalKey(
    Schema.String.annotate({ description: "The SDI source." }),
  ),
}).annotate({
  description: "SDI source mapping.",
  identifier: "SdiSourceMapping",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
  Value: Schema.String.annotate({ description: "The value for the tag." }),
}).annotate({
  description: "A key-value pair to associate with the resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ClusterId: Schema.String.annotate({
    description: "The ID of the Cluster that the Node belongs to.",
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user-specified name of the Node.",
    }),
  ),
  NodeInterfaceMappings: Schema.optionalKey(
    Schema.Array(NodeInterfaceMapping).annotate({
      description: "An array of interface mappings for the Node.",
    }),
  ),
  Role: Schema.optionalKey(NodeRole),
  SdiSourceMappings: Schema.optionalKey(
    Schema.Array(SdiSourceMapping).annotate({
      description: "An array of SDI source mappings.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of key-value pairs.",
    }),
  ),
});

const NodeState = Schema.Literals([
  "CREATED",
  "REGISTERING",
  "READY_TO_ACTIVATE",
  "REGISTRATION_FAILED",
  "ACTIVATION_FAILED",
  "ACTIVE",
  "READY",
  "IN_USE",
  "DEREGISTERING",
  "DRAINING",
  "DEREGISTRATION_FAILED",
  "DEREGISTERED",
]).annotate({
  description: "The current state of the Node.",
  identifier: "NodeState",
});

const NodeConnectionState = Schema.Literals([
  "CONNECTED",
  "DISCONNECTED",
]).annotate({
  description: "The current connection state of the Node.",
  identifier: "NodeConnectionState",
});

export type AWSNodeProps = typeof AWSNodePropsSchema.Type;

export const AWSNodeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "node",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ClusterId"], ["NodeInterfaceMappings"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSNodePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNodeResourceSchema,
);

export type AWSNodeOutputs = typeof AWSNodeOutputsSchema.Type;

export const AWSNodeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the Node. It is automatically assigned when the Node is created.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique ID of the Node. Unique in the Cluster. The ID is the resource-id portion of the ARN.",
    }),
  ),
  State: Schema.optionalKey(NodeState),
  ConnectionState: Schema.optionalKey(NodeConnectionState),
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the EC2 instance hosting the Node.",
    }),
  ),
  ChannelPlacementGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An array of IDs. Each ID is one ChannelPlacementGroup that is associated with this Node.",
    }),
  ),
});

export type AWSNodeRequest = typeof AWSNodeRequestSchema.Type;

export const AWSNodeRequestSchema = ResourceInputProperties;

/**
 * The AWSNodeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNodeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("node"),
});

/**
 * The AWSNodeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNodeResource<Props = AWSNodeProps> extends ResourceDeclaration<
  typeof AWSNodeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.Id),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.State),
    );
  }
  /**
   * The ConnectionState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionState() {
    return this.readOutput(
      "ConnectionState",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.ConnectionState),
    );
  }
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.InstanceArn),
    );
  }
  /**
   * The ChannelPlacementGroups getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelPlacementGroups() {
    return this.readOutput(
      "ChannelPlacementGroups",
      Schema.requiredKey(AWSNodeOutputsSchema.fields.ChannelPlacementGroups),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNodeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSNodeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNodeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNodeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSNodeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNodeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNodeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNodeResource(fields);
}

/**
 * The AWSNode function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNode = Effect.fn("AWSNode")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNodeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNodePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSNodeResourceTypeSchema, {
    propsSchema: AWSNodePropsSchema,
    requestSchema: AWSNodeRequestSchema,
    outputsSchema: AWSNodeOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSNodeResource = createAWSNodeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
