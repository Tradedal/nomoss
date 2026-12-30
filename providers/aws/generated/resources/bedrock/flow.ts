// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(([0-9]{1,8})|(DRAFT))$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/(.*))?$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]{1,12})?:(bedrock|sagemaker):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){1,50}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-us-gov):lex:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:bot-alias\\/[0-9a-zA-Z]+\\/[0-9a-zA-Z]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10}(?::[0-9]{1,5})?)$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){1,100}$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/(service-role\\/)?.+$",
    "u",
  ),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^DRAFT$", "u"),
);

const FlowNodeType = Schema.Literals([
  "Input",
  "Output",
  "KnowledgeBase",
  "Condition",
  "Lex",
  "Prompt",
  "LambdaFunction",
  "Agent",
  "Storage",
  "Retrieval",
  "Iterator",
  "Collector",
  "InlineCode",
  "Loop",
  "LoopInput",
  "LoopController",
]).annotate({ description: "Flow node types", identifier: "FlowNodeType" });

const InputFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Input flow node configuration",
  identifier: "InputFlowNodeConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  Input: InputFlowNodeConfiguration,
}).annotate({ title: "Input" });

const OutputFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Output flow node configuration",
  identifier: "OutputFlowNodeConfiguration",
});

const ResourceInputProperties_1 = Schema.Struct({
  Output: OutputFlowNodeConfiguration,
}).annotate({ title: "Output" });

const GuardrailConfiguration = Schema.Struct({
  GuardrailIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifier for the guardrail, could be the id or the arn",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
  GuardrailVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "Version of the guardrail" }).check(
      resourcePattern_2,
    ),
  ),
}).annotate({
  description: "Configuration for a guardrail",
  identifier: "GuardrailConfiguration",
});

const KnowledgeBasePromptTemplate = Schema.Union(
  [
    Schema.Struct({
      TextPromptTemplate: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100000),
      ),
    }).annotate({ title: "Text" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Knowledge Base Prompt template",
  identifier: "KnowledgeBasePromptTemplate",
});

const PromptModelInferenceConfiguration = Schema.Struct({
  Temperature: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Controls randomness, higher values increase diversity",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Cumulative probability cutoff for token selection",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  MaxTokens: Schema.optionalKey(
    Schema.Number.annotate({ description: "Maximum length of output" }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4096),
    ),
  ),
  StopSequences: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "List of stop sequences" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(4)),
  ),
}).annotate({
  description: "Prompt model inference configuration",
  identifier: "PromptModelInferenceConfiguration",
});

const PromptInferenceConfiguration = Schema.Union(
  [
    Schema.Struct({ Text: PromptModelInferenceConfiguration }).annotate({
      title: "Text",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Model inference configuration",
  identifier: "PromptInferenceConfiguration",
});

const AdditionalModelRequestFields = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({ identifier: "AdditionalModelRequestFields" });

const PerformanceConfigurationLatency = Schema.Literals([
  "standard",
  "optimized",
]).annotate({
  description: "Performance Configuration Latency",
  identifier: "PerformanceConfigurationLatency",
});

const PerformanceConfiguration = Schema.Struct({
  Latency: Schema.optionalKey(PerformanceConfigurationLatency),
}).annotate({
  title: "PerformanceConfiguration",
  identifier: "PerformanceConfiguration",
});

const KnowledgeBaseOrchestrationConfiguration = Schema.Struct({
  PromptTemplate: Schema.optionalKey(KnowledgeBasePromptTemplate),
  InferenceConfig: Schema.optionalKey(PromptInferenceConfiguration),
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields,
  ),
  PerformanceConfig: Schema.optionalKey(PerformanceConfiguration),
}).annotate({
  title: "KnowledgeBaseOrchestrationConfiguration",
  identifier: "KnowledgeBaseOrchestrationConfiguration",
});

const VectorSearchRerankingConfigurationType = Schema.Literal(
  "BEDROCK_RERANKING_MODEL",
).annotate({
  description: "Enum of Rerank Configuration Types",
  identifier: "VectorSearchRerankingConfigurationType",
});

const BedrockRerankingModelArn = Schema.String.annotate({
  description: "Arn of a Bedrock Reranking model",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/(.*))?$",
    identifier: "BedrockRerankingModelArn",
  }),
);

const VectorSearchBedrockRerankingModelConfiguration = Schema.Struct({
  ModelArn: BedrockRerankingModelArn,
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields,
  ),
}).annotate({
  title: "VectorSearchBedrockRerankingModelConfiguration",
  identifier: "VectorSearchBedrockRerankingModelConfiguration",
});

const RerankingMetadataSelectionMode = Schema.Literals([
  "SELECTIVE",
  "ALL",
]).annotate({
  description: "Reranking Metadata Selection Mode",
  identifier: "RerankingMetadataSelectionMode",
});

const FieldForReranking = Schema.Struct({
  FieldName: Schema.String.annotate({
    description: "Field name for reranking",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2000)),
}).annotate({
  description: "Field name for reranking",
  identifier: "FieldForReranking",
});

const FieldsForReranking = Schema.Array(FieldForReranking)
  .annotate({ description: "List of Fields For Reranking" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "FieldsForReranking",
    }),
  );

