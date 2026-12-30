// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[-0-9a-zA-Z]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_][a-zA-Z0-9_]*", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^.?P.*", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:processing-job\\/.*",
    "u",
  ),
);

const MonitoringScheduleName = Schema.String.annotate({
  description: "The name of the monitoring schedule.",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "MonitoringScheduleName",
  }),
);

const S3Uri = Schema.String.annotate({
  description: "The Amazon S3 URI.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^(https|s3):\\/\\/([^/]+)\\/?(.*)$",
    identifier: "S3Uri",
  }),
);

const ConstraintsResource = Schema.Struct({
  S3Uri: Schema.optionalKey(S3Uri),
}).annotate({
  description: "The baseline constraints resource for a monitoring job.",
  identifier: "ConstraintsResource",
});

const StatisticsResource = Schema.Struct({
  S3Uri: Schema.optionalKey(S3Uri),
}).annotate({
  description: "The baseline statistics resource for a monitoring job.",
  identifier: "StatisticsResource",
});

const BaselineConfig = Schema.Struct({
  ConstraintsResource: Schema.optionalKey(ConstraintsResource),
  StatisticsResource: Schema.optionalKey(StatisticsResource),
}).annotate({
  description:
    "Baseline configuration used to validate that the data conforms to the specified constraints and statistics.",
  identifier: "BaselineConfig",
});

const ContainerArgument = Schema.String.annotate({
  description: "Arguments for the container used to run the monitoring job.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "ContainerArgument",
  }),
);

const MonitoringAppSpecification = Schema.Struct({
  ContainerArguments: Schema.optionalKey(
    Schema.Array(ContainerArgument)
      .annotate({
        description:
          "An array of arguments for the container used to run the monitoring job.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  ContainerEntrypoint: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    )
      .annotate({
        description:
          "Specifies the entrypoint for a container used to run the monitoring job.",
      })
      .check(Schema.isMaxLength(100)),
  ),
  ImageUri: Schema.String.annotate({
    description: "The container image to be run by the monitoring job.",
  }).check(Schema.isMaxCodePoints(255), resourcePattern_3),
  PostAnalyticsProcessorSourceUri: Schema.optionalKey(S3Uri),
  RecordPreprocessorSourceUri: Schema.optionalKey(S3Uri),
}).annotate({
  description: "Container image configuration object for the monitoring job.",
  identifier: "MonitoringAppSpecification",
});

const EndpointName = Schema.String.annotate({
  description: "The name of the endpoint used to run the monitoring job.",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*",
    identifier: "EndpointName",
  }),
);

const EndpointInput = Schema.Struct({
  EndpointName: EndpointName,
  LocalPath: Schema.String.annotate({
    description:
      "Path to the filesystem where the endpoint data is available to the container.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  S3DataDistributionType: Schema.optionalKey(
    Schema.Literals(["FullyReplicated", "ShardedByS3Key"]).annotate({
      description:
        "Whether input data distributed in Amazon S3 is fully replicated or sharded by an S3 key. Defauts to FullyReplicated",
    }),
  ),
  S3InputMode: Schema.optionalKey(
    Schema.Literals(["Pipe", "File"]).annotate({
      description:
        "Whether the Pipe or File is used as the input mode for transfering data for the monitoring job. Pipe mode is recommended for large datasets. File mode is useful for small files that fit in memory. Defaults to File.",
    }),
  ),
  ExcludeFeaturesAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indexes or names of the features to be excluded from analysis",
    }).check(Schema.isMaxCodePoints(100)),
  ),
}).annotate({
  description: "The endpoint for a monitoring job.",
  identifier: "EndpointInput",
});

