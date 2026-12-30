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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_][a-zA-Z0-9_]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\S\\s]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[\\S]{1,255}", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[Ss][Hh][Aa]256:[0-9a-fA-F]{64}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("[0-9]\\.[A-Za-z0-9.]+", "u"),
);

const resourcePattern_9 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[-\\w]+\\/.+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]{1,128})$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-]*\\/)?([a-zA-Z0-9]([a-zA-Z0-9-]){0,62})(?<!-)$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("[\\p{L}\\p{M}\\p{Z}\\p{N}\\p{P}]{0,1024}", "u"),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9:/_-]*$", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-cn|-us-gov|-iso-f)?:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-package\\/[\\S]{1,2048}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50));

const Environment = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("[\\S\\s]*", "u")),
    ),
    Schema.String.check(Schema.isMaxLength(1024)),
  ),
  Schema.Record(
    Schema.String.check(resourcePattern_2),
    Schema.Union([
      Schema.String.check(Schema.isMaxCodePoints(1024)),
      ResourceOutputSchema(
        Schema.String.check(Schema.isMaxCodePoints(1024)),
      ).annotate({ expected: "ResourceOutput" }),
    ]),
  ),
])
  .annotate({
    description: "Sets the environment variables in the Docker container",
  })
  .check(
    Schema.isMaxProperties(16).annotate({
      expected: "a value with at most 16 entries",
      identifier: "Environment",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  DataInputConfig: Schema.String.annotate({
    description: "The input configuration object for the model.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_3,
  ),
});

const ModelAccessConfig = Schema.Struct({
  AcceptEula: Schema.Boolean.annotate({
    description:
      "Specifies agreement to the model end-user license agreement (EULA).",
  }),
}).annotate({
  description: "Specifies the access configuration file for the ML model.",
  identifier: "ModelAccessConfig",
});

const S3ModelDataSource = Schema.Struct({
  S3DataType: Schema.Literals(["S3Prefix", "S3Object"]).annotate({
    description: "Specifies the type of ML model data to deploy.",
  }),
  S3Uri: Schema.String.annotate({
    description: "Specifies the S3 path of ML model data to deploy.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  CompressionType: Schema.Literals(["None", "Gzip"]).annotate({
    description: "Specifies how the ML model data is prepared.",
  }),
  ModelAccessConfig: Schema.optionalKey(ModelAccessConfig),
}).annotate({
  description: "Specifies the S3 location of ML model data to deploy.",
  identifier: "S3ModelDataSource",
});

const ModelDataSource = Schema.Struct({
  S3DataSource: Schema.optionalKey(S3ModelDataSource),
}).annotate({
  description:
    "Specifies the location of ML model data to deploy during endpoint creation.",
  identifier: "ModelDataSource",
});

const ModelPackageContainerDefinition = Schema.Struct({
  ContainerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description: "The DNS host name for the Docker container.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  ),
  Environment: Schema.optionalKey(Environment),
  ModelInput: Schema.optionalKey(ResourceInputProperties),
  Image: Schema.String.annotate({
    description:
      "The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  ImageDigest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An MD5 hash of the training algorithm that identifies the Docker image used for training.",
    }).check(Schema.isMaxCodePoints(72), resourcePattern_7),
  ),
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "A structure with Model Input details.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  ),
  ModelDataSource: Schema.optionalKey(ModelDataSource),
  Framework: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The machine learning framework of the model package container image.",
    }),
  ),
  FrameworkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The framework version of the Model Package Container Image.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(10),
      resourcePattern_8,
    ),
  ),
  NearestModelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model.",
    }),
  ),
}).annotate({
  description: "Describes the Docker container for the model package.",
  identifier: "ModelPackageContainerDefinition",
});

const ContentType = Schema.String.annotate({
  description: "The supported MIME type for the input data.",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_9.annotate({
    expected: "a string matching the RegExp .*",
    identifier: "ContentType",
  }),
);

const ResourceInputItems_1 = Schema.Array(ContentType).annotate({
  description: "The supported MIME types for the input data.",
});

const InferenceInstanceType = Schema.String.annotate({
  description: "Instance type that is used to generate inferences in real-time",
  identifier: "InferenceInstanceType",
});

const ResourceInputItems_2 = Schema.Array(InferenceInstanceType).annotate({
  description:
    "A list of the instance types that are used to generate inferences in real-time",
});

const ResponseMIMEType = Schema.String.annotate({
  description: "The supported MIME types for the output data.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_10.annotate({
    expected: "a string matching the RegExp ^[-\\w]+\\/.+$",
    identifier: "ResponseMIMEType",
  }),
);