const RerankingMetadataSelectiveModeConfiguration = Schema.Union(
  [
    Schema.Struct({ FieldsToInclude: FieldsForReranking }).annotate({
      title: "FieldsToInclude",
    }),
    Schema.Struct({ FieldsToExclude: FieldsForReranking }).annotate({
      title: "FieldsToExclude",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Reranking Metadata Selective Mode Configuration",
  identifier: "RerankingMetadataSelectiveModeConfiguration",
});

const MetadataConfigurationForReranking = Schema.Struct({
  SelectionMode: RerankingMetadataSelectionMode,
  SelectiveModeConfiguration: Schema.optionalKey(
    RerankingMetadataSelectiveModeConfiguration,
  ),
}).annotate({
  title: "MetadataConfigurationForReranking",
  identifier: "MetadataConfigurationForReranking",
});

const VectorSearchBedrockRerankingConfiguration = Schema.Struct({
  ModelConfiguration: VectorSearchBedrockRerankingModelConfiguration,
  NumberOfRerankedResults: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number Of Results For Reranking",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  MetadataConfiguration: Schema.optionalKey(MetadataConfigurationForReranking),
}).annotate({
  title: "VectorSearchBedrockRerankingConfiguration",
  identifier: "VectorSearchBedrockRerankingConfiguration",
});

const VectorSearchRerankingConfiguration = Schema.Struct({
  Type: VectorSearchRerankingConfigurationType,
  BedrockRerankingConfiguration: Schema.optionalKey(
    VectorSearchBedrockRerankingConfiguration,
  ),
}).annotate({
  title: "VectorSearchRerankingConfiguration",
  identifier: "VectorSearchRerankingConfiguration",
});

const KnowledgeBaseFlowNodeConfiguration = Schema.Struct({
  KnowledgeBaseId: Schema.String.annotate({
    description: "Identifier of the KnowledgeBase",
  }).check(Schema.isMaxCodePoints(10), resourcePattern_4),
  ModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ARN or Id of a Bedrock Foundational Model or Inference Profile, or the ARN of a imported model, or a provisioned throughput ARN for custom models.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  GuardrailConfiguration: Schema.optionalKey(GuardrailConfiguration),
  NumberOfResults: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number Of Results to Retrieve",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  PromptTemplate: Schema.optionalKey(KnowledgeBasePromptTemplate),
  InferenceConfiguration: Schema.optionalKey(PromptInferenceConfiguration),
  OrchestrationConfiguration: Schema.optionalKey(
    KnowledgeBaseOrchestrationConfiguration,
  ),
  RerankingConfiguration: Schema.optionalKey(
    VectorSearchRerankingConfiguration,
  ),
}).annotate({
  description: "Knowledge base flow node configuration",
  identifier: "KnowledgeBaseFlowNodeConfiguration",
});

const FlowCondition = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a condition in a flow",
  }).check(resourcePattern_6),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description: "Expression for a condition in a flow",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
}).annotate({
  description: "Condition branch for a condition node",
  identifier: "FlowCondition",
});

const ConditionFlowNodeConfiguration = Schema.Struct({
  Conditions: Schema.Array(FlowCondition)
    .annotate({ description: "List of conditions in a condition node" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
}).annotate({
  description: "Condition flow node configuration",
  identifier: "ConditionFlowNodeConfiguration",
});

const ResourceInputProperties_2 = Schema.Struct({
  Condition: ConditionFlowNodeConfiguration,
}).annotate({ title: "Condition" });

const LexFlowNodeConfiguration = Schema.Struct({
  BotAliasArn: Schema.String.annotate({
    description: "ARN of a Lex bot alias",
  }).check(Schema.isMaxCodePoints(78), resourcePattern_7),
  LocaleId: Schema.String.annotate({ description: "Lex bot locale id" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(10),
  ),
}).annotate({
  description: "Lex flow node configuration",
  identifier: "LexFlowNodeConfiguration",
});

const ResourceInputProperties_3 = Schema.Struct({
  Lex: LexFlowNodeConfiguration,
}).annotate({ title: "Lex" });

const PromptFlowNodeResourceConfiguration = Schema.Struct({
  PromptArn: Schema.String.annotate({
    description: "ARN of a prompt resource possibly with a version",
  }).check(resourcePattern_8),
}).annotate({
  description: "Resource prompt configuration for prompt node",
  identifier: "PromptFlowNodeResourceConfiguration",
});

const PromptTemplateType = Schema.Literal("TEXT").annotate({
  description: "Prompt template type",
  identifier: "PromptTemplateType",
});

const PromptInputVariable = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name for an input variable" }).check(
      resourcePattern_9,
    ),
  ),
}).annotate({
  description: "Input variable",
  identifier: "PromptInputVariable",
});