const Csv = Schema.StructWithRest(
  Schema.Struct({
    Header: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "A boolean flag indicating if given CSV has header",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ description: "The CSV format", identifier: "Csv" });

const Json = Schema.StructWithRest(
  Schema.Struct({
    Line: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "A boolean flag indicating if it is JSON line format",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ description: "The Json format", identifier: "Json" });

const Parquet = Schema.Boolean.annotate({
  description: "A flag indicating if the dataset format is Parquet",
  identifier: "Parquet",
});

const DatasetFormat = Schema.StructWithRest(
  Schema.Struct({
    Csv: Schema.optionalKey(Csv),
    Json: Schema.optionalKey(Json),
    Parquet: Schema.optionalKey(Parquet),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "The dataset format of the data to monitor",
  identifier: "DatasetFormat",
});

const ResourceInputAlternatives = Schema.Literals([
  "FullyReplicated",
  "ShardedByS3Key",
]).annotate({
  description:
    "Whether input data distributed in Amazon S3 is fully replicated or sharded by an S3 key. Defauts to FullyReplicated",
});

const ResourceInputAlternatives_1 = Schema.Literals(["Pipe", "File"]).annotate({
  description:
    "Whether the Pipe or File is used as the input mode for transfering data for the monitoring job. Pipe mode is recommended for large datasets. File mode is useful for small files that fit in memory. Defaults to File.",
});

const BatchTransformInput = Schema.Struct({
  DataCapturedDestinationS3Uri: Schema.String.annotate({
    description:
      "A URI that identifies the Amazon S3 storage location where Batch Transform Job captures data.",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
  DatasetFormat: DatasetFormat,
  LocalPath: Schema.String.annotate({
    description:
      "Path to the filesystem where the endpoint data is available to the container.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  S3DataDistributionType: Schema.optionalKey(ResourceInputAlternatives),
  S3InputMode: Schema.optionalKey(ResourceInputAlternatives_1),
  ExcludeFeaturesAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indexes or names of the features to be excluded from analysis",
    }).check(Schema.isMaxCodePoints(100)),
  ),
}).annotate({
  description: "The batch transform input for a monitoring job.",
  identifier: "BatchTransformInput",
});

const MonitoringInput = Schema.Struct({
  EndpointInput: Schema.optionalKey(EndpointInput),
  BatchTransformInput: Schema.optionalKey(BatchTransformInput),
}).annotate({
  description: "The inputs for a monitoring job.",
  identifier: "MonitoringInput",
});

const MonitoringInputs = Schema.Array(MonitoringInput)
  .annotate({ description: "The array of inputs for the monitoring job." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "MonitoringInputs",
    }),
  );

const S3Output = Schema.Struct({
  LocalPath: Schema.String.annotate({
    description:
      "The local path to the Amazon S3 storage location where Amazon SageMaker saves the results of a monitoring job. LocalPath is an absolute path for the output data.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  S3UploadMode: Schema.optionalKey(
    Schema.Literals(["Continuous", "EndOfJob"]).annotate({
      description:
        "Whether to upload the results of the monitoring job continuously or after the job completes.",
    }),
  ),
  S3Uri: Schema.String.annotate({
    description:
      "A URI that identifies the Amazon S3 storage location where Amazon SageMaker saves the results of a monitoring job.",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
}).annotate({
  description:
    "Information about where and how to store the results of a monitoring job.",
  identifier: "S3Output",
});

const MonitoringOutput = Schema.Struct({ S3Output: S3Output }).annotate({
  description: "The output object for a monitoring job.",
  identifier: "MonitoringOutput",
});

const MonitoringOutputConfig = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the model artifacts at rest using Amazon S3 server-side encryption.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
  MonitoringOutputs: Schema.Array(MonitoringOutput).annotate({
    description:
      "Monitoring outputs for monitoring jobs. This is where the output of the periodic monitoring jobs is uploaded.",
  }),
}).annotate({
  description: "The output configuration for monitoring jobs.",
  identifier: "MonitoringOutputConfig",
});

const ClusterConfig = Schema.Struct({
  InstanceCount: Schema.Number.annotate({
    description:
      "The number of ML compute instances to use in the model monitoring job. For distributed processing jobs, specify a value greater than 1. The default value is 1.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
  InstanceType: Schema.String.annotate({
    description: "The ML compute instance type for the processing job.",
  }),
  VolumeKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt data on the storage volume attached to the ML compute instance(s) that run the model monitoring job.",
    }),
  ),
  VolumeSizeInGB: Schema.Number.annotate({
    description:
      "The size of the ML storage volume, in gigabytes, that you want to provision. You must specify sufficient ML storage for your scenario.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(16384),
  ),
}).annotate({
  description:
    "Configuration for the cluster used to run model monitoring jobs.",
  identifier: "ClusterConfig",
});

const MonitoringResources = Schema.Struct({
  ClusterConfig: ClusterConfig,
}).annotate({
  description: "Identifies the resources to deploy for a monitoring job.",
  identifier: "MonitoringResources",
});

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_5),
  )
    .annotate({
      description:
        "The VPC security group IDs, in the form sg-xxxxxxxx. Specify the security groups for the VPC that is specified in the Subnets field.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  Subnets: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_5),
  )
    .annotate({
      description:
        "The ID of the subnets in the VPC to which you want to connect to your monitoring jobs.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
}).annotate({
  description:
    "Specifies a VPC that your training jobs and hosted models have access to. Control access to and from your training and model containers by configuring the VPC.",
  identifier: "VpcConfig",
});

const NetworkConfig = Schema.Struct({
  EnableInterContainerTrafficEncryption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to encrypt all communications between distributed processing jobs. Choose True to encrypt communications. Encryption provides greater security for distributed processing jobs, but the processing might take longer.",
    }),
  ),
  EnableNetworkIsolation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to allow inbound and outbound network calls to and from the containers used for the processing job.",
    }),
  ),
  VpcConfig: Schema.optionalKey(VpcConfig),
}).annotate({
  description:
    "Networking options for a job, such as network traffic encryption between containers, whether to allow inbound and outbound network calls to and from containers, and the VPC subnets and security groups to use for VPC-enabled jobs.",
  identifier: "NetworkConfig",
});

