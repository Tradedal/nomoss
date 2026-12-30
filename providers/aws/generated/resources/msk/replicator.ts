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
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):kafka:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z][0-9A-Za-z-]{0,}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):iam:.*", "u"),
);

const AmazonMskCluster = Schema.Struct({
  MskClusterArn: Schema.String.annotate({
    description: "The ARN of an Amazon MSK cluster.",
  }).check(resourcePattern_1),
}).annotate({
  description: "Details of an Amazon MSK cluster.",
  identifier: "AmazonMskCluster",
});

const ApacheKafkaCluster = Schema.Struct({
  ApacheKafkaClusterId: Schema.String.annotate({
    description: "The ID of the Apache Kafka cluster.",
  }),
  BootstrapBrokerString: Schema.String.annotate({
    description: "The bootstrap broker string of the Apache Kafka cluster.",
  }),
}).annotate({
  description: "Details of an Apache Kafka cluster.",
  identifier: "ApacheKafkaCluster",
});

const KafkaClusterClientVpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The AWS security groups to associate with the elastic network interfaces in order to specify what the replicator has access to. If a security group is not specified, the default security group associated with the VPC is used.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
  ),
  SubnetIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "The list of subnets to connect to in the virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets.",
    })
    .check(Schema.isMinLength(2), Schema.isMaxLength(3), Schema.isUnique()),
}).annotate({
  description:
    "Details of an Amazon VPC which has network connectivity to the Kafka cluster.",
  identifier: "KafkaClusterClientVpcConfig",
});

const KafkaClusterSaslScramMechanism = Schema.Literals([
  "SHA256",
  "SHA512",
]).annotate({
  description: "The SASL/SCRAM authentication mechanism.",
  identifier: "KafkaClusterSaslScramMechanism",
});

const KafkaClusterSaslScramAuthentication = Schema.Struct({
  Mechanism: KafkaClusterSaslScramMechanism,
  SecretArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Secrets Manager secret.",
  }),
}).annotate({
  description: "Details for SASL/SCRAM client authentication.",
  identifier: "KafkaClusterSaslScramAuthentication",
});

const KafkaClusterMtlsAuthentication = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Secrets Manager secret.",
  }),
}).annotate({
  description: "Details for mTLS client authentication.",
  identifier: "KafkaClusterMtlsAuthentication",
});

const KafkaClusterClientAuthentication = Schema.Struct({
  SaslScram: Schema.optionalKey(KafkaClusterSaslScramAuthentication),
  MTLS: Schema.optionalKey(KafkaClusterMtlsAuthentication),
}).annotate({
  description:
    "Details of the client authentication used by the Apache Kafka cluster.",
  identifier: "KafkaClusterClientAuthentication",
});

const KafkaClusterEncryptionInTransitType = Schema.Literal("TLS").annotate({
  description: "The type of encryption in transit to the Apache Kafka cluster.",
  identifier: "KafkaClusterEncryptionInTransitType",
});

const KafkaClusterEncryptionInTransit = Schema.Struct({
  EncryptionType: KafkaClusterEncryptionInTransitType,
  RootCaCertificate: Schema.optionalKey(
    Schema.String.annotate({ description: "The root CA certificate." }),
  ),
}).annotate({
  description: "Details of encryption in transit to the Apache Kafka cluster.",
  identifier: "KafkaClusterEncryptionInTransit",
});

const KafkaCluster = Schema.Struct({
  AmazonMskCluster: Schema.optionalKey(AmazonMskCluster),
  ApacheKafkaCluster: Schema.optionalKey(ApacheKafkaCluster),
  VpcConfig: Schema.optionalKey(KafkaClusterClientVpcConfig),
  ClientAuthentication: Schema.optionalKey(KafkaClusterClientAuthentication),
  EncryptionInTransit: Schema.optionalKey(KafkaClusterEncryptionInTransit),
}).annotate({
  description: "Details of a Kafka cluster for replication.",
  identifier: "KafkaCluster",
});

const ReplicationStartingPositionType = Schema.Literals([
  "LATEST",
  "EARLIEST",
]).annotate({
  description: "The type of replication starting position.",
  identifier: "ReplicationStartingPositionType",
});

const ReplicationStartingPosition = Schema.Struct({
  Type: Schema.optionalKey(ReplicationStartingPositionType),
}).annotate({
  description:
    "Configuration for specifying the position in the topics to start replicating from.",
  identifier: "ReplicationStartingPosition",
});

