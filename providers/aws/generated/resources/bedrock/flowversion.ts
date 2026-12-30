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
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(([0-9]{1,8})|(DRAFT))$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/(.*))?$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]{1,12})?:(bedrock|sagemaker):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){1,50}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-us-gov):lex:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:bot-alias\\/[0-9a-zA-Z]+\\/[0-9a-zA-Z]+$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10}(?::[0-9]{1,5})?)$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){1,100}$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/(service-role\\/)?.+$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{1,5}$", "u"),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  FlowArn: Schema.String.annotate({
    description: "Arn representation of the Flow",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the flow version",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
});

const FlowNodeType = Schema.Literals([
  "Input",
  "Output",
  "KnowledgeBase",
  "Condition",
  "Lex",
  "Prompt",
  "LambdaFunction",
  "Agent",
  "Iterator",
  "Collector",
  "Storage",
  "Retrieval",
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

const OutputFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Output flow node configuration",
  identifier: "OutputFlowNodeConfiguration",
});

const GuardrailConfiguration = Schema.Struct({
  GuardrailIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifier for the guardrail, could be the id or the arn",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
  GuardrailVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "Version of the guardrail" }).check(
      resourcePattern_3,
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
  Schema.Json.annotate({ expected: "JSON value" }),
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
  resourcePattern_4.annotate({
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
  }).check(Schema.isMaxCodePoints(10), resourcePattern_5),
  ModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ARN or Id of a Bedrock Foundational Model or Inference Profile, or the ARN of a imported model, or a provisioned throughput ARN for custom models.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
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
  }).check(resourcePattern_7),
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

