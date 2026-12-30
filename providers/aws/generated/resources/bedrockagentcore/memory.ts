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
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9\\-_/]*(\\{(actorId|sessionId|memoryStrategyId)\\}[a-zA-Z0-9\\-_/]*)*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]{1,128}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const Name = Schema.String.annotate({
  description: "Name of the Memory resource",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9_]{0,47}$",
    identifier: "Name",
  }),
);

const Description = Schema.String.annotate({
  description: "Description of the Memory resource",
  identifier: "Description",
});

const Arn = Schema.String.annotate({ description: "ARN format" }).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    identifier: "Arn",
  }),
);

const Namespace = Schema.String.annotate({
  description: "Namespace for the memory strategy",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^[a-zA-Z0-9\\-_/]*(\\{(actorId|sessionId|memoryStrategyId)\\}[a-zA-Z0-9\\-_/]*)*$",
    identifier: "Namespace",
  }),
);

const NamespacesList = Schema.Array(Namespace)
  .annotate({ description: "List of namespaces for memory strategy" })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "NamespacesList",
    }),
  );

const MetadataKey = Schema.String.annotate({
  description: "Key name for metadata fields",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\s._:/=+@-]*$",
    identifier: "MetadataKey",
  }),
);

const MetadataValueType = Schema.Literals([
  "STRING",
  "STRINGLIST",
  "NUMBER",
]).annotate({
  description: "Supported data types for metadata values",
  identifier: "MetadataValueType",
});

const LlmExtractionInstruction = Schema.String.annotate({
  description: "LLM extraction instruction",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "LlmExtractionInstruction",
  }),
);

const Definition = Schema.String.annotate({
  description: "Definition for the metadata schema entry",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Definition",
  }),
);

const StringValidation = Schema.Struct({
  AllowedValues: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "StringValidation" });

const StringListValidation = Schema.Struct({
  AllowedValues: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(10),
    ),
  ),
  MaxItems: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(5),
    ),
  ),
}).annotate({ identifier: "StringListValidation" });

const NumberValidation = Schema.Struct({
  MinValue: Schema.optionalKey(Schema.Finite),
  MaxValue: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NumberValidation" });

const Validation = Schema.Struct({
  StringValidation: Schema.optionalKey(StringValidation),
  StringListValidation: Schema.optionalKey(StringListValidation),
  NumberValidation: Schema.optionalKey(NumberValidation),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "Validation",
  }),
);

const LlmExtractionConfig = Schema.Struct({
  LlmExtractionInstruction: Schema.optionalKey(LlmExtractionInstruction),
  Definition: Definition,
  Validation: Schema.optionalKey(Validation),
}).annotate({ identifier: "LlmExtractionConfig" });

const ExtractionConfig = Schema.Struct({
  LlmExtractionConfig: Schema.optionalKey(LlmExtractionConfig),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "ExtractionConfig",
  }),
);

const MetadataSchemaEntry = Schema.Struct({
  Key: MetadataKey,
  Type: Schema.optionalKey(MetadataValueType),
  ExtractionConfig: Schema.optionalKey(ExtractionConfig),
}).annotate({ identifier: "MetadataSchemaEntry" });

