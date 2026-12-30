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
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/[a-zA-Z0-9](-*[a-zA-Z0-9.])*",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/])\\/?(.*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]([\\-a-zA-Z0-9]*[a-zA-Z0-9])?", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:inference-experiment\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const EndpointName = Schema.String.annotate({
  description: "The name of the endpoint used to run the inference experiment.",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*",
    identifier: "EndpointName",
  }),
);

const InferenceExperimentSchedule = Schema.Struct({
  StartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp at which the inference experiment started or will start.",
    }),
  ),
  EndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp at which the inference experiment ended or will end.",
    }),
  ),
}).annotate({
  description:
    "The duration for which you want the inference experiment to run.",
  identifier: "InferenceExperimentSchedule",
});

const CaptureContentTypeHeader = Schema.Struct({
  CsvContentTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "The list of all content type headers that SageMaker will treat as CSV and capture accordingly.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ),
  JsonContentTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "The list of all content type headers that SageMaker will treat as JSON and capture accordingly.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ),
}).annotate({
  description:
    "Configuration specifying how to treat different headers. If no headers are specified SageMaker will by default base64 encode when capturing the data.",
  identifier: "CaptureContentTypeHeader",
});

const DataStorageConfig = Schema.Struct({
  Destination: Schema.String.annotate({
    description:
      "The Amazon S3 bucket where the inference request and response data is stored.",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_3),
  KmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service key that Amazon SageMaker uses to encrypt captured data at rest using Amazon S3 server-side encryption.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
  ContentType: Schema.optionalKey(CaptureContentTypeHeader),
}).annotate({
  description:
    "The Amazon S3 location and configuration for storing inference request and response data.",
  identifier: "DataStorageConfig",
});

const RealTimeInferenceConfig = Schema.Struct({
  InstanceType: Schema.String.annotate({
    description: "The instance type the model is deployed to.",
  }),
  InstanceCount: Schema.Number.annotate({
    description:
      "The number of instances of the type specified by InstanceType.",
  }).check(Schema.isInt()),
}).annotate({
  description:
    "The infrastructure configuration for deploying the model to a real-time inference endpoint.",
  identifier: "RealTimeInferenceConfig",
});

const ModelInfrastructureConfig = Schema.Struct({
  InfrastructureType: Schema.Literal("RealTimeInference").annotate({
    description: "The type of the inference experiment that you want to run.",
  }),
  RealTimeInferenceConfig: RealTimeInferenceConfig,
}).annotate({
  description:
    "The configuration for the infrastructure that the model will be deployed to.",
  identifier: "ModelInfrastructureConfig",
});

const ModelVariantConfig = Schema.Struct({
  ModelName: Schema.String.annotate({
    description: "The name of the Amazon SageMaker Model entity.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_1),
  VariantName: Schema.String.annotate({
    description: "The name of the variant.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  InfrastructureConfig: ModelInfrastructureConfig,
}).annotate({
  description: "Contains information about the deployment options of a model.",
  identifier: "ModelVariantConfig",
});

const ShadowModelVariantConfig = Schema.Struct({
  ShadowModelVariantName: Schema.String.annotate({
    description: "The name of the shadow variant.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  SamplingPercentage: Schema.Number.annotate({
    description:
      "The percentage of inference requests that Amazon SageMaker replicates from the production variant to the shadow variant.",
  }).check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)),
}).annotate({
  description: "The name and sampling percentage of a shadow variant.",
  identifier: "ShadowModelVariantConfig",
});

const ShadowModeConfig = Schema.Struct({
  SourceModelVariantName: Schema.String.annotate({
    description:
      "The name of the production variant, which takes all the inference requests.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  ShadowModelVariants: Schema.Array(ShadowModelVariantConfig)
    .annotate({ description: "List of shadow variant configurations." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description:
    "The configuration of ShadowMode inference experiment type. Use this field to specify a production variant which takes all the inference requests, and a shadow variant to which Amazon SageMaker replicates a percentage of the inference requests. For the shadow variant also specify the percentage of requests that Amazon SageMaker replicates.",
  identifier: "ShadowModeConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_6),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name for the inference experiment.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(120)),
  Type: Schema.Literal("ShadowMode").annotate({
    description: "The type of the inference experiment that you want to run.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the inference experiment.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker can assume to access model artifacts and container images, and manage Amazon SageMaker Inference endpoints for model deployment.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
  EndpointName: EndpointName,
  Schedule: Schema.optionalKey(InferenceExperimentSchedule),
  KmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt data on the storage volume attached to the ML compute instance that hosts the endpoint.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
  DataStorageConfig: Schema.optionalKey(DataStorageConfig),
  ModelVariants: Schema.Array(ModelVariantConfig)
    .annotate({
      description:
        "An array of ModelVariantConfig objects. Each ModelVariantConfig object in the array describes the infrastructure configuration for the corresponding variant.",
    })
    .check(Schema.isMaxLength(2)),
  ShadowModeConfig: Schema.optionalKey(ShadowModeConfig),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  StatusReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The error message or client-specified reason from the StopInferenceExperiment API, that explains the status of the inference experiment.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  DesiredState: Schema.optionalKey(
    Schema.Literals(["Running", "Completed", "Cancelled"]).annotate({
      description:
        "The desired state of the experiment after starting or stopping operation.",
    }),
  ),
});

const EndpointMetadata = Schema.Struct({
  EndpointName: EndpointName,
  EndpointConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the endpoint configuration.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_1),
  ),
  EndpointStatus: Schema.optionalKey(
    Schema.Literals([
      "Creating",
      "Updating",
      "SystemUpdating",
      "RollingBack",
      "InService",
      "OutOfService",
      "Deleting",
      "Failed",
    ]).annotate({
      description:
        "The status of the endpoint. For possible values of the status of an endpoint.",
    }),
  ),
}).annotate({
  description:
    "The metadata of the endpoint on which the inference experiment ran.",
  identifier: "EndpointMetadata",
});

export type AWSInferenceExperimentProps =
  typeof AWSInferenceExperimentPropsSchema.Type;

export const AWSInferenceExperimentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "inferenceexperiment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Type"],
        ["RoleArn"],
        ["EndpointName"],
        ["KmsKey"],
      ],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSInferenceExperimentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInferenceExperimentResourceSchema,
);

export type AWSInferenceExperimentOutputs =
  typeof AWSInferenceExperimentOutputsSchema.Type;

export const AWSInferenceExperimentOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the inference experiment.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(256),
      resourcePattern_8,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp at which you created the inference experiment.",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp at which you last modified the inference experiment.",
    }),
  ),
  EndpointMetadata: Schema.optionalKey(EndpointMetadata),
  Status: Schema.optionalKey(
    Schema.Literals([
      "Creating",
      "Created",
      "Updating",
      "Starting",
      "Stopping",
      "Running",
      "Completed",
      "Cancelled",
    ]).annotate({ description: "The status of the inference experiment." }),
  ),
  Name: Schema.String.annotate({
    description: "The name for the inference experiment.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(120)),
});

export type AWSInferenceExperimentRequest =
  typeof AWSInferenceExperimentRequestSchema.Type;

export const AWSInferenceExperimentRequestSchema = ResourceInputProperties;

/**
 * The AWSInferenceExperimentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInferenceExperimentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("inferenceexperiment"),
});

/**
 * The AWSInferenceExperimentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInferenceExperimentResource<
  Props = AWSInferenceExperimentProps,
> extends ResourceDeclaration<
  typeof AWSInferenceExperimentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInferenceExperimentOutputsSchema.fields.Arn),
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
        AWSInferenceExperimentOutputsSchema.fields.CreationTime,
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
        AWSInferenceExperimentOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The EndpointMetadata getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointMetadata() {
    return this.readOutput(
      "EndpointMetadata",
      Schema.requiredKey(
        AWSInferenceExperimentOutputsSchema.fields.EndpointMetadata,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSInferenceExperimentOutputsSchema.fields.Status),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSInferenceExperimentOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInferenceExperimentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSInferenceExperimentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInferenceExperimentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInferenceExperimentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInferenceExperimentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInferenceExperimentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInferenceExperimentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInferenceExperimentResource(fields);
}

/**
 * The AWSInferenceExperiment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInferenceExperiment = Effect.fn("AWSInferenceExperiment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInferenceExperimentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInferenceExperimentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInferenceExperimentResourceTypeSchema,
      {
        propsSchema: AWSInferenceExperimentPropsSchema,
        requestSchema: AWSInferenceExperimentRequestSchema,
        outputsSchema: AWSInferenceExperimentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInferenceExperimentResource =
      createAWSInferenceExperimentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
