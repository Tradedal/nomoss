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
  new globalThis.RegExp("arn:([a-z\\d-]+):personalize:.*:.*:.+", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-_]*", "u"),
);

const ResourceInputProperties = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({ description: "The metric to optimize." }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
  RecipeList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
    )
      .annotate({ description: "The list of candidate recipes." })
      .check(Schema.isMaxLength(100)),
  ),
}).annotate({
  description:
    "The AutoMLConfig object containing a list of recipes to search when AutoML is performed.",
});

const CategoricalHyperParameterRange = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the hyperparameter.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Values: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(1000)))
      .annotate({
        description: "A list of the categories for the hyperparameter.",
      })
      .check(Schema.isMaxLength(100)),
  ),
}).annotate({
  description: "Provides the name and values of a Categorical hyperparameter.",
  identifier: "CategoricalHyperParameterRange",
});

const ContinuousHyperParameterRange = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the hyperparameter.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  MinValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum allowable value for the hyperparameter.",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(-1000000)),
  ),
  MaxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum allowable value for the hyperparameter.",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(-1000000)),
  ),
}).annotate({
  description: "Provides the name and range of a continuous hyperparameter.",
  identifier: "ContinuousHyperParameterRange",
});

const IntegerHyperParameterRange = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the hyperparameter.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  MinValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum allowable value for the hyperparameter.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1000000)),
  ),
  MaxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum allowable value for the hyperparameter.",
    }).check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000000)),
  ),
}).annotate({
  description:
    "Provides the name and range of an integer-valued hyperparameter.",
  identifier: "IntegerHyperParameterRange",
});

const ResourceInputProperties_1 = Schema.Struct({
  AlgorithmHyperParameterRanges: Schema.optionalKey(
    Schema.Struct({
      CategoricalHyperParameterRanges: Schema.optionalKey(
        Schema.Array(CategoricalHyperParameterRange)
          .annotate({
            description: "The categorical hyperparameters and their ranges.",
          })
          .check(Schema.isMaxLength(100)),
      ),
      ContinuousHyperParameterRanges: Schema.optionalKey(
        Schema.Array(ContinuousHyperParameterRange)
          .annotate({
            description: "The continuous hyperparameters and their ranges.",
          })
          .check(Schema.isMaxLength(100)),
      ),
      IntegerHyperParameterRanges: Schema.optionalKey(
        Schema.Array(IntegerHyperParameterRange)
          .annotate({
            description: "The integer hyperparameters and their ranges.",
          })
          .check(Schema.isMaxLength(100)),
      ),
    }).annotate({
      description: "The hyperparameters and their allowable ranges",
    }),
  ),
  HpoObjective: Schema.optionalKey(
    Schema.Struct({
      MetricName: Schema.optionalKey(
        Schema.String.annotate({ description: "The name of the metric" }).check(
          Schema.isMaxCodePoints(256),
        ),
      ),
      Type: Schema.optionalKey(
        Schema.Literals(["Maximize", "Minimize"]).annotate({
          description:
            "The type of the metric. Valid values are Maximize and Minimize.",
        }),
      ),
      MetricRegex: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A regular expression for finding the metric in the training job logs.",
        }).check(Schema.isMaxCodePoints(256)),
      ),
    }).annotate({ description: "The metric to optimize during HPO." }),
  ),
  HpoResourceConfig: Schema.optionalKey(
    Schema.Struct({
      MaxNumberOfTrainingJobs: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The maximum number of training jobs when you create a solution version. The maximum value for maxNumberOfTrainingJobs is 40.",
        }).check(Schema.isMaxCodePoints(256)),
      ),
      MaxParallelTrainingJobs: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The maximum number of parallel training jobs when you create a solution version. The maximum value for maxParallelTrainingJobs is 10.",
        }).check(Schema.isMaxCodePoints(256)),
      ),
    }).annotate({
      description:
        "Describes the resource configuration for hyperparameter optimization (HPO).",
    }),
  ),
}).annotate({
  description: "Describes the properties for hyperparameter optimization (HPO)",
});

const SolutionConfig = Schema.Struct({
  AlgorithmHyperParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    )
      .annotate({ description: "Lists the hyperparameter names and ranges." })
      .check(Schema.isMaxProperties(100)),
  ),
  AutoMLConfig: Schema.optionalKey(ResourceInputProperties),
  EventValueThreshold: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Only events with a value greater than or equal to this threshold are used for training a model.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  FeatureTransformationParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    )
      .annotate({ description: "Lists the feature transformation parameters." })
      .check(Schema.isMaxProperties(100)),
  ),
  HpoConfig: Schema.optionalKey(ResourceInputProperties_1),
}).annotate({
  description:
    "The configuration to use with the solution. When performAutoML is set to true, Amazon Personalize only evaluates the autoMLConfig section of the solution configuration.",
  identifier: "SolutionConfig",
});