const MetadataSchemaList = Schema.Array(MetadataSchemaEntry)
  .annotate({ description: "List of metadata schema entries" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(20).annotate({
      expected: "a value with a length of at most 20",
      identifier: "MetadataSchemaList",
    }),
  );

const MemoryRecordSchema = Schema.Struct({
  MetadataSchema: Schema.optionalKey(MetadataSchemaList),
}).annotate({ identifier: "MemoryRecordSchema" });

const SemanticMemoryStrategy = Schema.Struct({
  Name: Name,
  Description: Schema.optionalKey(Description),
  Namespaces: Schema.optionalKey(NamespacesList),
  NamespaceTemplates: Schema.optionalKey(NamespacesList),
  MemoryRecordSchema: Schema.optionalKey(MemoryRecordSchema),
  StrategyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the memory strategy",
    }).check(Schema.isMinCodePoints(12), resourcePattern_5),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      "SEMANTIC",
      "SUMMARIZATION",
      "USER_PREFERENCE",
      "CUSTOM",
      "EPISODIC",
    ]).annotate({ description: "Type of memory strategy" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["CREATING", "ACTIVE", "DELETING", "FAILED"]).annotate({
      description: "Status of the memory strategy",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last update timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
}).annotate({ identifier: "SemanticMemoryStrategy" });

const SummaryMemoryStrategy = Schema.Struct({
  Name: Name,
  Description: Schema.optionalKey(Description),
  Namespaces: Schema.optionalKey(NamespacesList),
  NamespaceTemplates: Schema.optionalKey(NamespacesList),
  MemoryRecordSchema: Schema.optionalKey(MemoryRecordSchema),
  StrategyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the memory strategy",
    }).check(Schema.isMinCodePoints(12), resourcePattern_5),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      "SEMANTIC",
      "SUMMARIZATION",
      "USER_PREFERENCE",
      "CUSTOM",
      "EPISODIC",
    ]).annotate({ description: "Type of memory strategy" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["CREATING", "ACTIVE", "DELETING", "FAILED"]).annotate({
      description: "Status of the memory strategy",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last update timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
}).annotate({ identifier: "SummaryMemoryStrategy" });

const UserPreferenceMemoryStrategy = Schema.Struct({
  Name: Name,
  Description: Schema.optionalKey(Description),
  Namespaces: Schema.optionalKey(NamespacesList),
  NamespaceTemplates: Schema.optionalKey(NamespacesList),
  MemoryRecordSchema: Schema.optionalKey(MemoryRecordSchema),
  StrategyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the memory strategy",
    }).check(Schema.isMinCodePoints(12), resourcePattern_5),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      "SEMANTIC",
      "SUMMARIZATION",
      "USER_PREFERENCE",
      "CUSTOM",
      "EPISODIC",
    ]).annotate({ description: "Type of memory strategy" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["CREATING", "ACTIVE", "DELETING", "FAILED"]).annotate({
      description: "Status of the memory strategy",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last update timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
}).annotate({ identifier: "UserPreferenceMemoryStrategy" });

const Prompt = Schema.String.annotate({
  description: "Text prompt for model instructions",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(30000).annotate({
    expected: "a string with at most 30000 code points",
    identifier: "Prompt",
  }),
);

const SemanticOverrideExtractionConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
}).annotate({ identifier: "SemanticOverrideExtractionConfigurationInput" });

const SemanticOverrideConsolidationConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
}).annotate({ identifier: "SemanticOverrideConsolidationConfigurationInput" });

const SemanticOverride = Schema.Struct({
  Extraction: Schema.optionalKey(SemanticOverrideExtractionConfigurationInput),
  Consolidation: Schema.optionalKey(
    SemanticOverrideConsolidationConfigurationInput,
  ),
}).annotate({ identifier: "SemanticOverride" });

const SummaryOverrideConsolidationConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
}).annotate({ identifier: "SummaryOverrideConsolidationConfigurationInput" });

const SummaryOverride = Schema.Struct({
  Consolidation: Schema.optionalKey(
    SummaryOverrideConsolidationConfigurationInput,
  ),
}).annotate({ identifier: "SummaryOverride" });

const UserPreferenceOverrideExtractionConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
}).annotate({
  identifier: "UserPreferenceOverrideExtractionConfigurationInput",
});

const UserPreferenceOverrideConsolidationConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
}).annotate({
  identifier: "UserPreferenceOverrideConsolidationConfigurationInput",
});

const UserPreferenceOverride = Schema.Struct({
  Extraction: Schema.optionalKey(
    UserPreferenceOverrideExtractionConfigurationInput,
  ),
  Consolidation: Schema.optionalKey(
    UserPreferenceOverrideConsolidationConfigurationInput,
  ),
}).annotate({ identifier: "UserPreferenceOverride" });