const ResourceInputItems_3 = Schema.Array(ResponseMIMEType).annotate({
  description: "The supported MIME types for the output data.",
});

const TransformInstanceType = Schema.String.annotate({
  description:
    "Instance types on which a transformation job can be run or on which an endpoint can be deployed.",
  identifier: "TransformInstanceType",
});

const ResourceInputItems_4 = Schema.Array(TransformInstanceType)
  .annotate({
    description:
      "A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed.",
  })
  .check(Schema.isMinLength(1));

const AdditionalInferenceSpecificationDefinition = Schema.Struct({
  Containers: Schema.Array(ModelPackageContainerDefinition)
    .annotate({
      description:
        "The Amazon ECR registry path of the Docker image that contains the inference code.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(15)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the additional Inference specification.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_9),
  ),
  Name: Schema.String.annotate({
    description:
      "A unique name to identify the additional inference specification. The name must be unique within the list of your additional inference specifications for a particular model package.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_11,
  ),
  SupportedContentTypes: Schema.optionalKey(ResourceInputItems_1),
  SupportedRealtimeInferenceInstanceTypes:
    Schema.optionalKey(ResourceInputItems_2),
  SupportedResponseMIMETypes: Schema.optionalKey(ResourceInputItems_3),
  SupportedTransformInstanceTypes: Schema.optionalKey(ResourceInputItems_4),
}).annotate({
  description:
    "Additional Inference Specification specifies details about inference jobs that can be run with models based on this model package.AdditionalInferenceSpecifications can be added to existing model packages using AdditionalInferenceSpecificationsToAdd.",
  identifier: "AdditionalInferenceSpecificationDefinition",
});

const AdditionalInferenceSpecifications = Schema.Array(
  AdditionalInferenceSpecificationDefinition,
)
  .annotate({
    description: "An array of additional Inference Specification objects.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(15).annotate({
      expected: "a value with a length of at most 15",
      identifier: "AdditionalInferenceSpecifications",
    }),
  );

const CertifyForMarketplace = Schema.Boolean.annotate({
  description:
    "Whether to certify the model package for listing on AWS Marketplace.",
  identifier: "CertifyForMarketplace",
});

const ClientToken = Schema.String.annotate({
  description:
    "A unique token that guarantees that the call to this API is idempotent.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(36),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9-]+$",
    identifier: "ClientToken",
  }),
);

const CustomerMetadataProperties = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]{1,256})$",
          "u",
        ),
      ),
    ),
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(256)),
  ),
  Schema.Record(
    Schema.String.check(resourcePattern_13),
    Schema.Union([
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
      ResourceOutputSchema(
        Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
      ).annotate({ expected: "ResourceOutput" }),
    ]),
  ),
])
  .annotate({
    description:
      "The metadata properties associated with the model package versions.",
  })
  .check(
    Schema.isMinProperties(1),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "CustomerMetadataProperties",
    }),
  );

const Domain = Schema.String.annotate({
  description:
    "The machine learning domain of the model package you specified.",
  identifier: "Domain",
});

