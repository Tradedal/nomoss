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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\.\\-_]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[Ss][Hh][Aa]256:[0-9a-fA-F]{64}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\S]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]\\.[A-Za-z0-9.-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[-\\w]+\\/.+$", "u"),
);

const IntegerParameterRangeSpecification = Schema.Struct({
  MinValue: Schema.String.check(Schema.isMaxCodePoints(256)),
  MaxValue: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "IntegerParameterRangeSpecification" });

const ContinuousParameterRangeSpecification = Schema.Struct({
  MinValue: Schema.String.check(Schema.isMaxCodePoints(256)),
  MaxValue: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "ContinuousParameterRangeSpecification" });

const CategoricalParameterRangeSpecification = Schema.Struct({
  Values: Schema.Array(Schema.String.check(Schema.isMaxCodePoints(256))).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(30),
  ),
}).annotate({ identifier: "CategoricalParameterRangeSpecification" });

const ParameterRange = Schema.Struct({
  IntegerParameterRangeSpecification: Schema.optionalKey(
    IntegerParameterRangeSpecification,
  ),
  ContinuousParameterRangeSpecification: Schema.optionalKey(
    ContinuousParameterRangeSpecification,
  ),
  CategoricalParameterRangeSpecification: Schema.optionalKey(
    CategoricalParameterRangeSpecification,
  ),
}).annotate({ identifier: "ParameterRange" });

const HyperParameterSpecification = Schema.Struct({
  Name: Schema.String.check(Schema.isMaxCodePoints(256)),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  Type: Schema.Literals(["Integer", "Continuous", "Categorical", "FreeText"]),
  Range: Schema.optionalKey(ParameterRange),
  IsTunable: Schema.optionalKey(Schema.Boolean),
  IsRequired: Schema.optionalKey(Schema.Boolean),
  DefaultValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2500)),
  ),
}).annotate({ identifier: "HyperParameterSpecification" });

const MetricDefinition = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  Regex: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
    resourcePattern_1,
  ),
}).annotate({ identifier: "MetricDefinition" });

const ChannelSpecification = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  IsRequired: Schema.optionalKey(Schema.Boolean),
  SupportedContentTypes: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  SupportedCompressionTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["None", "Gzip"])),
  ),
  SupportedInputModes: Schema.Array(
    Schema.Literals(["Pipe", "File", "FastFile"]),
  ).check(Schema.isMinLength(1)),
}).annotate({ identifier: "ChannelSpecification" });

const HyperParameterTuningJobObjective = Schema.Struct({
  Type: Schema.Literals(["Maximize", "Minimize"]),
  MetricName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
}).annotate({ identifier: "HyperParameterTuningJobObjective" });

const TrainingSpecification = Schema.Struct({
  TrainingImage: Schema.String.check(Schema.isMaxCodePoints(255)),
  TrainingImageDigest: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(72), resourcePattern_3),
  ),
  SupportedHyperParameters: Schema.optionalKey(
    Schema.Array(HyperParameterSpecification).check(Schema.isMaxLength(100)),
  ),
  SupportedTrainingInstanceTypes: Schema.Array(Schema.String),
  SupportsDistributedTraining: Schema.optionalKey(Schema.Boolean),
  MetricDefinitions: Schema.optionalKey(
    Schema.Array(MetricDefinition).check(Schema.isMaxLength(40)),
  ),
  TrainingChannels: Schema.Array(ChannelSpecification).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(8),
  ),
  SupportedTuningJobObjectiveMetrics: Schema.optionalKey(
    Schema.Array(HyperParameterTuningJobObjective),
  ),
}).annotate({ identifier: "TrainingSpecification" });

const ModelInput = Schema.Struct({ DataInputConfig: Schema.String }).annotate({
  identifier: "ModelInput",
});

const ModelPackageContainerDefinition = Schema.Struct({
  ContainerHostname: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(63), resourcePattern_4),
  ),
  Image: Schema.String.check(Schema.isMaxCodePoints(255)),
  ImageDigest: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(72), resourcePattern_3),
  ),
  Environment: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_5),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  ModelInput: Schema.optionalKey(ModelInput),
  Framework: Schema.optionalKey(Schema.String),
  FrameworkVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(10),
      resourcePattern_6,
    ),
  ),
  NearestModelName: Schema.optionalKey(Schema.String),
  IsCheckpoint: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ModelPackageContainerDefinition" });

const ResourceInputItems = Schema.Array(Schema.String).check(
  Schema.isMinLength(1),
);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(256)),
);

const ResourceInputItems_3 = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_7),
);

