// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:firehose:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):deliverystream\\/.+)$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:logs:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):log-group:.+)$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^subnet-[0-9a-z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp(
    "^sg-[0-9a-zA-Z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9](-*[a-zA-Z0-9])*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);

const resourcePattern_22 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
);

const resourcePattern_23 = Schema.isPattern(
  new globalThis.RegExp(
    "(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)",
    "u",
  ),
);

const resourcePattern_24 = Schema.isPattern(
  new globalThis.RegExp("^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$", "u"),
);

const resourcePattern_25 = Schema.isPattern(
  new globalThis.RegExp("^\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*$", "u"),
);

const resourcePattern_26 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_27 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
    "u",
  ),
);

const resourcePattern_28 = Schema.isPattern(
  new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
);

const resourcePattern_29 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_30 = Schema.isPattern(
  new globalThis.RegExp(
    "^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
    "u",
  ),
);

const resourcePattern_31 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
    "u",
  ),
);

const RequestedPipeState = Schema.Literals(["RUNNING", "STOPPED"]).annotate({
  identifier: "RequestedPipeState",
});

const ResourceInputItems = Schema.Array(Schema.String.check(resourcePattern_1));

const HeaderParametersMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_3),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_3),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "HeaderParametersMap" });

const QueryStringParametersMap = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_5),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_5),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "QueryStringParametersMap" });

const PipeEnrichmentHttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap),
}).annotate({ identifier: "PipeEnrichmentHttpParameters" });

const PipeEnrichmentParameters = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(8192)),
  ),
  HttpParameters: Schema.optionalKey(PipeEnrichmentHttpParameters),
}).annotate({ identifier: "PipeEnrichmentParameters" });

const S3OutputFormat = Schema.Literals(["json", "plain", "w3c"]).annotate({
  identifier: "S3OutputFormat",
});

const S3LogDestination = Schema.Struct({
  BucketName: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  BucketOwner: Schema.optionalKey(Schema.String),
  OutputFormat: Schema.optionalKey(S3OutputFormat),
}).annotate({ identifier: "S3LogDestination" });

const FirehoseLogDestination = Schema.Struct({
  DeliveryStreamArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_6,
    ),
  ),
}).annotate({ identifier: "FirehoseLogDestination" });

const CloudwatchLogsLogDestination = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_7,
    ),
  ),
}).annotate({ identifier: "CloudwatchLogsLogDestination" });

const LogLevel = Schema.Literals(["OFF", "ERROR", "INFO", "TRACE"]).annotate({
  identifier: "LogLevel",
});

const IncludeExecutionDataOption = Schema.Literal("ALL").annotate({
  identifier: "IncludeExecutionDataOption",
});

const PipeLogConfiguration = Schema.Struct({
  S3LogDestination: Schema.optionalKey(S3LogDestination),
  FirehoseLogDestination: Schema.optionalKey(FirehoseLogDestination),
  CloudwatchLogsLogDestination: Schema.optionalKey(
    CloudwatchLogsLogDestination,
  ),
  Level: Schema.optionalKey(LogLevel),
  IncludeExecutionData: Schema.optionalKey(
    Schema.Array(IncludeExecutionDataOption).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "PipeLogConfiguration" });

const Filter = Schema.Struct({
  Pattern: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(4096)),
  ),
}).annotate({ identifier: "Filter" });

const FilterCriteria = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(Filter).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "FilterCriteria" });

const DeadLetterConfig = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_8,
      ),
    ]),
  ),
}).annotate({ identifier: "DeadLetterConfig" });

const OnPartialBatchItemFailureStreams = Schema.Literal(
  "AUTOMATIC_BISECT",
).annotate({ identifier: "OnPartialBatchItemFailureStreams" });

const KinesisStreamStartPosition = Schema.Literals([
  "TRIM_HORIZON",
  "LATEST",
  "AT_TIMESTAMP",
]).annotate({ identifier: "KinesisStreamStartPosition" });

const PipeSourceKinesisStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  StartingPosition: KinesisStreamStartPosition,
  StartingPositionTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "PipeSourceKinesisStreamParameters" });

const DeadLetterConfig_1 = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_8,
      ),
    ]),
  ),
}).annotate({ identifier: "DeadLetterConfig_1" });

