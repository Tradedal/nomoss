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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:arn:.*:kms:.*:.*:(?:key\\/.*|alias\\/.*)|alias\\/.*|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^.{1,2048}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[^-\\s<>&]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(?=^\\$)(?=^\\S+$).*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/!-_.*'()]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^([01][0-9]|2[0-3]):[0-5][0-9]$", "u"),
);

const Arn = Schema.String.annotate({
  description: "The Amazon Resource Name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^arn:.*$",
    identifier: "Arn",
  }),
);

const S3ContentLocation = Schema.Struct({
  BucketARN: Arn,
  FileKey: Schema.String.annotate({
    description: "The file key for the object containing the application code.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version of the object containing the application code.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({
  description: "The location of an application or a custom artifact.",
  identifier: "S3ContentLocation",
});

const CodeContent = Schema.Struct({
  ZipFileContent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The zip-format code for a Flink-based Kinesis Data Analytics application.",
    }),
  ),
  S3ContentLocation: Schema.optionalKey(S3ContentLocation),
  TextContent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text-format code for a Flink-based Kinesis Data Analytics application.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(102400)),
  ),
}).annotate({
  description:
    "Specifies either the application code, or the location of the application code, for a Flink-based Kinesis Data Analytics application.",
  identifier: "CodeContent",
});

const ApplicationCodeConfiguration = Schema.Struct({
  CodeContent: CodeContent,
  CodeContentType: Schema.Literals(["PLAINTEXT", "ZIPFILE"]).annotate({
    description: "Specifies whether the code content is in text or zip format.",
  }),
}).annotate({
  description: "Describes code configuration for an application.",
  identifier: "ApplicationCodeConfiguration",
});

const ApplicationEncryptionConfiguration = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "KMS KeyId. Can be either key uuid or full key arn or key alias arn or short key alias",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  KeyType: Schema.Literals(["AWS_OWNED_KEY", "CUSTOMER_MANAGED_KEY"]).annotate({
    description:
      "Specifies whether application data is encrypted using service key: AWS_OWNED_KEY or customer key: CUSTOMER_MANAGED_KEY",
  }),
}).annotate({
  description:
    "Describes whether customer managed key is enabled and key details for customer data encryption",
  identifier: "ApplicationEncryptionConfiguration",
});

const ApplicationSnapshotConfiguration = Schema.Struct({
  SnapshotsEnabled: Schema.Boolean.annotate({
    description:
      "Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.",
  }),
}).annotate({
  description:
    "Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.",
  identifier: "ApplicationSnapshotConfiguration",
});

const ApplicationSystemRollbackConfiguration = Schema.Struct({
  RollbackEnabled: Schema.Boolean.annotate({
    description:
      "Describes whether system initiated rollbacks are enabled for a Flink-based Kinesis Data Analytics application.",
  }),
}).annotate({
  description:
    "Describes whether system initiated rollbacks are enabled for a Flink-based Kinesis Data Analytics application.",
  identifier: "ApplicationSystemRollbackConfiguration",
});

const PropertyGroup = Schema.Struct({
  PropertyGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Describes the key of an application execution property key-value pair.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
  PropertyMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
        ),
        ResourceOutputSchema(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
        ).annotate({ expected: "ResourceOutput" }),
      ]),
    )
      .annotate({
        description:
          "Describes the value of an application execution property key-value pair.",
      })
      .check(Schema.isMaxProperties(50)),
  ),
}).annotate({
  description: "Property key-value pairs passed into an application.",
  identifier: "PropertyGroup",
});

const EnvironmentProperties = Schema.Struct({
  PropertyGroups: Schema.optionalKey(
    Schema.Array(PropertyGroup)
      .annotate({ description: "Describes the execution property groups." })
      .check(Schema.isMaxLength(50)),
  ),
}).annotate({
  description:
    "Describes execution properties for a Flink-based Kinesis Data Analytics application.",
  identifier: "EnvironmentProperties",
});