const InferenceSpecification = Schema.Struct({
  Containers: Schema.Array(ModelPackageContainerDefinition).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(15),
  ),
  SupportedTransformInstanceTypes: Schema.optionalKey(ResourceInputItems),
  SupportedRealtimeInferenceInstanceTypes:
    Schema.optionalKey(ResourceInputItems_1),
  SupportedContentTypes: Schema.optionalKey(ResourceInputItems_2),
  SupportedResponseMIMETypes: Schema.optionalKey(ResourceInputItems_3),
}).annotate({ identifier: "InferenceSpecification" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_4 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50));

const ModelPackageContainerDefinition_1 = Schema.Struct({
  ContainerHostname: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(63), resourcePattern_4),
  ),
  Image: Schema.String.check(Schema.isMaxCodePoints(255)),
  ImageDigest: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(72), resourcePattern_3),
  ),
  Environment: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_5), Schema.String),
  ),
  ModelInput: Schema.optionalKey(ModelInput),
  Framework: Schema.optionalKey(Schema.String),
  FrameworkVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(10),
      resourcePattern_6,
    ),
  ),
  NearestModelName: Schema.optionalKey(Schema.String),
  IsCheckpoint: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ModelPackageContainerDefinition_1" });

const InferenceSpecification_1 = Schema.Struct({
  Containers: Schema.Array(ModelPackageContainerDefinition_1).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(15),
  ),
  SupportedTransformInstanceTypes: Schema.optionalKey(ResourceInputItems),
  SupportedRealtimeInferenceInstanceTypes:
    Schema.optionalKey(ResourceInputItems_1),
  SupportedContentTypes: Schema.optionalKey(ResourceInputItems_2),
  SupportedResponseMIMETypes: Schema.optionalKey(ResourceInputItems_3),
}).annotate({ identifier: "InferenceSpecification_1" });

export type AWSAlgorithmProps = typeof AWSAlgorithmPropsSchema.Type;

export const AWSAlgorithmResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "algorithm",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AlgorithmName"],
      ["AlgorithmDescription"],
      ["TrainingSpecification"],
      ["InferenceSpecification"],
      ["CertifyForMarketplace"],
    ],
  },
  primaryIdentifier: ["/properties/AlgorithmArn"],
});

export const AWSAlgorithmPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AlgorithmName: Schema.String.annotate({
      description: "The name of the algorithm.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_4,
    ),
    AlgorithmDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the algorithm.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    TrainingSpecification: TrainingSpecification,
    InferenceSpecification: Schema.optionalKey(InferenceSpecification),
    CertifyForMarketplace: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to certify the algorithm so that it can be listed in AWS Marketplace.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_4),
  }),
  AWSAlgorithmResourceSchema,
);

export type AWSAlgorithmOutputs = typeof AWSAlgorithmOutputsSchema.Type;

export const AWSAlgorithmOutputsSchema = Schema.Struct({
  AlgorithmArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the algorithm.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "A timestamp specifying when the algorithm was created.",
    }),
  ),
});

export type AWSAlgorithmRequest = typeof AWSAlgorithmRequestSchema.Type;

export const AWSAlgorithmRequestSchema = Schema.Struct({
  AlgorithmName: Schema.String.annotate({
    description: "The name of the algorithm.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
  AlgorithmDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the algorithm.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  TrainingSpecification: TrainingSpecification,
  InferenceSpecification: Schema.optionalKey(InferenceSpecification_1),
  CertifyForMarketplace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to certify the algorithm so that it can be listed in AWS Marketplace.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_4),
});

/**
 * The AWSAlgorithmResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAlgorithmResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("algorithm"),
});

/**
 * The AWSAlgorithmResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAlgorithmResource<
  Props = AWSAlgorithmProps,
> extends ResourceDeclaration<
  typeof AWSAlgorithmResourceTypeSchema.Type,
  Props
> {
  /**
   * The AlgorithmArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AlgorithmArn() {
    return this.readOutput(
      "AlgorithmArn",
      Schema.requiredKey(AWSAlgorithmOutputsSchema.fields.AlgorithmArn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSAlgorithmOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAlgorithmOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAlgorithmOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAlgorithmDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAlgorithmDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAlgorithmResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAlgorithmResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAlgorithmResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAlgorithmResource(fields);
}

/**
 * The AWSAlgorithm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAlgorithm = Effect.fn("AWSAlgorithm")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAlgorithmProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAlgorithmPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAlgorithmResourceTypeSchema,
    {
      propsSchema: AWSAlgorithmPropsSchema,
      requestSchema: AWSAlgorithmRequestSchema,
      outputsSchema: AWSAlgorithmOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAlgorithmResource = createAWSAlgorithmDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
