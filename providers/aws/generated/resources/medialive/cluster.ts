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
  new globalThis.RegExp("^arn:.+:iam:.+:role\\/.+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+:medialive:.+:cluster:.+$", "u"),
);

const ClusterType = Schema.Literals([
  "ON_PREMISES",
  "OUTPOSTS_RACK",
  "OUTPOSTS_SERVER",
  "EC2",
]).annotate({
  description: "The hardware type for the cluster.",
  identifier: "ClusterType",
});

const InterfaceMapping = Schema.Struct({
  LogicalInterfaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "logical interface name, unique in the list",
    }),
  ),
  NetworkId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Network Id to be associated with the logical interface name, can be duplicated in list",
    }),
  ),
}).annotate({
  description: "Network mappings for the cluster",
  identifier: "InterfaceMapping",
});

const ClusterNetworkSettings = Schema.Struct({
  DefaultRoute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Default value if the customer does not define it in channel Output API",
    }),
  ),
  InterfaceMappings: Schema.optionalKey(
    Schema.Array(InterfaceMapping).annotate({
      description: "Network mappings for the cluster",
    }),
  ),
}).annotate({
  description:
    "On premises settings which will have the interface network mappings and default Output logical interface",
  identifier: "ClusterNetworkSettings",
});

const Tags = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  ClusterType: Schema.optionalKey(ClusterType),
  InstanceRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IAM role your nodes will use.",
    }).check(resourcePattern_1),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user-specified name of the Cluster to be created.",
    }),
  ),
  NetworkSettings: Schema.optionalKey(ClusterNetworkSettings),
  Tags: Schema.optionalKey(
    Schema.Array(Tags).annotate({
      description: "A collection of key-value pairs.",
    }),
  ),
});

const ClusterState = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "ACTIVE",
  "DELETING",
  "DELETED",
]).annotate({
  description: "The current state of the Cluster.",
  identifier: "ClusterState",
});

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ClusterType"], ["InstanceRoleArn"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the Cluster." }).check(
      resourcePattern_2,
    ),
  ),
  ChannelIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "MediaLive Channel Ids" }),
    ).annotate({
      description:
        "The MediaLive Channels that are currently running on Nodes in this Cluster.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The unique ID of the Cluster." }),
  ),
  State: Schema.optionalKey(ClusterState),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ChannelIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelIds() {
    return this.readOutput(
      "ChannelIds",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ChannelIds),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