const CheckpointConfiguration = Schema.Struct({
  ConfigurationType: Schema.Literals(["DEFAULT", "CUSTOM"]).annotate({
    description:
      "Describes whether the application uses Kinesis Data Analytics' default checkpointing behavior. You must set this property to `CUSTOM` in order to set the `CheckpointingEnabled`, `CheckpointInterval`, or `MinPauseBetweenCheckpoints` parameters.",
  }),
  CheckpointingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.",
    }),
  ),
  CheckpointInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Describes the interval in milliseconds between checkpoint operations.",
      format: "int64",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9223372036854776000),
    ),
  ),
  MinPauseBetweenCheckpoints: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. If a checkpoint operation takes longer than the CheckpointInterval, the application otherwise performs continual checkpoint operations. For more information, see Tuning Checkpointing in the Apache Flink Documentation.",
      format: "int64",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9223372036854776000),
    ),
  ),
}).annotate({
  description:
    "Describes an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see Checkpoints for Fault Tolerance in the Apache Flink Documentation.",
  identifier: "CheckpointConfiguration",
});

const MonitoringConfiguration = Schema.Struct({
  ConfigurationType: Schema.Literals(["DEFAULT", "CUSTOM"]).annotate({
    description:
      "Describes whether to use the default CloudWatch logging configuration for an application. You must set this property to CUSTOM in order to set the LogLevel or MetricsLevel parameters.",
  }),
  MetricsLevel: Schema.optionalKey(
    Schema.Literals([
      "APPLICATION",
      "OPERATOR",
      "PARALLELISM",
      "TASK",
    ]).annotate({
      description:
        "Describes the granularity of the CloudWatch Logs for an application. The Parallelism level is not recommended for applications with a Parallelism over 64 due to excessive costs.",
    }),
  ),
  LogLevel: Schema.optionalKey(
    Schema.Literals(["DEBUG", "INFO", "WARN", "ERROR"]).annotate({
      description:
        "Describes the verbosity of the CloudWatch Logs for an application.",
    }),
  ),
}).annotate({
  description:
    "Describes configuration parameters for Amazon CloudWatch logging for a Java-based Kinesis Data Analytics application. For more information about CloudWatch logging, see Monitoring.",
  identifier: "MonitoringConfiguration",
});

const ParallelismConfiguration = Schema.Struct({
  ConfigurationType: Schema.Literals(["CUSTOM", "DEFAULT"]).annotate({
    description:
      "Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. You must set this property to `CUSTOM` in order to change your application's `AutoScalingEnabled`, `Parallelism`, or `ParallelismPerKPU` properties.",
  }),
  ParallelismPerKPU: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Describes the number of parallel tasks that a Java-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application. For more information about KPUs, see Amazon Kinesis Data Analytics Pricing.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Parallelism: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Describes the initial number of parallel tasks that a Java-based Kinesis Data Analytics application can perform. The Kinesis Data Analytics service can increase this number automatically if ParallelismConfiguration:AutoScalingEnabled is set to true.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  AutoScalingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.",
    }),
  ),
}).annotate({
  description:
    "Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously. For more information about parallelism, see Parallel Execution in the Apache Flink Documentation",
  identifier: "ParallelismConfiguration",
});

const FlinkApplicationConfiguration = Schema.Struct({
  CheckpointConfiguration: Schema.optionalKey(CheckpointConfiguration),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
  ParallelismConfiguration: Schema.optionalKey(ParallelismConfiguration),
}).annotate({
  description:
    "Describes configuration parameters for a Flink-based Kinesis Data Analytics application or a Studio notebook.",
  identifier: "FlinkApplicationConfiguration",
});

const RecordColumn = Schema.Struct({
  Mapping: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A reference to the data element in the streaming input or the reference data source.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(65535)),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the column that is created in the in-application input stream or reference table.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_5,
  ),
  SqlType: Schema.String.annotate({
    description:
      "The type of column created in the in-application input stream or reference table.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
}).annotate({
  description:
    "For a SQL-based Kinesis Data Analytics application, describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.\nAlso used to describe the format of the reference data source.",
  identifier: "RecordColumn",
});

