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
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\S]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]{1,1024}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\S\\s]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(?!\\s*$).+", "u"),
);

const InferenceComponentName = Schema.String.annotate({
  description: "The name of the inference component",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "InferenceComponentName",
  }),
);

const EndpointArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the endpoint the inference component is associated with",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "EndpointArn",
  }),
);

const EndpointName = Schema.String.annotate({
  description:
    "The name of the endpoint the inference component is associated with",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "EndpointName",
  }),
);

const VariantName = Schema.String.annotate({
  description:
    "The name of the endpoint variant the inference component is associated with",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "VariantName",
  }),
);

const ModelName = Schema.String.annotate({
  description: "The name of the model to use with the inference component",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "ModelName",
  }),
);

const BaseInferenceComponentName = Schema.String.annotate({
  description: "The name of the base inference component",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "BaseInferenceComponentName",
  }),
);

const ContainerImage = Schema.String.annotate({
  description:
    "The image to use for the container that will be materialized for the inference component",
}).check(
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp [\\S]+",
    identifier: "ContainerImage",
  }),
);

const Timestamp = Schema.String.annotate({ identifier: "Timestamp" });

const DeployedImage = Schema.Struct({
  SpecifiedImage: Schema.optionalKey(ContainerImage),
  ResolvedImage: Schema.optionalKey(ContainerImage),
  ResolutionTime: Schema.optionalKey(Timestamp),
}).annotate({ description: "", identifier: "DeployedImage" });

const Url = Schema.String.check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^(https|s3):\\/\\/([^/]+)\\/?(.*)$",
    identifier: "Url",
  }),
);

const EnvironmentMap = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_5),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_5),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({
    description: "Environment variables to specify on the container",
  })
  .check(
    Schema.isMaxProperties(16).annotate({
      expected: "a value with at most 16 entries",
      identifier: "EnvironmentMap",
    }),
  );

const InferenceComponentContainerSpecification = Schema.Struct({
  DeployedImage: Schema.optionalKey(DeployedImage),
  Image: Schema.optionalKey(ContainerImage),
  ArtifactUrl: Schema.optionalKey(Url),
  Environment: Schema.optionalKey(EnvironmentMap),
}).annotate({
  description: "",
  identifier: "InferenceComponentContainerSpecification",
});

const StartupParameterTimeoutInSeconds = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(3600).annotate({
    expected: "a value less than or equal to 3600",
    identifier: "StartupParameterTimeoutInSeconds",
  }),
);

const InferenceComponentStartupParameters = Schema.Struct({
  ModelDataDownloadTimeoutInSeconds: Schema.optionalKey(
    StartupParameterTimeoutInSeconds,
  ),
  ContainerStartupHealthCheckTimeoutInSeconds: Schema.optionalKey(
    StartupParameterTimeoutInSeconds,
  ),
}).annotate({
  description: "",
  identifier: "InferenceComponentStartupParameters",
});

const NumberOfCpuCores = Schema.Finite.check(
  Schema.isGreaterThanOrEqualTo(0.25).annotate({
    expected: "a value greater than or equal to 0.25",
    identifier: "NumberOfCpuCores",
  }),
);

const NumberOfAcceleratorDevices = Schema.Finite.check(
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "NumberOfAcceleratorDevices",
  }),
);

const MemoryInMb = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(128).annotate({
    expected: "a value greater than or equal to 128",
    identifier: "MemoryInMb",
  }),
);

const InferenceComponentComputeResourceRequirements = Schema.Struct({
  NumberOfCpuCoresRequired: Schema.optionalKey(NumberOfCpuCores),
  NumberOfAcceleratorDevicesRequired: Schema.optionalKey(
    NumberOfAcceleratorDevices,
  ),
  MinMemoryRequiredInMb: Schema.optionalKey(MemoryInMb),
  MaxMemoryRequiredInMb: Schema.optionalKey(MemoryInMb),
}).annotate({
  description: "",
  identifier: "InferenceComponentComputeResourceRequirements",
});

const InferenceComponentSpecification = Schema.Struct({
  ModelName: Schema.optionalKey(ModelName),
  BaseInferenceComponentName: Schema.optionalKey(BaseInferenceComponentName),
  Container: Schema.optionalKey(InferenceComponentContainerSpecification),
  StartupParameters: Schema.optionalKey(InferenceComponentStartupParameters),
  ComputeResourceRequirements: Schema.optionalKey(
    InferenceComponentComputeResourceRequirements,
  ),
}).annotate({
  description: "The specification for the inference component",
  identifier: "InferenceComponentSpecification",
});