const DynamoDBStreamStartPosition = Schema.Literals([
  "TRIM_HORIZON",
  "LATEST",
]).annotate({ identifier: "DynamoDBStreamStartPosition" });

const PipeSourceDynamoDBStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_1),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  StartingPosition: DynamoDBStreamStartPosition,
}).annotate({ identifier: "PipeSourceDynamoDBStreamParameters" });

const PipeSourceSqsQueueParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
}).annotate({ identifier: "PipeSourceSqsQueueParameters" });

const MQBrokerAccessCredentials = Schema.Union(
  [
    Schema.Struct({
      BasicAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_9,
      ),
    }).annotate({ title: "BasicAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MQBrokerAccessCredentials" });

const PipeSourceActiveMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  QueueName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_10,
  ),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
}).annotate({ identifier: "PipeSourceActiveMQBrokerParameters" });

const PipeSourceRabbitMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  QueueName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_10,
  ),
  VirtualHost: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_11,
    ),
  ),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
}).annotate({ identifier: "PipeSourceRabbitMQBrokerParameters" });

const MSKStartPosition = Schema.Literals(["TRIM_HORIZON", "LATEST"]).annotate({
  identifier: "MSKStartPosition",
});

const MSKAccessCredentials = Schema.Union(
  [
    Schema.Struct({
      SaslScram512Auth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_9,
      ),
    }).annotate({ title: "SaslScram512Auth" }),
    Schema.Struct({
      ClientCertificateTlsAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_9,
      ),
    }).annotate({ title: "ClientCertificateTlsAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MSKAccessCredentials" });

const PipeSourceManagedStreamingKafkaParameters = Schema.Struct({
  TopicName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(249),
    resourcePattern_12,
  ),
  StartingPosition: Schema.optionalKey(MSKStartPosition),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  ConsumerGroupID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_11,
    ),
  ),
  Credentials: Schema.optionalKey(MSKAccessCredentials),
}).annotate({ identifier: "PipeSourceManagedStreamingKafkaParameters" });

const SelfManagedKafkaStartPosition = Schema.Literals([
  "TRIM_HORIZON",
  "LATEST",
]).annotate({ identifier: "SelfManagedKafkaStartPosition" });

const SelfManagedKafkaAccessConfigurationCredentials = Schema.Union(
  [
    Schema.Struct({
      BasicAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_9,
      ),
    }).annotate({ title: "BasicAuth" }),
    Schema.Struct({
      SaslScram512Auth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_9,
      ),
    }).annotate({ title: "SaslScram512Auth" }),
    Schema.Struct({
      SaslScram256Auth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_9,
      ),
    }).annotate({ title: "SaslScram256Auth" }),
    Schema.Struct({
      ClientCertificateTlsAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_9,
      ),
    }).annotate({ title: "ClientCertificateTlsAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SelfManagedKafkaAccessConfigurationCredentials" });

const SelfManagedKafkaAccessConfigurationVpc = Schema.Struct({
  Subnets: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_13,
      ),
    )
      .annotate({ description: "List of SubnetId." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(16)),
  ),
  SecurityGroup: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_14,
      ),
    )
      .annotate({ description: "List of SecurityGroupId." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "SelfManagedKafkaAccessConfigurationVpc" });

const PipeSourceSelfManagedKafkaParameters = Schema.Struct({
  TopicName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(249),
    resourcePattern_12,
  ),
  StartingPosition: Schema.optionalKey(SelfManagedKafkaStartPosition),
  AdditionalBootstrapServers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(300),
        resourcePattern_15,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(2)),
  ),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  ConsumerGroupID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_11,
    ),
  ),
  Credentials: Schema.optionalKey(
    SelfManagedKafkaAccessConfigurationCredentials,
  ),
  ServerRootCaCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional SecretManager ARN which stores the database credentials",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_9,
    ),
  ),
  Vpc: Schema.optionalKey(SelfManagedKafkaAccessConfigurationVpc),
}).annotate({ identifier: "PipeSourceSelfManagedKafkaParameters" });