const TextPromptTemplateConfiguration = Schema.Struct({
  Text: Schema.String.annotate({
    description: "Prompt content for String prompt template",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200000)),
  InputVariables: Schema.optionalKey(
    Schema.Array(PromptInputVariable)
      .annotate({ description: "List of input variables" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
}).annotate({
  description: "Configuration for text prompt template",
  identifier: "TextPromptTemplateConfiguration",
});

const PromptTemplateConfiguration = Schema.Union(
  [
    Schema.Struct({ Text: TextPromptTemplateConfiguration }).annotate({
      title: "Text",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Prompt template configuration",
  identifier: "PromptTemplateConfiguration",
});

const PromptFlowNodeInlineConfiguration = Schema.Struct({
  TemplateType: PromptTemplateType,
  TemplateConfiguration: PromptTemplateConfiguration,
  ModelId: Schema.String.annotate({
    description:
      "ARN or Id of a Bedrock Foundational Model or Inference Profile, or the ARN of a imported model, or a provisioned throughput ARN for custom models.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  InferenceConfiguration: Schema.optionalKey(PromptInferenceConfiguration),
}).annotate({
  description: "Inline prompt configuration for prompt node",
  identifier: "PromptFlowNodeInlineConfiguration",
});

const PromptFlowNodeSourceConfiguration = Schema.Union(
  [
    Schema.Struct({ Resource: PromptFlowNodeResourceConfiguration }).annotate({
      title: "Resource",
    }),
    Schema.Struct({ Inline: PromptFlowNodeInlineConfiguration }).annotate({
      title: "Inline",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Prompt source configuration for prompt node",
  identifier: "PromptFlowNodeSourceConfiguration",
});

const PromptFlowNodeConfiguration = Schema.Struct({
  SourceConfiguration: PromptFlowNodeSourceConfiguration,
  GuardrailConfiguration: Schema.optionalKey(GuardrailConfiguration),
}).annotate({
  description: "Prompt flow node configuration",
  identifier: "PromptFlowNodeConfiguration",
});

const ResourceInputProperties_4 = Schema.Struct({
  Prompt: PromptFlowNodeConfiguration,
}).annotate({ title: "Prompt" });

const LambdaFunctionFlowNodeConfiguration = Schema.Struct({
  LambdaArn: Schema.String.annotate({ description: "ARN of a Lambda." }).check(
    Schema.isMaxCodePoints(2048),
    resourcePattern_10,
  ),
}).annotate({
  description: "Lambda function flow node configuration",
  identifier: "LambdaFunctionFlowNodeConfiguration",
});

const ResourceInputProperties_5 = Schema.Struct({
  LambdaFunction: LambdaFunctionFlowNodeConfiguration,
}).annotate({ title: "LambdaFunction" });

const AgentFlowNodeConfiguration = Schema.Struct({
  AgentAliasArn: Schema.String.annotate({
    description: "Arn representation of the Agent Alias.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_11),
}).annotate({
  description: "Agent flow node configuration",
  identifier: "AgentFlowNodeConfiguration",
});

const ResourceInputProperties_6 = Schema.Struct({
  Agent: AgentFlowNodeConfiguration,
}).annotate({ title: "Agent" });

const StorageFlowNodeS3Configuration = Schema.Struct({
  BucketName: Schema.String.annotate({
    description:
      "bucket name of an s3 that will be used for storage flow node configuration",
  }).check(resourcePattern_12),
}).annotate({
  description: "s3 storage configuration for storage node",
  identifier: "StorageFlowNodeS3Configuration",
});

const StorageFlowNodeServiceConfiguration = Schema.Union(
  [
    Schema.Struct({
      S3: Schema.optionalKey(StorageFlowNodeS3Configuration),
    }).annotate({ title: "S3" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "storage service configuration for storage node",
  identifier: "StorageFlowNodeServiceConfiguration",
});

const StorageFlowNodeConfiguration = Schema.Struct({
  ServiceConfiguration: StorageFlowNodeServiceConfiguration,
}).annotate({
  description: "Storage flow node configuration",
  identifier: "StorageFlowNodeConfiguration",
});

const ResourceInputProperties_7 = Schema.Struct({
  Storage: StorageFlowNodeConfiguration,
}).annotate({ title: "Storage" });

const IteratorFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Iterator flow node configuration",
  identifier: "IteratorFlowNodeConfiguration",
});

const ResourceInputProperties_8 = Schema.Struct({
  Iterator: IteratorFlowNodeConfiguration,
}).annotate({ title: "Iterator" });

const CollectorFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Collector flow node configuration",
  identifier: "CollectorFlowNodeConfiguration",
});

const ResourceInputProperties_9 = Schema.Struct({
  Collector: CollectorFlowNodeConfiguration,
}).annotate({ title: "Collector" });

const RetrievalFlowNodeS3Configuration = Schema.Struct({
  BucketName: Schema.String.annotate({
    description:
      "bucket name of an s3 that will be used for Retrieval flow node configuration",
  }).check(resourcePattern_12),
}).annotate({
  description: "s3 Retrieval configuration for Retrieval node",
  identifier: "RetrievalFlowNodeS3Configuration",
});

const RetrievalFlowNodeServiceConfiguration = Schema.Union(
  [
    Schema.Struct({
      S3: Schema.optionalKey(RetrievalFlowNodeS3Configuration),
    }).annotate({ title: "S3" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Retrieval service configuration for Retrieval node",
  identifier: "RetrievalFlowNodeServiceConfiguration",
});

const RetrievalFlowNodeConfiguration = Schema.Struct({
  ServiceConfiguration: RetrievalFlowNodeServiceConfiguration,
}).annotate({
  description: "Retrieval flow node configuration",
  identifier: "RetrievalFlowNodeConfiguration",
});

const ResourceInputProperties_10 = Schema.Struct({
  Retrieval: RetrievalFlowNodeConfiguration,
}).annotate({ title: "Retrieval" });

const SupportedLanguages = Schema.Literal("Python_3").annotate({
  description: "Enum encodes the supported language type",
  identifier: "SupportedLanguages",
});

const InlineCodeFlowNodeConfiguration = Schema.Struct({
  Code: Schema.String.annotate({
    description: "The inline code entered by customers. max size is 5MB.",
  }).check(Schema.isMaxCodePoints(5000000)),
  Language: SupportedLanguages,
}).annotate({
  description: "Inline code config strucuture, contains code configs",
  identifier: "InlineCodeFlowNodeConfiguration",
});

const ResourceInputProperties_11 = Schema.Struct({
  InlineCode: InlineCodeFlowNodeConfiguration,
}).annotate({ title: "InlineCode" });

const FlowConnectionType = Schema.Literals(["Data", "Conditional"]).annotate({
  description: "Connection type",
  identifier: "FlowConnectionType",
});

const FlowDataConnectionConfiguration = Schema.Struct({
  SourceOutput: Schema.String.annotate({
    description: "Name of a node output in a flow",
  }).check(resourcePattern_6),
  TargetInput: Schema.String.annotate({
    description: "Name of a node input in a flow",
  }).check(resourcePattern_6),
}).annotate({
  description: "Data connection configuration",
  identifier: "FlowDataConnectionConfiguration",
});

const FlowConditionalConnectionConfiguration = Schema.Struct({
  Condition: Schema.String.annotate({
    description: "Name of a condition in a flow",
  }).check(resourcePattern_6),
}).annotate({
  description: "Conditional connection configuration",
  identifier: "FlowConditionalConnectionConfiguration",
});

const FlowConnectionConfiguration = Schema.Union(
  [
    Schema.Struct({ Data: FlowDataConnectionConfiguration }).annotate({
      title: "Data",
    }),
    Schema.Struct({
      Conditional: FlowConditionalConnectionConfiguration,
    }).annotate({ title: "Conditional" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Connection configuration",
  identifier: "FlowConnectionConfiguration",
});

const FlowConnection = Schema.Struct({
  Type: FlowConnectionType,
  Name: Schema.String.annotate({
    description: "Name of a connection in a flow",
  }).check(resourcePattern_13),
  Source: Schema.String.annotate({
    description: "Name of a node in a flow",
  }).check(resourcePattern_6),
  Target: Schema.String.annotate({
    description: "Name of a node in a flow",
  }).check(resourcePattern_6),
  Configuration: Schema.optionalKey(FlowConnectionConfiguration),
}).annotate({ description: "Flow connection", identifier: "FlowConnection" });

const ResourceInputItems_1 = Schema.Array(FlowConnection)
  .annotate({ description: "List of connections" })
  .check(Schema.isMaxLength(100));

const LoopFlowNodeConfiguration = Schema.Struct({
  Definition: Schema.suspend(
    (): Schema.Codec<FlowDefinition_1> => FlowDefinition_1,
  ),
}).annotate({
  description: "Loop node config, contains loop's internal definition",
  identifier: "LoopFlowNodeConfiguration",
});

const LoopInputFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Configuration for the LoopInput node",
  identifier: "LoopInputFlowNodeConfiguration",
});

const ResourceInputProperties_12 = Schema.Struct({
  LoopInput: LoopInputFlowNodeConfiguration,
}).annotate({ title: "LoopInput" });

const LoopControllerFlowNodeConfiguration = Schema.Struct({
  ContinueCondition: FlowCondition,
  MaxIterations: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum number of iterations the loop can perform",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({
  description:
    "Configuration for the LoopController node, which manages loop execution",
  identifier: "LoopControllerFlowNodeConfiguration",
});

const ResourceInputProperties_13 = Schema.Struct({
  LoopController: LoopControllerFlowNodeConfiguration,
}).annotate({ title: "LoopController" });

const FlowNodeConfiguration = Schema.Union(
  [
    ResourceInputProperties,
    ResourceInputProperties_1,
    Schema.Struct({
      KnowledgeBase: KnowledgeBaseFlowNodeConfiguration,
    }).annotate({ title: "KnowledgeBase" }),
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    ResourceInputProperties_10,
    ResourceInputProperties_11,
    Schema.Struct({ Loop: LoopFlowNodeConfiguration }).annotate({
      title: "Loop",
    }),
    ResourceInputProperties_12,
    ResourceInputProperties_13,
  ],
  { mode: "oneOf" },
).annotate({
  description: "Node configuration in a flow",
  identifier: "FlowNodeConfiguration",
});

const FlowNodeIODataType = Schema.Literals([
  "String",
  "Number",
  "Boolean",
  "Object",
  "Array",
]).annotate({
  description: "Type of input/output for a node in a flow",
  identifier: "FlowNodeIODataType",
});

const FlowNodeInputCategory = Schema.Literals([
  "LoopCondition",
  "ReturnValueToLoopStart",
  "ExitLoop",
]).annotate({
  description:
    "Optional tag to classify input type, currently exclusive to LoopNode",
  identifier: "FlowNodeInputCategory",
});

const FlowNodeInput = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a node input in a flow",
  }).check(resourcePattern_6),
  Type: FlowNodeIODataType,
  Expression: Schema.String.annotate({
    description: "Expression for a node input in a flow",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Category: Schema.optionalKey(FlowNodeInputCategory),
}).annotate({
  description: "Input to a node in a flow",
  identifier: "FlowNodeInput",
});

const ResourceInputItems_2 = Schema.Array(FlowNodeInput)
  .annotate({ description: "List of node inputs in a flow" })
  .check(Schema.isMaxLength(20));

const FlowNodeOutput = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a node output in a flow",
  }).check(resourcePattern_6),
  Type: FlowNodeIODataType,
}).annotate({
  description: "Output of a node in a flow",
  identifier: "FlowNodeOutput",
});

const ResourceInputItems_3 = Schema.Array(FlowNodeOutput)
  .annotate({ description: "List of node outputs in a flow" })
  .check(Schema.isMaxLength(5));

const FlowNode = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a node in a flow",
  }).check(resourcePattern_6),
  Type: FlowNodeType,
  Configuration: Schema.optionalKey(FlowNodeConfiguration),
  Inputs: Schema.optionalKey(ResourceInputItems_2),
  Outputs: Schema.optionalKey(ResourceInputItems_3),
}).annotate({
  description: "Internal mixin for flow node",
  identifier: "FlowNode",
});

const ResourceInputItems = Schema.Array(FlowNode)
  .annotate({ description: "List of nodes in a flow" })
  .check(Schema.isMaxLength(40));

const FlowDefinition_1 = Schema.Struct({
  Nodes: Schema.optionalKey(ResourceInputItems),
  Connections: Schema.optionalKey(ResourceInputItems_1),
}).annotate({ description: "Flow definition", identifier: "FlowDefinition_1" });

const FlowDefinition = Schema.Struct({
  Nodes: Schema.optionalKey(ResourceInputItems),
  Connections: Schema.optionalKey(ResourceInputItems_1),
}).annotate({ description: "Flow definition", identifier: "FlowDefinition" });

const S3Location = Schema.Struct({
  Bucket: Schema.String.annotate({ description: "A bucket in S3" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_12,
  ),
  Key: Schema.String.annotate({ description: "A object key in S3" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version of the the S3 object to use",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({
  description:
    "A bucket, key and optional version pointing to an S3 object containing a UTF-8 encoded JSON string Definition with the same schema as the Definition property of this resource",
  identifier: "S3Location",
});

const DefinitionSubstitutions = Schema.Record(
  Schema.String.check(resourcePattern_14),
  Schema.Union([Schema.String, Schema.Int, Schema.Boolean]),
)
  .annotate({
    description: `When supplied with DefinitionString or DefinitionS3Location, substrings in the definition matching \${keyname} will be replaced with the associated value from this map`,
  })
  .check(
    Schema.isMinProperties(1),
    Schema.isMaxProperties(500).annotate({
      expected: "a value with at most 500 entries",
      identifier: "DefinitionSubstitutions",
    }),
  );

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_15),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_15,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_15,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const FlowStatus = Schema.Literals([
  "Failed",
  "Prepared",
  "Preparing",
  "NotPrepared",
]).annotate({
  description: "Schema Type for Flow APIs",
  identifier: "FlowStatus",
});

const FlowValidation = Schema.Struct({
  Message: Schema.String.annotate({ description: "validation message" }),
}).annotate({
  description: "Validation for Flow",
  identifier: "FlowValidation",
});

const FlowValidations = Schema.Array(FlowValidation).annotate({
  description: "List of flow validations",
  identifier: "FlowValidations",
});

const AdditionalModelRequestFields_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "AdditionalModelRequestFields_1" });

const KnowledgeBaseOrchestrationConfiguration_1 = Schema.Struct({
  PromptTemplate: Schema.optionalKey(KnowledgeBasePromptTemplate),
  InferenceConfig: Schema.optionalKey(PromptInferenceConfiguration),
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields_1,
  ),
  PerformanceConfig: Schema.optionalKey(PerformanceConfiguration),
}).annotate({
  title: "KnowledgeBaseOrchestrationConfiguration",
  identifier: "KnowledgeBaseOrchestrationConfiguration_1",
});