const StoppingCondition = Schema.Struct({
  MaxRuntimeInSeconds: Schema.Number.annotate({
    description: "The maximum runtime allowed in seconds.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(86400),
  ),
}).annotate({
  description:
    "Specifies a time limit for how long the monitoring job is allowed to run.",
  identifier: "StoppingCondition",
});

const MonitoringJobDefinition = Schema.Struct({
  BaselineConfig: Schema.optionalKey(BaselineConfig),
  Environment: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("[\\S\\s]*", "u")),
        ),
        Schema.String.check(Schema.isMaxLength(256)),
      ),
      Schema.Record(
        Schema.String.check(resourcePattern_6),
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
          ),
          ResourceOutputSchema(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(256),
            ),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ),
    ]).annotate({
      description: "Sets the environment variables in the Docker container",
    }),
  ),
  MonitoringAppSpecification: MonitoringAppSpecification,
  MonitoringInputs: MonitoringInputs,
  MonitoringOutputConfig: MonitoringOutputConfig,
  MonitoringResources: MonitoringResources,
  NetworkConfig: Schema.optionalKey(NetworkConfig),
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
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker can assume to perform tasks on your behalf.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ]),
  StoppingCondition: Schema.optionalKey(StoppingCondition),
}).annotate({
  description: "Defines the monitoring job.",
  identifier: "MonitoringJobDefinition",
});

const MonitoringType = Schema.Literals([
  "DataQuality",
  "ModelQuality",
  "ModelBias",
  "ModelExplainability",
]).annotate({
  description: "The type of monitoring job.",
  identifier: "MonitoringType",
});