const MetricsSource = Schema.Struct({
  ContentDigest: Schema.optionalKey(
    Schema.String.annotate({
      description: "The digest of the metric source.",
    }).check(Schema.isMaxCodePoints(72), resourcePattern_7),
  ),
  ContentType: Schema.String.annotate({
    description: "The type of content stored in the metric source.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
  S3Uri: Schema.String.annotate({
    description: "The Amazon S3 URI for the metric source.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
}).annotate({
  description: "Represents a Metric Source Object.",
  identifier: "MetricsSource",
});

const FileSource = Schema.Struct({
  ContentDigest: Schema.optionalKey(
    Schema.String.annotate({
      description: "The digest of the file source.",
    }).check(Schema.isMaxCodePoints(72), resourcePattern_7),
  ),
  ContentType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of content stored in the file source.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
  ),
  S3Uri: Schema.String.annotate({
    description: "The Amazon S3 URI for the file source.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
}).annotate({
  description: "Represents a File Source Object.",
  identifier: "FileSource",
});

const DriftCheckBias = Schema.Struct({
  PostTrainingConstraints: Schema.optionalKey(MetricsSource),
  PreTrainingConstraints: Schema.optionalKey(MetricsSource),
  ConfigFile: Schema.optionalKey(FileSource),
}).annotate({
  description:
    "Represents the drift check bias baselines that can be used when the model monitor is set using the model package.",
  identifier: "DriftCheckBias",
});

const DriftCheckExplainability = Schema.Struct({
  Constraints: Schema.optionalKey(MetricsSource),
  ConfigFile: Schema.optionalKey(FileSource),
}).annotate({
  description: "Contains explainability metrics for a model.",
  identifier: "DriftCheckExplainability",
});

const DriftCheckModelDataQuality = Schema.Struct({
  Constraints: Schema.optionalKey(MetricsSource),
  Statistics: Schema.optionalKey(MetricsSource),
}).annotate({
  description:
    "Represents the drift check data quality baselines that can be used when the model monitor is set using the model package.",
  identifier: "DriftCheckModelDataQuality",
});

const DriftCheckModelQuality = Schema.Struct({
  Constraints: Schema.optionalKey(MetricsSource),
  Statistics: Schema.optionalKey(MetricsSource),
}).annotate({
  description:
    "Represents the drift check model quality baselines that can be used when the model monitor is set using the model package.",
  identifier: "DriftCheckModelQuality",
});

const DriftCheckBaselines = Schema.Struct({
  Bias: Schema.optionalKey(DriftCheckBias),
  Explainability: Schema.optionalKey(DriftCheckExplainability),
  ModelDataQuality: Schema.optionalKey(DriftCheckModelDataQuality),
  ModelQuality: Schema.optionalKey(DriftCheckModelQuality),
}).annotate({
  description:
    "Represents the drift check baselines that can be used when the model monitor is set using the model package.",
  identifier: "DriftCheckBaselines",
});

const ResourceInputItems_5 = Schema.Array(ContentType).annotate({
  description: "The supported MIME types for the input data.",
});

const ResourceInputItems_6 = Schema.Array(InferenceInstanceType).annotate({
  description:
    "A list of the instance types that are used to generate inferences in real-time",
});

const ResourceInputItems_7 = Schema.Array(ResponseMIMEType).annotate({
  description: "The supported MIME types for the output data.",
});

const ResourceInputItems_8 = Schema.Array(TransformInstanceType)
  .annotate({
    description:
      "A list of the instance types on which a transformation job can be run or on which an endpoint can be deployed.",
  })
  .check(Schema.isMinLength(1));

const InferenceSpecification = Schema.Struct({
  Containers: Schema.Array(ModelPackageContainerDefinition)
    .annotate({
      description:
        "The Amazon ECR registry path of the Docker image that contains the inference code.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(15), Schema.isUnique()),
  SupportedContentTypes: ResourceInputItems_5,
  SupportedRealtimeInferenceInstanceTypes:
    Schema.optionalKey(ResourceInputItems_6),
  SupportedResponseMIMETypes: ResourceInputItems_7,
  SupportedTransformInstanceTypes: Schema.optionalKey(ResourceInputItems_8),
}).annotate({
  description:
    "Details about inference jobs that can be run with models based on this model package.",
  identifier: "InferenceSpecification",
});

const MetadataProperties = Schema.Struct({
  CommitId: Schema.optionalKey(
    Schema.String.annotate({ description: "The commit ID." }).check(
      Schema.isMaxCodePoints(1024),
      resourcePattern_9,
    ),
  ),
  GeneratedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The entity this entity was generated by.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_9),
  ),
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({ description: "The project ID metadata." }).check(
      Schema.isMaxCodePoints(1024),
      resourcePattern_9,
    ),
  ),
  Repository: Schema.optionalKey(
    Schema.String.annotate({ description: "The repository metadata." }).check(
      Schema.isMaxCodePoints(1024),
      resourcePattern_9,
    ),
  ),
}).annotate({
  description:
    "Metadata properties of the tracking entity, trial, or trial component.",
  identifier: "MetadataProperties",
});

const ModelApprovalStatus = Schema.Literals([
  "Approved",
  "Rejected",
  "PendingManualApproval",
]).annotate({
  description: "The approval status of the model package.",
  identifier: "ModelApprovalStatus",
});

const Bias = Schema.Struct({
  Report: Schema.optionalKey(MetricsSource),
  PreTrainingReport: Schema.optionalKey(MetricsSource),
  PostTrainingReport: Schema.optionalKey(MetricsSource),
}).annotate({
  description: "Contains bias metrics for a model.",
  identifier: "Bias",
});

const Explainability = Schema.Struct({
  Report: Schema.optionalKey(MetricsSource),
}).annotate({
  description: "Contains explainability metrics for a model.",
  identifier: "Explainability",
});

const ModelDataQuality = Schema.Struct({
  Constraints: Schema.optionalKey(MetricsSource),
  Statistics: Schema.optionalKey(MetricsSource),
}).annotate({
  description:
    "Metrics that measure the quality of the input data for a model.",
  identifier: "ModelDataQuality",
});

const ModelQuality = Schema.Struct({
  Constraints: Schema.optionalKey(MetricsSource),
  Statistics: Schema.optionalKey(MetricsSource),
}).annotate({
  description: "Metrics that measure the quality of a model.",
  identifier: "ModelQuality",
});

const ModelMetrics = Schema.Struct({
  Bias: Schema.optionalKey(Bias),
  Explainability: Schema.optionalKey(Explainability),
  ModelDataQuality: Schema.optionalKey(ModelDataQuality),
  ModelQuality: Schema.optionalKey(ModelQuality),
}).annotate({
  description: "A structure that contains model metrics reports.",
  identifier: "ModelMetrics",
});

const ModelPackageDescription = Schema.String.annotate({
  description: "The description of the model package.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_14.annotate({
    expected:
      "a string matching the RegExp [\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*",
    identifier: "ModelPackageDescription",
  }),
);

const ModelPackageGroupName = Schema.String.annotate({
  description: "The name of the model package group.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(170),
  resourcePattern_15.annotate({
    expected:
      "a string matching the RegExp (arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-]*\\/)?([a-zA-Z0-9]([a-zA-Z0-9-]){0,62})(?<!-)$",
    identifier: "ModelPackageGroupName",
  }),
);

const ModelPackageName = Schema.String.annotate({
  description: "The name or arn of the model package.",
  identifier: "ModelPackageName",
});

const SamplePayloadUrl = Schema.String.annotate({
  description:
    "The Amazon Simple Storage Service (Amazon S3) path where the sample payload are stored pointing to single gzip compressed tar archive.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^(https|s3):\\/\\/([^/]+)\\/?(.*)$",
    identifier: "SamplePayloadUrl",
  }),
);

const SkipModelValidation = Schema.Literals(["None", "All"]).annotate({
  description: "Indicates if you want to skip model validation.",
  identifier: "SkipModelValidation",
});

const SourceAlgorithm = Schema.Struct({
  AlgorithmName: Schema.String.annotate({
    description:
      "The name of an algorithm that was used to create the model package. The algorithm must be either an algorithm resource in your Amazon SageMaker account or an algorithm in AWS Marketplace that you are subscribed to.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(170),
    resourcePattern_15,
  ),
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 path where the model artifacts, which result from model training, are stored. This path must point to a single gzip compressed tar archive (.tar.gz suffix).",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  ),
}).annotate({
  description:
    "Specifies an algorithm that was used to create the model package. The algorithm must be either an algorithm resource in your Amazon SageMaker account or an algorithm in AWS Marketplace that you are subscribed to.",
  identifier: "SourceAlgorithm",
});

const SourceAlgorithmSpecification = Schema.Struct({
  SourceAlgorithms: Schema.Array(SourceAlgorithm)
    .annotate({
      description:
        "A list of algorithms that were used to create a model package.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description:
    "Details about the algorithm that was used to create the model package.",
  identifier: "SourceAlgorithmSpecification",
});

const Task = Schema.String.annotate({
  description: "The machine learning task your model package accomplishes.",
  identifier: "Task",
});

const ResourceInputAlternatives = Schema.Literals([
  "MultiRecord",
  "SingleRecord",
]).annotate({
  description:
    "A string that determines the number of records included in a single mini-batch.",
});

const S3DataSource = Schema.Struct({
  S3DataType: Schema.Literals([
    "ManifestFile",
    "S3Prefix",
    "AugmentedManifestFile",
  ]).annotate({ description: "The S3 Data Source Type" }),
  S3Uri: Schema.String.annotate({
    description:
      "Depending on the value specified for the S3DataType, identifies either a key name prefix or a manifest.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
}).annotate({
  description: "Describes the S3 data source.",
  identifier: "S3DataSource",
});

const DataSource = Schema.Struct({ S3DataSource: S3DataSource }).annotate({
  description:
    "Describes the input source of a transform job and the way the transform job consumes it.",
  identifier: "DataSource",
});

const TransformInput = Schema.Struct({
  CompressionType: Schema.optionalKey(
    Schema.Literals(["None", "Gzip"]).annotate({
      description:
        "If your transform data is compressed, specify the compression type. Amazon SageMaker automatically decompresses the data for the transform job accordingly. The default value is None.",
    }),
  ),
  ContentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The multipurpose internet mail extension (MIME) type of the data. Amazon SageMaker uses the MIME type with each http call to transfer data to the transform job.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
  ),
  DataSource: DataSource,
  SplitType: Schema.optionalKey(
    Schema.Literals(["None", "TFRecord", "Line", "RecordIO"]).annotate({
      description:
        "The method to use to split the transform job's data files into smaller batches. ",
    }),
  ),
}).annotate({
  description:
    "Describes the input source of a transform job and the way the transform job consumes it.",
  identifier: "TransformInput",
});

const TransformOutput = Schema.Struct({
  Accept: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The MIME type used to specify the output data. Amazon SageMaker uses the MIME type with each http call to transfer data from the transform job.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the model artifacts at rest using Amazon S3 server-side encryption.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
  S3OutputPath: Schema.String.annotate({
    description:
      "The Amazon S3 path where you want Amazon SageMaker to store the results of the transform job.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  AssembleWith: Schema.optionalKey(
    Schema.Literals(["None", "Line"]).annotate({
      description:
        "Defines how to assemble the results of the transform job as a single S3 object.",
    }),
  ),
}).annotate({
  description: "Describes the results of a transform job.",
  identifier: "TransformOutput",
});

const TransformResources = Schema.Struct({
  InstanceCount: Schema.Number.annotate({
    description:
      "The number of ML compute instances to use in the transform job. For distributed transform jobs, specify a value greater than 1. The default value is 1.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  InstanceType: Schema.String.annotate({
    description: "The ML compute instance type for the transform job.",
  }),
  VolumeKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt model data on the storage volume attached to the ML compute instance(s) that run the batch transform job.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
}).annotate({
  description:
    "Describes the resources, including ML instance types and ML instance count, to use for transform job.",
  identifier: "TransformResources",
});

const TransformJobDefinition = Schema.Struct({
  Environment: Schema.optionalKey(Environment),
  BatchStrategy: Schema.optionalKey(ResourceInputAlternatives),
  MaxConcurrentTransforms: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of parallel requests that can be sent to each instance in a transform job. The default value is 1.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MaxPayloadInMB: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum payload size allowed, in MB. A payload is the data portion of a record (without metadata).",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  TransformInput: TransformInput,
  TransformOutput: TransformOutput,
  TransformResources: TransformResources,
}).annotate({
  description:
    "Defines the input needed to run a transform job using the inference specification specified in the algorithm.",
  identifier: "TransformJobDefinition",
});

const ValidationProfile = Schema.Struct({
  TransformJobDefinition: TransformJobDefinition,
  ProfileName: Schema.String.annotate({
    description: "The name of the profile for the model package.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_11,
  ),
}).annotate({
  description:
    "Contains data, such as the inputs and targeted instance types that are used in the process of validating the model package.",
  identifier: "ValidationProfile",
});

const ValidationSpecification = Schema.Struct({
  ValidationProfiles: Schema.Array(ValidationProfile).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
  ValidationRole: Schema.String.annotate({
    description:
      "The IAM roles to be used for the validation of the model package.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_16,
  ),
}).annotate({
  description:
    "Specifies configurations for one or more transform jobs that Amazon SageMaker runs to test the model package.",
  identifier: "ValidationSpecification",
});

const ApprovalDescription = Schema.String.annotate({
  description: "A description provided for the model approval.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_9.annotate({
    expected: "a string matching the RegExp .*",
    identifier: "ApprovalDescription",
  }),
);

const ModelPackageVersion = Schema.Number.annotate({
  description: "The version of the model package.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "ModelPackageVersion",
  }),
);

const ModelPackageStatusItem = Schema.Struct({
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the overall status is Failed, the reason for the failure.",
    }),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the model package for which the overall status is being reported.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_11,
  ),
  Status: Schema.Literals([
    "NotStarted",
    "Failed",
    "InProgress",
    "Completed",
  ]).annotate({ description: "The current status." }),
}).annotate({
  description: "Represents the overall status of a model package.",
  identifier: "ModelPackageStatusItem",
});

const ModelPackageStatusDetails = Schema.Struct({
  ValidationStatuses: Schema.optionalKey(Schema.Array(ModelPackageStatusItem)),
}).annotate({
  description: "Details about the current status of the model package.",
  identifier: "ModelPackageStatusDetails",
});

const SourceUri = Schema.String.annotate({
  description: "The URI of the source for the model package.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_17.annotate({
    expected:
      "a string matching the RegExp [\\p{L}\\p{M}\\p{Z}\\p{N}\\p{P}]{0,1024}",
    identifier: "SourceUri",
  }),
);

const ModelCard = Schema.Struct({
  ModelCardContent: Schema.String.annotate({
    description: "The content of the model card.",
  }).check(Schema.isMaxCodePoints(100000), resourcePattern_9),
  ModelCardStatus: Schema.Literals([
    "Draft",
    "PendingReview",
    "Approved",
    "Archived",
  ]).annotate({
    description:
      "The approval status of the model card within your organization.",
  }),
}).annotate({
  description: "The model card associated with the model package.",
  identifier: "ModelCard",
});

const SecurityConfig = Schema.Struct({
  KmsKeyId: Schema.String.annotate({
    description:
      "The AWS KMS Key ID (KMSKeyId) used for encryption of model package information.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_18),
}).annotate({
  description:
    "An optional AWS Key Management Service key to encrypt, decrypt, and re-encrypt model package information for regulated workloads with highly sensitive data.",
  identifier: "SecurityConfig",
});

const ModelPackageArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the model package group.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_19.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-cn|-us-gov|-iso-f)?:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-package\\/[\\S]{1,2048}$",
    identifier: "ModelPackageArn",
  }),
);

const CreationTime = Schema.String.annotate({
  description: "The time at which the model package was created.",
  identifier: "CreationTime",
});

const LastModifiedTime = Schema.String.annotate({
  description: "The time at which the model package was last modified.",
  identifier: "LastModifiedTime",
});

const ModelPackageStatus = Schema.Literals([
  "Pending",
  "Deleting",
  "InProgress",
  "Completed",
  "Failed",
]).annotate({
  description: "The current status of the model package.",
  identifier: "ModelPackageStatus",
});

const Environment_1 = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("[\\S\\s]*", "u")),
    ),
    Schema.String.check(Schema.isMaxLength(1024)),
  ),
  Schema.Record(
    Schema.String.check(resourcePattern_2),
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
])
  .annotate({
    description: "Sets the environment variables in the Docker container",
  })
  .check(
    Schema.isMaxProperties(16).annotate({
      expected: "a value with at most 16 entries",
      identifier: "Environment_1",
    }),
  );