const CSVMappingParameters = Schema.Struct({
  RecordColumnDelimiter: Schema.String.annotate({
    description:
      'The column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  RecordRowDelimiter: Schema.String.annotate({
    description:
      "The row delimiter. For example, in a CSV format, '\\n' is the typical row delimiter.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
}).annotate({
  description:
    'For a SQL-based Kinesis Data Analytics application, provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the \'\\n\' as the row delimiter and a comma (",") as the column delimiter:\n`"name1", "address1"`\n`"name2", "address2"`',
  identifier: "CSVMappingParameters",
});

const JSONMappingParameters = Schema.Struct({
  RecordRowPath: Schema.String.annotate({
    description: "The path to the top-level parent that contains the records.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(65535),
    resourcePattern_6,
  ),
}).annotate({
  description:
    "For a SQL-based Kinesis Data Analytics application, provides additional mapping information when JSON is the record format on the streaming source.",
  identifier: "JSONMappingParameters",
});

const MappingParameters = Schema.Struct({
  CSVMappingParameters: Schema.optionalKey(CSVMappingParameters),
  JSONMappingParameters: Schema.optionalKey(JSONMappingParameters),
}).annotate({
  description:
    "When you configure a SQL-based Kinesis Data Analytics application's input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.",
  identifier: "MappingParameters",
});

const RecordFormat = Schema.Struct({
  RecordFormatType: Schema.Literals(["CSV", "JSON"]).annotate({
    description: "The type of record format.",
  }),
  MappingParameters: Schema.optionalKey(MappingParameters),
}).annotate({
  description:
    "For a SQL-based Kinesis Data Analytics application, describes the record format and relevant mapping information that should be applied to schematize the records on the stream.",
  identifier: "RecordFormat",
});

const InputSchema = Schema.Struct({
  RecordEncoding: Schema.optionalKey(
    Schema.Literal("UTF-8").annotate({
      description:
        "Specifies the encoding of the records in the streaming source. For example, UTF-8.",
    }),
  ),
  RecordColumns: Schema.Array(RecordColumn)
    .annotate({ description: "A list of `RecordColumn` objects." })
    .check(Schema.isMaxLength(1000)),
  RecordFormat: RecordFormat,
}).annotate({
  description:
    "For a SQL-based Kinesis Data Analytics application, describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.",
  identifier: "InputSchema",
});

const KinesisStreamsInput = Schema.Struct({ ResourceARN: Arn }).annotate({
  description:
    "Identifies a Kinesis data stream as the streaming source. You provide the stream's Amazon Resource Name (ARN).",
  identifier: "KinesisStreamsInput",
});

const KinesisFirehoseInput = Schema.Struct({ ResourceARN: Arn }).annotate({
  description:
    "For a SQL-based Kinesis Data Analytics application, identifies a Kinesis Data Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN).",
  identifier: "KinesisFirehoseInput",
});

const InputLambdaProcessor = Schema.Struct({ ResourceARN: Arn }).annotate({
  description:
    "An object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream in a SQL-based Kinesis Data Analytics application.",
  identifier: "InputLambdaProcessor",
});

const InputProcessingConfiguration = Schema.Struct({
  InputLambdaProcessor: Schema.optionalKey(InputLambdaProcessor),
}).annotate({
  description:
    "For an SQL-based Amazon Kinesis Data Analytics application, describes a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is Amazon Lambda.",
  identifier: "InputProcessingConfiguration",
});

const InputParallelism = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of in-application streams to create.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ),
  ),
}).annotate({
  description:
    "For a SQL-based Kinesis Data Analytics application, describes the number of in-application streams to create for a given streaming source.",
  identifier: "InputParallelism",
});

const Input = Schema.Struct({
  NamePrefix: Schema.String.annotate({
    description:
      'The name prefix to use when creating an in-application stream. Suppose that you specify a prefix `"MyInApplicationStream"`. Kinesis Data Analytics then creates one or more (as per the InputParallelism count you specified) in-application streams with the names `"MyInApplicationStream_001"`, `"MyInApplicationStream_002"`, and so on.',
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32),
    resourcePattern_5,
  ),
  InputSchema: InputSchema,
  KinesisStreamsInput: Schema.optionalKey(KinesisStreamsInput),
  KinesisFirehoseInput: Schema.optionalKey(KinesisFirehoseInput),
  InputProcessingConfiguration: Schema.optionalKey(
    InputProcessingConfiguration,
  ),
  InputParallelism: Schema.optionalKey(InputParallelism),
}).annotate({
  description:
    "When you configure the application input for a SQL-based Kinesis Data Analytics application, you specify the streaming source, the in-application stream name that is created, and the mapping between the two.",
  identifier: "Input",
});

