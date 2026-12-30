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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):kafkaconnect:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):iam:.*", "u"),
);

const ScaleInPolicy = Schema.Struct({
  CpuUtilizationPercentage: Schema.Number.annotate({
    description:
      "Specifies the CPU utilization percentage threshold at which connector scale in should trigger.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({
  description: "Information about the scale in policy of the connector.",
  identifier: "ScaleInPolicy",
});

const ScaleOutPolicy = Schema.Struct({
  CpuUtilizationPercentage: Schema.Number.annotate({
    description:
      "Specifies the CPU utilization percentage threshold at which connector scale out should trigger.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({
  description: "Information about the scale out policy of the connector.",
  identifier: "ScaleOutPolicy",
});

const AutoScaling = Schema.Struct({
  MaxWorkerCount: Schema.Number.annotate({
    description: "The maximum number of workers for a connector.",
  }).check(Schema.isInt()),
  MinWorkerCount: Schema.Number.annotate({
    description: "The minimum number of workers for a connector.",
  }).check(Schema.isInt()),
  ScaleInPolicy: ScaleInPolicy,
  ScaleOutPolicy: ScaleOutPolicy,
  McuCount: Schema.Literals([1, 2, 4, 8]).annotate({
    description:
      "Specifies how many MSK Connect Units (MCU) as the minimum scaling unit.",
  }),
  MaxAutoscalingTaskCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of tasks allocated to the connector during autoscaling operations.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Details about auto scaling of a connector.",
  identifier: "AutoScaling",
});

const ProvisionedCapacity = Schema.Struct({
  McuCount: Schema.Literals([1, 2, 4, 8]).annotate({
    description:
      "Specifies how many MSK Connect Units (MCU) are allocated to the connector.",
  }),
  WorkerCount: Schema.Number.annotate({
    description: "Number of workers for a connector.",
  }).check(Schema.isInt()),
}).annotate({
  description: "Details about a fixed capacity allocated to a connector.",
  identifier: "ProvisionedCapacity",
});

const Capacity = Schema.Union(
  [
    Schema.Struct({
      AutoScaling: AutoScaling,
      ProvisionedCapacity: Schema.optionalKey(ProvisionedCapacity),
    }).annotate({
      description: "Information about the capacity allocated to the connector.",
    }),
    Schema.Struct({
      AutoScaling: Schema.optionalKey(AutoScaling),
      ProvisionedCapacity: ProvisionedCapacity,
    }).annotate({
      description: "Information about the capacity allocated to the connector.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Capacity" });

const Vpc = Schema.Struct({
  SecurityGroups: Schema.Array(Schema.String)
    .annotate({
      description:
        "The AWS security groups to associate with the elastic network interfaces in order to specify what the connector has access to.",
    })
    .check(Schema.isUnique()),
  Subnets: Schema.Array(Schema.String)
    .annotate({
      description:
        "The list of subnets to connect to in the virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets.",
    })
    .check(Schema.isMinLength(1), Schema.isUnique()),
}).annotate({
  description: "Information about a VPC used with the connector.",
  identifier: "Vpc",
});

const ApacheKafkaCluster = Schema.Struct({
  BootstrapServers: Schema.String.annotate({
    description: "The bootstrap servers string of the Apache Kafka cluster.",
  }),
  Vpc: Vpc,
}).annotate({
  description: "Details of how to connect to an Apache Kafka cluster.",
  identifier: "ApacheKafkaCluster",
});

const KafkaCluster = Schema.Struct({
  ApacheKafkaCluster: ApacheKafkaCluster,
}).annotate({
  description: "Details of how to connect to the Kafka cluster.",
  identifier: "KafkaCluster",
});

const KafkaClusterClientAuthenticationType = Schema.Literals([
  "NONE",
  "IAM",
]).annotate({
  description:
    "The type of client authentication used to connect to the Kafka cluster. Value NONE means that no client authentication is used.",
  identifier: "KafkaClusterClientAuthenticationType",
});

const KafkaClusterClientAuthentication = Schema.Struct({
  AuthenticationType: KafkaClusterClientAuthenticationType,
}).annotate({
  description:
    "Details of the client authentication used by the Kafka cluster.",
  identifier: "KafkaClusterClientAuthentication",
});

const KafkaClusterEncryptionInTransitType = Schema.Literals([
  "PLAINTEXT",
  "TLS",
]).annotate({
  description: "The type of encryption in transit to the Kafka cluster.",
  identifier: "KafkaClusterEncryptionInTransitType",
});

const KafkaClusterEncryptionInTransit = Schema.Struct({
  EncryptionType: KafkaClusterEncryptionInTransitType,
}).annotate({
  description: "Details of encryption in transit to the Kafka cluster.",
  identifier: "KafkaClusterEncryptionInTransit",
});

const ResourceInputAlternatives = Schema.Literals(["IPV4", "DUAL"]).annotate({
  description: "The network type of the Connector.",
});

const CloudWatchLogsLogDelivery = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "Specifies whether the logs get sent to the specified CloudWatch Logs destination.",
  }),
  LogGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CloudWatch log group that is the destination for log delivery.",
    }),
  ),
}).annotate({
  description: "Details about delivering logs to Amazon CloudWatch Logs.",
  identifier: "CloudWatchLogsLogDelivery",
});