const ModelPackageContainerDefinition_1 = Schema.Struct({
  ContainerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description: "The DNS host name for the Docker container.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  ),
  Environment: Schema.optionalKey(Environment_1),
  ModelInput: Schema.optionalKey(ResourceInputProperties),
  Image: Schema.String.annotate({
    description:
      "The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  ImageDigest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An MD5 hash of the training algorithm that identifies the Docker image used for training.",
    }).check(Schema.isMaxCodePoints(72), resourcePattern_7),
  ),
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "A structure with Model Input details.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  ),
  ModelDataSource: Schema.optionalKey(ModelDataSource),
  Framework: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The machine learning framework of the model package container image.",
    }),
  ),
  FrameworkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The framework version of the Model Package Container Image.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(10),
      resourcePattern_8,
    ),
  ),
  NearestModelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model.",
    }),
  ),
}).annotate({
  description: "Describes the Docker container for the model package.",
  identifier: "ModelPackageContainerDefinition_1",
});

const AdditionalInferenceSpecificationDefinition_1 = Schema.Struct({
  Containers: Schema.Array(ModelPackageContainerDefinition_1)
    .annotate({
      description:
        "The Amazon ECR registry path of the Docker image that contains the inference code.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(15)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the additional Inference specification.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_9),
  ),
  Name: Schema.String.annotate({
    description:
      "A unique name to identify the additional inference specification. The name must be unique within the list of your additional inference specifications for a particular model package.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_11,
  ),
  SupportedContentTypes: Schema.optionalKey(ResourceInputItems_1),
  SupportedRealtimeInferenceInstanceTypes:
    Schema.optionalKey(ResourceInputItems_2),
  SupportedResponseMIMETypes: Schema.optionalKey(ResourceInputItems_3),
  SupportedTransformInstanceTypes: Schema.optionalKey(ResourceInputItems_4),
}).annotate({
  description:
    "Additional Inference Specification specifies details about inference jobs that can be run with models based on this model package.AdditionalInferenceSpecifications can be added to existing model packages using AdditionalInferenceSpecificationsToAdd.",
  identifier: "AdditionalInferenceSpecificationDefinition_1",
});

const AdditionalInferenceSpecifications_1 = Schema.Array(
  AdditionalInferenceSpecificationDefinition_1,
)
  .annotate({
    description: "An array of additional Inference Specification objects.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(15).annotate({
      expected: "a value with a length of at most 15",
      identifier: "AdditionalInferenceSpecifications_1",
    }),
  );

const CustomerMetadataProperties_1 = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]{1,256})$",
          "u",
        ),
      ),
    ),
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(256)),
  ),
  Schema.Record(
    Schema.String.check(resourcePattern_13),
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
])
  .annotate({
    description:
      "The metadata properties associated with the model package versions.",
  })
  .check(
    Schema.isMinProperties(1),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "CustomerMetadataProperties_1",
    }),
  );