const LexFlowNodeConfiguration = Schema.Struct({
  BotAliasArn: Schema.String.annotate({
    description: "ARN of a Lex bot alias",
  }).check(Schema.isMaxCodePoints(78), resourcePattern_8),
  LocaleId: Schema.String.annotate({ description: "Lex bot locale id" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(10),
  ),
}).annotate({
  description: "Lex flow node configuration",
  identifier: "LexFlowNodeConfiguration",
});

const PromptFlowNodeResourceConfiguration = Schema.Struct({
  PromptArn: Schema.String.annotate({
    description: "ARN of a prompt resource possibly with a version",
  }).check(resourcePattern_9),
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
      resourcePattern_10,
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
    resourcePattern_6,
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

const LambdaFunctionFlowNodeConfiguration = Schema.Struct({
  LambdaArn: Schema.String.annotate({ description: "ARN of a Lambda." }).check(
    Schema.isMaxCodePoints(2048),
    resourcePattern_11,
  ),
}).annotate({
  description: "Lambda function flow node configuration",
  identifier: "LambdaFunctionFlowNodeConfiguration",
});

const AgentFlowNodeConfiguration = Schema.Struct({
  AgentAliasArn: Schema.String.annotate({
    description: "Arn representation of the Agent Alias.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_12),
}).annotate({
  description: "Agent flow node configuration",
  identifier: "AgentFlowNodeConfiguration",
});

const StorageFlowNodeS3Configuration = Schema.Struct({
  BucketName: Schema.String.annotate({
    description:
      "bucket name of an s3 that will be used for storage flow node configuration",
  }).check(resourcePattern_13),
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

const RetrievalFlowNodeS3Configuration = Schema.Struct({
  BucketName: Schema.String.annotate({
    description:
      "bucket name of an s3 that will be used for Retrieval flow node configuration",
  }).check(resourcePattern_13),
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

const IteratorFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Iterator flow node configuration",
  identifier: "IteratorFlowNodeConfiguration",
});

const CollectorFlowNodeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Collector flow node configuration",
  identifier: "CollectorFlowNodeConfiguration",
});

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

const LoopFlowNodeConfiguration = Schema.Struct({
  Definition: Schema.suspend(
    (): Schema.Codec<FlowDefinition> => FlowDefinition,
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

const FlowNodeConfiguration = Schema.Union(
  [
    Schema.Struct({ Input: InputFlowNodeConfiguration }).annotate({
      title: "Input",
    }),
    Schema.Struct({ Output: OutputFlowNodeConfiguration }).annotate({
      title: "Output",
    }),
    Schema.Struct({
      KnowledgeBase: KnowledgeBaseFlowNodeConfiguration,
    }).annotate({ title: "KnowledgeBase" }),
    Schema.Struct({ Condition: ConditionFlowNodeConfiguration }).annotate({
      title: "Condition",
    }),
    Schema.Struct({ Lex: LexFlowNodeConfiguration }).annotate({ title: "Lex" }),
    Schema.Struct({ Prompt: PromptFlowNodeConfiguration }).annotate({
      title: "Prompt",
    }),
    Schema.Struct({
      LambdaFunction: LambdaFunctionFlowNodeConfiguration,
    }).annotate({ title: "LambdaFunction" }),
    Schema.Struct({ Agent: AgentFlowNodeConfiguration }).annotate({
      title: "Agent",
    }),
    Schema.Struct({ Storage: StorageFlowNodeConfiguration }).annotate({
      title: "Storage",
    }),
    Schema.Struct({ Retrieval: RetrievalFlowNodeConfiguration }).annotate({
      title: "Retrieval",
    }),
    Schema.Struct({ Iterator: IteratorFlowNodeConfiguration }).annotate({
      title: "Iterator",
    }),
    Schema.Struct({ Collector: CollectorFlowNodeConfiguration }).annotate({
      title: "Collector",
    }),
    Schema.Struct({ InlineCode: InlineCodeFlowNodeConfiguration }).annotate({
      title: "InlineCode",
    }),
    Schema.Struct({ Loop: LoopFlowNodeConfiguration }).annotate({
      title: "Loop",
    }),
    Schema.Struct({ LoopInput: LoopInputFlowNodeConfiguration }).annotate({
      title: "LoopInput",
    }),
    Schema.Struct({
      LoopController: LoopControllerFlowNodeConfiguration,
    }).annotate({ title: "LoopController" }),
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

const FlowNodeInput = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a node input in a flow",
  }).check(resourcePattern_7),
  Type: FlowNodeIODataType,
  Expression: Schema.String.annotate({
    description: "Expression for a node input in a flow",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
}).annotate({
  description: "Input to a node in a flow",
  identifier: "FlowNodeInput",
});

const FlowNodeOutput = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a node output in a flow",
  }).check(resourcePattern_7),
  Type: FlowNodeIODataType,
}).annotate({
  description: "Output of a node in a flow",
  identifier: "FlowNodeOutput",
});

const FlowNode = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of a node in a flow",
  }).check(resourcePattern_7),
  Type: FlowNodeType,
  Configuration: Schema.optionalKey(FlowNodeConfiguration),
  Inputs: Schema.optionalKey(
    Schema.Array(FlowNodeInput)
      .annotate({ description: "List of node inputs in a flow" })
      .check(Schema.isMaxLength(5)),
  ),
  Outputs: Schema.optionalKey(
    Schema.Array(FlowNodeOutput)
      .annotate({ description: "List of node outputs in a flow" })
      .check(Schema.isMaxLength(5)),
  ),
}).annotate({
  description: "Internal mixin for flow node",
  identifier: "FlowNode",
});

const FlowConnectionType = Schema.Literals(["Data", "Conditional"]).annotate({
  description: "Connection type",
  identifier: "FlowConnectionType",
});

const FlowDataConnectionConfiguration = Schema.Struct({
  SourceOutput: Schema.String.annotate({
    description: "Name of a node output in a flow",
  }).check(resourcePattern_7),
  TargetInput: Schema.String.annotate({
    description: "Name of a node input in a flow",
  }).check(resourcePattern_7),
}).annotate({
  description: "Data connection configuration",
  identifier: "FlowDataConnectionConfiguration",
});

const FlowConditionalConnectionConfiguration = Schema.Struct({
  Condition: Schema.String.annotate({
    description: "Name of a condition in a flow",
  }).check(resourcePattern_7),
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
  }).check(resourcePattern_14),
  Source: Schema.String.annotate({
    description: "Name of a node in a flow",
  }).check(resourcePattern_7),
  Target: Schema.String.annotate({
    description: "Name of a node in a flow",
  }).check(resourcePattern_7),
  Configuration: Schema.optionalKey(FlowConnectionConfiguration),
}).annotate({ description: "Flow connection", identifier: "FlowConnection" });