const PipeSourceParameters = Schema.Struct({
  FilterCriteria: Schema.optionalKey(FilterCriteria),
  KinesisStreamParameters: Schema.optionalKey(
    PipeSourceKinesisStreamParameters,
  ),
  DynamoDBStreamParameters: Schema.optionalKey(
    PipeSourceDynamoDBStreamParameters,
  ),
  SqsQueueParameters: Schema.optionalKey(PipeSourceSqsQueueParameters),
  ActiveMQBrokerParameters: Schema.optionalKey(
    PipeSourceActiveMQBrokerParameters,
  ),
  RabbitMQBrokerParameters: Schema.optionalKey(
    PipeSourceRabbitMQBrokerParameters,
  ),
  ManagedStreamingKafkaParameters: Schema.optionalKey(
    PipeSourceManagedStreamingKafkaParameters,
  ),
  SelfManagedKafkaParameters: Schema.optionalKey(
    PipeSourceSelfManagedKafkaParameters,
  ),
}).annotate({ identifier: "PipeSourceParameters" });

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_16),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "TagMap",
  }),
);

const PipeTargetInvocationType = Schema.Literals([
  "REQUEST_RESPONSE",
  "FIRE_AND_FORGET",
]).annotate({ identifier: "PipeTargetInvocationType" });

const PipeTargetLambdaFunctionParameters = Schema.Struct({
  InvocationType: Schema.optionalKey(PipeTargetInvocationType),
}).annotate({ identifier: "PipeTargetLambdaFunctionParameters" });

const PipeTargetStateMachineParameters = Schema.Struct({
  InvocationType: Schema.optionalKey(PipeTargetInvocationType),
}).annotate({ identifier: "PipeTargetStateMachineParameters" });

const PipeTargetKinesisStreamParameters = Schema.Struct({
  PartitionKey: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "PipeTargetKinesisStreamParameters" });

const LaunchType = Schema.Literals(["EC2", "FARGATE", "EXTERNAL"]).annotate({
  identifier: "LaunchType",
});

const AssignPublicIp = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "AssignPublicIp",
});

const AwsVpcConfiguration = Schema.Struct({
  Subnets: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_17,
    ),
  ).check(Schema.isMinLength(0), Schema.isMaxLength(16)),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_18,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  AssignPublicIp: Schema.optionalKey(AssignPublicIp),
}).annotate({ identifier: "AwsVpcConfiguration" });

const NetworkConfiguration = Schema.Struct({
  AwsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({ identifier: "NetworkConfiguration" });

const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Weight: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  Base: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
}).annotate({ identifier: "CapacityProviderStrategyItem" });

const PlacementConstraintType = Schema.Literals([
  "distinctInstance",
  "memberOf",
]).annotate({ identifier: "PlacementConstraintType" });

const PlacementConstraint = Schema.Struct({
  Type: Schema.optionalKey(PlacementConstraintType),
  Expression: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2000)),
  ),
}).annotate({ identifier: "PlacementConstraint" });

const PlacementStrategyType = Schema.Literals([
  "random",
  "spread",
  "binpack",
]).annotate({ identifier: "PlacementStrategyType" });

const PlacementStrategy = Schema.Struct({
  Type: Schema.optionalKey(PlacementStrategyType),
  Field: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(255))),
}).annotate({ identifier: "PlacementStrategy" });

const PropagateTags = Schema.Literal("TASK_DEFINITION").annotate({
  identifier: "PropagateTags",
});

const EcsEnvironmentVariable = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EcsEnvironmentVariable" });

const EcsEnvironmentFileType = Schema.Literal("s3").annotate({
  identifier: "EcsEnvironmentFileType",
});

const EcsEnvironmentFile = Schema.Struct({
  Type: EcsEnvironmentFileType,
  Value: Schema.String,
}).annotate({ identifier: "EcsEnvironmentFile" });

const EcsResourceRequirementType = Schema.Literals([
  "GPU",
  "InferenceAccelerator",
]).annotate({ identifier: "EcsResourceRequirementType" });

const EcsResourceRequirement = Schema.Struct({
  Type: EcsResourceRequirementType,
  Value: Schema.String,
}).annotate({ identifier: "EcsResourceRequirement" });

