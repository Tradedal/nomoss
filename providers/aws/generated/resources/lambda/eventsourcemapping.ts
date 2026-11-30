// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface OnFailure {
  readonly Destination?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string;
}

const OnFailure = Schema.Struct({
  Destination: Schema.optionalKey(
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
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the destination resource.\n To retain records of unsuccessful [asynchronous invocations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-async-destinations), you can configure an Amazon SNS topic, Amazon SQS queue, Amazon S3 bucket, Lambda function, or Amazon EventBridge event bus as the destination.\n  Amazon SNS destinations have a message size limit of 256 KB. If the combined size of the function request and response payload exceeds the limit, Lambda will drop the payload when sending ``OnFailure`` event to the destination. For details on this behavior, refer to [Retaining records of asynchronous invocations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html).\n  To retain records of failed invocations from [Kinesis](https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html), [DynamoDB](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html), [self-managed Kafka](https://docs.aws.amazon.com/lambda/latest/dg/with-kafka.html#services-smaa-onfailure-destination) or [Amazon MSK](https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-onfailure-destination), you can configure an Amazon SNS topic, Amazon SQS queue, or Amazon S3 bucket as the destination.",
      })
        .check(
          Schema.isMinCodePoints(12).annotate({
            expected: "a string with at least 12 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
          }),
        ),
    ]),
  ),
}).annotate({
  description:
    "A destination for events that failed processing. For more information, see [Adding a destination](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html#invocation-async-destinations).",
  identifier: "OnFailure",
});

interface Filter {
  readonly Pattern?: string;
}

const Filter = Schema.Struct({
  Pattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A filter pattern. For more information on the syntax of a filter pattern, see [Filter rule syntax](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-syntax).",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
}).annotate({
  description:
    "A structure within a ``FilterCriteria`` object that defines an event filtering pattern.",
  identifier: "Filter",
});

interface Tag {
  readonly Key: string;
  readonly Value?: string;
}

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key for this tag." })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value for this tag." })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
}).annotate({
  description:
    "A [tag](https://docs.aws.amazon.com/lambda/latest/dg/tagging.html) to apply to the event source mapping.",
  identifier: "Tag",
});

interface SourceAccessConfiguration {
  readonly Type?:
    | "BASIC_AUTH"
    | "VPC_SUBNET"
    | "VPC_SECURITY_GROUP"
    | "SASL_SCRAM_512_AUTH"
    | "SASL_SCRAM_256_AUTH"
    | "VIRTUAL_HOST"
    | "CLIENT_CERTIFICATE_TLS_AUTH"
    | "SERVER_ROOT_CA_CERTIFICATE";
  readonly URI?: string;
}