const VectorSearchBedrockRerankingModelConfiguration_1 = Schema.Struct({
  ModelArn: BedrockRerankingModelArn,
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields_1,
  ),
}).annotate({
  title: "VectorSearchBedrockRerankingModelConfiguration",
  identifier: "VectorSearchBedrockRerankingModelConfiguration_1",
});

const VectorSearchBedrockRerankingConfiguration_1 = Schema.Struct({
  ModelConfiguration: VectorSearchBedrockRerankingModelConfiguration_1,
  NumberOfRerankedResults: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number Of Results For Reranking",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  MetadataConfiguration: Schema.optionalKey(MetadataConfigurationForReranking),
}).annotate({
  title: "VectorSearchBedrockRerankingConfiguration",
  identifier: "VectorSearchBedrockRerankingConfiguration_1",
});

const VectorSearchRerankingConfiguration_1 = Schema.Struct({
  Type: VectorSearchRerankingConfigurationType,
  BedrockRerankingConfiguration: Schema.optionalKey(
    VectorSearchBedrockRerankingConfiguration_1,
  ),
}).annotate({
  title: "VectorSearchRerankingConfiguration",
  identifier: "VectorSearchRerankingConfiguration_1",
});

const KnowledgeBaseFlowNodeConfiguration_1 = Schema.Struct({
  KnowledgeBaseId: Schema.String.annotate({
    description: "Identifier of the KnowledgeBase",
  }).check(Schema.isMaxCodePoints(10), resourcePattern_4),
  ModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ARN or Id of a Bedrock Foundational Model or Inference Profile, or the ARN of a imported model, or a provisioned throughput ARN for custom models.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  GuardrailConfiguration: Schema.optionalKey(GuardrailConfiguration),
  NumberOfResults: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number Of Results to Retrieve",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  PromptTemplate: Schema.optionalKey(KnowledgeBasePromptTemplate),
  InferenceConfiguration: Schema.optionalKey(PromptInferenceConfiguration),
  OrchestrationConfiguration: Schema.optionalKey(
    KnowledgeBaseOrchestrationConfiguration_1,
  ),
  RerankingConfiguration: Schema.optionalKey(
    VectorSearchRerankingConfiguration_1,
  ),
}).annotate({
  description: "Knowledge base flow node configuration",
  identifier: "KnowledgeBaseFlowNodeConfiguration_1",
});