const EcsContainerOverride = Schema.Struct({
  Command: Schema.optionalKey(Schema.Array(Schema.String)),
  Cpu: Schema.optionalKey(Schema.Int),
  Environment: Schema.optionalKey(Schema.Array(EcsEnvironmentVariable)),
  EnvironmentFiles: Schema.optionalKey(Schema.Array(EcsEnvironmentFile)),
  Memory: Schema.optionalKey(Schema.Int),
  MemoryReservation: Schema.optionalKey(Schema.Int),
  Name: Schema.optionalKey(Schema.String),
  ResourceRequirements: Schema.optionalKey(
    Schema.Array(EcsResourceRequirement),
  ),
}).annotate({ identifier: "EcsContainerOverride" });

const EcsEphemeralStorage = Schema.Struct({
  SizeInGiB: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(21),
    Schema.isLessThanOrEqualTo(200),
  ),
}).annotate({ identifier: "EcsEphemeralStorage" });

const EcsInferenceAcceleratorOverride = Schema.Struct({
  DeviceName: Schema.optionalKey(Schema.String),
  DeviceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EcsInferenceAcceleratorOverride" });

const EcsTaskOverride = Schema.Struct({
  ContainerOverrides: Schema.optionalKey(Schema.Array(EcsContainerOverride)),
  Cpu: Schema.optionalKey(Schema.String),
  EphemeralStorage: Schema.optionalKey(EcsEphemeralStorage),
  ExecutionRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_19,
    ),
  ),
  InferenceAcceleratorOverrides: Schema.optionalKey(
    Schema.Array(EcsInferenceAcceleratorOverride),
  ),
  Memory: Schema.optionalKey(Schema.String),
  TaskRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_19,
    ),
  ),
}).annotate({ identifier: "EcsTaskOverride" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const PipeTargetEcsTaskParameters = Schema.Struct({
  TaskDefinitionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1600),
    resourcePattern_19,
  ),
  TaskCount: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  LaunchType: Schema.optionalKey(LaunchType),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  PlatformVersion: Schema.optionalKey(Schema.String),
  Group: Schema.optionalKey(Schema.String),
  CapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(6),
    ),
  ),
  EnableECSManagedTags: Schema.optionalKey(Schema.Boolean),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
  PlacementConstraints: Schema.optionalKey(
    Schema.Array(PlacementConstraint).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  PlacementStrategy: Schema.optionalKey(
    Schema.Array(PlacementStrategy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(5),
    ),
  ),
  PropagateTags: Schema.optionalKey(PropagateTags),
  ReferenceId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  Overrides: Schema.optionalKey(EcsTaskOverride),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "PipeTargetEcsTaskParameters" });

const BatchArrayProperties = Schema.Struct({
  Size: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
}).annotate({ identifier: "BatchArrayProperties" });

const BatchRetryStrategy = Schema.Struct({
  Attempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
}).annotate({ identifier: "BatchRetryStrategy" });

const BatchEnvironmentVariable = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BatchEnvironmentVariable" });

const BatchResourceRequirementType = Schema.Literals([
  "GPU",
  "MEMORY",
  "VCPU",
]).annotate({ identifier: "BatchResourceRequirementType" });

const BatchResourceRequirement = Schema.Struct({
  Type: BatchResourceRequirementType,
  Value: Schema.String,
}).annotate({ identifier: "BatchResourceRequirement" });

const BatchContainerOverrides = Schema.Struct({
  Command: Schema.optionalKey(Schema.Array(Schema.String)),
  Environment: Schema.optionalKey(Schema.Array(BatchEnvironmentVariable)),
  InstanceType: Schema.optionalKey(Schema.String),
  ResourceRequirements: Schema.optionalKey(
    Schema.Array(BatchResourceRequirement),
  ),
}).annotate({ identifier: "BatchContainerOverrides" });

const BatchJobDependencyType = Schema.Literals([
  "N_TO_N",
  "SEQUENTIAL",
]).annotate({ identifier: "BatchJobDependencyType" });

const BatchJobDependency = Schema.Struct({
  JobId: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(BatchJobDependencyType),
}).annotate({ identifier: "BatchJobDependency" });

const ResourceInputItems_1 = Schema.Array(BatchJobDependency).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(20),
);

const BatchParametersMap = Schema.Record(
  Schema.String.check(resourcePattern_16),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "BatchParametersMap" });

