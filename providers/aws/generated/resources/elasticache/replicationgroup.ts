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

const NodeGroupConfiguration = Schema.Struct({
  Slots: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string of comma-separated values where the first set of values are the slot numbers (zero based), and the second set of values are the keyspaces for each slot. The following example specifies three slots (numbered 0, 1, and 2): 0,1,2,0-4999,5000-9999,10000-16,383.",
    }),
  ),
  PrimaryAvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone where the primary node of this node group (shard) is launched.",
    }),
  ),
  ReplicaAvailabilityZones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of ReplicaCount or ReplicasPerNodeGroup if not specified.",
    }),
  ),
  NodeGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.",
    }),
  ),
  ReplicaCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of read replica nodes in this node group (shard).",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "NodeGroupConfiguration" });

const CloudWatchLogsDestinationDetails = Schema.Struct({
  LogGroup: Schema.String.annotate({
    description: "The name of the CloudWatch Logs log group.",
  }),
}).annotate({
  description:
    "The configuration details of the CloudWatch Logs destination. Note that this field is marked as required but only if CloudWatch Logs was chosen as the destination.",
  identifier: "CloudWatchLogsDestinationDetails",
});

const KinesisFirehoseDestinationDetails = Schema.Struct({
  DeliveryStream: Schema.String.annotate({
    description: "The name of the Kinesis Data Firehose delivery stream.",
  }),
}).annotate({
  description:
    "The configuration details of the Kinesis Data Firehose destination. Note that this field is marked as required but only if Kinesis Data Firehose was chosen as the destination.",
  identifier: "KinesisFirehoseDestinationDetails",
});

const DestinationDetails = Schema.Struct({
  CloudWatchLogsDetails: Schema.optionalKey(CloudWatchLogsDestinationDetails),
  KinesisFirehoseDetails: Schema.optionalKey(KinesisFirehoseDestinationDetails),
}).annotate({
  description:
    "Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.",
  identifier: "DestinationDetails",
});