const MessageBasedTriggerInput = Schema.Struct({
  MessageCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ),
  ),
}).annotate({ identifier: "MessageBasedTriggerInput" });

const TokenBasedTriggerInput = Schema.Struct({
  TokenCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(100),
      Schema.isLessThanOrEqualTo(500000),
    ),
  ),
}).annotate({ identifier: "TokenBasedTriggerInput" });

const TimeBasedTriggerInput = Schema.Struct({
  IdleSessionTimeout: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(10),
      Schema.isLessThanOrEqualTo(3000),
    ),
  ),
}).annotate({ identifier: "TimeBasedTriggerInput" });

const TriggerConditionInput = Schema.Struct({
  MessageBasedTrigger: Schema.optionalKey(MessageBasedTriggerInput),
  TokenBasedTrigger: Schema.optionalKey(TokenBasedTriggerInput),
  TimeBasedTrigger: Schema.optionalKey(TimeBasedTriggerInput),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "TriggerConditionInput",
  }),
);

const TriggerConditionList = Schema.Array(TriggerConditionInput).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "TriggerConditionList",
  }),
);

const InvocationConfigurationInput = Schema.Struct({
  TopicArn: Schema.optionalKey(Arn),
  PayloadDeliveryBucketName: Schema.optionalKey(
    Schema.String.check(resourcePattern_6),
  ),
}).annotate({ identifier: "InvocationConfigurationInput" });

const SelfManagedConfiguration = Schema.Struct({
  TriggerConditions: Schema.optionalKey(TriggerConditionList),
  InvocationConfiguration: Schema.optionalKey(InvocationConfigurationInput),
  HistoricalContextWindowSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(50),
    ),
  ),
}).annotate({ identifier: "SelfManagedConfiguration" });

const EpisodicOverrideExtractionConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
}).annotate({ identifier: "EpisodicOverrideExtractionConfigurationInput" });

const EpisodicOverrideConsolidationConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
}).annotate({ identifier: "EpisodicOverrideConsolidationConfigurationInput" });

const EpisodicOverrideReflectionConfigurationInput = Schema.Struct({
  AppendToPrompt: Prompt,
  ModelId: Schema.String,
  Namespaces: Schema.optionalKey(NamespacesList),
  NamespaceTemplates: Schema.optionalKey(NamespacesList),
  MemoryRecordSchema: Schema.optionalKey(MemoryRecordSchema),
}).annotate({ identifier: "EpisodicOverrideReflectionConfigurationInput" });

const EpisodicOverride = Schema.Struct({
  Extraction: Schema.optionalKey(EpisodicOverrideExtractionConfigurationInput),
  Consolidation: Schema.optionalKey(
    EpisodicOverrideConsolidationConfigurationInput,
  ),
  Reflection: Schema.optionalKey(EpisodicOverrideReflectionConfigurationInput),
}).annotate({ identifier: "EpisodicOverride" });

const CustomConfigurationInput = Schema.Struct({
  SemanticOverride: Schema.optionalKey(SemanticOverride),
  SummaryOverride: Schema.optionalKey(SummaryOverride),
  UserPreferenceOverride: Schema.optionalKey(UserPreferenceOverride),
  SelfManagedConfiguration: Schema.optionalKey(SelfManagedConfiguration),
  EpisodicOverride: Schema.optionalKey(EpisodicOverride),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "CustomConfigurationInput",
  }),
);