const PipeTargetBatchJobParameters = Schema.Struct({
  JobDefinition: Schema.String,
  JobName: Schema.String,
  ArrayProperties: Schema.optionalKey(BatchArrayProperties),
  RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
  ContainerOverrides: Schema.optionalKey(BatchContainerOverrides),
  DependsOn: Schema.optionalKey(ResourceInputItems_1),
  Parameters: Schema.optionalKey(BatchParametersMap),
}).annotate({ identifier: "PipeTargetBatchJobParameters" });

const PipeTargetSqsQueueParameters = Schema.Struct({
  MessageGroupId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  MessageDeduplicationId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
}).annotate({ identifier: "PipeTargetSqsQueueParameters" });

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(resourcePattern_1),
);

const HeaderParametersMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_3),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_3),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "HeaderParametersMap_1" });

const QueryStringParametersMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_5),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_5),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "QueryStringParametersMap_1" });

const PipeTargetHttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems_2),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap_1),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap_1),
}).annotate({ identifier: "PipeTargetHttpParameters" });

const PipeTargetRedshiftDataParameters = Schema.Struct({
  SecretManagerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional SecretManager ARN which stores the database credentials",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_20,
    ),
  ),
  Database: Schema.String.annotate({ description: "Redshift Database" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  DbUser: Schema.optionalKey(
    Schema.String.annotate({ description: "Database user name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
  ),
  StatementName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for Redshift DataAPI statement which can be used as filter of ListStatement.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  WithEvent: Schema.optionalKey(Schema.Boolean),
  Sqls: Schema.Array(
    Schema.String.annotate({ description: "A single Redshift SQL" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100000),
    ),
  )
    .annotate({ description: "A list of SQLs." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(40)),
}).annotate({ identifier: "PipeTargetRedshiftDataParameters" });

const SageMakerPipelineParameter = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_21,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "SageMakerPipelineParameter" });

const PipeTargetSageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    Schema.Array(SageMakerPipelineParameter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "PipeTargetSageMakerPipelineParameters" });

const PipeTargetEventBridgeEventBusParameters = Schema.Struct({
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_22,
    ),
  ),
  DetailType: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_23,
    ),
  ),
  Resources: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_19,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
  Time: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_24,
    ),
  ),
}).annotate({ identifier: "PipeTargetEventBridgeEventBusParameters" });

const PipeTargetCloudWatchLogsParameters = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_25,
    ),
  ),
}).annotate({ identifier: "PipeTargetCloudWatchLogsParameters" });

const EpochTimeUnit = Schema.Literals([
  "MILLISECONDS",
  "SECONDS",
  "MICROSECONDS",
  "NANOSECONDS",
]).annotate({ identifier: "EpochTimeUnit" });

const TimeFieldType = Schema.Literals(["EPOCH", "TIMESTAMP_FORMAT"]).annotate({
  identifier: "TimeFieldType",
});

const DimensionValueType = Schema.Literal("VARCHAR").annotate({
  identifier: "DimensionValueType",
});

const DimensionMapping = Schema.Struct({
  DimensionValue: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  DimensionValueType: DimensionValueType,
  DimensionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "DimensionMapping" });

const MeasureValueType = Schema.Literals([
  "DOUBLE",
  "BIGINT",
  "VARCHAR",
  "BOOLEAN",
  "TIMESTAMP",
]).annotate({ identifier: "MeasureValueType" });

const SingleMeasureMapping = Schema.Struct({
  MeasureValue: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  MeasureValueType: MeasureValueType,
  MeasureName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({ identifier: "SingleMeasureMapping" });

const MultiMeasureAttributeMapping = Schema.Struct({
  MeasureValue: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  MeasureValueType: MeasureValueType,
  MultiMeasureAttributeName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "MultiMeasureAttributeMapping" });

const MultiMeasureMapping = Schema.Struct({
  MultiMeasureName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  MultiMeasureAttributeMappings: Schema.Array(
    MultiMeasureAttributeMapping,
  ).check(Schema.isMinLength(1), Schema.isMaxLength(256)),
}).annotate({ identifier: "MultiMeasureMapping" });

const PipeTargetTimestreamParameters = Schema.Struct({
  TimeValue: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  EpochTimeUnit: Schema.optionalKey(EpochTimeUnit),
  TimeFieldType: Schema.optionalKey(TimeFieldType),
  TimestampFormat: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  VersionValue: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  DimensionMappings: Schema.Array(DimensionMapping).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(128),
  ),
  SingleMeasureMappings: Schema.optionalKey(
    Schema.Array(SingleMeasureMapping).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(8192),
    ),
  ),
  MultiMeasureMappings: Schema.optionalKey(
    Schema.Array(MultiMeasureMapping).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1024),
    ),
  ),
}).annotate({ identifier: "PipeTargetTimestreamParameters" });