const SqlApplicationConfiguration = Schema.Struct({
  Inputs: Schema.optionalKey(
    Schema.Array(Input)
      .annotate({
        description:
          "The array of Input objects describing the input streams used by the application.",
      })
      .check(Schema.isMaxLength(1)),
  ),
}).annotate({
  description:
    "Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.",
  identifier: "SqlApplicationConfiguration",
});

const GlueDataCatalogConfiguration = Schema.Struct({
  DatabaseARN: Schema.optionalKey(Arn),
}).annotate({
  description:
    "The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.",
  identifier: "GlueDataCatalogConfiguration",
});

const CatalogConfiguration = Schema.Struct({
  GlueDataCatalogConfiguration: Schema.optionalKey(
    GlueDataCatalogConfiguration,
  ),
}).annotate({
  description:
    "The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.",
  identifier: "CatalogConfiguration",
});

const ZeppelinMonitoringConfiguration = Schema.Struct({
  LogLevel: Schema.optionalKey(
    Schema.Literals(["DEBUG", "INFO", "WARN", "ERROR"]).annotate({
      description:
        "The verbosity of the CloudWatch Logs for an application. You can set it to `INFO`, `WARN`, `ERROR`, or `DEBUG`.",
    }),
  ),
}).annotate({
  description:
    "Describes configuration parameters for Amazon CloudWatch logging for a Kinesis Data Analytics Studio notebook. For more information about CloudWatch logging, see Monitoring.",
  identifier: "ZeppelinMonitoringConfiguration",
});

const S3ContentBaseLocation = Schema.Struct({
  BucketARN: Arn,
  BasePath: Schema.optionalKey(
    Schema.String.annotate({
      description: "The base path for the S3 bucket.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_7,
    ),
  ),
}).annotate({
  description: "The base location of the Amazon Data Analytics application.",
  identifier: "S3ContentBaseLocation",
});

const DeployAsApplicationConfiguration = Schema.Struct({
  S3ContentLocation: S3ContentBaseLocation,
}).annotate({
  description:
    "The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.",
  identifier: "DeployAsApplicationConfiguration",
});

const MavenReference = Schema.Struct({
  ArtifactId: Schema.String.annotate({
    description: "The artifact ID of the Maven reference.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  GroupId: Schema.String.annotate({
    description: "The group ID of the Maven reference.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Version: Schema.String.annotate({
    description: "The version of the Maven reference.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({
  description:
    "The information required to specify a Maven reference. You can use Maven references to specify dependency JAR files.",
  identifier: "MavenReference",
});

const CustomArtifactConfiguration = Schema.Struct({
  ArtifactType: Schema.Literals(["DEPENDENCY_JAR", "UDF"]).annotate({
    description:
      "Set this to either `UDF` or `DEPENDENCY_JAR`. `UDF` stands for user-defined functions. This type of artifact must be in an S3 bucket. A `DEPENDENCY_JAR` can be in either Maven or an S3 bucket.",
  }),
  MavenReference: Schema.optionalKey(MavenReference),
  S3ContentLocation: Schema.optionalKey(S3ContentLocation),
}).annotate({
  description: "The configuration of connectors and user-defined functions.",
  identifier: "CustomArtifactConfiguration",
});

const CustomArtifactsConfiguration = Schema.Array(CustomArtifactConfiguration)
  .annotate({ description: "A list of CustomArtifactConfiguration objects." })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "CustomArtifactsConfiguration",
    }),
  );