const LoopFlowNodeConfiguration_1 = Schema.Struct({
  Definition: Schema.suspend(
    (): Schema.Codec<FlowDefinition_2> => FlowDefinition_2,
  ),
}).annotate({
  description: "Loop node config, contains loop's internal definition",
  identifier: "LoopFlowNodeConfiguration_1",
});

const FlowNodeConfiguration_1 = Schema.Union(
  [
    ResourceInputProperties,
    ResourceInputProperties_1,
    Schema.Struct({
      KnowledgeBase: KnowledgeBaseFlowNodeConfiguration_1,
    }).annotate({ title: "KnowledgeBase" }),
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    ResourceInputProperties_10,
    ResourceInputProperties_11,
    Schema.Struct({ Loop: LoopFlowNodeConfiguration_1 }).annotate({
      title: "Loop",
    }),
    ResourceInputProperties_12,
    ResourceInputProperties_13,
  ],
  { mode: "oneOf" },
).annotate({
  description: "Node configuration in a flow",
  identifier: "FlowNodeConfiguration_1",
});

const FlowNode_1 = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a node in a flow",
  }).check(resourcePattern_6),
  Type: FlowNodeType,
  Configuration: Schema.optionalKey(FlowNodeConfiguration_1),
  Inputs: Schema.optionalKey(ResourceInputItems_2),
  Outputs: Schema.optionalKey(ResourceInputItems_3),
}).annotate({
  description: "Internal mixin for flow node",
  identifier: "FlowNode_1",
});

const FlowDefinition_2 = Schema.Struct({
  Nodes: Schema.optionalKey(
    Schema.Array(FlowNode_1)
      .annotate({ description: "List of nodes in a flow" })
      .check(Schema.isMaxLength(40)),
  ),
  Connections: Schema.optionalKey(ResourceInputItems_1),
}).annotate({ description: "Flow definition", identifier: "FlowDefinition_2" });

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_15),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_15,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSFlowProps = typeof AWSFlowPropsSchema.Type;