const SourceAccessConfiguration = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals([
      "BASIC_AUTH",
      "VPC_SUBNET",
      "VPC_SECURITY_GROUP",
      "SASL_SCRAM_512_AUTH",
      "SASL_SCRAM_256_AUTH",
      "VIRTUAL_HOST",
      "CLIENT_CERTIFICATE_TLS_AUTH",
      "SERVER_ROOT_CA_CERTIFICATE",
    ]).annotate({
      description:
        'The type of authentication protocol, VPC components, or virtual host for your event source. For example: ``"Type":"SASL_SCRAM_512_AUTH"``.\n  +  ``BASIC_AUTH`` – (Amazon MQ) The ASMlong secret that stores your broker credentials.\n  +  ``BASIC_AUTH`` – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL/PLAIN authentication of your Apache Kafka brokers.\n  +  ``VPC_SUBNET`` – (Self-managed Apache Kafka) The subnets associated with your VPC. Lambda connects to these subnets to fetch data from your self-managed Apache Kafka cluster.\n  +  ``VPC_SECURITY_GROUP`` – (Self-managed Apache Kafka) The VPC security group used to manage access to your self-managed Apache Kafka brokers.\n  +  ``SASL_SCRAM_256_AUTH`` – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-256 authentication of your self-managed Apache Kafka brokers.\n  +  ``SASL_SCRAM_512_AUTH`` – (Amazon MSK, Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-512 authentication of your self-managed Apache Kafka brokers.\n  +  ``VIRTUAL_HOST`` –- (RabbitMQ) The name of the virtual host in your RabbitMQ broker. Lambda uses this RabbitMQ host as the event source. This property cannot be specified in an UpdateEventSourceMapping API call.\n  +  ``CLIENT_CERTIFICATE_TLS_AUTH`` – (Amazon MSK, self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the certificate chain (X.509 PEM), private key (PKCS#8 PEM), and private key password (optional) used for mutual TLS authentication of your MSK/Apache Kafka brokers.\n  +  ``SERVER_ROOT_CA_CERTIFICATE`` – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the root CA certificate (X.509 PEM) used for TLS encryption of your Apache Kafka brokers.',
    }),
  ),
  URI: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value for your chosen configuration in ``Type``. For example: ``"URI": "arn:aws:secretsmanager:us-east-1:01234567890:secret:MyBrokerSecretName"``.',
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("[a-zA-Z0-9-\\/*:_+=.@-]*", "u"),
        ).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9-\\/*:_+=.@-]*",
        }),
      ),
  ),
}).annotate({
  description:
    "An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.",
  identifier: "SourceAccessConfiguration",
});

interface Endpoints {
  readonly KafkaBootstrapServers?: ReadonlyArray<string>;
}

const Endpoints = Schema.Struct({
  KafkaBootstrapServers: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "The URL of a Kafka server." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(300).annotate({
            expected: "a string with at most 300 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}",
          }),
        ),
    )
      .annotate({
        description:
          'The list of bootstrap servers for your Kafka brokers in the following format: ``"KafkaBootstrapServers": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]``.',
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    'The list of bootstrap servers for your Kafka brokers in the following format: ``"KafkaBootstrapServers": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]``.',
  identifier: "Endpoints",
});

type ConsumerGroupId = string;

const ConsumerGroupId = Schema.String.annotate({
  description: "The identifier for the Kafka Consumer Group to join.",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("[a-zA-Z0-9-\\/*:_+=.@-]*", "u"),
    ).annotate({
      expected: "a string matching the RegExp [a-zA-Z0-9-\\/*:_+=.@-]*",
      identifier: "ConsumerGroupId",
    }),
  );

interface SchemaRegistryAccessConfig {
  readonly Type?:
    | "BASIC_AUTH"
    | "CLIENT_CERTIFICATE_TLS_AUTH"
    | "SERVER_ROOT_CA_CERTIFICATE";
  readonly URI?: string;
}

const SchemaRegistryAccessConfig = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals([
      "BASIC_AUTH",
      "CLIENT_CERTIFICATE_TLS_AUTH",
      "SERVER_ROOT_CA_CERTIFICATE",
    ]).annotate({
      description:
        "The type of authentication Lambda uses to access your schema registry.",
    }),
  ),
  URI: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URI of the secret (Secrets Manager secret ARN) to authenticate with your schema registry.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
        }),
      ),
  ),
}).annotate({
  description:
    "Specific access configuration settings that tell Lambda how to authenticate with your schema registry.\n If you're working with an GLU schema registry, don't provide authentication details in this object. Instead, ensure that your execution role has the required permissions for Lambda to access your cluster.\n If you're working with a Confluent schema registry, choose the authentication method in the ``Type`` field, and provide the ASMlong secret ARN in the ``URI`` field.",
  identifier: "SchemaRegistryAccessConfig",
});

interface SchemaValidationConfig {
  readonly Attribute?: "KEY" | "VALUE";
}

const SchemaValidationConfig = Schema.Struct({
  Attribute: Schema.optionalKey(
    Schema.Literals(["KEY", "VALUE"]).annotate({
      description:
        "The attributes you want your schema registry to validate and filter for. If you selected ``JSON`` as the ``EventRecordFormat``, Lambda also deserializes the selected message attributes.",
    }),
  ),
}).annotate({
  description:
    "Specific schema validation configuration settings that tell Lambda the message attributes you want to validate and filter using your schema registry.",
  identifier: "SchemaValidationConfig",
});

type MaximumConcurrency = number;

const MaximumConcurrency = Schema.Number.annotate({
  description:
    "The maximum number of concurrent functions that an event source can invoke.",
})
  .check(Schema.isInt().annotate({ expected: "an integer" }))
  .check(
    Schema.isGreaterThanOrEqualTo(2).annotate({
      expected: "a value greater than or equal to 2",
    }),
  )
  .check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
      identifier: "MaximumConcurrency",
    }),
  );

interface DocumentDBEventSourceConfig {
  readonly DatabaseName?: string;
  readonly CollectionName?: string;
  readonly FullDocument?: "UpdateLookup" | "Default";
}

const DocumentDBEventSourceConfig = Schema.Struct({
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the database to consume within the DocumentDB cluster.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
  ),
  CollectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(57).annotate({
          expected: "a string with at most 57 code points",
        }),
      ),
  ),
  FullDocument: Schema.optionalKey(
    Schema.Literals(["UpdateLookup", "Default"]).annotate({
      description:
        "Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes.",
    }),
  ),
}).annotate({
  description: "Specific configuration settings for a DocumentDB event source.",
  identifier: "DocumentDBEventSourceConfig",
});

interface ProvisionedPollerConfig {
  readonly MinimumPollers?: number;
  readonly MaximumPollers?: number;
  readonly PollerGroupName?: string;
}

const ProvisionedPollerConfig = Schema.Struct({
  MinimumPollers: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of event pollers this event source can scale down to. For Amazon SQS events source mappings, default is 2, and minimum 2 required. For Amazon MSK and self-managed Apache Kafka event source mappings, default is 1.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
  MaximumPollers: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of event pollers this event source can scale up to. For Amazon SQS events source mappings, default is 200, and minimum value allowed is 2. For Amazon MSK and self-managed Apache Kafka event source mappings, default is 200, and minimum value allowed is 1.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2000).annotate({
          expected: "a value less than or equal to 2000",
        }),
      ),
  ),
  PollerGroupName: Schema.optionalKey(
    Schema.String.annotate({ description: "" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
}).annotate({
  description:
    "The [provisioned mode](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html#invocation-eventsourcemapping-provisioned-mode) configuration for the event source. Use Provisioned Mode to customize the minimum and maximum number of event pollers for your event source.",
  identifier: "ProvisionedPollerConfig",
});

interface MetricsConfig {
  readonly Metrics?: ReadonlyArray<
    "EventCount" | "ErrorCount" | "KafkaMetrics"
  >;
}

const MetricsConfig = Schema.Struct({
  Metrics: Schema.optionalKey(
    Schema.Array(Schema.Literals(["EventCount", "ErrorCount", "KafkaMetrics"]))
      .annotate({
        description:
          "The metrics you want your event source mapping to produce. Include ``EventCount`` to receive event source mapping metrics related to the number of events processed by your event source mapping. For more information about these metrics, see [Event source mapping metrics](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html#event-source-mapping-metrics).",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    "The metrics configuration for your event source. Use this configuration object to define which metrics you want your event source mapping to produce.",
  identifier: "MetricsConfig",
});

interface LoggingConfig {
  readonly SystemLogLevel?: "DEBUG" | "INFO" | "WARN";
}

const LoggingConfig = Schema.Struct({
  SystemLogLevel: Schema.optionalKey(
    Schema.Literals(["DEBUG", "INFO", "WARN"]).annotate({
      description:
        "Set this property to filter the system logs for your function that Lambda sends to CloudWatch. Lambda only sends system logs at the selected level of detail and lower, where ``DEBUG`` is the highest level and ``WARN`` is the lowest.",
    }),
  ),
}).annotate({
  description: "The function's Amazon CloudWatch Logs configuration settings.",
  identifier: "LoggingConfig",
});

interface OnFailure_1 {
  readonly Destination?: string;
}

const OnFailure_1 = Schema.Struct({
  Destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the destination resource.\n To retain records of unsuccessful [asynchronous invocations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-async-destinations), you can configure an Amazon SNS topic, Amazon SQS queue, Amazon S3 bucket, Lambda function, or Amazon EventBridge event bus as the destination.\n  Amazon SNS destinations have a message size limit of 256 KB. If the combined size of the function request and response payload exceeds the limit, Lambda will drop the payload when sending ``OnFailure`` event to the destination. For details on this behavior, refer to [Retaining records of asynchronous invocations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html).\n  To retain records of failed invocations from [Kinesis](https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html), [DynamoDB](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html), [self-managed Kafka](https://docs.aws.amazon.com/lambda/latest/dg/with-kafka.html#services-smaa-onfailure-destination) or [Amazon MSK](https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-onfailure-destination), you can configure an Amazon SNS topic, Amazon SQS queue, or Amazon S3 bucket as the destination.",
    })
      .check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
        }),
      ),
  ),
}).annotate({
  description:
    "A destination for events that failed processing. For more information, see [Adding a destination](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html#invocation-async-destinations).",
  identifier: "OnFailure_1",
});

interface DestinationConfig {
  readonly OnFailure?: OnFailure;
}

const DestinationConfig = Schema.Struct({
  OnFailure: Schema.optionalKey(OnFailure),
}).annotate({
  description:
    "A configuration object that specifies the destination of an event after Lambda processes it. For more information, see [Adding a destination](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html#invocation-async-destinations).",
  identifier: "DestinationConfig",
});

interface FilterCriteria {
  readonly Filters?: ReadonlyArray<Filter>;
}

const FilterCriteria = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
      .annotate({ description: "A list of filters." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description: "An object that contains the filters for an event source.",
  identifier: "FilterCriteria",
});

interface SelfManagedEventSource {
  readonly Endpoints?: Endpoints;
}

const SelfManagedEventSource = Schema.Struct({
  Endpoints: Schema.optionalKey(Endpoints),
}).annotate({
  description: "The self-managed Apache Kafka cluster for your event source.",
  identifier: "SelfManagedEventSource",
});

interface SchemaRegistryConfig {
  readonly SchemaRegistryURI?: string;
  readonly EventRecordFormat?: "JSON" | "SOURCE";
  readonly AccessConfigs?: ReadonlyArray<SchemaRegistryAccessConfig>;
  readonly SchemaValidationConfigs?: ReadonlyArray<SchemaValidationConfig>;
}

const SchemaRegistryConfig = Schema.Struct({
  SchemaRegistryURI: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URI for your schema registry. The correct URI format depends on the type of schema registry you're using.\n  +  For GLU schema registries, use the ARN of the registry.\n  +  For Confluent schema registries, use the URL of the registry.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("[a-zA-Z0-9-/*:_+=.@-]*", "u"),
        ).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9-/*:_+=.@-]*",
        }),
      ),
  ),
  EventRecordFormat: Schema.optionalKey(
    Schema.Literals(["JSON", "SOURCE"]).annotate({
      description:
        "The record format that Lambda delivers to your function after schema validation.\n  +  Choose ``JSON`` to have Lambda deliver the record to your function as a standard JSON object.\n  +  Choose ``SOURCE`` to have Lambda deliver the record to your function in its original source format. Lambda removes all schema metadata, such as the schema ID, before sending the record to your function.",
    }),
  ),
  AccessConfigs: Schema.optionalKey(
    Schema.Array(SchemaRegistryAccessConfig)
      .annotate({
        description:
          "An array of access configuration objects that tell Lambda how to authenticate with your schema registry.",
      })
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  SchemaValidationConfigs: Schema.optionalKey(
    Schema.Array(SchemaValidationConfig)
      .annotate({
        description:
          "An array of schema validation configuration objects, which tell Lambda the message attributes you want to validate and filter using your schema registry.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description: "Specific configuration settings for a Kafka schema registry.",
  identifier: "SchemaRegistryConfig",
});

interface ScalingConfig {
  readonly MaximumConcurrency?: MaximumConcurrency;
}

const ScalingConfig = Schema.Struct({
  MaximumConcurrency: Schema.optionalKey(MaximumConcurrency),
}).annotate({
  description:
    "(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.",
  identifier: "ScalingConfig",
});

interface DestinationConfig_1 {
  readonly OnFailure?: OnFailure_1;
}

const DestinationConfig_1 = Schema.Struct({
  OnFailure: Schema.optionalKey(OnFailure_1),
}).annotate({
  description:
    "A configuration object that specifies the destination of an event after Lambda processes it. For more information, see [Adding a destination](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html#invocation-async-destinations).",
  identifier: "DestinationConfig_1",
});

interface AmazonManagedKafkaEventSourceConfig {
  readonly ConsumerGroupId?: ConsumerGroupId;
  readonly SchemaRegistryConfig?: SchemaRegistryConfig;
}

const AmazonManagedKafkaEventSourceConfig = Schema.Struct({
  ConsumerGroupId: Schema.optionalKey(ConsumerGroupId),
  SchemaRegistryConfig: Schema.optionalKey(SchemaRegistryConfig),
}).annotate({
  description:
    "Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.",
  identifier: "AmazonManagedKafkaEventSourceConfig",
});

interface SelfManagedKafkaEventSourceConfig {
  readonly ConsumerGroupId?: ConsumerGroupId;
  readonly SchemaRegistryConfig?: SchemaRegistryConfig;
}

const SelfManagedKafkaEventSourceConfig = Schema.Struct({
  ConsumerGroupId: Schema.optionalKey(ConsumerGroupId),
  SchemaRegistryConfig: Schema.optionalKey(SchemaRegistryConfig),
}).annotate({
  description:
    "Specific configuration settings for a self-managed Apache Kafka event source.",
  identifier: "SelfManagedKafkaEventSourceConfig",
});

export interface AWSEventSourceMappingProps {
  readonly BatchSize?: number;
  readonly BisectBatchOnFunctionError?: boolean;
  readonly DestinationConfig?: DestinationConfig;
  readonly Enabled?: boolean;
  readonly EventSourceArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "table";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesis";
        readonly resource: "stream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "globaltable";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "msk";
        readonly resource: "cluster";
      }>
    | string;
  readonly FilterCriteria?: FilterCriteria;
  readonly KmsKeyArn?: string;
  readonly FunctionName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | string;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition?: string;
  readonly StartingPositionTimestamp?: number;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Topics?: ReadonlyArray<string>;
  readonly Queues?: ReadonlyArray<string>;
  readonly SourceAccessConfigurations?: ReadonlyArray<SourceAccessConfiguration>;
  readonly TumblingWindowInSeconds?: number;
  readonly FunctionResponseTypes?: ReadonlyArray<"ReportBatchItemFailures">;
  readonly SelfManagedEventSource?: SelfManagedEventSource;
  readonly AmazonManagedKafkaEventSourceConfig?: AmazonManagedKafkaEventSourceConfig;
  readonly SelfManagedKafkaEventSourceConfig?: SelfManagedKafkaEventSourceConfig;
  readonly ScalingConfig?: ScalingConfig;
  readonly DocumentDBEventSourceConfig?: DocumentDBEventSourceConfig;
  readonly ProvisionedPollerConfig?: ProvisionedPollerConfig;
  readonly MetricsConfig?: MetricsConfig;
  readonly LoggingConfig?: LoggingConfig;
}

export const AWSEventSourceMappingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "eventsourcemapping",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["EventSourceArn"],
        ["StartingPosition"],
        ["StartingPositionTimestamp"],
        ["SelfManagedEventSource"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEventSourceMappingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BatchSize: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).\n  +  *Amazon Kinesis* – Default 100. Max 10,000.\n  +  *Amazon DynamoDB Streams* – Default 100. Max 10,000.\n  +  *Amazon Simple Queue Service* – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.\n  +  *Amazon Managed Streaming for Apache Kafka* – Default 100. Max 10,000.\n  +  *Self-managed Apache Kafka* – Default 100. Max 10,000.\n  +  *Amazon MQ (ActiveMQ and RabbitMQ)* – Default 100. Max 10,000.\n  +  *DocumentDB* – Default 100. Max 10,000.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
    ),
    BisectBatchOnFunctionError: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry. The default value is false.\n  When using ``BisectBatchOnFunctionError``, check the ``BatchSize`` parameter in the ``OnFailure`` destination message's metadata. The ``BatchSize`` could be greater than 1 since LAM consolidates failed messages metadata when writing to the ``OnFailure`` destination.",
      }),
    ),
    DestinationConfig: Schema.optionalKey(DestinationConfig),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true, the event source mapping is active. When false, Lambda pauses polling and invocation.\n Default: True",
      }),
    ),
    EventSourceArn: Schema.optionalKey(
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("dynamodb"),
              resource: Schema.Literal("globaltable"),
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
              service: Schema.Literal("msk"),
              resource: Schema.Literal("cluster"),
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
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the event source.\n  +  *Amazon Kinesis* – The ARN of the data stream or a stream consumer.\n  +  *Amazon DynamoDB Streams* – The ARN of the stream.\n  +  *Amazon Simple Queue Service* – The ARN of the queue.\n  +  *Amazon Managed Streaming for Apache Kafka* – The ARN of the cluster or the ARN of the VPC connection (for [cross-account event source mappings](https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#msk-multi-vpc)).\n  +  *Amazon MQ* – The ARN of the broker.\n  +  *Amazon DocumentDB* – The ARN of the DocumentDB change stream.",
        })
          .check(
            Schema.isMinCodePoints(12).annotate({
              expected: "a string with at least 12 code points",
            }),
          )
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
            }),
          ),
      ]),
    ),
    FilterCriteria: Schema.optionalKey(FilterCriteria),
    KmsKeyArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the KMSlong (KMS) customer managed key that Lambda uses to encrypt your function's [filter criteria](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-basics).",
      })
        .check(
          Schema.isMinCodePoints(12).annotate({
            expected: "a string with at least 12 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp (arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()",
          }),
        ),
    ),
    FunctionName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("version"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionArn"],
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
      ]),
      Schema.String.annotate({
        description:
          "The name or ARN of the Lambda function.\n  **Name formats**\n +  *Function name* – ``MyFunction``.\n  +  *Function ARN* – ``arn:aws:lambda:us-west-2:123456789012:function:MyFunction``.\n  +  *Version or Alias ARN* – ``arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD``.\n  +  *Partial ARN* – ``123456789012:function:MyFunction``.\n  \n The length constraint applies only to the full ARN. If you specify only the function name, it's limited to 64 characters in length.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(140).annotate({
            expected: "a string with at most 140 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp (arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?",
          }),
        ),
    ]),
    MaximumBatchingWindowInSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function.\n *Default (, , event sources)*: 0\n *Default (, Kafka, , event sources)*: 500 ms\n *Related setting:* For SQS event sources, when you set ``BatchSize`` to a value greater than 10, you must set ``MaximumBatchingWindowInSeconds`` to at least 1.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
    ),
    MaximumRecordAgeInSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is -1, which sets the maximum age to infinite. When the value is set to infinite, Lambda never discards old records.\n  The minimum valid value for maximum record age is 60s. Although values less than 60 and greater than -1 fall within the parameter's absolute range, they are not allowed",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
    ),
    MaximumRetryAttempts: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is -1, which sets the maximum number of retries to infinite. When MaximumRetryAttempts is infinite, Lambda retries failed records until the record expires in the event source.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
    ),
    ParallelizationFactor: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "(Kinesis and DynamoDB Streams only) The number of batches to process concurrently from each shard. The default value is 1.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
    ),
    StartingPosition: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB.\n  +  *LATEST* - Read only new records.\n  +  *TRIM_HORIZON* - Process all available records.\n  +  *AT_TIMESTAMP* - Specify a time from which to start reading records.",
      })
        .check(
          Schema.isMinCodePoints(6).annotate({
            expected: "a string with at least 6 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("(LATEST|TRIM_HORIZON|AT_TIMESTAMP)+", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp (LATEST|TRIM_HORIZON|AT_TIMESTAMP)+",
          }),
        ),
    ),
    StartingPositionTimestamp: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "With ``StartingPosition`` set to ``AT_TIMESTAMP``, the time from which to start reading, in Unix time seconds. ``StartingPositionTimestamp`` cannot be in the future.",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description:
            "A list of tags to add to the event source mapping.\n  You must have the ``lambda:TagResource``, ``lambda:UntagResource``, and ``lambda:ListTags`` permissions for your [principal](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html) to manage the CFN stack. If you don't have these permissions, there might be unexpected behavior with stack-level tags propagating to the resource during resource creation and update.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    Topics: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(249).annotate({
              expected: "a string with at most 249 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[^.]([a-zA-Z0-9\\-_.]+)",
            }),
          ),
      )
        .annotate({ description: "The name of the Kafka topic." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        )
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    Queues: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(1000).annotate({
              expected: "a string with at most 1000 code points",
            }),
          )
          .check(
            Schema.isPattern(new globalThis.RegExp("[\\s\\S]*", "u")).annotate({
              expected: "a string matching the RegExp [\\s\\S]*",
            }),
          ),
      )
        .annotate({
          description:
            "(Amazon MQ) The name of the Amazon MQ broker destination queue to consume.",
        })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        )
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    SourceAccessConfigurations: Schema.optionalKey(
      Schema.Array(SourceAccessConfiguration)
        .annotate({
          description:
            "An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.",
        })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(22).annotate({
            expected: "a value with a length of at most 22",
          }),
        )
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    TumblingWindowInSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
    ),
    FunctionResponseTypes: Schema.optionalKey(
      Schema.Array(Schema.Literal("ReportBatchItemFailures"))
        .annotate({
          description:
            "(Kinesis, DynamoDB Streams, and SQS) A list of current response type enums applied to the event source mapping.\n Valid Values: ``ReportBatchItemFailures``",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    SelfManagedEventSource: Schema.optionalKey(SelfManagedEventSource),
    AmazonManagedKafkaEventSourceConfig: Schema.optionalKey(
      AmazonManagedKafkaEventSourceConfig,
    ),
    SelfManagedKafkaEventSourceConfig: Schema.optionalKey(
      SelfManagedKafkaEventSourceConfig,
    ),
    ScalingConfig: Schema.optionalKey(ScalingConfig),
    DocumentDBEventSourceConfig: Schema.optionalKey(
      DocumentDBEventSourceConfig,
    ),
    ProvisionedPollerConfig: Schema.optionalKey(ProvisionedPollerConfig),
    MetricsConfig: Schema.optionalKey(MetricsConfig),
    LoggingConfig: Schema.optionalKey(LoggingConfig),
  }),
  AWSEventSourceMappingResourceSchema,
);

export interface AWSEventSourceMappingOutputs {
  readonly Id?: string;
  readonly EventSourceMappingArn?: string;
}

export const AWSEventSourceMappingOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "" })
      .check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp [a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}",
        }),
      ),
  ),
  EventSourceMappingArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" })
      .check(
        Schema.isMinCodePoints(85).annotate({
          expected: "a string with at least 85 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(120).annotate({
          expected: "a string with at most 120 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}",
        }),
      ),
  ),
});

export interface AWSEventSourceMappingRequest {
  readonly BatchSize?: number;
  readonly BisectBatchOnFunctionError?: boolean;
  readonly DestinationConfig?: DestinationConfig_1;
  readonly Enabled?: boolean;
  readonly EventSourceArn?: string;
  readonly FilterCriteria?: FilterCriteria;
  readonly KmsKeyArn?: string;
  readonly FunctionName: string;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition?: string;
  readonly StartingPositionTimestamp?: number;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Topics?: ReadonlyArray<string>;
  readonly Queues?: ReadonlyArray<string>;
  readonly SourceAccessConfigurations?: ReadonlyArray<SourceAccessConfiguration>;
  readonly TumblingWindowInSeconds?: number;
  readonly FunctionResponseTypes?: ReadonlyArray<"ReportBatchItemFailures">;
  readonly SelfManagedEventSource?: SelfManagedEventSource;
  readonly AmazonManagedKafkaEventSourceConfig?: AmazonManagedKafkaEventSourceConfig;
  readonly SelfManagedKafkaEventSourceConfig?: SelfManagedKafkaEventSourceConfig;
  readonly ScalingConfig?: ScalingConfig;
  readonly DocumentDBEventSourceConfig?: DocumentDBEventSourceConfig;
  readonly ProvisionedPollerConfig?: ProvisionedPollerConfig;
  readonly MetricsConfig?: MetricsConfig;
  readonly LoggingConfig?: LoggingConfig;
}

export const AWSEventSourceMappingRequestSchema = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).\n  +  *Amazon Kinesis* – Default 100. Max 10,000.\n  +  *Amazon DynamoDB Streams* – Default 100. Max 10,000.\n  +  *Amazon Simple Queue Service* – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.\n  +  *Amazon Managed Streaming for Apache Kafka* – Default 100. Max 10,000.\n  +  *Self-managed Apache Kafka* – Default 100. Max 10,000.\n  +  *Amazon MQ (ActiveMQ and RabbitMQ)* – Default 100. Max 10,000.\n  +  *DocumentDB* – Default 100. Max 10,000.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  BisectBatchOnFunctionError: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry. The default value is false.\n  When using ``BisectBatchOnFunctionError``, check the ``BatchSize`` parameter in the ``OnFailure`` destination message's metadata. The ``BatchSize`` could be greater than 1 since LAM consolidates failed messages metadata when writing to the ``OnFailure`` destination.",
    }),
  ),
  DestinationConfig: Schema.optionalKey(DestinationConfig_1),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true, the event source mapping is active. When false, Lambda pauses polling and invocation.\n Default: True",
    }),
  ),
  EventSourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the event source.\n  +  *Amazon Kinesis* – The ARN of the data stream or a stream consumer.\n  +  *Amazon DynamoDB Streams* – The ARN of the stream.\n  +  *Amazon Simple Queue Service* – The ARN of the queue.\n  +  *Amazon Managed Streaming for Apache Kafka* – The ARN of the cluster or the ARN of the VPC connection (for [cross-account event source mappings](https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#msk-multi-vpc)).\n  +  *Amazon MQ* – The ARN of the broker.\n  +  *Amazon DocumentDB* – The ARN of the DocumentDB change stream.",
    })
      .check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
        }),
      ),
  ),
  FilterCriteria: Schema.optionalKey(FilterCriteria),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMSlong (KMS) customer managed key that Lambda uses to encrypt your function's [filter criteria](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-basics).",
    })
      .check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp (arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()",
        }),
      ),
  ),
  FunctionName: Schema.String.annotate({
    description:
      "The name or ARN of the Lambda function.\n  **Name formats**\n +  *Function name* – ``MyFunction``.\n  +  *Function ARN* – ``arn:aws:lambda:us-west-2:123456789012:function:MyFunction``.\n  +  *Version or Alias ARN* – ``arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD``.\n  +  *Partial ARN* – ``123456789012:function:MyFunction``.\n  \n The length constraint applies only to the full ARN. If you specify only the function name, it's limited to 64 characters in length.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp (arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?",
      }),
    ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function.\n *Default (, , event sources)*: 0\n *Default (, Kafka, , event sources)*: 500 ms\n *Related setting:* For SQS event sources, when you set ``BatchSize`` to a value greater than 10, you must set ``MaximumBatchingWindowInSeconds`` to at least 1.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is -1, which sets the maximum age to infinite. When the value is set to infinite, Lambda never discards old records.\n  The minimum valid value for maximum record age is 60s. Although values less than 60 and greater than -1 fall within the parameter's absolute range, they are not allowed",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is -1, which sets the maximum number of retries to infinite. When MaximumRetryAttempts is infinite, Lambda retries failed records until the record expires in the event source.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "(Kinesis and DynamoDB Streams only) The number of batches to process concurrently from each shard. The default value is 1.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
  ),
  StartingPosition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB.\n  +  *LATEST* - Read only new records.\n  +  *TRIM_HORIZON* - Process all available records.\n  +  *AT_TIMESTAMP* - Specify a time from which to start reading records.",
    })
      .check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("(LATEST|TRIM_HORIZON|AT_TIMESTAMP)+", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp (LATEST|TRIM_HORIZON|AT_TIMESTAMP)+",
        }),
      ),
  ),
  StartingPositionTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "With ``StartingPosition`` set to ``AT_TIMESTAMP``, the time from which to start reading, in Unix time seconds. ``StartingPositionTimestamp`` cannot be in the future.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of tags to add to the event source mapping.\n  You must have the ``lambda:TagResource``, ``lambda:UntagResource``, and ``lambda:ListTags`` permissions for your [principal](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html) to manage the CFN stack. If you don't have these permissions, there might be unexpected behavior with stack-level tags propagating to the resource during resource creation and update.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  Topics: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(249).annotate({
            expected: "a string with at most 249 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[^.]([a-zA-Z0-9\\-_.]+)",
          }),
        ),
    )
      .annotate({ description: "The name of the Kafka topic." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  Queues: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("[\\s\\S]*", "u")).annotate({
            expected: "a string matching the RegExp [\\s\\S]*",
          }),
        ),
    )
      .annotate({
        description:
          "(Amazon MQ) The name of the Amazon MQ broker destination queue to consume.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  SourceAccessConfigurations: Schema.optionalKey(
    Schema.Array(SourceAccessConfiguration)
      .annotate({
        description:
          "An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(22).annotate({
          expected: "a value with a length of at most 22",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  TumblingWindowInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
  ),
  FunctionResponseTypes: Schema.optionalKey(
    Schema.Array(Schema.Literal("ReportBatchItemFailures"))
      .annotate({
        description:
          "(Kinesis, DynamoDB Streams, and SQS) A list of current response type enums applied to the event source mapping.\n Valid Values: ``ReportBatchItemFailures``",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  SelfManagedEventSource: Schema.optionalKey(SelfManagedEventSource),
  AmazonManagedKafkaEventSourceConfig: Schema.optionalKey(
    AmazonManagedKafkaEventSourceConfig,
  ),
  SelfManagedKafkaEventSourceConfig: Schema.optionalKey(
    SelfManagedKafkaEventSourceConfig,
  ),
  ScalingConfig: Schema.optionalKey(ScalingConfig),
  DocumentDBEventSourceConfig: Schema.optionalKey(DocumentDBEventSourceConfig),
  ProvisionedPollerConfig: Schema.optionalKey(ProvisionedPollerConfig),
  MetricsConfig: Schema.optionalKey(MetricsConfig),
  LoggingConfig: Schema.optionalKey(LoggingConfig),
});

/**
 * The AWSEventSourceMappingRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSEventSourceMappingRelationshipIssues = [
  {
    propertyPath: ["FunctionName"],
    sourceType: "AWS::Lambda::Function",
    sourceProperties: [["FunctionName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSEventSourceMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("eventsourcemapping"),
});

/**
 * The AWSEventSourceMappingResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSEventSourceMappingResource<
  Props = AWSEventSourceMappingProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "eventsourcemapping";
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
        service: "lambda",
        resource: "eventsourcemapping",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSEventSourceMappingOutputs>["Id"] {
    const value: Required<AWSEventSourceMappingOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSEventSourceMappingOutputsSchema.fields.Id),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get EventSourceMappingArn(): Required<AWSEventSourceMappingOutputs>["EventSourceMappingArn"] {
    const value: Required<AWSEventSourceMappingOutputs>["EventSourceMappingArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "EventSourceMappingArn",
        Schema.requiredKey(
          AWSEventSourceMappingOutputsSchema.fields.EventSourceMappingArn,
        ),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSEventSourceMappingDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventSourceMappingResource<Props> {
  const resource: AWSEventSourceMappingResource<Props> =
    new AWSEventSourceMappingResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSEventSourceMapping resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSEventSourceMapping = Effect.fn("AWSEventSourceMapping")(
  function* (input: { logicalId: string; props: AWSEventSourceMappingProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSEventSourceMappingPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSEventSourceMappingResourceTypeSchema, {
      propsSchema: AWSEventSourceMappingPropsSchema,
      requestSchema: AWSEventSourceMappingRequestSchema,
      outputsSchema: AWSEventSourceMappingOutputsSchema,
      props,
    });

    const resource: AWSEventSourceMappingResource =
      createAWSEventSourceMappingDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