const ReplicationTopicNameConfigurationType = Schema.Literals([
  "PREFIXED_WITH_SOURCE_CLUSTER_ALIAS",
  "IDENTICAL",
]).annotate({
  description: "The type of replicated topic name.",
  identifier: "ReplicationTopicNameConfigurationType",
});

const ReplicationTopicNameConfiguration = Schema.Struct({
  Type: Schema.optionalKey(ReplicationTopicNameConfigurationType),
}).annotate({
  description:
    "Configuration for specifying replicated topic names should be the same as their corresponding upstream topics or prefixed with source cluster alias.",
  identifier: "ReplicationTopicNameConfiguration",
});

const TopicReplication = Schema.Struct({
  TopicsToReplicate: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(249)),
  )
    .annotate({
      description:
        "List of regular expression patterns indicating the topics to copy.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  TopicsToExclude: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(249)))
      .annotate({
        description:
          "List of regular expression patterns indicating the topics that should not be replicated.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  CopyTopicConfigurations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to periodically configure remote topics to match their corresponding upstream topics.",
    }),
  ),
  CopyAccessControlListsForTopics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to periodically configure remote topic ACLs to match their corresponding upstream topics.",
    }),
  ),
  DetectAndCopyNewTopics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to periodically check for new topics and partitions.",
    }),
  ),
  StartingPosition: Schema.optionalKey(ReplicationStartingPosition),
  TopicNameConfiguration: Schema.optionalKey(ReplicationTopicNameConfiguration),
}).annotate({ identifier: "TopicReplication" });

const ConsumerGroupOffsetSyncMode = Schema.Literals([
  "LEGACY",
  "ENHANCED",
]).annotate({
  description: "The consumer group offset synchronization mode.",
  identifier: "ConsumerGroupOffsetSyncMode",
});

const ConsumerGroupReplication = Schema.Struct({
  ConsumerGroupsToReplicate: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  )
    .annotate({
      description:
        "List of regular expression patterns indicating the consumer groups to copy.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
  ConsumerGroupsToExclude: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(256)))
      .annotate({
        description:
          "List of regular expression patterns indicating the consumer groups that should not be replicated.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  SynchroniseConsumerGroupOffsets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to periodically write the translated offsets to __consumer_offsets topic in target cluster.",
    }),
  ),
  DetectAndCopyNewConsumerGroups: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to periodically check for new consumer groups.",
    }),
  ),
  ConsumerGroupOffsetSyncMode: Schema.optionalKey(ConsumerGroupOffsetSyncMode),
}).annotate({
  description: "Configuration relating to consumer group replication.",
  identifier: "ConsumerGroupReplication",
});

const ReplicationInfo = Schema.Struct({
  SourceKafkaClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name of the source Kafka cluster.",
    }).check(resourcePattern_1),
  ),
  SourceKafkaClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the source Kafka cluster.",
    }),
  ),
  TargetKafkaClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name of the target Kafka cluster.",
    }).check(resourcePattern_1),
  ),
  TargetKafkaClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the target Kafka cluster.",
    }),
  ),
  TargetCompressionType: Schema.Literals([
    "NONE",
    "GZIP",
    "SNAPPY",
    "LZ4",
    "ZSTD",
  ]).annotate({
    description:
      "The type of compression to use writing records to target Kafka cluster.",
  }),
  TopicReplication: TopicReplication,
  ConsumerGroupReplication: ConsumerGroupReplication,
}).annotate({
  description:
    "Specifies configuration for replication between a source and target Kafka cluster.",
  identifier: "ReplicationInfo",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const CloudWatchLogs = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description: "Whether log delivery to CloudWatch Logs is enabled.",
  }),
  LogGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CloudWatch log group that is the destination for log delivery.",
    }),
  ),
}).annotate({
  description: "Details about delivering logs to CloudWatch Logs.",
  identifier: "CloudWatchLogs",
});

const Firehose = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description: "Whether log delivery to Firehose is enabled.",
  }),
  DeliveryStream: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Firehose delivery stream that is the destination for log delivery.",
    }),
  ),
}).annotate({
  description: "Details about delivering logs to Firehose.",
  identifier: "Firehose",
});

const S3 = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description: "Whether log delivery to S3 is enabled.",
  }),
  Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: "The S3 bucket that is the destination for log delivery.",
    }),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The S3 prefix that is the destination for log delivery.",
    }),
  ),
}).annotate({
  description: "Details about delivering logs to S3.",
  identifier: "S3",
});

