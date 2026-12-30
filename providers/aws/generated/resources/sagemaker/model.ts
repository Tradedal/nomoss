// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputProperties = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description:
    "The environment variables to set in the Docker container. Don't include any sensitive data in your environment variables.\n\nThe maximum length of each key and value in the Environment map is 1024 bytes. The maximum length of all keys and values in the map, combined, is 32 KB. If you pass multiple containers to a CreateModel request, then the maximum length of all of their maps, combined, is also 32 KB.",
});

const RepositoryAuthConfig = Schema.Struct({
  RepositoryCredentialsProviderArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an AWS Lambda function that provides credentials to authenticate to the private Docker registry where your model image is hosted. For information about how to create an AWS Lambda function, see [Create a Lambda function with the console](https://docs.aws.amazon.com/lambda/latest/dg/getting-started-create-function.html) in the AWS Lambda Developer Guide",
  }),
}).annotate({
  description:
    "Specifies an authentication configuration for the private docker registry where your model image is hosted. Specify a value for this property only if you specified `Vpc` as the value for the `RepositoryAccessMode` field of the `ImageConfig` object that you passed to a call to `CreateModel` and the private Docker registry where the model image is hosted requires authentication.",
  identifier: "RepositoryAuthConfig",
});

const ImageConfig = Schema.Struct({
  RepositoryAccessMode: Schema.Literals(["Platform", "Vpc"]).annotate({
    description:
      "Set this to one of the following values: Platform - The model image is hosted in Amazon ECR. Vpc - The model image is hosted in a private Docker registry in your VPC.",
  }),
  RepositoryAuthConfig: Schema.optionalKey(RepositoryAuthConfig),
}).annotate({
  description:
    "Specifies whether the model container is in Amazon ECR or a private Docker registry accessible from your Amazon Virtual Private Cloud (VPC).",
  identifier: "ImageConfig",
});

const ResourceInputAlternatives = Schema.Literals([
  "SingleModel",
  "MultiModel",
]).annotate({
  description: "Whether the container hosts a single model or multiple models.",
});

const HubAccessConfig = Schema.Struct({
  HubContentArn: Schema.String.annotate({
    description:
      "The ARN of the hub content for which deployment access is allowed.",
  }),
}).annotate({
  description:
    "Configuration information specifying which hub contents have accessible deployment options.",
  identifier: "HubAccessConfig",
});

const ModelAccessConfig = Schema.Struct({
  AcceptEula: Schema.Boolean.annotate({
    description:
      "Specifies agreement to the model end-user license agreement (EULA). The `AcceptEula` value must be explicitly defined as `True` in order to accept the EULA that this model requires. You are responsible for reviewing and complying with any applicable license terms and making sure they are acceptable for your use case before downloading or using a model.",
  }),
}).annotate({
  description:
    "The access configuration file to control access to the ML model. You can explicitly accept the model end-user license agreement (EULA) within the `ModelAccessConfig`.",
  identifier: "ModelAccessConfig",
});

const S3DataSource = Schema.Struct({
  CompressionType: Schema.Literals(["None", "Gzip"]).annotate({
    description: "Specifies how the ML model data is prepared.",
  }),
  HubAccessConfig: Schema.optionalKey(HubAccessConfig),
  ModelAccessConfig: Schema.optionalKey(ModelAccessConfig),
  S3DataType: Schema.Literals(["S3Prefix", "S3Object"]).annotate({
    description: "Specifies the type of ML model data to deploy.",
  }),
  S3Uri: Schema.String.annotate({
    description: "Specifies the S3 path of ML model data to deploy.",
  }),
}).annotate({
  description: "Specifies the S3 location of ML model data to deploy.",
  identifier: "S3DataSource",
});

const ModelDataSource = Schema.Struct({ S3DataSource: S3DataSource }).annotate({
  description:
    "Specifies the location of ML model data to deploy. If specified, you must specify one and only one of the available data sources.",
  identifier: "ModelDataSource",
});