const InferenceSpecification_1 = Schema.Struct({
  Containers: Schema.Array(ModelPackageContainerDefinition_1)
    .annotate({
      description:
        "The Amazon ECR registry path of the Docker image that contains the inference code.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(15), Schema.isUnique()),
  SupportedContentTypes: ResourceInputItems_5,
  SupportedRealtimeInferenceInstanceTypes:
    Schema.optionalKey(ResourceInputItems_6),
  SupportedResponseMIMETypes: ResourceInputItems_7,
  SupportedTransformInstanceTypes: Schema.optionalKey(ResourceInputItems_8),
}).annotate({
  description:
    "Details about inference jobs that can be run with models based on this model package.",
  identifier: "InferenceSpecification_1",
});

const TransformJobDefinition_1 = Schema.Struct({
  Environment: Schema.optionalKey(Environment_1),
  BatchStrategy: Schema.optionalKey(ResourceInputAlternatives),
  MaxConcurrentTransforms: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of parallel requests that can be sent to each instance in a transform job. The default value is 1.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MaxPayloadInMB: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum payload size allowed, in MB. A payload is the data portion of a record (without metadata).",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  TransformInput: TransformInput,
  TransformOutput: TransformOutput,
  TransformResources: TransformResources,
}).annotate({
  description:
    "Defines the input needed to run a transform job using the inference specification specified in the algorithm.",
  identifier: "TransformJobDefinition_1",
});

const ValidationProfile_1 = Schema.Struct({
  TransformJobDefinition: TransformJobDefinition_1,
  ProfileName: Schema.String.annotate({
    description: "The name of the profile for the model package.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_11,
  ),
}).annotate({
  description:
    "Contains data, such as the inputs and targeted instance types that are used in the process of validating the model package.",
  identifier: "ValidationProfile_1",
});

const ValidationSpecification_1 = Schema.Struct({
  ValidationProfiles: Schema.Array(ValidationProfile_1).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
  ValidationRole: Schema.String.annotate({
    description:
      "The IAM roles to be used for the validation of the model package.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_16,
  ),
}).annotate({
  description:
    "Specifies configurations for one or more transform jobs that Amazon SageMaker runs to test the model package.",
  identifier: "ValidationSpecification_1",
});

export type AWSModelPackageProps = typeof AWSModelPackagePropsSchema.Type;

export const AWSModelPackageResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "modelpackage",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ModelPackageGroupName"],
        ["ModelPackageDescription"],
        ["InferenceSpecification"],
        ["ValidationSpecification"],
        ["SourceAlgorithmSpecification"],
        ["MetadataProperties"],
        ["ModelMetrics"],
        ["ClientToken"],
        ["DriftCheckBaselines"],
        ["Domain"],
        ["Task"],
        ["SamplePayloadUrl"],
        ["SecurityConfig"],
      ],
    },
    primaryIdentifier: ["/properties/ModelPackageArn"],
  });