const CustomMemoryStrategy = Schema.Struct({
  Name: Name,
  Description: Schema.optionalKey(Description),
  Namespaces: Schema.optionalKey(NamespacesList),
  NamespaceTemplates: Schema.optionalKey(NamespacesList),
  Configuration: Schema.optionalKey(CustomConfigurationInput),
  MemoryRecordSchema: Schema.optionalKey(MemoryRecordSchema),
  StrategyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the memory strategy",
    }).check(Schema.isMinCodePoints(12), resourcePattern_5),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      "SEMANTIC",
      "SUMMARIZATION",
      "USER_PREFERENCE",
      "CUSTOM",
      "EPISODIC",
    ]).annotate({ description: "Type of memory strategy" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["CREATING", "ACTIVE", "DELETING", "FAILED"]).annotate({
      description: "Status of the memory strategy",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last update timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
}).annotate({ identifier: "CustomMemoryStrategy" });

const EpisodicReflectionConfigurationInput = Schema.Struct({
  Namespaces: Schema.optionalKey(NamespacesList),
  NamespaceTemplates: Schema.optionalKey(NamespacesList),
  MemoryRecordSchema: Schema.optionalKey(MemoryRecordSchema),
}).annotate({ identifier: "EpisodicReflectionConfigurationInput" });

const EpisodicMemoryStrategy = Schema.Struct({
  Name: Name,
  Description: Schema.optionalKey(Description),
  Namespaces: Schema.optionalKey(NamespacesList),
  NamespaceTemplates: Schema.optionalKey(NamespacesList),
  ReflectionConfiguration: Schema.optionalKey(
    EpisodicReflectionConfigurationInput,
  ),
  MemoryRecordSchema: Schema.optionalKey(MemoryRecordSchema),
  StrategyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the memory strategy",
    }).check(Schema.isMinCodePoints(12), resourcePattern_5),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      "SEMANTIC",
      "SUMMARIZATION",
      "USER_PREFERENCE",
      "CUSTOM",
      "EPISODIC",
    ]).annotate({ description: "Type of memory strategy" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["CREATING", "ACTIVE", "DELETING", "FAILED"]).annotate({
      description: "Status of the memory strategy",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last update timestamp of the memory strategy",
      format: "date-time",
    }),
  ),
}).annotate({ identifier: "EpisodicMemoryStrategy" });

const MemoryStrategy = Schema.Struct({
  SemanticMemoryStrategy: Schema.optionalKey(SemanticMemoryStrategy),
  SummaryMemoryStrategy: Schema.optionalKey(SummaryMemoryStrategy),
  UserPreferenceMemoryStrategy: Schema.optionalKey(
    UserPreferenceMemoryStrategy,
  ),
  CustomMemoryStrategy: Schema.optionalKey(CustomMemoryStrategy),
  EpisodicMemoryStrategy: Schema.optionalKey(EpisodicMemoryStrategy),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "MemoryStrategy",
  }),
);

const MemoryStrategies = Schema.Array(MemoryStrategy).annotate({
  description: "List of memory strategies attached to this memory",
  identifier: "MemoryStrategies",
});

const IndexedKey = Schema.Struct({
  Key: MetadataKey,
  Type: MetadataValueType,
}).annotate({ identifier: "IndexedKey" });

const IndexedKeysList = Schema.Array(IndexedKey)
  .annotate({ description: "List of indexed keys for the memory" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "IndexedKeysList",
    }),
  );

const ContentConfiguration = Schema.Struct({
  Type: Schema.Literal("MEMORY_RECORDS").annotate({
    description: "The type of content to deliver",
  }),
  Level: Schema.optionalKey(
    Schema.Literals(["METADATA_ONLY", "FULL_CONTENT"]).annotate({
      description: "The level of content detail to deliver",
    }),
  ),
}).annotate({ identifier: "ContentConfiguration" });

const KinesisResource = Schema.Struct({
  DataStreamArn: Arn,
  ContentConfigurations: Schema.Array(ContentConfiguration).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
}).annotate({ identifier: "KinesisResource" });

const StreamDeliveryResource = Schema.Struct({
  Kinesis: Schema.optionalKey(KinesisResource),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "StreamDeliveryResource",
  }),
);

const StreamDeliveryResources = Schema.Struct({
  Resources: Schema.Array(StreamDeliveryResource).check(Schema.isMaxLength(1)),
}).annotate({ identifier: "StreamDeliveryResources" });

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_4,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({ description: "A map of tag keys and values" })
  .check(
    Schema.isMinProperties(0),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "TagsMap",
    }),
  );

