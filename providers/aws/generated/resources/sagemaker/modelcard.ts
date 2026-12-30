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
  new globalThis.RegExp(".{1,255}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(".{1,63}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_][a-zA-Z0-9_]*", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-card\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
    "u",
  ),
);

const SecurityConfig = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A Key Management Service key ID to use for encrypting a model card.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
}).annotate({
  description:
    "An optional Key Management Service key to encrypt, decrypt, and re-encrypt model card content for regulated workloads with highly sensitive data.\n\n",
  identifier: "SecurityConfig",
});

const ResourceInputAlternatives = Schema.Literals([
  "Draft",
  "PendingReview",
  "Approved",
  "Archived",
]).annotate({
  description:
    "The approval status of the model card within your organization. Different organizations might have different criteria for model card review and approval.",
});

const ModelOverview = Schema.Struct({
  ModelDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "description of model." }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  ModelOwner: Schema.optionalKey(
    Schema.String.annotate({ description: "Owner of model." }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  ModelCreator: Schema.optionalKey(
    Schema.String.annotate({ description: "Creator of model." }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  ProblemType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Problem being solved with the model.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  AlgorithmType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Algorithm used to solve the problem.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ModelId: Schema.optionalKey(
    Schema.String.annotate({
      description: "SageMaker Model Arn or Non SageMaker Model id.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ModelArtifact: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(1024)))
      .annotate({ description: "Location of the model artifact." })
      .check(Schema.isMaxLength(15)),
  ),
  ModelName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the model." }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  ModelVersion: Schema.optionalKey(
    Schema.Number.annotate({ description: "Version of the model." }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
    ),
  ),
  InferenceEnvironment: Schema.optionalKey(
    Schema.Struct({
      ContainerImage: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(1024)))
          .annotate({ description: "SageMaker inference image uri." })
          .check(Schema.isMaxLength(15)),
      ),
    }).annotate({ description: "Overview about the inference." }),
  ),
}).annotate({
  description: "Overview about the model.",
  identifier: "ModelOverview",
});

const ModelPackageCreator = Schema.Struct({
  UserProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the user's profile in Studio",
    }).check(Schema.isMaxCodePoints(63)),
  ),
}).annotate({ identifier: "ModelPackageCreator" });

const SourceAlgorithm = Schema.Struct({
  AlgorithmName: Schema.String.annotate({
    description:
      "The name of an algorithm that was used to create the model package. The algorithm must be either an algorithm resource in your SageMaker account or an algorithm in AWS Marketplace that you are subscribed to.",
  }).check(Schema.isMaxCodePoints(170)),
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 path where the model artifacts, which result from model training, are stored.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "SourceAlgorithm" });

const SourceAlgorithms = Schema.Array(SourceAlgorithm).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(1).annotate({
    expected: "a value with a length of at most 1",
    identifier: "SourceAlgorithms",
  }),
);

const Container = Schema.Struct({
  ModelDataUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 path where the model artifacts, which result from model training, are stored.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Image: Schema.String.annotate({
    description:
      "Inference environment path. The Amazon EC2 Container Registry (Amazon ECR) path where inference code is stored.",
  }).check(Schema.isMaxCodePoints(255)),
  NearestModelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a pre-trained machine learning benchmarked by Amazon SageMaker Inference Recommender model that matches your model.",
    }),
  ),
}).annotate({ identifier: "Container" });

const InferenceSpecification = Schema.Struct({
  Containers: Schema.Array(Container)
    .annotate({
      description:
        "Contains inference related information which were used to create model package.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(15)),
}).annotate({ identifier: "InferenceSpecification" });

const ModelPackageDetails = Schema.Struct({
  ModelPackageDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A brief summary of the model package",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ModelPackageArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the model package",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  CreatedBy: Schema.optionalKey(ModelPackageCreator),
  ModelPackageStatus: Schema.optionalKey(
    Schema.Literals([
      "Pending",
      "InProgress",
      "Completed",
      "Failed",
      "Deleting",
    ]).annotate({ description: "Current status of model package" }),
  ),
  ModelApprovalStatus: Schema.optionalKey(
    Schema.Literals(["Approved", "Rejected", "PendingManualApproval"]).annotate(
      { description: "Current approval status of model package" },
    ),
  ),
  ApprovalDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description provided for the model approval",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ModelPackageGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the model is a versioned model, the name of the model group that the versioned model belongs to.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  ),
  ModelPackageName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the model package" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
    ),
  ),
  ModelPackageVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Version of the model package",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The machine learning domain of the model package you specified. Common machine learning domains include computer vision and natural language processing.",
    }),
  ),
  Task: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The machine learning task you specified that your model package accomplishes. Common machine learning tasks include object detection and image classification.",
    }),
  ),
  SourceAlgorithms: Schema.optionalKey(SourceAlgorithms),
  InferenceSpecification: Schema.optionalKey(InferenceSpecification),
}).annotate({
  description: "Metadata information related to model package version",
  identifier: "ModelPackageDetails",
});

