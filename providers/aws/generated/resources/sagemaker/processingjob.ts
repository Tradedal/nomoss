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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]{0,255}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\S\\s]*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9](-*[a-zA-Z0-9]){0,119}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[-0-9a-zA-Z]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("(https|s3):\\/\\/([^/]+)\\/?(.*)", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9._-]+", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:/_-]*", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]([_-]*[a-zA-Z0-9]){0,63}", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:processing-job\\/.*",
    "u",
  ),
);

const AppSpecification = Schema.Struct({
  ContainerArguments: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
    )
      .annotate({
        description:
          "The arguments for a container used to run a processing job.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  ContainerEntrypoint: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
    )
      .annotate({
        description:
          "The entrypoint for a container used to run a processing job.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  ImageUri: Schema.String.annotate({
    description: "The container image to be run by the processing job.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description:
    "Configures the processing job to run a specified Docker container image.",
  identifier: "AppSpecification",
});

const Environment = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "Sets the environment variables in the Docker container",
  identifier: "Environment",
});

const ExperimentConfig = Schema.Struct({
  ExperimentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an existing experiment to associate with the trial component.",
    }).check(Schema.isMaxCodePoints(120), resourcePattern_4),
  ),
  TrialName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an existing trial to associate the trial component with. If not specified, a new trial is created.",
    }).check(Schema.isMaxCodePoints(120), resourcePattern_4),
  ),
  TrialComponentDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The display name for the trial component. If this key isn't specified, the display name is the trial component name.",
    }).check(Schema.isMaxCodePoints(120), resourcePattern_4),
  ),
  RunName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the experiment run to associate with the trial component.",
    }).check(Schema.isMaxCodePoints(120), resourcePattern_4),
  ),
}).annotate({
  description:
    "Associates a SageMaker job as a trial component with an experiment and trial.",
  identifier: "ExperimentConfig",
});

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_5),
  )
    .annotate({
      description:
        "The VPC security group IDs, in the form 'sg-xxxxxxxx'. Specify the security groups for the VPC that is specified in the 'Subnets' field.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  Subnets: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_5),
  )
    .annotate({
      description:
        "The ID of the subnets in the VPC to which you want to connect your training job or model. For information about the availability of specific instance types, see https://docs.aws.amazon.com/sagemaker/latest/dg/regions-quotas.html",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(16)),
}).annotate({
  description:
    "Specifies an Amazon Virtual Private Cloud (VPC) that your SageMaker jobs, hosted models, and compute resources have access to. You can control access to and from your resources by configuring a VPC. For more information, see https://docs.aws.amazon.com/sagemaker/latest/dg/infrastructure-give-access.html",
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

const S3Input = Schema.Struct({
  LocalPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The local path in your container where you want Amazon SageMaker to write input data to. `LocalPath` is an absolute path to the input data and must begin with `/opt/ml/processing/`. LocalPath is a required parameter when `AppManaged` is `False` (default).",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  S3CompressionType: Schema.optionalKey(
    Schema.Literals(["None", "Gzip"]).annotate({
      description:
        "Whether to GZIP-decompress the data in Amazon S3 as it is streamed into the processing container. `Gzip` can only be used when `Pipe` mode is specified as the `S3InputMode`. In `Pipe` mode, Amazon SageMaker streams input data from the source directly to your container without using the EBS volume.",
    }),
  ),
  S3DataDistributionType: Schema.optionalKey(
    Schema.Literals(["FullyReplicated", "ShardedByS3Key"]).annotate({
      description:
        "Whether to distribute the data from Amazon S3 to all processing instances with `FullyReplicated`, or whether the data from Amazon S3 is shared by Amazon S3 key, downloading one shard of data to each processing instance.",
    }),
  ),
  S3DataType: Schema.Literals(["ManifestFile", "S3Prefix"]).annotate({
    description:
      "Whether you use an S3Prefix or a ManifestFile for the data type. If you choose S3Prefix, S3Uri identifies a key name prefix. Amazon SageMaker uses all objects with the specified key name prefix for the processing job. If you choose ManifestFile, S3Uri identifies an object that is a manifest file containing a list of object keys that you want Amazon SageMaker to use for the processing job.",
  }),
  S3InputMode: Schema.optionalKey(
    Schema.Literals(["File", "Pipe"]).annotate({
      description:
        "Whether to use File or Pipe input mode. In File mode, Amazon SageMaker copies the data from the input source onto the local ML storage volume before starting your processing container. This is the most commonly used input mode. In Pipe mode, Amazon SageMaker streams input data from the source directly to your processing container into named pipes without using the ML storage volume.",
    }),
  ),
  S3Uri: Schema.String.annotate({
    description:
      "The URI of the Amazon S3 prefix Amazon SageMaker downloads data required to run a processing job.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_6),
}).annotate({
  description:
    "Configuration for downloading input data from Amazon S3 into the processing container.",
  identifier: "S3Input",
});

const AthenaDatasetDefinition = Schema.Struct({
  Catalog: Schema.String.annotate({
    description: "The name of the data catalog used in Athena query execution.",
  }).check(Schema.isMaxCodePoints(256)),
  Database: Schema.String.annotate({
    description: "The name of the database used in the Athena query execution.",
  }).check(Schema.isMaxCodePoints(255), resourcePattern_1),
  OutputS3Uri: Schema.String.annotate({
    description:
      "The location in Amazon S3 where Athena query results are stored.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_6),
  QueryString: Schema.String.annotate({
    description: "The SQL query statements, to be executed.",
  }).check(Schema.isMaxCodePoints(4096), resourcePattern_7),
  WorkGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the workgroup in which the Athena query is being started.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_8),
  ),
  OutputFormat: Schema.Literals([
    "PARQUET",
    "AVRO",
    "ORC",
    "JSON",
    "TEXTFILE",
  ]).annotate({
    description: "The data storage format for Athena query results.",
  }),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt data generated from an Athena query execution.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
  OutputCompression: Schema.optionalKey(
    Schema.Literals(["GZIP", "SNAPPY", "ZLIB"]).annotate({
      description: "The compression used for Athena query results.",
    }),
  ),
}).annotate({
  description: "Configuration for Athena Dataset Definition input.",
  identifier: "AthenaDatasetDefinition",
});

const RedshiftDatasetDefinition = Schema.Struct({
  Database: Schema.String.annotate({
    description:
      "The name of the Redshift database used in Redshift query execution.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  DbUser: Schema.String.annotate({
    description: "The database user name used in Redshift query execution.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  QueryString: Schema.String.annotate({
    description: "The SQL query statements to be executed.",
  }).check(Schema.isMaxCodePoints(4096), resourcePattern_7),
  ClusterId: Schema.String.annotate({
    description: "The Redshift cluster Identifier.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_1),
  ClusterRoleArn: Schema.String.annotate({
    description:
      "The IAM role attached to your Redshift cluster that Amazon SageMaker uses to generate datasets.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_10,
  ),
  OutputS3Uri: Schema.String.annotate({
    description:
      "The location in Amazon S3 where the Redshift query results are stored.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_6),
  OutputFormat: Schema.Literals(["PARQUET", "CSV"]).annotate({
    description: "The data storage format for Redshift query results.",
  }),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt data from a Redshift execution.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
  OutputCompression: Schema.optionalKey(
    Schema.Literals(["None", "GZIP", "SNAPPY", "ZSTD", "BZIP2"]).annotate({
      description: "The compression used for Redshift query results.",
    }),
  ),
}).annotate({
  description: "Configuration for Redshift Dataset Definition input.",
  identifier: "RedshiftDatasetDefinition",
});

const DatasetDefinition = Schema.Struct({
  AthenaDatasetDefinition: Schema.optionalKey(AthenaDatasetDefinition),
  RedshiftDatasetDefinition: Schema.optionalKey(RedshiftDatasetDefinition),
  DataDistributionType: Schema.optionalKey(
    Schema.Literals(["FullyReplicated", "ShardedByS3Key"]).annotate({
      description:
        "Whether the generated dataset is FullyReplicated or ShardedByS3Key (default).",
    }),
  ),
  InputMode: Schema.optionalKey(
    Schema.Literals(["File", "Pipe"]).annotate({
      description:
        "Whether to use File or Pipe input mode. In File (default) mode, Amazon SageMaker copies the data from the input source onto the local Amazon Elastic Block Store (Amazon EBS) volumes before starting your training algorithm. This is the most commonly used input mode. In Pipe mode, Amazon SageMaker streams input data from the source directly to your algorithm without using the EBS volume.",
    }),
  ),
  LocalPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The local path where you want Amazon SageMaker to download the Dataset Definition inputs to run a processing job. LocalPath is an absolute path to the input data. This is a required parameter when AppManaged is False (default).",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
}).annotate({
  description:
    "Configuration for Dataset Definition inputs. The Dataset Definition input must specify exactly one of either `AthenaDatasetDefinition` or `RedshiftDatasetDefinition` types.",
  identifier: "DatasetDefinition",
});

const ProcessingInputsObject = Schema.Struct({
  S3Input: Schema.optionalKey(S3Input),
  DatasetDefinition: Schema.optionalKey(DatasetDefinition),
  InputName: Schema.String.annotate({
    description: "The name for the processing job input.",
  }),
  AppManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When True, input operations such as data download are managed natively by the processing job application. When False (default), input operations are managed by Amazon SageMaker.",
    }),
  ),
}).annotate({
  description:
    "The inputs for a processing job. The processing input must specify exactly one of either S3Input or DatasetDefinition types.",
  identifier: "ProcessingInputsObject",
});

const ResourceInputItems = Schema.Array(ProcessingInputsObject)
  .annotate({
    description:
      "An array of inputs configuring the data to download into the processing container.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(10));

const S3Output = Schema.Struct({
  LocalPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The local path of a directory where you want Amazon SageMaker to upload its contents to Amazon S3. LocalPath is an absolute path to a directory containing output files. This directory will be created by the platform and exist when your container's entrypoint is invoked.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  S3UploadMode: Schema.Literals(["Continuous", "EndOfJob"]).annotate({
    description:
      "Whether to upload the results of the processing job continuously or after the job completes.",
  }),
  S3Uri: Schema.String.annotate({
    description:
      "A URI that identifies the Amazon S3 bucket where you want Amazon SageMaker to save the results of a processing job.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_6),
}).annotate({
  description:
    "Configuration for uploading output data to Amazon S3 from the processing container.",
  identifier: "S3Output",
});

const FeatureStoreOutput = Schema.Struct({
  FeatureGroupName: Schema.String.annotate({
    description:
      "The name of the Amazon SageMaker FeatureGroup to use as the destination for processing job output. Note that your processing script is responsible for putting records into your Feature Store.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_11),
}).annotate({
  description:
    "Configuration for processing job outputs in Amazon SageMaker Feature Store.",
  identifier: "FeatureStoreOutput",
});

const ProcessingOutputsObject = Schema.Struct({
  OutputName: Schema.String.annotate({
    description: "The name for the processing job output.",
  }),
  AppManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When True, output operations such as data upload are managed natively by the processing job application. When False (default), output operations are managed by Amazon SageMaker.",
    }),
  ),
  S3Output: Schema.optionalKey(S3Output),
  FeatureStoreOutput: Schema.optionalKey(FeatureStoreOutput),
}).annotate({
  description:
    "Describes the results of a processing job. The processing output must specify exactly one of either S3Output or FeatureStoreOutput types.",
  identifier: "ProcessingOutputsObject",
});

const ProcessingOutputConfig = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the processing job output. KmsKeyId can be an ID of a KMS key, ARN of a KMS key, or alias of a KMS key. The KmsKeyId is applied to all outputs.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
  Outputs: Schema.Array(ProcessingOutputsObject)
    .annotate({
      description:
        "An array of outputs configuring the data to upload from the processing container.",
    })
    .check(Schema.isMaxLength(10)),
}).annotate({
  description:
    "Configuration for uploading output from the processing container.",
  identifier: "ProcessingOutputConfig",
});

const ClusterConfig = Schema.Struct({
  InstanceCount: Schema.Number.annotate({
    description:
      "The number of ML compute instances to use in the processing job. For distributed processing jobs, specify a value greater than 1. The default value is 1.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
  InstanceType: Schema.Literals([
    "ml.t3.medium",
    "ml.t3.large",
    "ml.t3.xlarge",
    "ml.t3.2xlarge",
    "ml.m4.xlarge",
    "ml.m4.2xlarge",
    "ml.m4.4xlarge",
    "ml.m4.10xlarge",
    "ml.m4.16xlarge",
    "ml.c4.xlarge",
    "ml.c4.2xlarge",
    "ml.c4.4xlarge",
    "ml.c4.8xlarge",
    "ml.c5.xlarge",
    "ml.c5.2xlarge",
    "ml.c5.4xlarge",
    "ml.c5.9xlarge",
    "ml.c5.18xlarge",
    "ml.m5.large",
    "ml.m5.xlarge",
    "ml.m5.2xlarge",
    "ml.m5.4xlarge",
    "ml.m5.12xlarge",
    "ml.m5.24xlarge",
    "ml.r5.large",
    "ml.r5.xlarge",
    "ml.r5.2xlarge",
    "ml.r5.4xlarge",
    "ml.r5.8xlarge",
    "ml.r5.12xlarge",
    "ml.r5.16xlarge",
    "ml.r5.24xlarge",
    "ml.g4dn.xlarge",
    "ml.g4dn.2xlarge",
    "ml.g4dn.4xlarge",
    "ml.g4dn.8xlarge",
    "ml.g4dn.12xlarge",
    "ml.g4dn.16xlarge",
    "ml.g5.xlarge",
    "ml.g5.2xlarge",
    "ml.g5.4xlarge",
    "ml.g5.8xlarge",
    "ml.g5.16xlarge",
    "ml.g5.12xlarge",
    "ml.g5.24xlarge",
    "ml.g5.48xlarge",
    "ml.r5d.large",
    "ml.r5d.xlarge",
    "ml.r5d.2xlarge",
    "ml.r5d.4xlarge",
    "ml.r5d.8xlarge",
    "ml.r5d.12xlarge",
    "ml.r5d.16xlarge",
    "ml.r5d.24xlarge",
    "ml.g6.xlarge",
    "ml.g6.2xlarge",
    "ml.g6.4xlarge",
    "ml.g6.8xlarge",
    "ml.g6.12xlarge",
    "ml.g6.16xlarge",
    "ml.g6.24xlarge",
    "ml.g6.48xlarge",
    "ml.g6e.xlarge",
    "ml.g6e.2xlarge",
    "ml.g6e.4xlarge",
    "ml.g6e.8xlarge",
    "ml.g6e.12xlarge",
    "ml.g6e.16xlarge",
    "ml.g6e.24xlarge",
    "ml.g6e.48xlarge",
    "ml.m6i.large",
    "ml.m6i.xlarge",
    "ml.m6i.2xlarge",
    "ml.m6i.4xlarge",
    "ml.m6i.8xlarge",
    "ml.m6i.12xlarge",
    "ml.m6i.16xlarge",
    "ml.m6i.24xlarge",
    "ml.m6i.32xlarge",
    "ml.c6i.xlarge",
    "ml.c6i.2xlarge",
    "ml.c6i.4xlarge",
    "ml.c6i.8xlarge",
    "ml.c6i.12xlarge",
    "ml.c6i.16xlarge",
    "ml.c6i.24xlarge",
    "ml.c6i.32xlarge",
    "ml.m7i.large",
    "ml.m7i.xlarge",
    "ml.m7i.2xlarge",
    "ml.m7i.4xlarge",
    "ml.m7i.8xlarge",
    "ml.m7i.12xlarge",
    "ml.m7i.16xlarge",
    "ml.m7i.24xlarge",
    "ml.m7i.48xlarge",
    "ml.c7i.large",
    "ml.c7i.xlarge",
    "ml.c7i.2xlarge",
    "ml.c7i.4xlarge",
    "ml.c7i.8xlarge",
    "ml.c7i.12xlarge",
    "ml.c7i.16xlarge",
    "ml.c7i.24xlarge",
    "ml.c7i.48xlarge",
    "ml.r7i.large",
    "ml.r7i.xlarge",
    "ml.r7i.2xlarge",
    "ml.r7i.4xlarge",
    "ml.r7i.8xlarge",
    "ml.r7i.12xlarge",
    "ml.r7i.16xlarge",
    "ml.r7i.24xlarge",
    "ml.r7i.48xlarge",
  ]).annotate({
    description: "The ML compute instance type for the processing job.",
  }),
  VolumeSizeInGB: Schema.Number.annotate({
    description:
      "The size of the ML storage volume in gigabytes that you want to provision. You must specify sufficient ML storage for your scenario.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(16384),
  ),
  VolumeKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt data on the storage volume attached to the ML compute instance(s) that run the processing job.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
}).annotate({
  description: "Configuration for the cluster used to run a processing job.",
  identifier: "ClusterConfig",
});

const ProcessingResources = Schema.Struct({
  ClusterConfig: ClusterConfig,
}).annotate({
  description:
    "Identifies the resources, ML compute instances, and ML storage volumes to deploy for a processing job. In distributed training, you specify more than one instance.",
  identifier: "ProcessingResources",
});

const StoppingCondition = Schema.Struct({
  MaxRuntimeInSeconds: Schema.Number.annotate({
    description: "Specifies the maximum runtime in seconds.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(777600),
  ),
}).annotate({
  description:
    "Configures conditions under which the processing job should be stopped, such as how long the processing job has been running. After the condition is met, the processing job is stopped.",
  identifier: "StoppingCondition",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_12,
  ),
  Key: Schema.String.annotate({
    description: "The tag key. Tag keys must be unique per resource.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_12),
}).annotate({
  description:
    "A tag object that consists of a key and an optional value, used to manage metadata for SageMaker AWS resources.\nYou can add tags to notebook instances, training jobs, hyperparameter tuning jobs, batch transform jobs, models, labeling jobs, work teams, endpoint configurations, and endpoints. For more information on adding tags to SageMaker resources, see AddTags(https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AddTags.html).\nFor more information on adding metadata to your AWS resources with tagging, see Tagging AWS resources(https://docs.aws.amazon.com/tag-editor/latest/userguide/tagging.html). For advice on best practices for managing AWS resources with tagging, see Tagging Best Practices: Implement an Effective AWS Resource Tagging Strategy(https://d1.awsstatic.com/whitepapers/aws-tagging-best-practices.pdf).",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description:
      "(Optional) An array of key-value pairs. For more information, see Using Cost Allocation Tags(https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-whatURL) in the AWS Billing and Cost Management User Guide.",
  })
  .check(Schema.isMaxLength(50));

const Environment_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
).annotate({
  description: "Sets the environment variables in the Docker container",
  identifier: "Environment_1",
});

export type AWSProcessingJobProps = typeof AWSProcessingJobPropsSchema.Type;

export const AWSProcessingJobResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "processingjob",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["AppSpecification"],
        ["Environment"],
        ["ExperimentConfig"],
        ["NetworkConfig"],
        ["ProcessingInputs"],
        ["ProcessingJobName"],
        ["ProcessingOutputConfig"],
        ["ProcessingResources"],
        ["RoleArn"],
        ["StoppingCondition"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/ProcessingJobArn"],
  });

export const AWSProcessingJobPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppSpecification: AppSpecification,
    Environment: Schema.optionalKey(Environment),
    ExperimentConfig: Schema.optionalKey(ExperimentConfig),
    NetworkConfig: Schema.optionalKey(NetworkConfig),
    ProcessingInputs: Schema.optionalKey(ResourceInputItems),
    ProcessingJobName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the processing job. The name must be unique within an AWS Region in the AWS account.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(63),
        resourcePattern_13,
      ),
    ),
    ProcessingOutputConfig: Schema.optionalKey(ProcessingOutputConfig),
    ProcessingResources: ProcessingResources,
    RoleArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker can assume to perform tasks on your behalf.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_10,
    ),
    StoppingCondition: Schema.optionalKey(StoppingCondition),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSProcessingJobResourceSchema,
);

export type AWSProcessingJobOutputs = typeof AWSProcessingJobOutputsSchema.Type;

export const AWSProcessingJobOutputsSchema = Schema.Struct({
  ProcessingJobArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the processing job.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_14),
  ),
  TrainingJobArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of a training job associated with this processing job",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  AutoMLJobArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an AutoML job associated with this processing job.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  ExitMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional string, up to one KB in size, that contains metadata from the processing container when the processing job exits.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_3),
  ),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string, up to one KB in size, that contains the reason a processing job failed, if it failed.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  MonitoringScheduleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of a monitoring schedule for an endpoint associated with this processing job.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  ProcessingJobStatus: Schema.optionalKey(
    Schema.Literals([
      "Completed",
      "InProgress",
      "Stopping",
      "Stopped",
      "Failed",
    ]).annotate({ description: "Provides the status of a processing job." }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the processing job was created.",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the processing job was last modified.",
    }),
  ),
  ProcessingStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the processing job started.",
    }),
  ),
  ProcessingEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the processing job completed.",
    }),
  ),
});