const InferenceComponentCopyCount = Schema.Number.annotate({
  description: "The number of copies for the inference component",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "InferenceComponentCopyCount",
  }),
);

const InferenceComponentRuntimeConfig = Schema.Struct({
  CopyCount: Schema.optionalKey(InferenceComponentCopyCount),
  DesiredCopyCount: Schema.optionalKey(InferenceComponentCopyCount),
  CurrentCopyCount: Schema.optionalKey(InferenceComponentCopyCount),
}).annotate({
  description: "The runtime config for the inference component",
  identifier: "InferenceComponentRuntimeConfig",
});

const InferenceComponentCapacitySizeType = Schema.Literals([
  "COPY_COUNT",
  "CAPACITY_PERCENT",
]).annotate({ identifier: "InferenceComponentCapacitySizeType" });

const CapacitySizeValue = Schema.Number.annotate({
  description: "The number of copies for the inference component",
}).check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "CapacitySizeValue",
  }),
);

const InferenceComponentCapacitySize = Schema.Struct({
  Type: InferenceComponentCapacitySizeType,
  Value: CapacitySizeValue,
}).annotate({
  description: "Capacity size configuration for the inference component",
  identifier: "InferenceComponentCapacitySize",
});

const WaitIntervalInSeconds = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(3600).annotate({
    expected: "a value less than or equal to 3600",
    identifier: "WaitIntervalInSeconds",
  }),
);

const MaximumExecutionTimeoutInSeconds = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(600),
  Schema.isLessThanOrEqualTo(28800).annotate({
    expected: "a value less than or equal to 28800",
    identifier: "MaximumExecutionTimeoutInSeconds",
  }),
);

const InferenceComponentRollingUpdatePolicy = Schema.Struct({
  MaximumBatchSize: Schema.optionalKey(InferenceComponentCapacitySize),
  WaitIntervalInSeconds: Schema.optionalKey(WaitIntervalInSeconds),
  RollbackMaximumBatchSize: Schema.optionalKey(InferenceComponentCapacitySize),
  MaximumExecutionTimeoutInSeconds: Schema.optionalKey(
    MaximumExecutionTimeoutInSeconds,
  ),
}).annotate({
  description: "The rolling update policy for the inference component",
  identifier: "InferenceComponentRollingUpdatePolicy",
});

const Alarm = Schema.Struct({
  AlarmName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
}).annotate({ identifier: "Alarm" });

const AutoRollbackConfiguration = Schema.Struct({
  Alarms: Schema.Array(Alarm).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "AutoRollbackConfiguration" });

const InferenceComponentDeploymentConfig = Schema.Struct({
  RollingUpdatePolicy: Schema.optionalKey(
    InferenceComponentRollingUpdatePolicy,
  ),
  AutoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
}).annotate({
  description: "The deployment config for the inference component",
  identifier: "InferenceComponentDeploymentConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "A tag in the form of a key-value pair to associate with the resource",
  identifier: "Tag",
});

const TagList = Schema.Array(Tag)
  .annotate({ description: "An array of tags to apply to the resource" })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "TagList",
    }),
  );

const InferenceComponentArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the inference component",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "InferenceComponentArn",
  }),
);

const FailureReason = Schema.String.annotate({
  description:
    "The failure reason if the inference component is in a failed state",
}).check(
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "FailureReason",
  }),
);

const InferenceComponentStatus = Schema.Literals([
  "InService",
  "Creating",
  "Updating",
  "Failed",
  "Deleting",
]).annotate({ identifier: "InferenceComponentStatus" });

const EnvironmentMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_5),
)
  .annotate({
    description: "Environment variables to specify on the container",
  })
  .check(
    Schema.isMaxProperties(16).annotate({
      expected: "a value with at most 16 entries",
      identifier: "EnvironmentMap_1",
    }),
  );

const InferenceComponentContainerSpecification_1 = Schema.Struct({
  DeployedImage: Schema.optionalKey(DeployedImage),
  Image: Schema.optionalKey(ContainerImage),
  ArtifactUrl: Schema.optionalKey(Url),
  Environment: Schema.optionalKey(EnvironmentMap_1),
}).annotate({
  description: "",
  identifier: "InferenceComponentContainerSpecification_1",
});