const ReplicatorLogDelivery = Schema.Struct({
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogs),
  Firehose: Schema.optionalKey(Firehose),
  S3: Schema.optionalKey(S3),
}).annotate({
  description: "Details of the log delivery for the replicator.",
  identifier: "ReplicatorLogDelivery",
});

const LogDelivery = Schema.Struct({
  ReplicatorLogDelivery: Schema.optionalKey(ReplicatorLogDelivery),
}).annotate({
  description: "Configuration for log delivery for the replicator.",
  identifier: "LogDelivery",
});

const ResourceInputProperties = Schema.Struct({
  ReplicatorName: Schema.String.annotate({
    description: "The name of the replicator.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A summary description of the replicator.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  KafkaClusters: Schema.Array(KafkaCluster)
    .annotate({
      description:
        "Specifies a list of Kafka clusters which are targets of the replicator.",
    })
    .check(Schema.isMinLength(2), Schema.isMaxLength(2), Schema.isUnique()),
  ReplicationInfoList: Schema.Array(ReplicationInfo)
    .annotate({
      description:
        "A list of replication configurations, where each configuration targets a given source cluster to target cluster replication flow.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1), Schema.isUnique()),
  ServiceExecutionRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role used by the replicator to access external resources.",
  }).check(resourcePattern_3),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A collection of tags associated with a resource",
      })
      .check(Schema.isUnique()),
  ),
  LogDelivery: Schema.optionalKey(LogDelivery),
});

export type AWSReplicatorProps = typeof AWSReplicatorPropsSchema.Type;

export const AWSReplicatorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "msk",
  resource: "replicator",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ReplicatorName"],
      ["Description"],
      ["KafkaClusters"],
      ["ServiceExecutionRoleArn"],
      ["ReplicationInfoList", "*", "SourceKafkaClusterArn"],
      ["ReplicationInfoList", "*", "SourceKafkaClusterId"],
      ["ReplicationInfoList", "*", "TargetKafkaClusterArn"],
      ["ReplicationInfoList", "*", "TargetKafkaClusterId"],
      ["ReplicationInfoList", "*", "TargetCompressionType"],
      [
        "ReplicationInfoList",
        "*",
        "ConsumerGroupReplication",
        "ConsumerGroupOffsetSyncMode",
      ],
      ["ReplicationInfoList", "*", "TopicReplication", "StartingPosition"],
      [
        "ReplicationInfoList",
        "*",
        "TopicReplication",
        "TopicNameConfiguration",
      ],
    ],
  },
  primaryIdentifier: ["/properties/ReplicatorArn"],
});

export const AWSReplicatorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReplicatorResourceSchema,
);

export type AWSReplicatorOutputs = typeof AWSReplicatorOutputsSchema.Type;

export const AWSReplicatorOutputsSchema = Schema.Struct({
  ReplicatorArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name for the created replicator.",
    }).check(resourcePattern_1),
  ),
  CurrentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current version of the MSK replicator.",
    }),
  ),
});

export type AWSReplicatorRequest = typeof AWSReplicatorRequestSchema.Type;

export const AWSReplicatorRequestSchema = ResourceInputProperties;

/**
 * The AWSReplicatorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicatorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("replicator"),
});

/**
 * The AWSReplicatorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicatorResource<
  Props = AWSReplicatorProps,
> extends ResourceDeclaration<
  typeof AWSReplicatorResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReplicatorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReplicatorArn() {
    return this.readOutput(
      "ReplicatorArn",
      Schema.requiredKey(AWSReplicatorOutputsSchema.fields.ReplicatorArn),
    );
  }
  /**
   * The CurrentVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CurrentVersion() {
    return this.readOutput(
      "CurrentVersion",
      Schema.requiredKey(AWSReplicatorOutputsSchema.fields.CurrentVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReplicatorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReplicatorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReplicatorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicatorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicatorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicatorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicatorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicatorResource(fields);
}

/**
 * The AWSReplicator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicator = Effect.fn("AWSReplicator")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSReplicatorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSReplicatorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSReplicatorResourceTypeSchema,
    {
      propsSchema: AWSReplicatorPropsSchema,
      requestSchema: AWSReplicatorRequestSchema,
      outputsSchema: AWSReplicatorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSReplicatorResource = createAWSReplicatorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