const DataAnalysisTimeString = Schema.String.annotate({
  description: "Analysis time in ISO duration format",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(15),
  resourcePattern_8.annotate({
    expected: "a string matching the RegExp ^.?P.*",
    identifier: "DataAnalysisTimeString",
  }),
);

const ScheduleConfig = Schema.Struct({
  ScheduleExpression: Schema.String.annotate({
    description:
      "A cron expression or 'NOW' that describes details about the monitoring schedule.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  DataAnalysisStartTime: Schema.optionalKey(DataAnalysisTimeString),
  DataAnalysisEndTime: Schema.optionalKey(DataAnalysisTimeString),
}).annotate({
  description: "Configuration details about the monitoring schedule.",
  identifier: "ScheduleConfig",
});

const MonitoringScheduleConfig = Schema.Struct({
  MonitoringJobDefinition: Schema.optionalKey(MonitoringJobDefinition),
  MonitoringJobDefinitionName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the job definition" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
  MonitoringType: Schema.optionalKey(MonitoringType),
  ScheduleConfig: Schema.optionalKey(ScheduleConfig),
}).annotate({
  description:
    "The configuration object that specifies the monitoring schedule and defines the monitoring job.",
  identifier: "MonitoringScheduleConfig",
});

const Tag = Schema.StructWithRest(
  Schema.Struct({
    Key: Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_9,
    ),
    Value: Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputAlternatives_2 = Schema.Literals([
  "Pending",
  "Completed",
  "CompletedWithViolations",
  "InProgress",
  "Failed",
  "Stopping",
  "Stopped",
]).annotate({ description: "The status of the monitoring job." });

const MonitoringExecutionSummary = Schema.StructWithRest(
  Schema.Struct({
    CreationTime: Schema.String.annotate({
      description: "The time at which the monitoring job was created.",
    }),
    EndpointName: Schema.optionalKey(EndpointName),
    FailureReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Contains the reason a monitoring job failed, if it failed.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    LastModifiedTime: Schema.String.annotate({
      description:
        "A timestamp that indicates the last time the monitoring job was modified.",
    }),
    MonitoringExecutionStatus: ResourceInputAlternatives_2,
    MonitoringScheduleName: MonitoringScheduleName,
    ProcessingJobArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the monitoring job.",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_10),
    ),
    ScheduledTime: Schema.String.annotate({
      description: "The time the monitoring job was scheduled.",
    }),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Summary of information about monitoring job",
  identifier: "MonitoringExecutionSummary",
});

const ResourceInputAlternatives_3 = Schema.Literals([
  "Pending",
  "Failed",
  "Scheduled",
  "Stopped",
]).annotate({ description: "The status of a schedule job." });

const Csv_1 = Schema.StructWithRest(
  Schema.Struct({
    Header: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "A boolean flag indicating if given CSV has header",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "The CSV format", identifier: "Csv_1" });

const Json_1 = Schema.StructWithRest(
  Schema.Struct({
    Line: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "A boolean flag indicating if it is JSON line format",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "The Json format", identifier: "Json_1" });

const DatasetFormat_1 = Schema.StructWithRest(
  Schema.Struct({
    Csv: Schema.optionalKey(Csv_1),
    Json: Schema.optionalKey(Json_1),
    Parquet: Schema.optionalKey(Parquet),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "The dataset format of the data to monitor",
  identifier: "DatasetFormat_1",
});

const BatchTransformInput_1 = Schema.Struct({
  DataCapturedDestinationS3Uri: Schema.String.annotate({
    description:
      "A URI that identifies the Amazon S3 storage location where Batch Transform Job captures data.",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
  DatasetFormat: DatasetFormat_1,
  LocalPath: Schema.String.annotate({
    description:
      "Path to the filesystem where the endpoint data is available to the container.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  S3DataDistributionType: Schema.optionalKey(ResourceInputAlternatives),
  S3InputMode: Schema.optionalKey(ResourceInputAlternatives_1),
  ExcludeFeaturesAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indexes or names of the features to be excluded from analysis",
    }).check(Schema.isMaxCodePoints(100)),
  ),
}).annotate({
  description: "The batch transform input for a monitoring job.",
  identifier: "BatchTransformInput_1",
});

const MonitoringInput_1 = Schema.Struct({
  EndpointInput: Schema.optionalKey(EndpointInput),
  BatchTransformInput: Schema.optionalKey(BatchTransformInput_1),
}).annotate({
  description: "The inputs for a monitoring job.",
  identifier: "MonitoringInput_1",
});

const MonitoringInputs_1 = Schema.Array(MonitoringInput_1)
  .annotate({ description: "The array of inputs for the monitoring job." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "MonitoringInputs_1",
    }),
  );

const MonitoringJobDefinition_1 = Schema.Struct({
  BaselineConfig: Schema.optionalKey(BaselineConfig),
  Environment: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("[\\S\\s]*", "u")),
        ),
        Schema.String.check(Schema.isMaxLength(256)),
      ),
      Schema.Record(
        Schema.String.check(resourcePattern_6),
        Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
      ),
    ]).annotate({
      description: "Sets the environment variables in the Docker container",
    }),
  ),
  MonitoringAppSpecification: MonitoringAppSpecification,
  MonitoringInputs: MonitoringInputs_1,
  MonitoringOutputConfig: MonitoringOutputConfig,
  MonitoringResources: MonitoringResources,
  NetworkConfig: Schema.optionalKey(NetworkConfig),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker can assume to perform tasks on your behalf.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
  StoppingCondition: Schema.optionalKey(StoppingCondition),
}).annotate({
  description: "Defines the monitoring job.",
  identifier: "MonitoringJobDefinition_1",
});

const MonitoringScheduleConfig_1 = Schema.Struct({
  MonitoringJobDefinition: Schema.optionalKey(MonitoringJobDefinition_1),
  MonitoringJobDefinitionName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the job definition" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
  MonitoringType: Schema.optionalKey(MonitoringType),
  ScheduleConfig: Schema.optionalKey(ScheduleConfig),
}).annotate({
  description:
    "The configuration object that specifies the monitoring schedule and defines the monitoring job.",
  identifier: "MonitoringScheduleConfig_1",
});

const Tag_1 = Schema.StructWithRest(
  Schema.Struct({
    Key: Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_9,
    ),
    Value: Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag_1",
});

const MonitoringExecutionSummary_1 = Schema.StructWithRest(
  Schema.Struct({
    CreationTime: Schema.String.annotate({
      description: "The time at which the monitoring job was created.",
    }),
    EndpointName: Schema.optionalKey(EndpointName),
    FailureReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Contains the reason a monitoring job failed, if it failed.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    LastModifiedTime: Schema.String.annotate({
      description:
        "A timestamp that indicates the last time the monitoring job was modified.",
    }),
    MonitoringExecutionStatus: ResourceInputAlternatives_2,
    MonitoringScheduleName: MonitoringScheduleName,
    ProcessingJobArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the monitoring job.",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_10),
    ),
    ScheduledTime: Schema.String.annotate({
      description: "The time the monitoring job was scheduled.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Summary of information about monitoring job",
  identifier: "MonitoringExecutionSummary_1",
});

export type AWSMonitoringScheduleProps =
  typeof AWSMonitoringSchedulePropsSchema.Type;

export const AWSMonitoringScheduleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "monitoringschedule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MonitoringScheduleName"]],
    },
    primaryIdentifier: ["/properties/MonitoringScheduleArn"],
  });

