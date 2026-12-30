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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const CloudWatchLogsDestinationDetails = Schema.Struct({
  LogGroup: Schema.String.annotate({
    description: "The name of the CloudWatch Logs log group.",
  }),
}).annotate({ identifier: "CloudWatchLogsDestinationDetails" });

const KinesisFirehoseDestinationDetails = Schema.Struct({
  DeliveryStream: Schema.String.annotate({
    description: "The name of the Kinesis Data Firehose delivery stream",
  }),
}).annotate({ identifier: "KinesisFirehoseDestinationDetails" });

const DestinationDetails = Schema.Struct({
  CloudWatchLogsDetails: Schema.optionalKey(CloudWatchLogsDestinationDetails),
  KinesisFirehoseDetails: Schema.optionalKey(KinesisFirehoseDestinationDetails),
}).annotate({ identifier: "DestinationDetails" });

const LogDeliveryConfigurationRequest = Schema.Struct({
  LogType: Schema.String.annotate({
    description:
      "Valid value is either slow-log, which refers to slow-log or engine-log",
  }),
  LogFormat: Schema.String.annotate({
    description: "Valid values are either json or text",
  }),
  DestinationType: Schema.String.annotate({
    description:
      "Specify either CloudWatch Logs or Kinesis Data Firehose as the destination type. ",
  }),
  DestinationDetails: DestinationDetails,
}).annotate({ identifier: "LogDeliveryConfigurationRequest" });

const ResourceInputProperties = Schema.Struct({
  AutoMinorVersionUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next minor version upgrade campaign.",
    }),
  ),
  AZMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies whether the nodes in this Memcached cluster are created in a single Availability Zone or created across multiple Availability Zones in the cluster's region.",
    }),
  ),
  CacheNodeType: Schema.String.annotate({
    description:
      "The compute and memory capacity of the nodes in the node group (shard).",
  }),
  CacheParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the parameter group to associate with this cluster.",
    }),
  ),
  CacheSecurityGroupNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of security group names to associate with this cluster.",
      })
      .check(Schema.isUnique()),
  ),
  CacheSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the subnet group to be used for the cluster.",
    }),
  ),
  NotificationTopicArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.",
    }),
  ),
  SnapshotArns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A single-element string list containing an Amazon Resource Name (ARN) that uniquely identifies a Redis RDB snapshot file stored in Amazon S3.",
      })
      .check(Schema.isUnique()),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port number on which each of the cache nodes accepts connections.",
    }).check(Schema.isInt()),
  ),
  NumCacheNodes: Schema.Number.annotate({
    description:
      "The number of cache nodes that the cache cluster should have.",
  }).check(Schema.isInt()),
  SnapshotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a Redis snapshot from which to restore data into the new node group (shard).",
    }),
  ),
  PreferredAvailabilityZones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of the Availability Zones in which cache nodes are created. The order of the zones in the list is not important.",
    }),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "One or more VPC security groups associated with the cluster.",
    }),
  ),
  ClusterName: Schema.optionalKey(
    Schema.String.annotate({ description: "A name for the cache cluster." }),
  ),
  Engine: Schema.String.annotate({
    description: "The name of the cache engine to be used for this cluster.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A list of tags to be added to this resource.",
    }),
  ),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version number of the cache engine to be used for this cluster",
    }),
  ),
  PreferredMaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the weekly time range during which maintenance on the cluster is performed.",
    }),
  ),
  PreferredAvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The EC2 Availability Zone in which the cluster is created.",
    }),
  ),
  SnapshotWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).",
    }),
  ),
  NetworkType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The network type parameter for cachecluster.",
    }),
  ),
  IpDiscovery: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Ip Discovery parameter for cachecluster.",
    }),
  ),
  SnapshotRetentionLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days for which ElastiCache retains automatic snapshots before deleting them.",
    }).check(Schema.isInt()),
  ),
  LogDeliveryConfigurations: Schema.optionalKey(
    Schema.Array(LogDeliveryConfigurationRequest).annotate({
      description: "Specifies the destination, format and type of the logs",
    }),
  ),
  TransitEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that enables in-transit encryption when set to true. You cannot modify the value of TransitEncryptionEnabled after the cluster is created",
    }),
  ),
});

const Endpoint = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Endpoint" });

export type AWSCacheClusterProps = typeof AWSCacheClusterPropsSchema.Type;

export const AWSCacheClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticache",
    resource: "cachecluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Port"],
        ["SnapshotArns"],
        ["SnapshotName"],
        ["CacheSubnetGroupName"],
        ["ClusterName"],
        ["Engine"],
        ["NetworkType"],
      ],
    },
    primaryIdentifier: ["/properties/ClusterName"],
  });

export const AWSCacheClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCacheClusterResourceSchema,
);

export type AWSCacheClusterOutputs = typeof AWSCacheClusterOutputsSchema.Type;

export const AWSCacheClusterOutputsSchema = Schema.Struct({
  ConfigurationEndpoint: Schema.optionalKey(Endpoint),
  RedisEndpoint: Schema.optionalKey(Endpoint),
  ClusterName: Schema.optionalKey(
    Schema.String.annotate({ description: "A name for the cache cluster." }),
  ),
});

export type AWSCacheClusterRequest = typeof AWSCacheClusterRequestSchema.Type;

export const AWSCacheClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSCacheClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCacheClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("cachecluster"),
});

/**
 * The AWSCacheClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCacheClusterResource<
  Props = AWSCacheClusterProps,
> extends ResourceDeclaration<
  typeof AWSCacheClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigurationEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationEndpoint() {
    return this.readOutput(
      "ConfigurationEndpoint",
      Schema.requiredKey(
        AWSCacheClusterOutputsSchema.fields.ConfigurationEndpoint,
      ),
    );
  }
  /**
   * The RedisEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RedisEndpoint() {
    return this.readOutput(
      "RedisEndpoint",
      Schema.requiredKey(AWSCacheClusterOutputsSchema.fields.RedisEndpoint),
    );
  }
  /**
   * The ClusterName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterName() {
    return this.readOutput(
      "ClusterName",
      Schema.requiredKey(AWSCacheClusterOutputsSchema.fields.ClusterName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCacheClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCacheClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCacheClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCacheClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCacheClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCacheClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCacheClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCacheClusterResource(fields);
}

/**
 * The AWSCacheCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCacheCluster = Effect.fn("AWSCacheCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCacheClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCacheClusterPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCacheClusterResourceTypeSchema,
    {
      propsSchema: AWSCacheClusterPropsSchema,
      requestSchema: AWSCacheClusterRequestSchema,
      outputsSchema: AWSCacheClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCacheClusterResource = createAWSCacheClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