const MultiModelConfig = Schema.Struct({
  ModelCacheSetting: Schema.optionalKey(
    Schema.Literals(["Enabled", "Disabled"]).annotate({
      description:
        "Whether to cache models for a multi-model endpoint. By default, multi-model endpoints cache models so that a model does not have to be loaded into memory each time it is invoked. Some use cases do not benefit from model caching. For example, if an endpoint hosts a large number of models that are each invoked infrequently, the endpoint might perform better if you disable model caching. To disable model caching, set the value of this parameter to `Disabled`.",
    }),
  ),
}).annotate({
  description: "Specifies additional configuration for multi-model endpoints.",
  identifier: "MultiModelConfig",
});

const ContainerDefinition = Schema.Struct({
  ContainerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This parameter is ignored for models that contain only a PrimaryContainer.\n\nWhen a ContainerDefinition is part of an inference pipeline, the value of the parameter uniquely identifies the container for the purposes of logging and metrics. For information, see [Use Logs and Metrics to Monitor an Inference Pipeline](https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipeline-logs-metrics.html). If you don't specify a value for this parameter for a ContainerDefinition that is part of an inference pipeline, a unique name is automatically assigned based on the position of the ContainerDefinition in the pipeline. If you specify a value for the ContainerHostName for any ContainerDefinition that is part of an inference pipeline, you must specify a value for the ContainerHostName parameter of every ContainerDefinition in that pipeline.",
    }),
  ),
  Environment: Schema.optionalKey(ResourceInputProperties),
  Image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path where inference code is stored. This can be either in Amazon EC2 Container Registry or in a Docker registry that is accessible from the same VPC that you configure for your endpoint. If you are using your own custom algorithm instead of an algorithm provided by SageMaker, the inference code must meet SageMaker requirements. SageMaker supports both registry/repository[:tag] and registry/repository[@digest] image path formats. For more information, see [Using Your Own Algorithms with Amazon SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms.html).",
    }),
  ),
  ImageConfig: Schema.optionalKey(ImageConfig),
  InferenceSpecificationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inference specification name in the model package version.",
    }),
  ),
  Mode: Schema.optionalKey(ResourceInputAlternatives),
  ModelDataSource: Schema.optionalKey(ModelDataSource),
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 path where the model artifacts, which result from model training, are stored. This path must point to a single gzip compressed tar archive (.tar.gz suffix). The S3 path is required for SageMaker built-in algorithms, but not if you use your own algorithms. For more information on built-in algorithms, see [Common Parameters](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-algo-docker-registry-paths.html).\n\nIf you provide a value for this parameter, SageMaker uses AWS Security Token Service to download model artifacts from the S3 path you provide. AWS STS is activated in your AWS account by default. If you previously deactivated AWS STS for a region, you need to reactivate AWS STS for that region. For more information, see [Activating and Deactivating AWS STS in an AWS Region](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html) in the AWS Identity and Access Management User Guide",
    }),
  ),
  ModelPackageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name or Amazon Resource Name (ARN) of the model package to use to create the model.",
    }),
  ),
  MultiModelConfig: Schema.optionalKey(MultiModelConfig),
}).annotate({
  description: "Describes the container, as part of model definition.",
  identifier: "ContainerDefinition",
});

const InferenceExecutionConfig = Schema.Struct({
  Mode: Schema.Literals(["Serial", "Direct"]).annotate({
    description: "How containers in a multi-container are run.",
  }),
}).annotate({
  description:
    "Specifies details about how containers in a multi-container endpoint are run.",
  identifier: "InferenceExecutionConfig",
});