export const AWSMonitoringSchedulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    MonitoringScheduleName: MonitoringScheduleName,
    MonitoringScheduleConfig: MonitoringScheduleConfig,
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description: "An array of key-value pairs to apply to this resource.",
        })
        .check(Schema.isMaxLength(50)),
    ),
    EndpointName: Schema.optionalKey(EndpointName),
    FailureReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Contains the reason a monitoring job failed, if it failed.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
    LastMonitoringExecutionSummary: Schema.optionalKey(
      MonitoringExecutionSummary,
    ),
    MonitoringScheduleStatus: Schema.optionalKey(ResourceInputAlternatives_3),
  }),
  AWSMonitoringScheduleResourceSchema,
);

export type AWSMonitoringScheduleOutputs =
  typeof AWSMonitoringScheduleOutputsSchema.Type;

export const AWSMonitoringScheduleOutputsSchema = Schema.Struct({
  MonitoringScheduleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the monitoring schedule.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the schedule was created.",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A timestamp that indicates the last time the monitoring job was modified.",
    }),
  ),
});

export type AWSMonitoringScheduleRequest =
  typeof AWSMonitoringScheduleRequestSchema.Type;

export const AWSMonitoringScheduleRequestSchema = Schema.Struct({
  MonitoringScheduleName: MonitoringScheduleName,
  MonitoringScheduleConfig: MonitoringScheduleConfig_1,
  Tags: Schema.optionalKey(
    Schema.Array(Tag_1)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  EndpointName: Schema.optionalKey(EndpointName),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "Contains the reason a monitoring job failed, if it failed.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  LastMonitoringExecutionSummary: Schema.optionalKey(
    MonitoringExecutionSummary_1,
  ),
  MonitoringScheduleStatus: Schema.optionalKey(ResourceInputAlternatives_3),
});

/**
 * The AWSMonitoringScheduleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMonitoringScheduleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("monitoringschedule"),
});

/**
 * The AWSMonitoringScheduleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMonitoringScheduleResource<
  Props = AWSMonitoringScheduleProps,
> extends ResourceDeclaration<
  typeof AWSMonitoringScheduleResourceTypeSchema.Type,
  Props
> {
  /**
   * The MonitoringScheduleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitoringScheduleArn() {
    return this.readOutput(
      "MonitoringScheduleArn",
      Schema.requiredKey(
        AWSMonitoringScheduleOutputsSchema.fields.MonitoringScheduleArn,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSMonitoringScheduleOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSMonitoringScheduleOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMonitoringScheduleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSMonitoringScheduleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMonitoringScheduleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMonitoringScheduleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMonitoringScheduleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMonitoringScheduleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMonitoringScheduleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMonitoringScheduleResource(fields);
}

/**
 * The AWSMonitoringSchedule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMonitoringSchedule = Effect.fn("AWSMonitoringSchedule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMonitoringScheduleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMonitoringSchedulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMonitoringScheduleResourceTypeSchema,
      {
        propsSchema: AWSMonitoringSchedulePropsSchema,
        requestSchema: AWSMonitoringScheduleRequestSchema,
        outputsSchema: AWSMonitoringScheduleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMonitoringScheduleResource =
      createAWSMonitoringScheduleDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
