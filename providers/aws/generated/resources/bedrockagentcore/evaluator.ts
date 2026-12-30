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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:lambda:([a-z]{2}(-gov)?-[a-z]+-\\d{1}):(\\d{12}):function:([a-zA-Z0-9-_.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(Builtin.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:evaluator\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const NumericalScaleDefinition = Schema.Struct({
  Value: Schema.Number.annotate({
    description: "The numerical value for this rating scale option.",
  }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(0)),
  Label: Schema.String.annotate({
    description: "The label that describes this numerical rating option.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Definition: Schema.String.annotate({
    description:
      "The description that explains what this numerical rating represents.",
  }),
}).annotate({
  description: "A numerical rating scale option.",
  identifier: "NumericalScaleDefinition",
});

const CategoricalScaleDefinition = Schema.Struct({
  Label: Schema.String.annotate({
    description: "The label of this categorical rating option.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Definition: Schema.String.annotate({
    description:
      "The description that explains what this categorical rating represents.",
  }),
}).annotate({
  description: "A categorical rating scale option.",
  identifier: "CategoricalScaleDefinition",
});

const RatingScale = Schema.Union(
  [
    Schema.Struct({
      Numerical: Schema.Array(NumericalScaleDefinition),
      Categorical: Schema.optionalKey(Schema.Array(CategoricalScaleDefinition)),
    }).annotate({
      description:
        "The rating scale that defines how evaluators should score agent performance.",
    }),
    Schema.Struct({
      Numerical: Schema.optionalKey(Schema.Array(NumericalScaleDefinition)),
      Categorical: Schema.Array(CategoricalScaleDefinition),
    }).annotate({
      description:
        "The rating scale that defines how evaluators should score agent performance.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RatingScale" });

const InferenceConfiguration = Schema.Struct({
  MaxTokens: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of tokens to generate in the model response.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The temperature value that controls randomness in the model's responses.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The top-p sampling parameter that controls the diversity of the model's responses.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
}).annotate({
  description:
    "The inference configuration parameters that control model behavior during evaluation.",
  identifier: "InferenceConfiguration",
});

const BedrockEvaluatorModelConfig = Schema.Struct({
  ModelId: Schema.String.annotate({
    description:
      "The identifier of the Amazon Bedrock model to use for evaluation.",
  }),
  InferenceConfig: Schema.optionalKey(InferenceConfiguration),
  AdditionalModelRequestFields: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Additional model-specific request fields.",
    }),
  ),
}).annotate({
  description:
    "The configuration for using Amazon Bedrock models in evaluator assessments.",
  identifier: "BedrockEvaluatorModelConfig",
});

const EvaluatorModelConfig = Schema.Struct({
  BedrockEvaluatorModelConfig: BedrockEvaluatorModelConfig,
}).annotate({
  description:
    "The model configuration that specifies which foundation model to use for evaluation.",
  identifier: "EvaluatorModelConfig",
});

const LlmAsAJudgeEvaluatorConfig = Schema.Struct({
  Instructions: Schema.String.annotate({
    description:
      "The evaluation instructions that guide the language model in assessing agent performance.",
  }),
  RatingScale: RatingScale,
  ModelConfig: EvaluatorModelConfig,
}).annotate({
  description: "The configuration for LLM-as-a-Judge evaluation.",
  identifier: "LlmAsAJudgeEvaluatorConfig",
});

const LambdaEvaluatorConfig = Schema.Struct({
  LambdaArn: Schema.String.annotate({
    description: "The ARN of the Lambda function used for evaluation.",
  }).check(resourcePattern_1),
  LambdaTimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The timeout in seconds for the Lambda function invocation.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
}).annotate({
  description: "The Lambda function configuration for code-based evaluation.",
  identifier: "LambdaEvaluatorConfig",
});

const CodeBasedEvaluatorConfig = Schema.Struct({
  LambdaConfig: LambdaEvaluatorConfig,
}).annotate({
  description:
    "The configuration for code-based evaluation using a Lambda function.",
  identifier: "CodeBasedEvaluatorConfig",
});

const LlmAsAJudgeEvaluatorConfig_1 = Schema.Struct({
  Instructions: Schema.String.annotate({
    description:
      "The evaluation instructions that guide the language model in assessing agent performance.",
  }),
  RatingScale: RatingScale,
  ModelConfig: EvaluatorModelConfig,
}).annotate({
  description: "The configuration for LLM-as-a-Judge evaluation.",
  identifier: "LlmAsAJudgeEvaluatorConfig_1",
});

const EvaluatorConfig = Schema.Union(
  [
    Schema.Struct({
      LlmAsAJudge: LlmAsAJudgeEvaluatorConfig,
      CodeBased: Schema.optionalKey(CodeBasedEvaluatorConfig),
    }).annotate({
      description:
        "The configuration that defines how an evaluator assesses agent performance.",
    }),
    Schema.Struct({
      LlmAsAJudge: Schema.optionalKey(LlmAsAJudgeEvaluatorConfig_1),
      CodeBased: CodeBasedEvaluatorConfig,
    }).annotate({
      description:
        "The configuration that defines how an evaluator assesses agent performance.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EvaluatorConfig" });

const EvaluatorLevel = Schema.Literals([
  "TOOL_CALL",
  "TRACE",
  "SESSION",
]).annotate({ identifier: "EvaluatorLevel" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "A list of tags to assign to the evaluator." })
  .check(Schema.isMaxLength(50));

const EvaluatorStatus = Schema.Literals([
  "ACTIVE",
  "CREATING",
  "CREATE_FAILED",
  "UPDATING",
  "UPDATE_FAILED",
  "DELETING",
]).annotate({ identifier: "EvaluatorStatus" });

const BedrockEvaluatorModelConfig_1 = Schema.Struct({
  ModelId: Schema.String.annotate({
    description:
      "The identifier of the Amazon Bedrock model to use for evaluation.",
  }),
  InferenceConfig: Schema.optionalKey(InferenceConfiguration),
  AdditionalModelRequestFields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "Additional model-specific request fields." }),
  ),
}).annotate({
  description:
    "The configuration for using Amazon Bedrock models in evaluator assessments.",
  identifier: "BedrockEvaluatorModelConfig_1",
});

const EvaluatorModelConfig_1 = Schema.Struct({
  BedrockEvaluatorModelConfig: BedrockEvaluatorModelConfig_1,
}).annotate({
  description:
    "The model configuration that specifies which foundation model to use for evaluation.",
  identifier: "EvaluatorModelConfig_1",
});

const LlmAsAJudgeEvaluatorConfig_2 = Schema.Struct({
  Instructions: Schema.String.annotate({
    description:
      "The evaluation instructions that guide the language model in assessing agent performance.",
  }),
  RatingScale: RatingScale,
  ModelConfig: EvaluatorModelConfig_1,
}).annotate({
  description: "The configuration for LLM-as-a-Judge evaluation.",
  identifier: "LlmAsAJudgeEvaluatorConfig_2",
});

const EvaluatorConfig_1 = Schema.Union(
  [
    Schema.Struct({
      LlmAsAJudge: LlmAsAJudgeEvaluatorConfig_2,
      CodeBased: Schema.optionalKey(CodeBasedEvaluatorConfig),
    }).annotate({
      description:
        "The configuration that defines how an evaluator assesses agent performance.",
    }),
    Schema.Struct({
      LlmAsAJudge: Schema.optionalKey(LlmAsAJudgeEvaluatorConfig_2),
      CodeBased: CodeBasedEvaluatorConfig,
    }).annotate({
      description:
        "The configuration that defines how an evaluator assesses agent performance.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EvaluatorConfig_1" });

export type AWSEvaluatorProps = typeof AWSEvaluatorPropsSchema.Type;

export const AWSEvaluatorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "evaluator",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["EvaluatorName"]],
  },
  primaryIdentifier: ["/properties/EvaluatorArn"],
});