const ContainerDefinition_1 = Schema.Struct({
  ContainerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This parameter is ignored for models that contain only a PrimaryContainer.\n\nWhen a ContainerDefinition is part of an inference pipeline, the value of the parameter uniquely identifies the container for the purposes of logging and metrics. For information, see [Use Logs and Metrics to Monitor an Inference Pipeline](https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipeline-logs-metrics.html). If you don't specify a value for this parameter for a ContainerDefinition that is part of an inference pipeline, a unique name is automatically assigned based on the position of the ContainerDefinition in the pipeline. If you specify a value for the ContainerHostName for any ContainerDefinition that is part of an inference pipeline, you must specify a value for the ContainerHostName parameter of every ContainerDefinition in that pipeline.",
    }),
  ),
  Environment: Schema.optionalKey(ResourceInputProperties),
  Image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path where inference code is stored. This can be either in Amazon EC2 Container Registry or in a Docker registry that is accessible from the same VPC that you configure for your endpoint. If you are using your own custom algorithm instead of an algorithm provided by SageMaker, the inference code must meet SageMaker requirements. SageMaker supports both registry/repository[:tag] and registry/repository[@digest] image path formats. For more information, see [Using Your Own Algorithms with Amazon SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms.html).",
    }),
  ),
  ImageConfig: Schema.optionalKey(ImageConfig),
  InferenceSpecificationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inference specification name in the model package version.",
    }),
  ),
  Mode: Schema.optionalKey(ResourceInputAlternatives),
  ModelDataSource: Schema.optionalKey(ModelDataSource),
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 path where the model artifacts, which result from model training, are stored. This path must point to a single gzip compressed tar archive (.tar.gz suffix). The S3 path is required for SageMaker built-in algorithms, but not if you use your own algorithms. For more information on built-in algorithms, see [Common Parameters](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-algo-docker-registry-paths.html).\n\nIf you provide a value for this parameter, SageMaker uses AWS Security Token Service to download model artifacts from the S3 path you provide. AWS STS is activated in your AWS account by default. If you previously deactivated AWS STS for a region, you need to reactivate AWS STS for that region. For more information, see [Activating and Deactivating AWS STS in an AWS Region](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html) in the AWS Identity and Access Management User Guide",
    }),
  ),
  ModelPackageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name or Amazon Resource Name (ARN) of the model package to use to create the model.",
    }),
  ),
  MultiModelConfig: Schema.optionalKey(MultiModelConfig),
}).annotate({
  description: "Describes the container, as part of model definition.",
  identifier: "ContainerDefinition_1",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The tag key. Tag keys must be unique per resource.",
  }),
  Key: Schema.String.annotate({ description: "The tag value." }),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "An array of key-value pairs. You can use tags to categorize your AWS resources in different ways, for example, by purpose, owner, or environment. For more information, see [Tagging AWS Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).",
});

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.Array(Schema.String).annotate({
    description:
      "The VPC security group IDs, in the form `sg-xxxxxxxx`. Specify the security groups for the VPC that is specified in the `Subnets` field.",
  }),
  Subnets: Schema.Array(Schema.String).annotate({
    description:
      "The ID of the subnets in the VPC to which you want to connect your training job or model. For information about the availability of specific instance types, see [Supported Instance Types and Availability Zones](https://docs.aws.amazon.com/sagemaker/latest/dg/instance-types-az.html).",
  }),
}).annotate({
  description:
    "Specifies an Amazon Virtual Private Cloud (VPC) that your SageMaker jobs, hosted models, and compute resources have access to. You can control access to and from your resources by configuring a VPC. For more information, see [Give SageMaker Access to Resources in your Amazon VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/infrastructure-give-access.html).",
  identifier: "VpcConfig",
});

const ContainerDefinition_2 = Schema.Struct({
  ContainerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This parameter is ignored for models that contain only a PrimaryContainer.\n\nWhen a ContainerDefinition is part of an inference pipeline, the value of the parameter uniquely identifies the container for the purposes of logging and metrics. For information, see [Use Logs and Metrics to Monitor an Inference Pipeline](https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipeline-logs-metrics.html). If you don't specify a value for this parameter for a ContainerDefinition that is part of an inference pipeline, a unique name is automatically assigned based on the position of the ContainerDefinition in the pipeline. If you specify a value for the ContainerHostName for any ContainerDefinition that is part of an inference pipeline, you must specify a value for the ContainerHostName parameter of every ContainerDefinition in that pipeline.",
    }),
  ),
  Environment: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The environment variables to set in the Docker container. Don't include any sensitive data in your environment variables.\n\nThe maximum length of each key and value in the Environment map is 1024 bytes. The maximum length of all keys and values in the map, combined, is 32 KB. If you pass multiple containers to a CreateModel request, then the maximum length of all of their maps, combined, is also 32 KB.",
    }),
  ),
  Image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path where inference code is stored. This can be either in Amazon EC2 Container Registry or in a Docker registry that is accessible from the same VPC that you configure for your endpoint. If you are using your own custom algorithm instead of an algorithm provided by SageMaker, the inference code must meet SageMaker requirements. SageMaker supports both registry/repository[:tag] and registry/repository[@digest] image path formats. For more information, see [Using Your Own Algorithms with Amazon SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms.html).",
    }),
  ),
  ImageConfig: Schema.optionalKey(ImageConfig),
  InferenceSpecificationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inference specification name in the model package version.",
    }),
  ),
  Mode: Schema.optionalKey(ResourceInputAlternatives),
  ModelDataSource: Schema.optionalKey(ModelDataSource),
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 path where the model artifacts, which result from model training, are stored. This path must point to a single gzip compressed tar archive (.tar.gz suffix). The S3 path is required for SageMaker built-in algorithms, but not if you use your own algorithms. For more information on built-in algorithms, see [Common Parameters](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-algo-docker-registry-paths.html).\n\nIf you provide a value for this parameter, SageMaker uses AWS Security Token Service to download model artifacts from the S3 path you provide. AWS STS is activated in your AWS account by default. If you previously deactivated AWS STS for a region, you need to reactivate AWS STS for that region. For more information, see [Activating and Deactivating AWS STS in an AWS Region](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html) in the AWS Identity and Access Management User Guide",
    }),
  ),
  ModelPackageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name or Amazon Resource Name (ARN) of the model package to use to create the model.",
    }),
  ),
  MultiModelConfig: Schema.optionalKey(MultiModelConfig),
}).annotate({
  description: "Describes the container, as part of model definition.",
  identifier: "ContainerDefinition_2",
});