const InferenceComponentSpecification_1 = Schema.Struct({
  ModelName: Schema.optionalKey(ModelName),
  BaseInferenceComponentName: Schema.optionalKey(BaseInferenceComponentName),
  Container: Schema.optionalKey(InferenceComponentContainerSpecification_1),
  StartupParameters: Schema.optionalKey(InferenceComponentStartupParameters),
  ComputeResourceRequirements: Schema.optionalKey(
    InferenceComponentComputeResourceRequirements,
  ),
}).annotate({
  description: "The specification for the inference component",
  identifier: "InferenceComponentSpecification_1",
});

export type AWSInferenceComponentProps =
  typeof AWSInferenceComponentPropsSchema.Type;

export const AWSInferenceComponentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "inferencecomponent",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/InferenceComponentArn"],
  });

export const AWSInferenceComponentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InferenceComponentName: Schema.optionalKey(InferenceComponentName),
    EndpointArn: Schema.optionalKey(EndpointArn),
    EndpointName: EndpointName,
    VariantName: Schema.optionalKey(VariantName),
    Specification: InferenceComponentSpecification,
    RuntimeConfig: Schema.optionalKey(InferenceComponentRuntimeConfig),
    DeploymentConfig: Schema.optionalKey(InferenceComponentDeploymentConfig),
    Tags: Schema.optionalKey(TagList),
  }),
  AWSInferenceComponentResourceSchema,
);

export type AWSInferenceComponentOutputs =
  typeof AWSInferenceComponentOutputsSchema.Type;

export const AWSInferenceComponentOutputsSchema = Schema.Struct({
  InferenceComponentArn: Schema.optionalKey(InferenceComponentArn),
  CreationTime: Schema.optionalKey(Timestamp),
  LastModifiedTime: Schema.optionalKey(Timestamp),
  FailureReason: Schema.optionalKey(FailureReason),
  InferenceComponentStatus: Schema.optionalKey(InferenceComponentStatus),
});

export type AWSInferenceComponentRequest =
  typeof AWSInferenceComponentRequestSchema.Type;

export const AWSInferenceComponentRequestSchema = Schema.Struct({
  InferenceComponentName: Schema.optionalKey(InferenceComponentName),
  EndpointArn: Schema.optionalKey(EndpointArn),
  EndpointName: EndpointName,
  VariantName: Schema.optionalKey(VariantName),
  Specification: InferenceComponentSpecification_1,
  RuntimeConfig: Schema.optionalKey(InferenceComponentRuntimeConfig),
  DeploymentConfig: Schema.optionalKey(InferenceComponentDeploymentConfig),
  Tags: Schema.optionalKey(TagList),
});

/**
 * The AWSInferenceComponentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInferenceComponentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("inferencecomponent"),
});

/**
 * The AWSInferenceComponentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInferenceComponentResource<
  Props = AWSInferenceComponentProps,
> extends ResourceDeclaration<
  typeof AWSInferenceComponentResourceTypeSchema.Type,
  Props
> {
  /**
   * The InferenceComponentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InferenceComponentArn() {
    return this.readOutput(
      "InferenceComponentArn",
      Schema.requiredKey(
        AWSInferenceComponentOutputsSchema.fields.InferenceComponentArn,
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
        AWSInferenceComponentOutputsSchema.fields.CreationTime,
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
        AWSInferenceComponentOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(
        AWSInferenceComponentOutputsSchema.fields.FailureReason,
      ),
    );
  }
  /**
   * The InferenceComponentStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InferenceComponentStatus() {
    return this.readOutput(
      "InferenceComponentStatus",
      Schema.requiredKey(
        AWSInferenceComponentOutputsSchema.fields.InferenceComponentStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInferenceComponentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSInferenceComponentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInferenceComponentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInferenceComponentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInferenceComponentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInferenceComponentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInferenceComponentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInferenceComponentResource(fields);
}

/**
 * The AWSInferenceComponent function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInferenceComponent = Effect.fn("AWSInferenceComponent")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInferenceComponentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInferenceComponentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInferenceComponentResourceTypeSchema,
      {
        propsSchema: AWSInferenceComponentPropsSchema,
        requestSchema: AWSInferenceComponentRequestSchema,
        outputsSchema: AWSInferenceComponentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInferenceComponentResource =
      createAWSInferenceComponentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