const PipeTargetParameters = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(8192)),
  ),
  LambdaFunctionParameters: Schema.optionalKey(
    PipeTargetLambdaFunctionParameters,
  ),
  StepFunctionStateMachineParameters: Schema.optionalKey(
    PipeTargetStateMachineParameters,
  ),
  KinesisStreamParameters: Schema.optionalKey(
    PipeTargetKinesisStreamParameters,
  ),
  EcsTaskParameters: Schema.optionalKey(PipeTargetEcsTaskParameters),
  BatchJobParameters: Schema.optionalKey(PipeTargetBatchJobParameters),
  SqsQueueParameters: Schema.optionalKey(PipeTargetSqsQueueParameters),
  HttpParameters: Schema.optionalKey(PipeTargetHttpParameters),
  RedshiftDataParameters: Schema.optionalKey(PipeTargetRedshiftDataParameters),
  SageMakerPipelineParameters: Schema.optionalKey(
    PipeTargetSageMakerPipelineParameters,
  ),
  EventBridgeEventBusParameters: Schema.optionalKey(
    PipeTargetEventBridgeEventBusParameters,
  ),
  CloudWatchLogsParameters: Schema.optionalKey(
    PipeTargetCloudWatchLogsParameters,
  ),
  TimestreamParameters: Schema.optionalKey(PipeTargetTimestreamParameters),
}).annotate({ identifier: "PipeTargetParameters" });

const PipeState = Schema.Literals([
  "RUNNING",
  "STOPPED",
  "CREATING",
  "UPDATING",
  "DELETING",
  "STARTING",
  "STOPPING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "START_FAILED",
  "STOP_FAILED",
  "DELETE_FAILED",
  "CREATE_ROLLBACK_FAILED",
  "DELETE_ROLLBACK_FAILED",
  "UPDATE_ROLLBACK_FAILED",
]).annotate({ identifier: "PipeState" });

const HeaderParametersMap_2 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_3),
).annotate({ identifier: "HeaderParametersMap_2" });

const QueryStringParametersMap_2 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_5),
).annotate({ identifier: "QueryStringParametersMap_2" });

const PipeEnrichmentHttpParameters_1 = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap_2),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap_2),
}).annotate({ identifier: "PipeEnrichmentHttpParameters_1" });

const PipeEnrichmentParameters_1 = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(8192)),
  ),
  HttpParameters: Schema.optionalKey(PipeEnrichmentHttpParameters_1),
}).annotate({ identifier: "PipeEnrichmentParameters_1" });

const DeadLetterConfig_2 = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_8,
    ),
  ),
}).annotate({ identifier: "DeadLetterConfig_2" });

const PipeSourceKinesisStreamParameters_1 = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_2),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  StartingPosition: KinesisStreamStartPosition,
  StartingPositionTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "PipeSourceKinesisStreamParameters_1" });

const PipeSourceDynamoDBStreamParameters_1 = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_2),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  StartingPosition: DynamoDBStreamStartPosition,
}).annotate({ identifier: "PipeSourceDynamoDBStreamParameters_1" });

const PipeSourceParameters_1 = Schema.Struct({
  FilterCriteria: Schema.optionalKey(FilterCriteria),
  KinesisStreamParameters: Schema.optionalKey(
    PipeSourceKinesisStreamParameters_1,
  ),
  DynamoDBStreamParameters: Schema.optionalKey(
    PipeSourceDynamoDBStreamParameters_1,
  ),
  SqsQueueParameters: Schema.optionalKey(PipeSourceSqsQueueParameters),
  ActiveMQBrokerParameters: Schema.optionalKey(
    PipeSourceActiveMQBrokerParameters,
  ),
  RabbitMQBrokerParameters: Schema.optionalKey(
    PipeSourceRabbitMQBrokerParameters,
  ),
  ManagedStreamingKafkaParameters: Schema.optionalKey(
    PipeSourceManagedStreamingKafkaParameters,
  ),
  SelfManagedKafkaParameters: Schema.optionalKey(
    PipeSourceSelfManagedKafkaParameters,
  ),
}).annotate({ identifier: "PipeSourceParameters_1" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_16),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "TagMap_1",
  }),
);

const BatchParametersMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_16),
  Schema.String,
).annotate({ identifier: "BatchParametersMap_1" });

const PipeTargetBatchJobParameters_1 = Schema.Struct({
  JobDefinition: Schema.String,
  JobName: Schema.String,
  ArrayProperties: Schema.optionalKey(BatchArrayProperties),
  RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
  ContainerOverrides: Schema.optionalKey(BatchContainerOverrides),
  DependsOn: Schema.optionalKey(ResourceInputItems_1),
  Parameters: Schema.optionalKey(BatchParametersMap_1),
}).annotate({ identifier: "PipeTargetBatchJobParameters_1" });

const PipeTargetHttpParameters_1 = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems_2),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap_2),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap_2),
}).annotate({ identifier: "PipeTargetHttpParameters_1" });

const PipeTargetParameters_1 = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(8192)),
  ),
  LambdaFunctionParameters: Schema.optionalKey(
    PipeTargetLambdaFunctionParameters,
  ),
  StepFunctionStateMachineParameters: Schema.optionalKey(
    PipeTargetStateMachineParameters,
  ),
  KinesisStreamParameters: Schema.optionalKey(
    PipeTargetKinesisStreamParameters,
  ),
  EcsTaskParameters: Schema.optionalKey(PipeTargetEcsTaskParameters),
  BatchJobParameters: Schema.optionalKey(PipeTargetBatchJobParameters_1),
  SqsQueueParameters: Schema.optionalKey(PipeTargetSqsQueueParameters),
  HttpParameters: Schema.optionalKey(PipeTargetHttpParameters_1),
  RedshiftDataParameters: Schema.optionalKey(PipeTargetRedshiftDataParameters),
  SageMakerPipelineParameters: Schema.optionalKey(
    PipeTargetSageMakerPipelineParameters,
  ),
  EventBridgeEventBusParameters: Schema.optionalKey(
    PipeTargetEventBridgeEventBusParameters,
  ),
  CloudWatchLogsParameters: Schema.optionalKey(
    PipeTargetCloudWatchLogsParameters,
  ),
  TimestreamParameters: Schema.optionalKey(PipeTargetTimestreamParameters),
}).annotate({ identifier: "PipeTargetParameters_1" });

export type AWSPipeProps = typeof AWSPipePropsSchema.Type;

export const AWSPipeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pipes",
  resource: "pipe",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["Source"],
      ["SourceParameters", "DynamoDBStreamParameters", "StartingPosition"],
      ["SourceParameters", "KinesisStreamParameters", "StartingPosition"],
      [
        "SourceParameters",
        "KinesisStreamParameters",
        "StartingPositionTimestamp",
      ],
      ["SourceParameters", "ActiveMQBrokerParameters", "QueueName"],
      ["SourceParameters", "RabbitMQBrokerParameters", "QueueName"],
      ["SourceParameters", "RabbitMQBrokerParameters", "VirtualHost"],
      ["SourceParameters", "ManagedStreamingKafkaParameters", "TopicName"],
      [
        "SourceParameters",
        "ManagedStreamingKafkaParameters",
        "StartingPosition",
      ],
      [
        "SourceParameters",
        "ManagedStreamingKafkaParameters",
        "ConsumerGroupID",
      ],
      ["SourceParameters", "SelfManagedKafkaParameters", "TopicName"],
      ["SourceParameters", "SelfManagedKafkaParameters", "StartingPosition"],
      [
        "SourceParameters",
        "SelfManagedKafkaParameters",
        "AdditionalBootstrapServers",
      ],
      ["SourceParameters", "SelfManagedKafkaParameters", "ConsumerGroupID"],
    ],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSPipePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_26),
    ),
    DesiredState: Schema.optionalKey(RequestedPipeState),
    Enrichment: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("lambda"),
              resource: Schema.Literal("function"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_27),
      ]),
    ),
    EnrichmentParameters: Schema.optionalKey(PipeEnrichmentParameters),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(2048)),
    ),
    LogConfiguration: Schema.optionalKey(PipeLogConfiguration),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_28,
      ),
    ),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_29,
      ),
    ]),
    Source: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("dynamodb"),
            resource: Schema.Literal("table"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["StreamArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kinesis"),
            resource: Schema.Literal("stream"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_30,
      ),
    ]),
    SourceParameters: Schema.optionalKey(PipeSourceParameters),
    Tags: Schema.optionalKey(TagMap),
    Target: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("stepfunctions"),
            resource: Schema.Literal("statemachine"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("events"),
            resource: Schema.Literal("eventbus"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sns"),
            resource: Schema.Literal("topic"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TopicArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1600),
        resourcePattern_8,
      ),
    ]),
    TargetParameters: Schema.optionalKey(PipeTargetParameters),
  }),
  AWSPipeResourceSchema,
);