const MemoryArn = Schema.String.annotate({
  description: "ARN of the Memory resource",
}).check(
  resourcePattern_8.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    identifier: "MemoryArn",
  }),
);

const MemoryId = Schema.String.annotate({
  description: "Unique identifier for the Memory resource",
}).check(
  Schema.isMinCodePoints(12),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    identifier: "MemoryId",
  }),
);

const MemoryStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "FAILED",
  "DELETING",
]).annotate({
  description: "Status of the Memory resource",
  identifier: "MemoryStatus",
});

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
)
  .annotate({ description: "A map of tag keys and values" })
  .check(
    Schema.isMinProperties(0),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "TagsMap_1",
    }),
  );

export type AWSMemoryProps = typeof AWSMemoryPropsSchema.Type;

export const AWSMemoryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "memory",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["EncryptionKeyArn"]],
  },
  primaryIdentifier: ["/properties/MemoryArn"],
});

export const AWSMemoryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Name,
    Description: Schema.optionalKey(Description),
    EncryptionKeyArn: Schema.optionalKey(Arn),
    MemoryExecutionRoleArn: Schema.optionalKey(Arn),
    EventExpiryDuration: Schema.Number.annotate({
      description: "Duration in days until memory events expire",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(3),
      Schema.isLessThanOrEqualTo(365),
    ),
    MemoryStrategies: Schema.optionalKey(MemoryStrategies),
    IndexedKeys: Schema.optionalKey(IndexedKeysList),
    StreamDeliveryResources: Schema.optionalKey(StreamDeliveryResources),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSMemoryResourceSchema,
);

export type AWSMemoryOutputs = typeof AWSMemoryOutputsSchema.Type;

export const AWSMemoryOutputsSchema = Schema.Struct({
  MemoryArn: Schema.optionalKey(MemoryArn),
  MemoryId: Schema.optionalKey(MemoryId),
  Status: Schema.optionalKey(MemoryStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  FailureReason: Schema.optionalKey(Schema.String),
});

export type AWSMemoryRequest = typeof AWSMemoryRequestSchema.Type;

export const AWSMemoryRequestSchema = Schema.Struct({
  Name: Name,
  Description: Schema.optionalKey(Description),
  EncryptionKeyArn: Schema.optionalKey(Arn),
  MemoryExecutionRoleArn: Schema.optionalKey(Arn),
  EventExpiryDuration: Schema.Number.annotate({
    description: "Duration in days until memory events expire",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(3),
    Schema.isLessThanOrEqualTo(365),
  ),
  MemoryStrategies: Schema.optionalKey(MemoryStrategies),
  IndexedKeys: Schema.optionalKey(IndexedKeysList),
  StreamDeliveryResources: Schema.optionalKey(StreamDeliveryResources),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSMemoryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMemoryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("memory"),
});

/**
 * The AWSMemoryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMemoryResource<
  Props = AWSMemoryProps,
> extends ResourceDeclaration<typeof AWSMemoryResourceTypeSchema.Type, Props> {
  /**
   * The MemoryArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemoryArn() {
    return this.readOutput(
      "MemoryArn",
      Schema.requiredKey(AWSMemoryOutputsSchema.fields.MemoryArn),
    );
  }
  /**
   * The MemoryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemoryId() {
    return this.readOutput(
      "MemoryId",
      Schema.requiredKey(AWSMemoryOutputsSchema.fields.MemoryId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSMemoryOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSMemoryOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSMemoryOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(AWSMemoryOutputsSchema.fields.FailureReason),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMemoryOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMemoryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMemoryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMemoryDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMemoryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMemoryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMemoryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMemoryResource(fields);
}

/**
 * The AWSMemory function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMemory = Effect.fn("AWSMemory")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMemoryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMemoryPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMemoryResourceTypeSchema,
    {
      propsSchema: AWSMemoryPropsSchema,
      requestSchema: AWSMemoryRequestSchema,
      outputsSchema: AWSMemoryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMemoryResource = createAWSMemoryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