const ZeppelinApplicationConfiguration = Schema.Struct({
  CatalogConfiguration: Schema.optionalKey(CatalogConfiguration),
  MonitoringConfiguration: Schema.optionalKey(ZeppelinMonitoringConfiguration),
  DeployAsApplicationConfiguration: Schema.optionalKey(
    DeployAsApplicationConfiguration,
  ),
  CustomArtifactsConfiguration: Schema.optionalKey(
    CustomArtifactsConfiguration,
  ),
}).annotate({
  description: "The configuration of a Kinesis Data Analytics Studio notebook.",
  identifier: "ZeppelinApplicationConfiguration",
});

const VpcConfiguration = Schema.Struct({
  SecurityGroupIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "The array of SecurityGroup IDs used by the VPC configuration.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  SubnetIds: Schema.Array(Schema.String)
    .annotate({
      description: "The array of Subnet IDs used by the VPC configuration.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
}).annotate({
  description: "Describes the parameters of a VPC used by the application.",
  identifier: "VpcConfiguration",
});

const VpcConfigurations = Schema.Array(VpcConfiguration)
  .annotate({
    description:
      "The array of descriptions of VPC configurations available to the application.",
  })
  .check(
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "VpcConfigurations",
    }),
  );

const ApplicationConfiguration = Schema.Struct({
  ApplicationCodeConfiguration: Schema.optionalKey(
    ApplicationCodeConfiguration,
  ),
  ApplicationEncryptionConfiguration: Schema.optionalKey(
    ApplicationEncryptionConfiguration,
  ),
  ApplicationSnapshotConfiguration: Schema.optionalKey(
    ApplicationSnapshotConfiguration,
  ),
  ApplicationSystemRollbackConfiguration: Schema.optionalKey(
    ApplicationSystemRollbackConfiguration,
  ),
  EnvironmentProperties: Schema.optionalKey(EnvironmentProperties),
  FlinkApplicationConfiguration: Schema.optionalKey(
    FlinkApplicationConfiguration,
  ),
  SqlApplicationConfiguration: Schema.optionalKey(SqlApplicationConfiguration),
  ZeppelinApplicationConfiguration: Schema.optionalKey(
    ZeppelinApplicationConfiguration,
  ),
  VpcConfigurations: Schema.optionalKey(VpcConfigurations),
}).annotate({
  description:
    "Specifies the creation parameters for a Kinesis Data Analytics application.",
  identifier: "ApplicationConfiguration",
});

const ResourceInputAlternatives = Schema.Literals([
  "INTERACTIVE",
  "STREAMING",
]).annotate({
  description:
    "To create a Kinesis Data Analytics Studio notebook, you must set the mode to `INTERACTIVE`. However, for a Kinesis Data Analytics for Apache Flink application, the mode is optional.",
});

const ApplicationRestoreConfiguration = Schema.Struct({
  ApplicationRestoreType: Schema.Literals([
    "SKIP_RESTORE_FROM_SNAPSHOT",
    "RESTORE_FROM_LATEST_SNAPSHOT",
    "RESTORE_FROM_CUSTOM_SNAPSHOT",
  ]).annotate({
    description: "Specifies how the application should be restored.",
  }),
  SnapshotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of an existing snapshot of application state to use to restart an application. The application uses this value if RESTORE_FROM_CUSTOM_SNAPSHOT is specified for the ApplicationRestoreType.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
}).annotate({
  description: "Describes the restore behavior of a restarting application.",
  identifier: "ApplicationRestoreConfiguration",
});

const FlinkRunConfiguration = Schema.Struct({
  AllowNonRestoredState: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When restoring from a snapshot, specifies whether the runtime is allowed to skip a state that cannot be mapped to the new program. Defaults to false. If you update your application without specifying this parameter, AllowNonRestoredState will be set to false, even if it was previously set to true.",
    }),
  ),
}).annotate({
  description:
    "Describes the starting parameters for a Flink-based Kinesis Data Analytics application.",
  identifier: "FlinkRunConfiguration",
});

const RunConfiguration = Schema.Struct({
  ApplicationRestoreConfiguration: Schema.optionalKey(
    ApplicationRestoreConfiguration,
  ),
  FlinkRunConfiguration: Schema.optionalKey(FlinkRunConfiguration),
}).annotate({
  description:
    "Identifies the run configuration (start parameters) of a Kinesis Data Analytics application. This section is evaluated only on stack updates for applications in running RUNNING state and has no effect during manual application start.",
  identifier: "RunConfiguration",
});