const RiskRating = Schema.Literals([
  "High",
  "Medium",
  "Low",
  "Unknown",
]).annotate({ description: "Risk rating of model.", identifier: "RiskRating" });

const IntendedUses = Schema.Struct({
  PurposeOfModel: Schema.optionalKey(
    Schema.String.annotate({
      description: "Why the model was developed?",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  IntendedUses: Schema.optionalKey(
    Schema.String.annotate({ description: "intended use cases." }).check(
      Schema.isMaxCodePoints(2048),
    ),
  ),
  FactorsAffectingModelEfficiency: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  RiskRating: Schema.optionalKey(RiskRating),
  ExplanationsForRiskRating: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "Intended usage of model.",
  identifier: "IntendedUses",
});

const BusinessDetails = Schema.Struct({
  BusinessProblem: Schema.optionalKey(
    Schema.String.annotate({
      description: "What business problem does the model solve?",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  BusinessStakeholders: Schema.optionalKey(
    Schema.String.annotate({ description: "Business stakeholders." }).check(
      Schema.isMaxCodePoints(2048),
    ),
  ),
  LineOfBusiness: Schema.optionalKey(
    Schema.String.annotate({ description: "Line of business." }).check(
      Schema.isMaxCodePoints(2048),
    ),
  ),
}).annotate({
  description: "Business details.",
  identifier: "BusinessDetails",
});

const ObjectiveFunction = Schema.Struct({
  Function: Schema.optionalKey(
    Schema.Struct({
      Function: Schema.optionalKey(Schema.Literals(["Maximize", "Minimize"])),
      Facet: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(63)),
      ),
      Condition: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(63)),
      ),
    }).annotate({
      description: "objective function that training job is optimized for.",
    }),
  ),
  Notes: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
}).annotate({
  description: "the objective function the model will optimize for.",
  identifier: "ObjectiveFunction",
});

const TrainingMetric = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  Notes: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  Value: Schema.Finite,
}).annotate({
  description: "training metric data.",
  identifier: "TrainingMetric",
});

const TrainingHyperParameter = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  Value: Schema.String.check(resourcePattern_2),
}).annotate({
  description: "training hyper parameter",
  identifier: "TrainingHyperParameter",
});

const TrainingDetails = Schema.Struct({
  ObjectiveFunction: Schema.optionalKey(ObjectiveFunction),
  TrainingObservations: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  TrainingJobDetails: Schema.optionalKey(
    Schema.Struct({
      TrainingArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "SageMaker Training job arn.",
        }).check(Schema.isMaxCodePoints(1024)),
      ),
      TrainingDatasets: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(1024)))
          .annotate({ description: "Location of the model datasets." })
          .check(Schema.isMaxLength(15)),
      ),
      TrainingEnvironment: Schema.optionalKey(
        Schema.Struct({
          ContainerImage: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isMaxCodePoints(1024)))
              .annotate({ description: "SageMaker training image uri." })
              .check(Schema.isMaxLength(15)),
          ),
        }),
      ),
      TrainingMetrics: Schema.optionalKey(Schema.Array(TrainingMetric)),
      UserProvidedTrainingMetrics: Schema.optionalKey(
        Schema.Array(TrainingMetric),
      ),
      HyperParameters: Schema.optionalKey(Schema.Array(TrainingHyperParameter)),
      UserProvidedHyperParameters: Schema.optionalKey(
        Schema.Array(TrainingHyperParameter),
      ),
    }),
  ),
}).annotate({
  description: "Overview about the training.",
  identifier: "TrainingDetails",
});

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(1024)),
).check(Schema.isMaxLength(10));

const AxisNameString = Schema.String.check(
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "AxisNameString",
  }),
);

const SimpleMetric = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  Notes: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  Type: Schema.Literals(["number", "string", "boolean"]),
  Value: Schema.Union([
    Schema.Finite,
    Schema.String.check(Schema.isMaxCodePoints(63)),
    Schema.Boolean,
  ]),
  XAxisName: Schema.optionalKey(AxisNameString),
  YAxisName: Schema.optionalKey(AxisNameString),
}).annotate({ description: "metric data", identifier: "SimpleMetric" });

const LinearGraphMetric = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  Notes: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  Type: Schema.Literal("linear_graph"),
  Value: Schema.Union([
    Schema.Array(
      Schema.Array(Schema.Finite).check(
        Schema.isMinLength(2),
        Schema.isMaxLength(2),
      ),
    ).check(Schema.isMinLength(1)),
  ]),
  XAxisName: Schema.optionalKey(AxisNameString),
  YAxisName: Schema.optionalKey(AxisNameString),
}).annotate({
  description: "Linear graph metric.",
  identifier: "LinearGraphMetric",
});