export type AWSPipeOutputs = typeof AWSPipeOutputsSchema.Type;

export const AWSPipeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_31,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  CurrentState: Schema.optionalKey(PipeState),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  StateReason: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_26),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_28,
    ),
  ),
});

export type AWSPipeRequest = typeof AWSPipeRequestSchema.Type;

export const AWSPipeRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_26),
  ),
  DesiredState: Schema.optionalKey(RequestedPipeState),
  Enrichment: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_27),
  ),
  EnrichmentParameters: Schema.optionalKey(PipeEnrichmentParameters_1),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  LogConfiguration: Schema.optionalKey(PipeLogConfiguration),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_28,
    ),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1600),
    resourcePattern_29,
  ),
  Source: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1600),
    resourcePattern_30,
  ),
  SourceParameters: Schema.optionalKey(PipeSourceParameters_1),
  Tags: Schema.optionalKey(TagMap_1),
  Target: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1600),
    resourcePattern_8,
  ),
  TargetParameters: Schema.optionalKey(PipeTargetParameters_1),
});

export const AWSPipeResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("pipes"),
  resource: Schema.Literal("pipe"),
});

/**
 * The AWSPipeResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSPipeResource<Props = AWSPipeProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "pipes";
  readonly resource: "pipe";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "pipes",
        resource: "pipe",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSPipeOutputs>["Arn"] {
    const value: Required<AWSPipeOutputs>["Arn"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Arn",
      Schema.requiredKey(AWSPipeOutputsSchema.fields.Arn),
    );
    return value;
  }
  /**
   * The CreationTime getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CreationTime(): Required<AWSPipeOutputs>["CreationTime"] {
    const value: Required<AWSPipeOutputs>["CreationTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CreationTime",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.CreationTime),
      );
    return value;
  }
  /**
   * The CurrentState getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CurrentState(): Required<AWSPipeOutputs>["CurrentState"] {
    const value: Required<AWSPipeOutputs>["CurrentState"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CurrentState",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.CurrentState),
      );
    return value;
  }
  /**
   * The LastModifiedTime getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LastModifiedTime(): Required<AWSPipeOutputs>["LastModifiedTime"] {
    const value: Required<AWSPipeOutputs>["LastModifiedTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastModifiedTime",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.LastModifiedTime),
      );
    return value;
  }
  /**
   * The StateReason getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get StateReason(): Required<AWSPipeOutputs>["StateReason"] {
    const value: Required<AWSPipeOutputs>["StateReason"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StateReason",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.StateReason),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSPipeOutputs>["Name"] {
    const value: Required<AWSPipeOutputs>["Name"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Name",
      Schema.requiredKey(AWSPipeOutputsSchema.fields.Name),
    );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSPipeOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSPipeOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSPipeDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSPipeDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPipeResource<Props> {
  const resource: AWSPipeResource<Props> = new AWSPipeResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSPipe = Effect.fn("AWSPipe")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSPipeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSPipePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSPipeResourceTypeSchema, {
    propsSchema: AWSPipePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSPipeRequestSchema,
    outputsSchema: AWSPipeOutputsSchema,
    props,
  });
  const resource: AWSPipeResource = createAWSPipeDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