export type AWSModelProps = typeof AWSModelPropsSchema.Type;

export const AWSModelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "model",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ExecutionRoleArn"],
      ["EnableNetworkIsolation"],
      ["InferenceExecutionConfig"],
      ["PrimaryContainer"],
      ["ModelName"],
      ["VpcConfig"],
      ["Containers"],
    ],
  },
  primaryIdentifier: ["/properties/ModelArn"],
});

export const AWSModelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Containers: Schema.optionalKey(
      Schema.Array(ContainerDefinition).annotate({
        description: "Specifies the containers in the inference pipeline.",
      }),
    ),
    EnableNetworkIsolation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Isolates the model container. No inbound or outbound network calls can be made to or from the model container.",
      }),
    ),
    ExecutionRoleArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the IAM role that you specified for the model.",
      }),
    ),
    InferenceExecutionConfig: Schema.optionalKey(InferenceExecutionConfig),
    ModelName: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the new model." }),
    ),
    PrimaryContainer: Schema.optionalKey(ContainerDefinition_1),
    Tags: Schema.optionalKey(ResourceInputItems),
    VpcConfig: Schema.optionalKey(VpcConfig),
  }),
  AWSModelResourceSchema,
);

export type AWSModelOutputs = typeof AWSModelOutputsSchema.Type;

export const AWSModelOutputsSchema = Schema.Struct({
  ModelArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the model.",
    }),
  ),
});

export type AWSModelRequest = typeof AWSModelRequestSchema.Type;

export const AWSModelRequestSchema = Schema.Struct({
  Containers: Schema.optionalKey(
    Schema.Array(ContainerDefinition_2).annotate({
      description: "Specifies the containers in the inference pipeline.",
    }),
  ),
  EnableNetworkIsolation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Isolates the model container. No inbound or outbound network calls can be made to or from the model container.",
    }),
  ),
  ExecutionRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role that you specified for the model.",
    }),
  ),
  InferenceExecutionConfig: Schema.optionalKey(InferenceExecutionConfig),
  ModelName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the new model." }),
  ),
  PrimaryContainer: Schema.optionalKey(ContainerDefinition_2),
  Tags: Schema.optionalKey(ResourceInputItems),
  VpcConfig: Schema.optionalKey(VpcConfig),
});

/**
 * The AWSModelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("model"),
});

/**
 * The AWSModelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelResource<
  Props = AWSModelProps,
> extends ResourceDeclaration<typeof AWSModelResourceTypeSchema.Type, Props> {
  /**
   * The ModelArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelArn() {
    return this.readOutput(
      "ModelArn",
      Schema.requiredKey(AWSModelOutputsSchema.fields.ModelArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSModelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSModelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSModelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelResource(fields);
}

/**
 * The AWSModel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModel = Effect.fn("AWSModel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSModelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSModelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSModelResourceTypeSchema, {
    propsSchema: AWSModelPropsSchema,
    requestSchema: AWSModelRequestSchema,
    outputsSchema: AWSModelOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSModelResource = createAWSModelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