const LogDeliveryConfigurationRequest = Schema.Struct({
  DestinationDetails: DestinationDetails,
  DestinationType: Schema.String.annotate({
    description:
      "Specify either CloudWatch Logs or Kinesis Data Firehose as the destination type. Valid values are either cloudwatch-logs or kinesis-firehose.",
  }),
  LogFormat: Schema.String.annotate({
    description: "Valid values are either json or text.",
  }),
  LogType: Schema.String.annotate({
    description:
      "Valid value is either slow-log, which refers to slow-log or engine-log.",
  }),
}).annotate({ identifier: "LogDeliveryConfigurationRequest" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ReplicationGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The replication group identifier. This parameter is stored as a lowercase string.",
    }),
  ),
  PreferredCacheClusterAZs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of EC2 Availability Zones in which the replication group's clusters are created. The order of the Availability Zones in the list is the order in which clusters are allocated. The primary cluster is created in the first AZ in the list. This parameter is not used if there is more than one node group (shard). You should use NodeGroupConfiguration instead.",
    }),
  ),
  CacheSecurityGroupNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of cache security group names to associate with this replication group.",
      })
      .check(Schema.isUnique()),
  ),
  NodeGroupConfiguration: Schema.optionalKey(
    Schema.Array(NodeGroupConfiguration).annotate({
      description:
        "NodeGroupConfiguration is a property of the AWS::ElastiCache::ReplicationGroup resource that configures an Amazon ElastiCache (ElastiCache) Redis cluster node group.",
    }),
  ),
  LogDeliveryConfigurations: Schema.optionalKey(
    Schema.Array(LogDeliveryConfigurationRequest).annotate({
      description: "Specifies the destination, format and type of the logs.",
    }),
  ),
  SnapshotArns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of Amazon Resource Names (ARN) that uniquely identify the Redis RDB snapshot files stored in Amazon S3.",
      })
      .check(Schema.isUnique()),
  ),
  UserGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The ID of user group to associate with the replication group.",
      })
      .check(Schema.isUnique()),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port number on which each member of the replication group accepts connections.",
    }).check(Schema.isInt()),
  ),
  NumNodeGroups: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "An optional parameter that specifies the number of node groups (shards) for this Redis (cluster mode enabled) replication group. For Redis (cluster mode disabled) either omit this parameter or set it to 1.",
    }).check(Schema.isInt()),
  ),
  NotificationTopicArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.",
    }),
  ),
  SnapshotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a snapshot from which to restore data into the new replication group. The snapshot status changes to restoring while the new replication group is being created.",
    }),
  ),
  AutomaticFailoverEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether a read-only replica is automatically promoted to read/write primary if the existing primary fails. AutomaticFailoverEnabled must be enabled for Redis (cluster mode enabled) replication groups.",
    }),
  ),
  ReplicasPerNodeGroup: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "An optional parameter that specifies the number of replica nodes in each node group (shard). Valid values are 0 to 5.\n\n**Note:** Using ReplicasPerNodeGroup with NodeGroupConfiguration results in resource replacement. For online scaling, use ReplicasPerNodeGroup alone.",
    }).check(Schema.isInt()),
  ),
  ReplicationGroupDescription: Schema.String.annotate({
    description: "A user-created description for the replication group.",
  }),
  MultiAZEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see Minimizing Downtime: Multi-AZ.",
    }),
  ),
  TransitEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that enables in-transit encryption when set to true.",
    }),
  ),
  Engine: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the cache engine to be used for the clusters in this replication group.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of cost allocation tags to be added to this resource. Tags are comma-separated key,value pairs (e.g. Key=myKey, Value=myKeyValue. You can include multiple tags as shown following: Key=myKey, Value=myKeyValue Key=mySecondKey, Value=mySecondKeyValue.",
    }),
  ),
  NumCacheClusters: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of clusters this replication group initially has.This parameter is not used if there is more than one node group (shard). You should use ReplicasPerNodeGroup instead.",
    }).check(Schema.isInt()),
  ),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version number of the cache engine to be used for the clusters in this replication group. To view the supported cache engine versions, use the DescribeCacheEngineVersions operation.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the KMS key used to encrypt the disk on the cluster.",
    }),
  ),
  CacheSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the cache subnet group to be used for the replication group.",
    }),
  ),
  CacheParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the parameter group to associate with this replication group. If this argument is omitted, the default cache parameter group for the specified engine is used.",
    }),
  ),
  PreferredMaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.",
    }),
  ),
  PrimaryClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the cluster that serves as the primary for this replication group. This cluster must already exist and have a status of available.",
    }),
  ),
  AtRestEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that enables encryption at rest when set to true.AtRestEncryptionEnabled after the replication group is created. To enable encryption at rest on a replication group you must set AtRestEncryptionEnabled to true when you create the replication group.",
    }),
  ),
  AutoMinorVersionUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "This parameter is currently disabled.",
    }),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "One or more Amazon VPC security groups associated with this replication group.",
      })
      .check(Schema.isUnique()),
  ),
  SnapshotWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).",
    }),
  ),
  CacheNodeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The compute and memory capacity of the nodes in the node group (shard).",
    }),
  ),
  SnapshotRetentionLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set SnapshotRetentionLimit to 5, a snapshot that was taken today is retained for 5 days before being deleted.",
    }).check(Schema.isInt()),
  ),
  SnapshottingClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cluster ID that is used as the daily snapshot source for the replication group. This parameter cannot be set for Redis (cluster mode enabled) replication groups.",
    }),
  ),
  AuthToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Reserved parameter. The password used to access a password protected server.AuthToken can be specified only on replication groups where TransitEncryptionEnabled is true. For more information.",
    }),
  ),
  IpDiscovery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The network type you choose when creating a replication group, either ipv4 | ipv6. IPv6 is supported for workloads using Redis OSS engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the Nitro system.",
    }),
  ),
  NetworkType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Must be either ipv4 | ipv6 | dual_stack. IPv6 is supported for workloads using Redis OSS engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the Nitro system",
    }),
  ),
  GlobalReplicationGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the Global datastore" }),
  ),
  DataTieringEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes.",
    }),
  ),
  TransitEncryptionMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A setting that allows you to migrate your clients to use in-transit encryption, with no downtime. When setting TransitEncryptionEnabled to true, you can set your TransitEncryptionMode to preferred in the same request, to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis OSS clients to use encrypted connections you can modify the value to required to allow encrypted connections only. Setting TransitEncryptionMode to required is a two-step process that requires you to first set the TransitEncryptionMode to preferred, after that you can set TransitEncryptionMode to required. This process will not trigger the replacement of the replication group.",
    }),
  ),
  ClusterMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis OSS clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis OSS clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled. For more information, see Modify cluster mode.",
    }),
  ),
  Durability: Schema.optionalKey(
    Schema.Literals(["default", "async", "sync", "disabled"]).annotate({
      description:
        "The durability setting for the replication group. Valid values: default, async, sync, disabled. Enabling durability on an existing non-durable cluster or disabling durability on an existing durable cluster is not currently supported and will result in an error; specify the desired durability at create time. The resolved state is returned in EffectiveDurability.",
    }),
  ),
});

const Endpoint = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.String.annotate({
      description: "The DNS hostname of the cache node.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.String.annotate({
      description: "The port number that the cache engine is listening on.",
    }),
  ),
}).annotate({ identifier: "Endpoint" });

export type AWSReplicationGroupProps =
  typeof AWSReplicationGroupPropsSchema.Type;