export const AWSModelPackagePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(ResourceInputItems),
    AdditionalInferenceSpecifications: Schema.optionalKey(
      AdditionalInferenceSpecifications,
    ),
    CertifyForMarketplace: Schema.optionalKey(CertifyForMarketplace),
    ClientToken: Schema.optionalKey(ClientToken),
    CustomerMetadataProperties: Schema.optionalKey(CustomerMetadataProperties),
    Domain: Schema.optionalKey(Domain),
    DriftCheckBaselines: Schema.optionalKey(DriftCheckBaselines),
    InferenceSpecification: Schema.optionalKey(InferenceSpecification),
    MetadataProperties: Schema.optionalKey(MetadataProperties),
    ModelApprovalStatus: Schema.optionalKey(ModelApprovalStatus),
    ModelMetrics: Schema.optionalKey(ModelMetrics),
    ModelPackageDescription: Schema.optionalKey(ModelPackageDescription),
    ModelPackageGroupName: Schema.optionalKey(ModelPackageGroupName),
    ModelPackageName: Schema.optionalKey(ModelPackageName),
    SamplePayloadUrl: Schema.optionalKey(SamplePayloadUrl),
    SkipModelValidation: Schema.optionalKey(SkipModelValidation),
    SourceAlgorithmSpecification: Schema.optionalKey(
      SourceAlgorithmSpecification,
    ),
    Task: Schema.optionalKey(Task),
    ValidationSpecification: Schema.optionalKey(ValidationSpecification),
    ApprovalDescription: Schema.optionalKey(ApprovalDescription),
    ModelPackageVersion: Schema.optionalKey(ModelPackageVersion),
    AdditionalInferenceSpecificationsToAdd: Schema.optionalKey(
      AdditionalInferenceSpecifications,
    ),
    ModelPackageStatusDetails: Schema.optionalKey(ModelPackageStatusDetails),
    SourceUri: Schema.optionalKey(SourceUri),
    ModelCard: Schema.optionalKey(ModelCard),
    SecurityConfig: Schema.optionalKey(SecurityConfig),
  }),
  AWSModelPackageResourceSchema,
);