const FirehoseLogDelivery = Schema.Struct({
  DeliveryStream: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Kinesis Data Firehose delivery stream that is the destination for log delivery.",
    }),
  ),
  Enabled: Schema.Boolean.annotate({
    description:
      "Specifies whether the logs get sent to the specified Kinesis Data Firehose delivery stream.",
  }),
}).annotate({
  description: "Details about delivering logs to Amazon Kinesis Data Firehose.",
  identifier: "FirehoseLogDelivery",
});

const S3LogDelivery = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 bucket that is the destination for log delivery.",
    }),
  ),
  Enabled: Schema.Boolean.annotate({
    description:
      "Specifies whether the logs get sent to the specified Amazon S3 destination.",
  }),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The S3 prefix that is the destination for log delivery.",
    }),
  ),
}).annotate({
  description: "Details about delivering logs to Amazon S3.",
  identifier: "S3LogDelivery",
});

const WorkerLogDelivery = Schema.Struct({
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogsLogDelivery),
  Firehose: Schema.optionalKey(FirehoseLogDelivery),
  S3: Schema.optionalKey(S3LogDelivery),
}).annotate({
  description: "Specifies where worker logs are delivered.",
  identifier: "WorkerLogDelivery",
});

const LogDelivery = Schema.Struct({
  WorkerLogDelivery: WorkerLogDelivery,
}).annotate({
  description:
    "Details of what logs are delivered and where they are delivered.",
  identifier: "LogDelivery",
});

const CustomPlugin = Schema.Struct({
  CustomPluginArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the custom plugin to use.",
  }).check(resourcePattern_1),
  Revision: Schema.Number.annotate({
    description: "The revision of the custom plugin to use.",
    format: "int64",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
}).annotate({
  description: "Details about a custom plugin.",
  identifier: "CustomPlugin",
});

const Plugin = Schema.Struct({ CustomPlugin: CustomPlugin }).annotate({
  description:
    "Details about a Kafka Connect plugin which will be used with the connector.",
  identifier: "Plugin",
});

const ResourceInputItems = Schema.Array(Plugin)
  .annotate({ description: "List of plugins to use with the connector." })
  .check(Schema.isMinLength(1), Schema.isUnique());

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "A collection of tags associated with a resource" })
  .check(Schema.isUnique());

const WorkerConfiguration = Schema.Struct({
  Revision: Schema.Number.annotate({
    description: "The revision of the worker configuration to use.",
    format: "int64",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  WorkerConfigurationArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the worker configuration to use.",
  }).check(resourcePattern_1),
}).annotate({
  description: "Specifies the worker configuration to use with the connector.",
  identifier: "WorkerConfiguration",
});