const ApplicationMaintenanceConfiguration = Schema.Struct({
  ApplicationMaintenanceWindowStartTime: Schema.String.annotate({
    description: "The start time for the maintenance window.",
  }).check(resourcePattern_8),
}).annotate({
  description: "Describes the maintenance configuration for the application.",
  identifier: "ApplicationMaintenanceConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that's 0 to 256 characters in length.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair that identifies an application.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(50));

const PropertyGroup_1 = Schema.Struct({
  PropertyGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Describes the key of an application execution property key-value pair.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
  PropertyMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    )
      .annotate({
        description:
          "Describes the value of an application execution property key-value pair.",
      })
      .check(Schema.isMaxProperties(50)),
  ),
}).annotate({
  description: "Property key-value pairs passed into an application.",
  identifier: "PropertyGroup_1",
});

const EnvironmentProperties_1 = Schema.Struct({
  PropertyGroups: Schema.optionalKey(
    Schema.Array(PropertyGroup_1)
      .annotate({ description: "Describes the execution property groups." })
      .check(Schema.isMaxLength(50)),
  ),
}).annotate({
  description:
    "Describes execution properties for a Flink-based Kinesis Data Analytics application.",
  identifier: "EnvironmentProperties_1",
});

const ApplicationConfiguration_1 = Schema.Struct({
  ApplicationCodeConfiguration: Schema.optionalKey(
    ApplicationCodeConfiguration,
  ),
  ApplicationEncryptionConfiguration: Schema.optionalKey(
    ApplicationEncryptionConfiguration,
  ),
  ApplicationSnapshotConfiguration: Schema.optionalKey(
    ApplicationSnapshotConfiguration,
  ),
  ApplicationSystemRollbackConfiguration: Schema.optionalKey(
    ApplicationSystemRollbackConfiguration,
  ),
  EnvironmentProperties: Schema.optionalKey(EnvironmentProperties_1),
  FlinkApplicationConfiguration: Schema.optionalKey(
    FlinkApplicationConfiguration,
  ),
  SqlApplicationConfiguration: Schema.optionalKey(SqlApplicationConfiguration),
  ZeppelinApplicationConfiguration: Schema.optionalKey(
    ZeppelinApplicationConfiguration,
  ),
  VpcConfigurations: Schema.optionalKey(VpcConfigurations),
}).annotate({
  description:
    "Specifies the creation parameters for a Kinesis Data Analytics application.",
  identifier: "ApplicationConfiguration_1",
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "kinesisanalyticsv2",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationName"], ["ApplicationMode"]],
    },
    primaryIdentifier: ["/properties/ApplicationName"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApplicationConfiguration: Schema.optionalKey(ApplicationConfiguration),
    ApplicationDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the application.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    ApplicationMode: Schema.optionalKey(ResourceInputAlternatives),
    ApplicationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the application.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    ),
    RuntimeEnvironment: Schema.String.annotate({
      description: "The runtime environment for the application.",
    }),
    ServiceExecutionRole: Schema.Union([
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
      Arn,
    ]),
    RunConfiguration: Schema.optionalKey(RunConfiguration),
    ApplicationMaintenanceConfiguration: Schema.optionalKey(
      ApplicationMaintenanceConfiguration,
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the application.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = Schema.Struct({
  ApplicationConfiguration: Schema.optionalKey(ApplicationConfiguration_1),
  ApplicationDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the application.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ApplicationMode: Schema.optionalKey(ResourceInputAlternatives),
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the application.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  RuntimeEnvironment: Schema.String.annotate({
    description: "The runtime environment for the application.",
  }),
  ServiceExecutionRole: Arn,
  RunConfiguration: Schema.optionalKey(RunConfiguration),
  ApplicationMaintenanceConfiguration: Schema.optionalKey(
    ApplicationMaintenanceConfiguration,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesisanalyticsv2"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationName() {
    return this.readOutput(
      "ApplicationName",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