export const AWSFlowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "flow",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFlowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Definition: Schema.optionalKey(FlowDefinition),
    DefinitionString: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A JSON string containing a Definition with the same schema as the Definition property of this resource",
      }).check(Schema.isMaxCodePoints(512000)),
    ),
    DefinitionS3Location: Schema.optionalKey(S3Location),
    DefinitionSubstitutions: Schema.optionalKey(DefinitionSubstitutions),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "Description of the flow" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(200),
      ),
    ),
    ExecutionRoleArn: Schema.String.annotate({
      description: "ARN of a IAM role",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_16),
    Name: Schema.String.annotate({ description: "Name for the flow" }).check(
      resourcePattern_9,
    ),
    CustomerEncryptionKeyArn: Schema.optionalKey(
      Schema.String.annotate({ description: "A KMS key ARN" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_17,
      ),
    ),
    Tags: Schema.optionalKey(TagsMap),
    TestAliasTags: Schema.optionalKey(TagsMap),
  }),
  AWSFlowResourceSchema,
);

export type AWSFlowOutputs = typeof AWSFlowOutputsSchema.Type;

export const AWSFlowOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Arn representation of the Flow",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1011),
      resourcePattern_18,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Identifier for a Flow" }).check(
      resourcePattern_19,
    ),
  ),
  Status: Schema.optionalKey(FlowStatus),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "Draft Version." }).check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(5),
      resourcePattern_20,
    ),
  ),
  Validations: Schema.optionalKey(FlowValidations),
});

export type AWSFlowRequest = typeof AWSFlowRequestSchema.Type;

export const AWSFlowRequestSchema = Schema.Struct({
  Definition: Schema.optionalKey(FlowDefinition_2),
  DefinitionString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A JSON string containing a Definition with the same schema as the Definition property of this resource",
    }).check(Schema.isMaxCodePoints(512000)),
  ),
  DefinitionS3Location: Schema.optionalKey(S3Location),
  DefinitionSubstitutions: Schema.optionalKey(DefinitionSubstitutions),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the flow" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
    ),
  ),
  ExecutionRoleArn: Schema.String.annotate({
    description: "ARN of a IAM role",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_16),
  Name: Schema.String.annotate({ description: "Name for the flow" }).check(
    resourcePattern_9,
  ),
  CustomerEncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "A KMS key ARN" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_17,
    ),
  ),
  Tags: Schema.optionalKey(TagsMap_1),
  TestAliasTags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSFlowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("flow"),
});