export const AWSReplicationGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticache",
    resource: "replicationgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AtRestEncryptionEnabled"],
        ["CacheSubnetGroupName"],
        ["DataTieringEnabled"],
        ["GlobalReplicationGroupId"],
        ["KmsKeyId"],
        ["NetworkType"],
        ["Port"],
        ["PreferredCacheClusterAZs"],
        ["ReplicationGroupId"],
        ["SnapshotArns"],
        ["SnapshotName"],
      ],
    },
    primaryIdentifier: ["/properties/ReplicationGroupId"],
  });

export const AWSReplicationGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReplicationGroupResourceSchema,
);

export type AWSReplicationGroupOutputs =
  typeof AWSReplicationGroupOutputsSchema.Type;

export const AWSReplicationGroupOutputsSchema = Schema.Struct({
  ConfigurationEndPoint: Schema.optionalKey(Endpoint),
  PrimaryEndPoint: Schema.optionalKey(Endpoint),
  ReadEndPoint: Schema.optionalKey(
    Schema.Struct({
      Addresses: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A string containing a comma-separated list of endpoints for the primary and read-only replicas, formatted as [address1, address2, ...]. The order of the addresses maps to the order of the ports from the ReadEndPoint.Ports attribute.",
        }),
      ),
      AddressesList: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "A list of endpoints for the read-only replicas. The order of the addresses maps to the order of the ports from the ReadEndPoint.Ports attribute.",
        }),
      ),
      Ports: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A string containing a comma-separated list of ports for the read-only replicas, formatted as [port1, port2, ...]. The order of the ports maps to the order of the addresses from the ReadEndPoint.Addresses attribute.",
        }),
      ),
      PortsList: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "A list of ports for the read-only replicas. The order of the ports maps to the order of the addresses from the ReadEndPoint.Addresses attribute.",
        }),
      ),
    }),
  ),
  ReaderEndPoint: Schema.optionalKey(Endpoint),
  EffectiveDurability: Schema.optionalKey(
    Schema.Literals(["async", "sync", "disabled"]).annotate({
      description:
        "The resolved durability state of the replication group after resolving the default value. This is a read-only property.",
    }),
  ),
  ReplicationGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The replication group identifier. This parameter is stored as a lowercase string.",
    }),
  ),
});

export type AWSReplicationGroupRequest =
  typeof AWSReplicationGroupRequestSchema.Type;

export const AWSReplicationGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSReplicationGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicationGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("replicationgroup"),
});

/**
 * The AWSReplicationGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicationGroupResource<
  Props = AWSReplicationGroupProps,
> extends ResourceDeclaration<
  typeof AWSReplicationGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigurationEndPoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationEndPoint() {
    return this.readOutput(
      "ConfigurationEndPoint",
      Schema.requiredKey(
        AWSReplicationGroupOutputsSchema.fields.ConfigurationEndPoint,
      ),
    );
  }
  /**
   * The PrimaryEndPoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrimaryEndPoint() {
    return this.readOutput(
      "PrimaryEndPoint",
      Schema.requiredKey(
        AWSReplicationGroupOutputsSchema.fields.PrimaryEndPoint,
      ),
    );
  }
  /**
   * The ReadEndPoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReadEndPoint() {
    return this.readOutput(
      "ReadEndPoint",
      Schema.requiredKey(AWSReplicationGroupOutputsSchema.fields.ReadEndPoint),
    );
  }
  /**
   * The ReaderEndPoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReaderEndPoint() {
    return this.readOutput(
      "ReaderEndPoint",
      Schema.requiredKey(
        AWSReplicationGroupOutputsSchema.fields.ReaderEndPoint,
      ),
    );
  }
  /**
   * The EffectiveDurability getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EffectiveDurability() {
    return this.readOutput(
      "EffectiveDurability",
      Schema.requiredKey(
        AWSReplicationGroupOutputsSchema.fields.EffectiveDurability,
      ),
    );
  }
  /**
   * The ReplicationGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReplicationGroupId() {
    return this.readOutput(
      "ReplicationGroupId",
      Schema.requiredKey(
        AWSReplicationGroupOutputsSchema.fields.ReplicationGroupId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReplicationGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReplicationGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReplicationGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicationGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicationGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicationGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicationGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicationGroupResource(fields);
}

/**
 * The AWSReplicationGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicationGroup = Effect.fn("AWSReplicationGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReplicationGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReplicationGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReplicationGroupResourceTypeSchema,
      {
        propsSchema: AWSReplicationGroupPropsSchema,
        requestSchema: AWSReplicationGroupRequestSchema,
        outputsSchema: AWSReplicationGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReplicationGroupResource =
      createAWSReplicationGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