const AxisNameArray = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(63)),
).annotate({ identifier: "AxisNameArray" });

const BarChartMetric = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  Notes: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  Type: Schema.Literal("bar_chart"),
  Value: Schema.Union([
    Schema.Array(Schema.Finite).check(Schema.isMinLength(1)),
  ]),
  XAxisName: Schema.optionalKey(AxisNameArray),
  YAxisName: Schema.optionalKey(AxisNameString),
}).annotate({ identifier: "BarChartMetric" });

const MatrixMetric = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  Notes: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  Type: Schema.Literal("matrix"),
  Value: Schema.Union([
    Schema.Array(
      Schema.Array(Schema.Finite).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(20),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  ]),
  XAxisName: Schema.optionalKey(AxisNameArray),
  YAxisName: Schema.optionalKey(AxisNameArray),
}).annotate({ identifier: "MatrixMetric" });

const MetricGroup = Schema.Struct({
  Name: Schema.String.check(resourcePattern_3),
  MetricData: Schema.Array(
    Schema.Union([
      SimpleMetric,
      LinearGraphMetric,
      BarChartMetric,
      MatrixMetric,
    ]),
  ),
}).annotate({
  description: "item in metric groups",
  identifier: "MetricGroup",
});

const ResourceInputItems_1 = Schema.Array(MetricGroup);

const EvaluationDetail = Schema.Struct({
  Name: Schema.String.check(resourcePattern_3),
  EvaluationObservation: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2096)),
  ),
  EvaluationJobArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  Datasets: Schema.optionalKey(ResourceInputItems),
  Metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(1024)),
        ResourceOutputSchema(
          Schema.String.check(Schema.isMaxCodePoints(1024)),
        ).annotate({ expected: "ResourceOutput" }),
      ]),
    ).annotate({
      description:
        "additional attributes associated with the evaluation results.",
    }),
  ),
  MetricGroups: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description: "item of evaluation details",
  identifier: "EvaluationDetail",
});

const EvaluationDetails = Schema.Array(EvaluationDetail).annotate({
  identifier: "EvaluationDetails",
});

const AdditionalInformation = Schema.Struct({
  EthicalConsiderations: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any ethical considerations that the author wants to provide.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  CaveatsAndRecommendations: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Caveats and recommendations for people who might use this model in their applications.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  CustomDetails: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(1024)),
        ResourceOutputSchema(
          Schema.String.check(Schema.isMaxCodePoints(1024)),
        ).annotate({ expected: "ResourceOutput" }),
      ]),
    ).annotate({ description: "customer details." }),
  ),
}).annotate({ identifier: "AdditionalInformation" });

const Content = Schema.Struct({
  ModelOverview: Schema.optionalKey(ModelOverview),
  ModelPackageDetails: Schema.optionalKey(ModelPackageDetails),
  IntendedUses: Schema.optionalKey(IntendedUses),
  BusinessDetails: Schema.optionalKey(BusinessDetails),
  TrainingDetails: Schema.optionalKey(TrainingDetails),
  EvaluationDetails: Schema.optionalKey(EvaluationDetails),
  AdditionalInformation: Schema.optionalKey(AdditionalInformation),
}).annotate({
  description: "The content of the model card.",
  identifier: "Content",
});

const UserContext = Schema.Struct({
  UserProfileArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the user's profile.",
    }),
  ),
  UserProfileName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the user's profile." }),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The domain associated with the user.",
    }),
  ),
}).annotate({
  description:
    "Information about the user who created or modified an experiment, trial, trial component, lineage group, project, or model card.",
  identifier: "UserContext",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The tag key. Tag keys must be unique per resource.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description: "Key-value pairs used to manage metadata for model cards.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(50));

const EvaluationDetail_1 = Schema.Struct({
  Name: Schema.String.check(resourcePattern_3),
  EvaluationObservation: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2096)),
  ),
  EvaluationJobArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  Datasets: Schema.optionalKey(ResourceInputItems),
  Metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.String.check(Schema.isMaxCodePoints(1024)),
    ).annotate({
      description:
        "additional attributes associated with the evaluation results.",
    }),
  ),
  MetricGroups: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description: "item of evaluation details",
  identifier: "EvaluationDetail_1",
});

const EvaluationDetails_1 = Schema.Array(EvaluationDetail_1).annotate({
  identifier: "EvaluationDetails_1",
});