/**
 * The AWSFlowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowResource<Props = AWSFlowProps> extends ResourceDeclaration<
  typeof AWSFlowResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.Status),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.Version),
    );
  }
  /**
   * The Validations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Validations() {
    return this.readOutput(
      "Validations",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.Validations),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFlowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFlowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowResource(fields);
}

/**
 * The AWSFlow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlow = Effect.fn("AWSFlow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFlowResourceTypeSchema, {
    propsSchema: AWSFlowPropsSchema,
    requestSchema: AWSFlowRequestSchema,
    outputsSchema: AWSFlowOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFlowResource = createAWSFlowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type FlowNodeType =
  | "Input"
  | "Output"
  | "KnowledgeBase"
  | "Condition"
  | "Lex"
  | "Prompt"
  | "LambdaFunction"
  | "Agent"
  | "Storage"
  | "Retrieval"
  | "Iterator"
  | "Collector"
  | "InlineCode"
  | "Loop"
  | "LoopInput"
  | "LoopController";

type InputFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type ResourceInputProperties = {
  readonly Input: InputFlowNodeConfiguration;
};

type OutputFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type ResourceInputProperties_1 = {
  readonly Output: OutputFlowNodeConfiguration;
};

type GuardrailConfiguration = {
  readonly GuardrailIdentifier?: string;
  readonly GuardrailVersion?: string;
};

type KnowledgeBasePromptTemplate = {
  readonly TextPromptTemplate: string;
};

type PromptModelInferenceConfiguration = {
  readonly Temperature?: number;
  readonly TopP?: number;
  readonly MaxTokens?: number;
  readonly StopSequences?: globalThis.ReadonlyArray<string>;
};

type PromptInferenceConfiguration = {
  readonly Text: PromptModelInferenceConfiguration;
};

type AdditionalModelRequestFields = {
  readonly [x: string]: ResourceInputJson;
};

type PerformanceConfigurationLatency = "standard" | "optimized";

type PerformanceConfiguration = {
  readonly Latency?: PerformanceConfigurationLatency;
};

type KnowledgeBaseOrchestrationConfiguration = {
  readonly PromptTemplate?: KnowledgeBasePromptTemplate;
  readonly InferenceConfig?: PromptInferenceConfiguration;
  readonly AdditionalModelRequestFields?: AdditionalModelRequestFields;
  readonly PerformanceConfig?: PerformanceConfiguration;
};

type VectorSearchRerankingConfigurationType = "BEDROCK_RERANKING_MODEL";

type BedrockRerankingModelArn = string;

type VectorSearchBedrockRerankingModelConfiguration = {
  readonly ModelArn: BedrockRerankingModelArn;
  readonly AdditionalModelRequestFields?: AdditionalModelRequestFields;
};

type RerankingMetadataSelectionMode = "SELECTIVE" | "ALL";

type FieldForReranking = {
  readonly FieldName: string;
};

type FieldsForReranking = globalThis.ReadonlyArray<FieldForReranking>;

type RerankingMetadataSelectiveModeConfiguration =
  | {
      readonly FieldsToInclude: FieldsForReranking;
    }
  | {
      readonly FieldsToExclude: FieldsForReranking;
    };

type MetadataConfigurationForReranking = {
  readonly SelectionMode: RerankingMetadataSelectionMode;
  readonly SelectiveModeConfiguration?: RerankingMetadataSelectiveModeConfiguration;
};

type VectorSearchBedrockRerankingConfiguration = {
  readonly ModelConfiguration: VectorSearchBedrockRerankingModelConfiguration;
  readonly NumberOfRerankedResults?: number;
  readonly MetadataConfiguration?: MetadataConfigurationForReranking;
};

type VectorSearchRerankingConfiguration = {
  readonly Type: VectorSearchRerankingConfigurationType;
  readonly BedrockRerankingConfiguration?: VectorSearchBedrockRerankingConfiguration;
};

type KnowledgeBaseFlowNodeConfiguration = {
  readonly KnowledgeBaseId: string;
  readonly ModelId?: string;
  readonly GuardrailConfiguration?: GuardrailConfiguration;
  readonly NumberOfResults?: number;
  readonly PromptTemplate?: KnowledgeBasePromptTemplate;
  readonly InferenceConfiguration?: PromptInferenceConfiguration;
  readonly OrchestrationConfiguration?: KnowledgeBaseOrchestrationConfiguration;
  readonly RerankingConfiguration?: VectorSearchRerankingConfiguration;
};

type FlowCondition = {
  readonly Name: string;
  readonly Expression?: string;
};

type ConditionFlowNodeConfiguration = {
  readonly Conditions: globalThis.ReadonlyArray<FlowCondition>;
};

type ResourceInputProperties_2 = {
  readonly Condition: ConditionFlowNodeConfiguration;
};

type LexFlowNodeConfiguration = {
  readonly BotAliasArn: string;
  readonly LocaleId: string;
};

type ResourceInputProperties_3 = {
  readonly Lex: LexFlowNodeConfiguration;
};

type PromptFlowNodeResourceConfiguration = {
  readonly PromptArn: string;
};

type PromptTemplateType = "TEXT";

type PromptInputVariable = {
  readonly Name?: string;
};

type TextPromptTemplateConfiguration = {
  readonly Text: string;
  readonly InputVariables?: globalThis.ReadonlyArray<PromptInputVariable>;
};

type PromptTemplateConfiguration = {
  readonly Text: TextPromptTemplateConfiguration;
};

type PromptFlowNodeInlineConfiguration = {
  readonly TemplateType: PromptTemplateType;
  readonly TemplateConfiguration: PromptTemplateConfiguration;
  readonly ModelId: string;
  readonly InferenceConfiguration?: PromptInferenceConfiguration;
};

type PromptFlowNodeSourceConfiguration =
  | {
      readonly Resource: PromptFlowNodeResourceConfiguration;
    }
  | {
      readonly Inline: PromptFlowNodeInlineConfiguration;
    };

type PromptFlowNodeConfiguration = {
  readonly SourceConfiguration: PromptFlowNodeSourceConfiguration;
  readonly GuardrailConfiguration?: GuardrailConfiguration;
};

type ResourceInputProperties_4 = {
  readonly Prompt: PromptFlowNodeConfiguration;
};

type LambdaFunctionFlowNodeConfiguration = {
  readonly LambdaArn: string;
};

type ResourceInputProperties_5 = {
  readonly LambdaFunction: LambdaFunctionFlowNodeConfiguration;
};

type AgentFlowNodeConfiguration = {
  readonly AgentAliasArn: string;
};

type ResourceInputProperties_6 = {
  readonly Agent: AgentFlowNodeConfiguration;
};

type StorageFlowNodeS3Configuration = {
  readonly BucketName: string;
};

type StorageFlowNodeServiceConfiguration = {
  readonly S3?: StorageFlowNodeS3Configuration;
};

type StorageFlowNodeConfiguration = {
  readonly ServiceConfiguration: StorageFlowNodeServiceConfiguration;
};

type ResourceInputProperties_7 = {
  readonly Storage: StorageFlowNodeConfiguration;
};

type IteratorFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type ResourceInputProperties_8 = {
  readonly Iterator: IteratorFlowNodeConfiguration;
};

type CollectorFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type ResourceInputProperties_9 = {
  readonly Collector: CollectorFlowNodeConfiguration;
};

type RetrievalFlowNodeS3Configuration = {
  readonly BucketName: string;
};

type RetrievalFlowNodeServiceConfiguration = {
  readonly S3?: RetrievalFlowNodeS3Configuration;
};

type RetrievalFlowNodeConfiguration = {
  readonly ServiceConfiguration: RetrievalFlowNodeServiceConfiguration;
};

type ResourceInputProperties_10 = {
  readonly Retrieval: RetrievalFlowNodeConfiguration;
};

type SupportedLanguages = "Python_3";

type InlineCodeFlowNodeConfiguration = {
  readonly Code: string;
  readonly Language: SupportedLanguages;
};

type ResourceInputProperties_11 = {
  readonly InlineCode: InlineCodeFlowNodeConfiguration;
};

type FlowConnectionType = "Data" | "Conditional";

type FlowDataConnectionConfiguration = {
  readonly SourceOutput: string;
  readonly TargetInput: string;
};

type FlowConditionalConnectionConfiguration = {
  readonly Condition: string;
};

type FlowConnectionConfiguration =
  | {
      readonly Data: FlowDataConnectionConfiguration;
    }
  | {
      readonly Conditional: FlowConditionalConnectionConfiguration;
    };

type FlowConnection = {
  readonly Type: FlowConnectionType;
  readonly Name: string;
  readonly Source: string;
  readonly Target: string;
  readonly Configuration?: FlowConnectionConfiguration;
};

type ResourceInputItems_1 = globalThis.ReadonlyArray<FlowConnection>;

type LoopFlowNodeConfiguration = {
  readonly Definition: FlowDefinition_1;
};

type LoopInputFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type ResourceInputProperties_12 = {
  readonly LoopInput: LoopInputFlowNodeConfiguration;
};

type LoopControllerFlowNodeConfiguration = {
  readonly ContinueCondition: FlowCondition;
  readonly MaxIterations?: number;
};

type ResourceInputProperties_13 = {
  readonly LoopController: LoopControllerFlowNodeConfiguration;
};

type FlowNodeConfiguration =
  | ResourceInputProperties
  | ResourceInputProperties_1
  | {
      readonly KnowledgeBase: KnowledgeBaseFlowNodeConfiguration;
    }
  | ResourceInputProperties_2
  | ResourceInputProperties_3
  | ResourceInputProperties_4
  | ResourceInputProperties_5
  | ResourceInputProperties_6
  | ResourceInputProperties_7
  | ResourceInputProperties_8
  | ResourceInputProperties_9
  | ResourceInputProperties_10
  | ResourceInputProperties_11
  | {
      readonly Loop: LoopFlowNodeConfiguration;
    }
  | ResourceInputProperties_12
  | ResourceInputProperties_13;

type FlowNodeIODataType = "String" | "Number" | "Boolean" | "Object" | "Array";

type FlowNodeInputCategory =
  | "LoopCondition"
  | "ReturnValueToLoopStart"
  | "ExitLoop";

type FlowNodeInput = {
  readonly Name: string;
  readonly Type: FlowNodeIODataType;
  readonly Expression: string;
  readonly Category?: FlowNodeInputCategory;
};

type ResourceInputItems_2 = globalThis.ReadonlyArray<FlowNodeInput>;

type FlowNodeOutput = {
  readonly Name: string;
  readonly Type: FlowNodeIODataType;
};

type ResourceInputItems_3 = globalThis.ReadonlyArray<FlowNodeOutput>;

type FlowNode = {
  readonly Name: string;
  readonly Type: FlowNodeType;
  readonly Configuration?: FlowNodeConfiguration;
  readonly Inputs?: ResourceInputItems_2;
  readonly Outputs?: ResourceInputItems_3;
};

type ResourceInputItems = globalThis.ReadonlyArray<FlowNode>;

type FlowDefinition_1 = {
  readonly Nodes?: ResourceInputItems;
  readonly Connections?: ResourceInputItems_1;
};

type FlowDefinition = {
  readonly Nodes?: ResourceInputItems;
  readonly Connections?: ResourceInputItems_1;
};

type S3Location = {
  readonly Bucket: string;
  readonly Key: string;
  readonly Version?: string;
};

type DefinitionSubstitutions = {
  readonly [x: string]: string | number | boolean;
};

type TagsMap = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type FlowStatus = "Failed" | "Prepared" | "Preparing" | "NotPrepared";

type FlowValidation = {
  readonly Message: string;
};

type FlowValidations = globalThis.ReadonlyArray<FlowValidation>;

type AdditionalModelRequestFields_1 = {
  readonly [x: string]: Schema.Json;
};

type KnowledgeBaseOrchestrationConfiguration_1 = {
  readonly PromptTemplate?: KnowledgeBasePromptTemplate;
  readonly InferenceConfig?: PromptInferenceConfiguration;
  readonly AdditionalModelRequestFields?: AdditionalModelRequestFields_1;
  readonly PerformanceConfig?: PerformanceConfiguration;
};

type VectorSearchBedrockRerankingModelConfiguration_1 = {
  readonly ModelArn: BedrockRerankingModelArn;
  readonly AdditionalModelRequestFields?: AdditionalModelRequestFields_1;
};

type VectorSearchBedrockRerankingConfiguration_1 = {
  readonly ModelConfiguration: VectorSearchBedrockRerankingModelConfiguration_1;
  readonly NumberOfRerankedResults?: number;
  readonly MetadataConfiguration?: MetadataConfigurationForReranking;
};

type VectorSearchRerankingConfiguration_1 = {
  readonly Type: VectorSearchRerankingConfigurationType;
  readonly BedrockRerankingConfiguration?: VectorSearchBedrockRerankingConfiguration_1;
};

type KnowledgeBaseFlowNodeConfiguration_1 = {
  readonly KnowledgeBaseId: string;
  readonly ModelId?: string;
  readonly GuardrailConfiguration?: GuardrailConfiguration;
  readonly NumberOfResults?: number;
  readonly PromptTemplate?: KnowledgeBasePromptTemplate;
  readonly InferenceConfiguration?: PromptInferenceConfiguration;
  readonly OrchestrationConfiguration?: KnowledgeBaseOrchestrationConfiguration_1;
  readonly RerankingConfiguration?: VectorSearchRerankingConfiguration_1;
};

type LoopFlowNodeConfiguration_1 = {
  readonly Definition: FlowDefinition_2;
};

type FlowNodeConfiguration_1 =
  | ResourceInputProperties
  | ResourceInputProperties_1
  | {
      readonly KnowledgeBase: KnowledgeBaseFlowNodeConfiguration_1;
    }
  | ResourceInputProperties_2
  | ResourceInputProperties_3
  | ResourceInputProperties_4
  | ResourceInputProperties_5
  | ResourceInputProperties_6
  | ResourceInputProperties_7
  | ResourceInputProperties_8
  | ResourceInputProperties_9
  | ResourceInputProperties_10
  | ResourceInputProperties_11
  | {
      readonly Loop: LoopFlowNodeConfiguration_1;
    }
  | ResourceInputProperties_12
  | ResourceInputProperties_13;

type FlowNode_1 = {
  readonly Name: string;
  readonly Type: FlowNodeType;
  readonly Configuration?: FlowNodeConfiguration_1;
  readonly Inputs?: ResourceInputItems_2;
  readonly Outputs?: ResourceInputItems_3;
};

type FlowDefinition_2 = {
  readonly Nodes?: globalThis.ReadonlyArray<FlowNode_1>;
  readonly Connections?: ResourceInputItems_1;
};

type TagsMap_1 = {
  readonly [x: string]: string;
};
