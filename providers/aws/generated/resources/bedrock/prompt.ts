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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]{1,12})?:(bedrock|sagemaker):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10})$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^DRAFT$", "u"),
);

const PromptTemplateType = Schema.Literals(["TEXT", "CHAT"]).annotate({
  description: "Prompt template type",
  identifier: "PromptTemplateType",
});

const TextS3Location = Schema.Struct({
  Bucket: Schema.String.annotate({ description: "A bucket in S3" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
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
  description: "The identifier for the S3 resource.",
  identifier: "TextS3Location",
});

const PromptInputVariable = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name for an input variable" }).check(
      resourcePattern_2,
    ),
  ),
}).annotate({
  description: "Input variable",
  identifier: "PromptInputVariable",
});

const CachePointType = Schema.Literal("default").annotate({
  description: "CachePoint types for CachePointBlock",
  identifier: "CachePointType",
});

const CachePointBlock = Schema.Struct({ Type: CachePointType }).annotate({
  description: "CachePointBlock",
  identifier: "CachePointBlock",
});

const TextPromptTemplateConfiguration = Schema.Struct({
  Text: Schema.optionalKey(
    Schema.String.annotate({
      description: "Prompt content for String prompt template",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200000)),
  ),
  TextS3Location: Schema.optionalKey(TextS3Location),
  InputVariables: Schema.optionalKey(
    Schema.Array(PromptInputVariable)
      .annotate({ description: "List of input variables" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  CachePoint: Schema.optionalKey(CachePointBlock),
}).annotate({
  description: "Configuration for text prompt template",
  identifier: "TextPromptTemplateConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  Text: TextPromptTemplateConfiguration,
}).annotate({ title: "Text" });

const ConversationRole = Schema.Literals(["user", "assistant"]).annotate({
  description: "Conversation roles for the chat prompt",
  identifier: "ConversationRole",
});

const ContentBlock = Schema.Union(
  [
    Schema.Struct({
      Text: Schema.String.annotate({
        description: "Configuration for chat prompt template",
      }).check(Schema.isMinLength(1)),
    }).annotate({ title: "Text" }),
    Schema.Struct({ CachePoint: CachePointBlock }).annotate({
      title: "CachePoint",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Configuration for chat prompt template",
  identifier: "ContentBlock",
});

const Message = Schema.Struct({
  Role: ConversationRole,
  Content: Schema.Array(ContentBlock)
    .annotate({ description: "List of Content Blocks" })
    .check(Schema.isMinLength(1)),
}).annotate({ description: "Chat prompt Message", identifier: "Message" });

const ResourceInputItems = Schema.Array(Message)
  .annotate({ description: "List of messages for chat prompt template" })
  .check(Schema.isMinLength(0));

const SystemContentBlock = Schema.Union(
  [
    Schema.Struct({
      Text: Schema.String.annotate({
        description: "Configuration for chat prompt template",
      }).check(Schema.isMinLength(1)),
    }).annotate({ title: "Text" }),
    Schema.Struct({ CachePoint: CachePointBlock }).annotate({
      title: "CachePoint",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Configuration for chat prompt template",
  identifier: "SystemContentBlock",
});

const ResourceInputItems_1 = Schema.Array(SystemContentBlock)
  .annotate({ description: "Configuration for chat prompt template" })
  .check(Schema.isMinLength(0));

const ToolInputSchema = Schema.Union(
  [
    Schema.Struct({
      Json: Schema.Record(Schema.String, ResourceInputJsonSchema),
    }).annotate({ title: "Json", description: "Tool input schema json" }),
  ],
  { mode: "oneOf" },
).annotate({ description: "Tool input schema", identifier: "ToolInputSchema" });

const ToolSpecification = Schema.Struct({
  Name: Schema.String.annotate({ description: "Tool name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  InputSchema: ToolInputSchema,
}).annotate({
  description: "Tool specification",
  identifier: "ToolSpecification",
});

const ResourceInputProperties_1 = Schema.Struct({
  CachePoint: CachePointBlock,
}).annotate({ title: "CachePoint" });

const Tool = Schema.Union(
  [
    Schema.Struct({ ToolSpec: ToolSpecification }).annotate({
      title: "ToolSpec",
    }),
    ResourceInputProperties_1,
  ],
  { mode: "oneOf" },
).annotate({ description: "Tool details", identifier: "Tool" });

const AutoToolChoice = Schema.Record(Schema.String, Schema.Never).annotate({
  description: "Auto Tool choice",
  identifier: "AutoToolChoice",
});

const AnyToolChoice = Schema.Record(Schema.String, Schema.Never).annotate({
  description: "Any Tool choice",
  identifier: "AnyToolChoice",
});

const SpecificToolChoice = Schema.Struct({
  Name: Schema.String.annotate({ description: "Tool name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
}).annotate({
  description: "Specific Tool choice",
  identifier: "SpecificToolChoice",
});

const ToolChoice = Schema.Union(
  [
    Schema.Struct({ Auto: AutoToolChoice }).annotate({ title: "Auto" }),
    Schema.Struct({ Any: AnyToolChoice }).annotate({ title: "Any" }),
    Schema.Struct({ Tool: SpecificToolChoice }).annotate({ title: "Tool" }),
  ],
  { mode: "oneOf" },
).annotate({ description: "Tool choice", identifier: "ToolChoice" });

const ToolConfiguration = Schema.Struct({
  Tools: Schema.Array(Tool)
    .annotate({ description: "List of Tools" })
    .check(Schema.isMinLength(1)),
  ToolChoice: Schema.optionalKey(ToolChoice),
}).annotate({
  description: "Tool configuration",
  identifier: "ToolConfiguration",
});

const ResourceInputItems_2 = Schema.Array(PromptInputVariable)
  .annotate({ description: "List of input variables" })
  .check(Schema.isMinLength(0), Schema.isMaxLength(20));

const ChatPromptTemplateConfiguration = Schema.Struct({
  Messages: ResourceInputItems,
  System: Schema.optionalKey(ResourceInputItems_1),
  ToolConfiguration: Schema.optionalKey(ToolConfiguration),
  InputVariables: Schema.optionalKey(ResourceInputItems_2),
}).annotate({
  description: "Configuration for chat prompt template",
  identifier: "ChatPromptTemplateConfiguration",
});

const PromptTemplateConfiguration = Schema.Union(
  [
    ResourceInputProperties,
    Schema.Struct({ Chat: ChatPromptTemplateConfiguration }).annotate({
      title: "Chat",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Prompt template configuration",
  identifier: "PromptTemplateConfiguration",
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
      Schema.isLessThanOrEqualTo(512000),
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

const PromptAgentResource = Schema.Struct({
  AgentIdentifier: Schema.String.annotate({
    description: "Arn representation of the Agent Alias.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
}).annotate({
  description: "Target Agent to invoke with Prompt",
  identifier: "PromptAgentResource",
});

const PromptGenAiResource = Schema.Union(
  [Schema.Struct({ Agent: PromptAgentResource }).annotate({ title: "Agent" })],
  { mode: "oneOf" },
).annotate({
  description: "Target resource to invoke with Prompt",
  identifier: "PromptGenAiResource",
});

const AdditionalModelRequestFields = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description: "Contains model-specific configurations",
  identifier: "AdditionalModelRequestFields",
});

const PromptMetadataKey = Schema.String.annotate({
  description: "The key of a metadata tag for a prompt variant.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\s._:/=+@-]*$",
    identifier: "PromptMetadataKey",
  }),
);

const PromptMetadataValue = Schema.String.annotate({
  description: "The value of a metadata tag for a prompt variant.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\s._:/=+@-]*$",
    identifier: "PromptMetadataValue",
  }),
);

const PromptMetadataEntry = Schema.Struct({
  Key: PromptMetadataKey,
  Value: PromptMetadataValue,
}).annotate({
  description:
    "Contains a key-value pair that defines a metadata tag and value to attach to a prompt variant.",
  identifier: "PromptMetadataEntry",
});

const PromptMetadataList = Schema.Array(PromptMetadataEntry)
  .annotate({
    description: "List of metadata to associate with the prompt variant.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "PromptMetadataList",
    }),
  );

const PromptVariant = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name for a variant." }).check(
    resourcePattern_2,
  ),
  TemplateType: PromptTemplateType,
  TemplateConfiguration: PromptTemplateConfiguration,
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
  InferenceConfiguration: Schema.optionalKey(PromptInferenceConfiguration),
  GenAiResource: Schema.optionalKey(PromptGenAiResource),
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields,
  ),
  Metadata: Schema.optionalKey(PromptMetadataList),
}).annotate({ description: "Prompt variant", identifier: "PromptVariant" });

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_5,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const ToolInputSchema_1 = Schema.Union(
  [
    Schema.Struct({
      Json: Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    }).annotate({ title: "Json", description: "Tool input schema json" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Tool input schema",
  identifier: "ToolInputSchema_1",
});

const ToolSpecification_1 = Schema.Struct({
  Name: Schema.String.annotate({ description: "Tool name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  InputSchema: ToolInputSchema_1,
}).annotate({
  description: "Tool specification",
  identifier: "ToolSpecification_1",
});

const Tool_1 = Schema.Union(
  [
    Schema.Struct({ ToolSpec: ToolSpecification_1 }).annotate({
      title: "ToolSpec",
    }),
    ResourceInputProperties_1,
  ],
  { mode: "oneOf" },
).annotate({ description: "Tool details", identifier: "Tool_1" });

const ToolConfiguration_1 = Schema.Struct({
  Tools: Schema.Array(Tool_1)
    .annotate({ description: "List of Tools" })
    .check(Schema.isMinLength(1)),
  ToolChoice: Schema.optionalKey(ToolChoice),
}).annotate({
  description: "Tool configuration",
  identifier: "ToolConfiguration_1",
});

const ChatPromptTemplateConfiguration_1 = Schema.Struct({
  Messages: ResourceInputItems,
  System: Schema.optionalKey(ResourceInputItems_1),
  ToolConfiguration: Schema.optionalKey(ToolConfiguration_1),
  InputVariables: Schema.optionalKey(ResourceInputItems_2),
}).annotate({
  description: "Configuration for chat prompt template",
  identifier: "ChatPromptTemplateConfiguration_1",
});

const PromptTemplateConfiguration_1 = Schema.Union(
  [
    ResourceInputProperties,
    Schema.Struct({ Chat: ChatPromptTemplateConfiguration_1 }).annotate({
      title: "Chat",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Prompt template configuration",
  identifier: "PromptTemplateConfiguration_1",
});

const AdditionalModelRequestFields_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description: "Contains model-specific configurations",
  identifier: "AdditionalModelRequestFields_1",
});

const PromptVariant_1 = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name for a variant." }).check(
    resourcePattern_2,
  ),
  TemplateType: PromptTemplateType,
  TemplateConfiguration: PromptTemplateConfiguration_1,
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
  InferenceConfiguration: Schema.optionalKey(PromptInferenceConfiguration),
  GenAiResource: Schema.optionalKey(PromptGenAiResource),
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields_1,
  ),
  Metadata: Schema.optionalKey(PromptMetadataList),
}).annotate({ description: "Prompt variant", identifier: "PromptVariant_1" });

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_5,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSPromptProps = typeof AWSPromptPropsSchema.Type;

export const AWSPromptResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "prompt",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSPromptPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DefaultVariant: Schema.optionalKey(
      Schema.String.annotate({ description: "Name for a variant." }).check(
        resourcePattern_2,
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Name for a prompt resource.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    Name: Schema.String.annotate({
      description: "Name for a prompt resource.",
    }).check(resourcePattern_2),
    Variants: Schema.optionalKey(
      Schema.Array(PromptVariant)
        .annotate({ description: "List of prompt variants" })
        .check(Schema.isMinLength(0), Schema.isMaxLength(1)),
    ),
    Tags: Schema.optionalKey(TagsMap),
    CustomerEncryptionKeyArn: Schema.optionalKey(
      Schema.String.annotate({ description: "A KMS key ARN" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_7,
      ),
    ),
  }),
  AWSPromptResourceSchema,
);

export type AWSPromptOutputs = typeof AWSPromptOutputsSchema.Type;

export const AWSPromptOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of a prompt resource possibly with a version",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Identifier for a Prompt" }).check(
      resourcePattern_9,
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "Draft Version." }).check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(5),
      resourcePattern_10,
    ),
  ),
});

export type AWSPromptRequest = typeof AWSPromptRequestSchema.Type;

export const AWSPromptRequestSchema = Schema.Struct({
  DefaultVariant: Schema.optionalKey(
    Schema.String.annotate({ description: "Name for a variant." }).check(
      resourcePattern_2,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name for a prompt resource.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  Name: Schema.String.annotate({
    description: "Name for a prompt resource.",
  }).check(resourcePattern_2),
  Variants: Schema.optionalKey(
    Schema.Array(PromptVariant_1)
      .annotate({ description: "List of prompt variants" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(1)),
  ),
  Tags: Schema.optionalKey(TagsMap_1),
  CustomerEncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "A KMS key ARN" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
});

/**
 * The AWSPromptResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPromptResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("prompt"),
});

/**
 * The AWSPromptResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPromptResource<
  Props = AWSPromptProps,
> extends ResourceDeclaration<typeof AWSPromptResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPromptOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPromptOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPromptOutputsSchema.fields.Id),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSPromptOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSPromptOutputsSchema.fields.Version),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPromptOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPromptOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPromptDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPromptDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPromptResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPromptResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPromptResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPromptResource(fields);
}

/**
 * The AWSPrompt function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrompt = Effect.fn("AWSPrompt")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPromptProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPromptPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPromptResourceTypeSchema,
    {
      propsSchema: AWSPromptPropsSchema,
      requestSchema: AWSPromptRequestSchema,
      outputsSchema: AWSPromptOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPromptResource = createAWSPromptDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