const FlowDefinition = Schema.Struct({
  Nodes: Schema.optionalKey(
    Schema.Array(FlowNode)
      .annotate({ description: "List of nodes in a flow" })
      .check(Schema.isMaxLength(40)),
  ),
  Connections: Schema.optionalKey(
    Schema.Array(FlowConnection)
      .annotate({ description: "List of connections" })
      .check(Schema.isMaxLength(100)),
  ),
}).annotate({ description: "Flow definition", identifier: "FlowDefinition" });

const FlowStatus = Schema.Literals([
  "Failed",
  "Prepared",
  "Preparing",
  "NotPrepared",
]).annotate({
  description: "Schema Type for Flow APIs",
  identifier: "FlowStatus",
});

export type AWSFlowVersionProps = typeof AWSFlowVersionPropsSchema.Type;

export const AWSFlowVersionResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "bedrock",
    resource: "flowversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"], ["FlowArn"]],
    },
    primaryIdentifier: ["/properties/FlowArn", "/properties/Version"],
  },
);

export const AWSFlowVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowVersionResourceSchema,
);

export type AWSFlowVersionOutputs = typeof AWSFlowVersionOutputsSchema.Type;

export const AWSFlowVersionOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  Definition: Schema.optionalKey(FlowDefinition),
  ExecutionRoleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of a IAM role" }).check(
      Schema.isMaxCodePoints(2048),
      resourcePattern_15,
    ),
  ),
  FlowId: Schema.optionalKey(
    Schema.String.annotate({ description: "Identifier for a Flow" }).check(
      resourcePattern_16,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name for the flow" }).check(
      resourcePattern_10,
    ),
  ),
  Status: Schema.optionalKey(FlowStatus),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "Numerical Version." }).check(
      resourcePattern_17,
    ),
  ),
  CustomerEncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "A KMS key ARN" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_18,
    ),
  ),
  FlowArn: Schema.String.annotate({
    description: "Arn representation of the Flow",
  }).check(resourcePattern_1),
});

export type AWSFlowVersionRequest = typeof AWSFlowVersionRequestSchema.Type;

export const AWSFlowVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("flowversion"),
});