const AdditionalInformation_1 = Schema.Struct({
  EthicalConsiderations: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any ethical considerations that the author wants to provide.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  CaveatsAndRecommendations: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Caveats and recommendations for people who might use this model in their applications.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  CustomDetails: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.String.check(Schema.isMaxCodePoints(1024)),
    ).annotate({ description: "customer details." }),
  ),
}).annotate({ identifier: "AdditionalInformation_1" });

const Content_1 = Schema.Struct({
  ModelOverview: Schema.optionalKey(ModelOverview),
  ModelPackageDetails: Schema.optionalKey(ModelPackageDetails),
  IntendedUses: Schema.optionalKey(IntendedUses),
  BusinessDetails: Schema.optionalKey(BusinessDetails),
  TrainingDetails: Schema.optionalKey(TrainingDetails),
  EvaluationDetails: Schema.optionalKey(EvaluationDetails_1),
  AdditionalInformation: Schema.optionalKey(AdditionalInformation_1),
}).annotate({
  description: "The content of the model card.",
  identifier: "Content_1",
});

export type AWSModelCardProps = typeof AWSModelCardPropsSchema.Type;

export const AWSModelCardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "modelcard",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ModelCardName"], ["SecurityConfig"]],
  },
  primaryIdentifier: ["/properties/ModelCardName"],
});

export const AWSModelCardPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ModelCardName: Schema.String.annotate({
      description: "The unique name of the model card.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
    SecurityConfig: Schema.optionalKey(SecurityConfig),
    ModelCardStatus: ResourceInputAlternatives,
    Content: Content,
    CreatedBy: Schema.optionalKey(UserContext),
    LastModifiedBy: Schema.optionalKey(UserContext),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSModelCardResourceSchema,
);

export type AWSModelCardOutputs = typeof AWSModelCardOutputsSchema.Type;

export const AWSModelCardOutputsSchema = Schema.Struct({
  ModelCardArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the successfully created model card.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_6,
    ),
  ),
  ModelCardVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description: "A version of the model card.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time the model card was created.",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time the model card was last modified.",
    }),
  ),
  ModelCardProcessingStatus: Schema.optionalKey(
    Schema.Literals([
      "UnsetValue",
      "DeleteInProgress",
      "DeletePending",
      "ContentDeleted",
      "ExportJobsDeleted",
      "DeleteCompleted",
      "DeleteFailed",
    ]).annotate({
      description:
        "The processing status of model card deletion. The ModelCardProcessingStatus updates throughout the different deletion steps.",
    }),
  ),
  ModelCardName: Schema.String.annotate({
    description: "The unique name of the model card.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
});

export type AWSModelCardRequest = typeof AWSModelCardRequestSchema.Type;

export const AWSModelCardRequestSchema = Schema.Struct({
  ModelCardName: Schema.String.annotate({
    description: "The unique name of the model card.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  SecurityConfig: Schema.optionalKey(SecurityConfig),
  ModelCardStatus: ResourceInputAlternatives,
  Content: Content_1,
  CreatedBy: Schema.optionalKey(UserContext),
  LastModifiedBy: Schema.optionalKey(UserContext),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSModelCardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelCardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("modelcard"),
});

/**
 * The AWSModelCardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelCardResource<
  Props = AWSModelCardProps,
> extends ResourceDeclaration<
  typeof AWSModelCardResourceTypeSchema.Type,
  Props
> {
  /**
   * The ModelCardArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelCardArn() {
    return this.readOutput(
      "ModelCardArn",
      Schema.requiredKey(AWSModelCardOutputsSchema.fields.ModelCardArn),
    );
  }
  /**
   * The ModelCardVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelCardVersion() {
    return this.readOutput(
      "ModelCardVersion",
      Schema.requiredKey(AWSModelCardOutputsSchema.fields.ModelCardVersion),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSModelCardOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSModelCardOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The ModelCardProcessingStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelCardProcessingStatus() {
    return this.readOutput(
      "ModelCardProcessingStatus",
      Schema.requiredKey(
        AWSModelCardOutputsSchema.fields.ModelCardProcessingStatus,
      ),
    );
  }
  /**
   * The ModelCardName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelCardName() {
    return this.readOutput(
      "ModelCardName",
      AWSModelCardOutputsSchema.fields.ModelCardName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelCardOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSModelCardOutputsSchema.fields, name);
  }
}

/**
 * The createAWSModelCardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelCardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSModelCardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelCardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelCardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelCardResource(fields);
}

/**
 * The AWSModelCard function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModelCard = Effect.fn("AWSModelCard")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSModelCardProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSModelCardPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSModelCardResourceTypeSchema,
    {
      propsSchema: AWSModelCardPropsSchema,
      requestSchema: AWSModelCardRequestSchema,
      outputsSchema: AWSModelCardOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSModelCardResource = createAWSModelCardDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