export const AWSEvaluatorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EvaluatorName: Schema.String.annotate({
      description:
        "The name of the evaluator. Must be unique within your account.",
    }).check(resourcePattern_2),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the evaluator.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    EvaluatorConfig: EvaluatorConfig,
    Level: EvaluatorLevel,
    KmsKeyArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ARN of the KMS key used to encrypt evaluator data.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSEvaluatorResourceSchema,
);

export type AWSEvaluatorOutputs = typeof AWSEvaluatorOutputsSchema.Type;

export const AWSEvaluatorOutputsSchema = Schema.Struct({
  EvaluatorId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the evaluator.",
    }).check(resourcePattern_4),
  ),
  EvaluatorArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the evaluator.",
    }).check(resourcePattern_5),
  ),
  Status: Schema.optionalKey(EvaluatorStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the evaluator was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the evaluator was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSEvaluatorRequest = typeof AWSEvaluatorRequestSchema.Type;

export const AWSEvaluatorRequestSchema = Schema.Struct({
  EvaluatorName: Schema.String.annotate({
    description:
      "The name of the evaluator. Must be unique within your account.",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the evaluator.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  EvaluatorConfig: EvaluatorConfig_1,
  Level: EvaluatorLevel,
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the KMS key used to encrypt evaluator data.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSEvaluatorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEvaluatorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("evaluator"),
});

/**
 * The AWSEvaluatorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEvaluatorResource<
  Props = AWSEvaluatorProps,
> extends ResourceDeclaration<
  typeof AWSEvaluatorResourceTypeSchema.Type,
  Props
> {
  /**
   * The EvaluatorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EvaluatorId() {
    return this.readOutput(
      "EvaluatorId",
      Schema.requiredKey(AWSEvaluatorOutputsSchema.fields.EvaluatorId),
    );
  }
  /**
   * The EvaluatorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EvaluatorArn() {
    return this.readOutput(
      "EvaluatorArn",
      Schema.requiredKey(AWSEvaluatorOutputsSchema.fields.EvaluatorArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSEvaluatorOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEvaluatorOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSEvaluatorOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEvaluatorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEvaluatorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEvaluatorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEvaluatorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEvaluatorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEvaluatorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEvaluatorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEvaluatorResource(fields);
}

/**
 * The AWSEvaluator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEvaluator = Effect.fn("AWSEvaluator")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEvaluatorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEvaluatorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEvaluatorResourceTypeSchema,
    {
      propsSchema: AWSEvaluatorPropsSchema,
      requestSchema: AWSEvaluatorRequestSchema,
      outputsSchema: AWSEvaluatorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEvaluatorResource = createAWSEvaluatorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