/**
 * The AWSFlowVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowVersionResource<
  Props = AWSFlowVersionProps,
> extends ResourceDeclaration<
  typeof AWSFlowVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSFlowVersionOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Definition getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Definition() {
    return this.readOutput(
      "Definition",
      Schema.requiredKey(AWSFlowVersionOutputsSchema.fields.Definition),
    );
  }
  /**
   * The ExecutionRoleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExecutionRoleArn() {
    return this.readOutput(
      "ExecutionRoleArn",
      Schema.requiredKey(AWSFlowVersionOutputsSchema.fields.ExecutionRoleArn),
    );
  }
  /**
   * The FlowId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowId() {
    return this.readOutput(
      "FlowId",
      Schema.requiredKey(AWSFlowVersionOutputsSchema.fields.FlowId),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSFlowVersionOutputsSchema.fields.Name),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSFlowVersionOutputsSchema.fields.Status),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSFlowVersionOutputsSchema.fields.Version),
    );
  }
  /**
   * The CustomerEncryptionKeyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomerEncryptionKeyArn() {
    return this.readOutput(
      "CustomerEncryptionKeyArn",
      Schema.requiredKey(
        AWSFlowVersionOutputsSchema.fields.CustomerEncryptionKeyArn,
      ),
    );
  }
  /**
   * The FlowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowArn() {
    return this.readOutput(
      "FlowArn",
      AWSFlowVersionOutputsSchema.fields.FlowArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlowVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowVersionResource(fields);
}

/**
 * The AWSFlowVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowVersion = Effect.fn("AWSFlowVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowVersionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFlowVersionResourceTypeSchema,
    {
      propsSchema: AWSFlowVersionPropsSchema,
      requestSchema: AWSFlowVersionRequestSchema,
      outputsSchema: AWSFlowVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFlowVersionResource = createAWSFlowVersionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type ResourceInputProperties = {
  readonly FlowArn: string;
  readonly Description?: string;
};

type FlowNodeType =
  | "Input"
  | "Output"
  | "KnowledgeBase"
  | "Condition"
  | "Lex"
  | "Prompt"
  | "LambdaFunction"
  | "Agent"
  | "Iterator"
  | "Collector"
  | "Storage"
  | "Retrieval"
  | "InlineCode"
  | "Loop"
  | "LoopInput"
  | "LoopController";

type InputFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type OutputFlowNodeConfiguration = {
  readonly [x: string]: never;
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
  readonly [x: string]: Schema.Json;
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

type LexFlowNodeConfiguration = {
  readonly BotAliasArn: string;
  readonly LocaleId: string;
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

type LambdaFunctionFlowNodeConfiguration = {
  readonly LambdaArn: string;
};

type AgentFlowNodeConfiguration = {
  readonly AgentAliasArn: string;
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

type RetrievalFlowNodeS3Configuration = {
  readonly BucketName: string;
};

type RetrievalFlowNodeServiceConfiguration = {
  readonly S3?: RetrievalFlowNodeS3Configuration;
};

type RetrievalFlowNodeConfiguration = {
  readonly ServiceConfiguration: RetrievalFlowNodeServiceConfiguration;
};

type IteratorFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type CollectorFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type SupportedLanguages = "Python_3";

type InlineCodeFlowNodeConfiguration = {
  readonly Code: string;
  readonly Language: SupportedLanguages;
};

type LoopFlowNodeConfiguration = {
  readonly Definition: FlowDefinition;
};

type LoopInputFlowNodeConfiguration = {
  readonly [x: string]: never;
};

type LoopControllerFlowNodeConfiguration = {
  readonly ContinueCondition: FlowCondition;
  readonly MaxIterations?: number;
};

type FlowNodeConfiguration =
  | {
      readonly Input: InputFlowNodeConfiguration;
    }
  | {
      readonly Output: OutputFlowNodeConfiguration;
    }
  | {
      readonly KnowledgeBase: KnowledgeBaseFlowNodeConfiguration;
    }
  | {
      readonly Condition: ConditionFlowNodeConfiguration;
    }
  | {
      readonly Lex: LexFlowNodeConfiguration;
    }
  | {
      readonly Prompt: PromptFlowNodeConfiguration;
    }
  | {
      readonly LambdaFunction: LambdaFunctionFlowNodeConfiguration;
    }
  | {
      readonly Agent: AgentFlowNodeConfiguration;
    }
  | {
      readonly Storage: StorageFlowNodeConfiguration;
    }
  | {
      readonly Retrieval: RetrievalFlowNodeConfiguration;
    }
  | {
      readonly Iterator: IteratorFlowNodeConfiguration;
    }
  | {
      readonly Collector: CollectorFlowNodeConfiguration;
    }
  | {
      readonly InlineCode: InlineCodeFlowNodeConfiguration;
    }
  | {
      readonly Loop: LoopFlowNodeConfiguration;
    }
  | {
      readonly LoopInput: LoopInputFlowNodeConfiguration;
    }
  | {
      readonly LoopController: LoopControllerFlowNodeConfiguration;
    };

type FlowNodeIODataType = "String" | "Number" | "Boolean" | "Object" | "Array";

type FlowNodeInput = {
  readonly Name: string;
  readonly Type: FlowNodeIODataType;
  readonly Expression: string;
};

type FlowNodeOutput = {
  readonly Name: string;
  readonly Type: FlowNodeIODataType;
};

type FlowNode = {
  readonly Name: string;
  readonly Type: FlowNodeType;
  readonly Configuration?: FlowNodeConfiguration;
  readonly Inputs?: globalThis.ReadonlyArray<FlowNodeInput>;
  readonly Outputs?: globalThis.ReadonlyArray<FlowNodeOutput>;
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

type FlowDefinition = {
  readonly Nodes?: globalThis.ReadonlyArray<FlowNode>;
  readonly Connections?: globalThis.ReadonlyArray<FlowConnection>;
};

type FlowStatus = "Failed" | "Prepared" | "Preparing" | "NotPrepared";