export type AWSProcessingJobRequest = typeof AWSProcessingJobRequestSchema.Type;

export const AWSProcessingJobRequestSchema = Schema.Struct({
  AppSpecification: AppSpecification,
  Environment: Schema.optionalKey(Environment_1),
  ExperimentConfig: Schema.optionalKey(ExperimentConfig),
  NetworkConfig: Schema.optionalKey(NetworkConfig),
  ProcessingInputs: Schema.optionalKey(ResourceInputItems),
  ProcessingJobName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the processing job. The name must be unique within an AWS Region in the AWS account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_13,
    ),
  ),
  ProcessingOutputConfig: Schema.optionalKey(ProcessingOutputConfig),
  ProcessingResources: ProcessingResources,
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker can assume to perform tasks on your behalf.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_10,
  ),
  StoppingCondition: Schema.optionalKey(StoppingCondition),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSProcessingJobResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProcessingJobResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("processingjob"),
});

/**
 * The AWSProcessingJobResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProcessingJobResource<
  Props = AWSProcessingJobProps,
> extends ResourceDeclaration<
  typeof AWSProcessingJobResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProcessingJobArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProcessingJobArn() {
    return this.readOutput(
      "ProcessingJobArn",
      Schema.requiredKey(AWSProcessingJobOutputsSchema.fields.ProcessingJobArn),
    );
  }
  /**
   * The TrainingJobArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrainingJobArn() {
    return this.readOutput(
      "TrainingJobArn",
      Schema.requiredKey(AWSProcessingJobOutputsSchema.fields.TrainingJobArn),
    );
  }
  /**
   * The AutoMLJobArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoMLJobArn() {
    return this.readOutput(
      "AutoMLJobArn",
      Schema.requiredKey(AWSProcessingJobOutputsSchema.fields.AutoMLJobArn),
    );
  }
  /**
   * The ExitMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExitMessage() {
    return this.readOutput(
      "ExitMessage",
      Schema.requiredKey(AWSProcessingJobOutputsSchema.fields.ExitMessage),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(AWSProcessingJobOutputsSchema.fields.FailureReason),
    );
  }
  /**
   * The MonitoringScheduleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitoringScheduleArn() {
    return this.readOutput(
      "MonitoringScheduleArn",
      Schema.requiredKey(
        AWSProcessingJobOutputsSchema.fields.MonitoringScheduleArn,
      ),
    );
  }
  /**
   * The ProcessingJobStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProcessingJobStatus() {
    return this.readOutput(
      "ProcessingJobStatus",
      Schema.requiredKey(
        AWSProcessingJobOutputsSchema.fields.ProcessingJobStatus,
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
      Schema.requiredKey(AWSProcessingJobOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSProcessingJobOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The ProcessingStartTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProcessingStartTime() {
    return this.readOutput(
      "ProcessingStartTime",
      Schema.requiredKey(
        AWSProcessingJobOutputsSchema.fields.ProcessingStartTime,
      ),
    );
  }
  /**
   * The ProcessingEndTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProcessingEndTime() {
    return this.readOutput(
      "ProcessingEndTime",
      Schema.requiredKey(
        AWSProcessingJobOutputsSchema.fields.ProcessingEndTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProcessingJobOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProcessingJobOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProcessingJobDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProcessingJobDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProcessingJobResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProcessingJobResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProcessingJobResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProcessingJobResource(fields);
}

/**
 * The AWSProcessingJob function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProcessingJob = Effect.fn("AWSProcessingJob")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProcessingJobProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProcessingJobPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProcessingJobResourceTypeSchema,
      {
        propsSchema: AWSProcessingJobPropsSchema,
        requestSchema: AWSProcessingJobRequestSchema,
        outputsSchema: AWSProcessingJobOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProcessingJobResource =
      createAWSProcessingJobDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