export type AWSModelPackageOutputs = typeof AWSModelPackageOutputsSchema.Type;

export const AWSModelPackageOutputsSchema = Schema.Struct({
  ModelPackageArn: Schema.optionalKey(ModelPackageArn),
  CreationTime: Schema.optionalKey(CreationTime),
  LastModifiedTime: Schema.optionalKey(LastModifiedTime),
  ModelPackageStatus: Schema.optionalKey(ModelPackageStatus),
});

export type AWSModelPackageRequest = typeof AWSModelPackageRequestSchema.Type;

export const AWSModelPackageRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(ResourceInputItems),
  AdditionalInferenceSpecifications: Schema.optionalKey(
    AdditionalInferenceSpecifications_1,
  ),
  CertifyForMarketplace: Schema.optionalKey(CertifyForMarketplace),
  ClientToken: Schema.optionalKey(ClientToken),
  CustomerMetadataProperties: Schema.optionalKey(CustomerMetadataProperties_1),
  Domain: Schema.optionalKey(Domain),
  DriftCheckBaselines: Schema.optionalKey(DriftCheckBaselines),
  InferenceSpecification: Schema.optionalKey(InferenceSpecification_1),
  MetadataProperties: Schema.optionalKey(MetadataProperties),
  ModelApprovalStatus: Schema.optionalKey(ModelApprovalStatus),
  ModelMetrics: Schema.optionalKey(ModelMetrics),
  ModelPackageDescription: Schema.optionalKey(ModelPackageDescription),
  ModelPackageGroupName: Schema.optionalKey(ModelPackageGroupName),
  ModelPackageName: Schema.optionalKey(ModelPackageName),
  SamplePayloadUrl: Schema.optionalKey(SamplePayloadUrl),
  SkipModelValidation: Schema.optionalKey(SkipModelValidation),
  SourceAlgorithmSpecification: Schema.optionalKey(
    SourceAlgorithmSpecification,
  ),
  Task: Schema.optionalKey(Task),
  ValidationSpecification: Schema.optionalKey(ValidationSpecification_1),
  ApprovalDescription: Schema.optionalKey(ApprovalDescription),
  ModelPackageVersion: Schema.optionalKey(ModelPackageVersion),
  AdditionalInferenceSpecificationsToAdd: Schema.optionalKey(
    AdditionalInferenceSpecifications_1,
  ),
  ModelPackageStatusDetails: Schema.optionalKey(ModelPackageStatusDetails),
  SourceUri: Schema.optionalKey(SourceUri),
  ModelCard: Schema.optionalKey(ModelCard),
  SecurityConfig: Schema.optionalKey(SecurityConfig),
});