const SolutionArn = Schema.String.annotate({
  description: "The ARN of the solution",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:([a-z\\d-]+):personalize:.*:.*:.+",
    identifier: "SolutionArn",
  }),
);

const SolutionConfig_1 = Schema.Struct({
  AlgorithmHyperParameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), Schema.String)
      .annotate({ description: "Lists the hyperparameter names and ranges." })
      .check(Schema.isMaxProperties(100)),
  ),
  AutoMLConfig: Schema.optionalKey(ResourceInputProperties),
  EventValueThreshold: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Only events with a value greater than or equal to this threshold are used for training a model.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  FeatureTransformationParameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), Schema.String)
      .annotate({ description: "Lists the feature transformation parameters." })
      .check(Schema.isMaxProperties(100)),
  ),
  HpoConfig: Schema.optionalKey(ResourceInputProperties_1),
}).annotate({
  description:
    "The configuration to use with the solution. When performAutoML is set to true, Amazon Personalize only evaluates the autoMLConfig section of the solution configuration.",
  identifier: "SolutionConfig_1",
});

export type AWSSolutionProps = typeof AWSSolutionPropsSchema.Type;

export const AWSSolutionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "personalize",
  resource: "solution",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["EventType"],
      ["DatasetGroupArn"],
      ["PerformAutoML"],
      ["PerformHPO"],
      ["RecipeArn"],
      ["SolutionConfig"],
    ],
  },
  primaryIdentifier: ["/properties/SolutionArn"],
});

export const AWSSolutionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name for the solution",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_3,
    ),
    EventType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "When your have multiple event types (using an EVENT_TYPE schema field), this parameter specifies which event type (for example, 'click' or 'like') is used for training the model. If you do not provide an eventType, Amazon Personalize will use all interactions for training with equal weight regardless of type.",
      }).check(Schema.isMaxCodePoints(256)),
    ),
    DatasetGroupArn: Schema.String.annotate({
      description:
        "The ARN of the dataset group that provides the training data.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
    PerformAutoML: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to perform automated machine learning (AutoML). The default is false. For this case, you must specify recipeArn.",
      }),
    ),
    PerformHPO: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to perform hyperparameter optimization (HPO) on the specified or selected recipe. The default is false. When performing AutoML, this parameter is always true and you should not set it to false.",
      }),
    ),
    RecipeArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the recipe to use for model training. Only specified when performAutoML is false.",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
    ),
    SolutionConfig: Schema.optionalKey(SolutionConfig),
  }),
  AWSSolutionResourceSchema,
);

export type AWSSolutionOutputs = typeof AWSSolutionOutputsSchema.Type;

export const AWSSolutionOutputsSchema = Schema.Struct({
  SolutionArn: Schema.optionalKey(SolutionArn),
});

export type AWSSolutionRequest = typeof AWSSolutionRequestSchema.Type;

export const AWSSolutionRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name for the solution",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
  EventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When your have multiple event types (using an EVENT_TYPE schema field), this parameter specifies which event type (for example, 'click' or 'like') is used for training the model. If you do not provide an eventType, Amazon Personalize will use all interactions for training with equal weight regardless of type.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  DatasetGroupArn: Schema.String.annotate({
    description:
      "The ARN of the dataset group that provides the training data.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  PerformAutoML: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to perform automated machine learning (AutoML). The default is false. For this case, you must specify recipeArn.",
    }),
  ),
  PerformHPO: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to perform hyperparameter optimization (HPO) on the specified or selected recipe. The default is false. When performing AutoML, this parameter is always true and you should not set it to false.",
    }),
  ),
  RecipeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the recipe to use for model training. Only specified when performAutoML is false.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  SolutionConfig: Schema.optionalKey(SolutionConfig_1),
});

/**
 * The AWSSolutionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSolutionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("personalize"),
  resource: Schema.tag("solution"),
});

/**
 * The AWSSolutionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSolutionResource<
  Props = AWSSolutionProps,
> extends ResourceDeclaration<
  typeof AWSSolutionResourceTypeSchema.Type,
  Props
> {
  /**
   * The SolutionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SolutionArn() {
    return this.readOutput(
      "SolutionArn",
      Schema.requiredKey(AWSSolutionOutputsSchema.fields.SolutionArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSolutionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSolutionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSolutionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSolutionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSolutionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSolutionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSolutionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSolutionResource(fields);
}

/**
 * The AWSSolution function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSolution = Effect.fn("AWSSolution")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSolutionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSolutionPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSolutionResourceTypeSchema,
    {
      propsSchema: AWSSolutionPropsSchema,
      requestSchema: AWSSolutionRequestSchema,
      outputsSchema: AWSSolutionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSolutionResource = createAWSSolutionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