export type AWSConnectorProps = typeof AWSConnectorPropsSchema.Type;

export const AWSConnectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kafkaconnect",
  resource: "connector",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [
      ["ConnectorDescription"],
      ["ConnectorName"],
      ["KafkaCluster"],
      ["KafkaClusterClientAuthentication"],
      ["KafkaClusterEncryptionInTransit"],
      ["KafkaConnectVersion"],
      ["LogDelivery"],
      ["Plugins"],
      ["ServiceExecutionRoleArn"],
      ["WorkerConfiguration"],
      ["NetworkType"],
    ],
  },
  primaryIdentifier: ["/properties/ConnectorArn"],
});

export const AWSConnectorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Capacity: Capacity,
    ConnectorConfiguration: Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "The configuration for the connector." }),
    ConnectorDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "A summary description of the connector.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    ConnectorName: Schema.String.annotate({
      description: "The name of the connector.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    KafkaCluster: KafkaCluster,
    KafkaClusterClientAuthentication: KafkaClusterClientAuthentication,
    KafkaClusterEncryptionInTransit: KafkaClusterEncryptionInTransit,
    KafkaConnectVersion: Schema.String.annotate({
      description:
        "The version of Kafka Connect. It has to be compatible with both the Kafka cluster's version and the plugins.",
    }),
    NetworkType: Schema.optionalKey(ResourceInputAlternatives),
    LogDelivery: Schema.optionalKey(LogDelivery),
    Plugins: ResourceInputItems,
    ServiceExecutionRoleArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role used by the connector to access Amazon S3 objects and other external resources.",
    }).check(resourcePattern_3),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    WorkerConfiguration: Schema.optionalKey(WorkerConfiguration),
  }),
  AWSConnectorResourceSchema,
);

export type AWSConnectorOutputs = typeof AWSConnectorOutputsSchema.Type;

export const AWSConnectorOutputsSchema = Schema.Struct({
  ConnectorArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name for the created Connector.",
    }).check(resourcePattern_1),
  ),
});

export type AWSConnectorRequest = typeof AWSConnectorRequestSchema.Type;

export const AWSConnectorRequestSchema = Schema.Struct({
  Capacity: Capacity,
  ConnectorConfiguration: Schema.Record(
    Schema.String.check(resourcePattern_2),
    Schema.String,
  ).annotate({ description: "The configuration for the connector." }),
  ConnectorDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A summary description of the connector.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ConnectorName: Schema.String.annotate({
    description: "The name of the connector.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  KafkaCluster: KafkaCluster,
  KafkaClusterClientAuthentication: KafkaClusterClientAuthentication,
  KafkaClusterEncryptionInTransit: KafkaClusterEncryptionInTransit,
  KafkaConnectVersion: Schema.String.annotate({
    description:
      "The version of Kafka Connect. It has to be compatible with both the Kafka cluster's version and the plugins.",
  }),
  NetworkType: Schema.optionalKey(ResourceInputAlternatives),
  LogDelivery: Schema.optionalKey(LogDelivery),
  Plugins: ResourceInputItems,
  ServiceExecutionRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role used by the connector to access Amazon S3 objects and other external resources.",
  }).check(resourcePattern_3),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  WorkerConfiguration: Schema.optionalKey(WorkerConfiguration),
});

/**
 * The AWSConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kafkaconnect"),
  resource: Schema.tag("connector"),
});

/**
 * The AWSConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorResource<
  Props = AWSConnectorProps,
> extends ResourceDeclaration<
  typeof AWSConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorArn() {
    return this.readOutput(
      "ConnectorArn",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorResource(fields);
}

/**
 * The AWSConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnector = Effect.fn("AWSConnector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectorResourceTypeSchema,
    {
      propsSchema: AWSConnectorPropsSchema,
      requestSchema: AWSConnectorRequestSchema,
      outputsSchema: AWSConnectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectorResource = createAWSConnectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