/**
 * The AWSModelPackageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelPackageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("modelpackage"),
});

/**
 * The AWSModelPackageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelPackageResource<
  Props = AWSModelPackageProps,
> extends ResourceDeclaration<
  typeof AWSModelPackageResourceTypeSchema.Type,
  Props
> {
  /**
   * The ModelPackageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelPackageArn() {
    return this.readOutput(
      "ModelPackageArn",
      Schema.requiredKey(AWSModelPackageOutputsSchema.fields.ModelPackageArn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSModelPackageOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSModelPackageOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The ModelPackageStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelPackageStatus() {
    return this.readOutput(
      "ModelPackageStatus",
      Schema.requiredKey(
        AWSModelPackageOutputsSchema.fields.ModelPackageStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelPackageOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSModelPackageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSModelPackageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelPackageDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSModelPackageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelPackageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelPackageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelPackageResource(fields);
}

/**
 * The AWSModelPackage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModelPackage = Effect.fn("AWSModelPackage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSModelPackageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSModelPackagePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSModelPackageResourceTypeSchema,
    {
      propsSchema: AWSModelPackagePropsSchema,
      requestSchema: AWSModelPackageRequestSchema,
      outputsSchema: AWSModelPackageOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSModelPackageResource = createAWSModelPackageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
