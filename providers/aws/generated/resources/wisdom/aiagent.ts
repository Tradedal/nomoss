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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]+?:[a-z-]+?:[a-z0-9-]*?:([0-9]{12})?:[a-zA-Z0-9-:/]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s_.,-]+", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const AIAgentAssociationConfigurationType = Schema.Literal(
  "KNOWLEDGE_BASE",
).annotate({ identifier: "AIAgentAssociationConfigurationType" });

const TagCondition = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "TagCondition" });

const OrCondition = Schema.Union(
  [
    Schema.Struct({ AndConditions: Schema.Array(TagCondition) }).annotate({
      title: "AndConditions",
    }),
    Schema.Struct({ TagCondition: TagCondition }).annotate({
      title: "TagCondition",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OrCondition" });

const TagFilter = Schema.Union(
  [
    Schema.Struct({ TagCondition: TagCondition }).annotate({
      title: "TagCondition",
    }),
    Schema.Struct({ AndConditions: Schema.Array(TagCondition) }).annotate({
      title: "AndConditions",
    }),
    Schema.Struct({ OrConditions: Schema.Array(OrCondition) }).annotate({
      title: "OrConditions",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TagFilter" });

const KnowledgeBaseSearchType = Schema.Literals([
  "HYBRID",
  "SEMANTIC",
]).annotate({ identifier: "KnowledgeBaseSearchType" });

const KnowledgeBaseAssociationConfigurationData = Schema.Struct({
  ContentTagFilter: Schema.optionalKey(TagFilter),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  OverrideKnowledgeBaseSearchType: Schema.optionalKey(KnowledgeBaseSearchType),
}).annotate({ identifier: "KnowledgeBaseAssociationConfigurationData" });

const AssociationConfigurationData = Schema.Union(
  [
    Schema.Struct({
      KnowledgeBaseAssociationConfigurationData:
        KnowledgeBaseAssociationConfigurationData,
    }).annotate({ title: "KnowledgeBaseAssociationConfigurationData" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AssociationConfigurationData" });

const AssociationConfiguration = Schema.Struct({
  AssociationId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  AssociationType: Schema.optionalKey(AIAgentAssociationConfigurationType),
  AssociationConfigurationData: Schema.optionalKey(
    AssociationConfigurationData,
  ),
}).annotate({ identifier: "AssociationConfiguration" });

const ManualSearchAIAgentConfiguration = Schema.Struct({
  AnswerGenerationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AnswerGenerationAIGuardrailId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AssociationConfigurations: Schema.optionalKey(
    Schema.Array(AssociationConfiguration),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "ManualSearchAIAgentConfiguration" });

const ResourceInputProperties = Schema.Struct({
  ManualSearchAIAgentConfiguration: ManualSearchAIAgentConfiguration,
}).annotate({ title: "ManualSearchAIAgentConfiguration" });

const AnswerRecommendationAIAgentConfiguration = Schema.Struct({
  IntentLabelingGenerationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  QueryReformulationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AnswerGenerationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AnswerGenerationAIGuardrailId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AssociationConfigurations: Schema.optionalKey(
    Schema.Array(AssociationConfiguration),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "AnswerRecommendationAIAgentConfiguration" });

const ResourceInputProperties_1 = Schema.Struct({
  AnswerRecommendationAIAgentConfiguration:
    AnswerRecommendationAIAgentConfiguration,
}).annotate({ title: "AnswerRecommendationAIAgentConfiguration" });

const SelfServiceAIAgentConfiguration = Schema.Struct({
  SelfServicePreProcessingAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  SelfServiceAnswerGenerationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  SelfServiceAIGuardrailId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AssociationConfigurations: Schema.optionalKey(
    Schema.Array(AssociationConfiguration),
  ),
}).annotate({ identifier: "SelfServiceAIAgentConfiguration" });

const ResourceInputProperties_2 = Schema.Struct({
  SelfServiceAIAgentConfiguration: SelfServiceAIAgentConfiguration,
}).annotate({ title: "SelfServiceAIAgentConfiguration" });

const EmailResponseAIAgentConfiguration = Schema.Struct({
  EmailResponseAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  EmailQueryReformulationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AssociationConfigurations: Schema.optionalKey(
    Schema.Array(AssociationConfiguration),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "EmailResponseAIAgentConfiguration" });

const ResourceInputProperties_3 = Schema.Struct({
  EmailResponseAIAgentConfiguration: EmailResponseAIAgentConfiguration,
}).annotate({ title: "EmailResponseAIAgentConfiguration" });

const EmailOverviewAIAgentConfiguration = Schema.Struct({
  EmailOverviewAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "EmailOverviewAIAgentConfiguration" });

const ResourceInputProperties_4 = Schema.Struct({
  EmailOverviewAIAgentConfiguration: EmailOverviewAIAgentConfiguration,
}).annotate({ title: "EmailOverviewAIAgentConfiguration" });

const EmailGenerativeAnswerAIAgentConfiguration = Schema.Struct({
  EmailGenerativeAnswerAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  EmailQueryReformulationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AssociationConfigurations: Schema.optionalKey(
    Schema.Array(AssociationConfiguration),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "EmailGenerativeAnswerAIAgentConfiguration" });

const ResourceInputProperties_5 = Schema.Struct({
  EmailGenerativeAnswerAIAgentConfiguration:
    EmailGenerativeAnswerAIAgentConfiguration,
}).annotate({ title: "EmailGenerativeAnswerAIAgentConfiguration" });

const ToolType = Schema.Literals([
  "MODEL_CONTEXT_PROTOCOL",
  "RETURN_TO_CONTROL",
  "CONSTANT",
]).annotate({ identifier: "ToolType" });

const ToolExampleList = Schema.Array(Schema.String).annotate({
  identifier: "ToolExampleList",
});

const ToolInstruction = Schema.Struct({
  Instruction: Schema.optionalKey(Schema.String),
  Examples: Schema.optionalKey(ToolExampleList),
}).annotate({ identifier: "ToolInstruction" });

const ToolOverrideInputValueType = Schema.Literals([
  "STRING",
  "NUMBER",
  "JSON_STRING",
]).annotate({ identifier: "ToolOverrideInputValueType" });

const ToolOverrideConstantInputValue = Schema.Struct({
  Type: ToolOverrideInputValueType,
  Value: Schema.String.check(Schema.isMinLength(1)),
}).annotate({ identifier: "ToolOverrideConstantInputValue" });

const ToolOverrideInputValueConfiguration = Schema.Union(
  [
    Schema.Struct({ Constant: ToolOverrideConstantInputValue }).annotate({
      title: "Constant",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ToolOverrideInputValueConfiguration" });

const ToolOverrideInputValue = Schema.Struct({
  JsonPath: Schema.String.check(Schema.isMinLength(1)),
  Value: ToolOverrideInputValueConfiguration,
}).annotate({ identifier: "ToolOverrideInputValue" });

const ToolOverrideInputValueList = Schema.Array(
  ToolOverrideInputValue,
).annotate({ identifier: "ToolOverrideInputValueList" });

const ToolOutputConfiguration = Schema.Struct({
  OutputVariableNameOverride: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1)),
  ),
  SessionDataNamespace: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1)),
  ),
}).annotate({ identifier: "ToolOutputConfiguration" });

const ToolOutputFilter = Schema.Struct({
  JsonPath: Schema.String.check(Schema.isMinLength(1)),
  OutputConfiguration: Schema.optionalKey(ToolOutputConfiguration),
}).annotate({ identifier: "ToolOutputFilter" });

const ToolOutputFilterList = Schema.Array(ToolOutputFilter).annotate({
  identifier: "ToolOutputFilterList",
});

const Annotation = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "Annotation",
});

const UserInteractionConfiguration = Schema.Struct({
  IsUserConfirmationRequired: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "UserInteractionConfiguration" });

const ToolConfiguration = Schema.Struct({
  ToolName: Schema.String.check(Schema.isMinLength(1)),
  ToolType: ToolType,
  Title: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  ToolId: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Description: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Instruction: Schema.optionalKey(ToolInstruction),
  OverrideInputValues: Schema.optionalKey(ToolOverrideInputValueList),
  OutputFilters: Schema.optionalKey(ToolOutputFilterList),
  InputSchema: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  OutputSchema: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  Annotations: Schema.optionalKey(Annotation),
  UserInteractionConfiguration: Schema.optionalKey(
    UserInteractionConfiguration,
  ),
}).annotate({ identifier: "ToolConfiguration" });

const ToolConfigurationList = Schema.Array(ToolConfiguration).annotate({
  identifier: "ToolConfigurationList",
});

const OrchestrationAIAgentConfiguration = Schema.Struct({
  OrchestrationAIPromptId: Schema.String.check(resourcePattern_3),
  OrchestrationAIGuardrailId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  ConnectInstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  ToolConfigurations: Schema.optionalKey(ToolConfigurationList),
}).annotate({ identifier: "OrchestrationAIAgentConfiguration" });

const NoteTakingAIAgentConfiguration = Schema.Struct({
  NoteTakingAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  NoteTakingAIGuardrailId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "NoteTakingAIAgentConfiguration" });

const ResourceInputProperties_6 = Schema.Struct({
  NoteTakingAIAgentConfiguration: NoteTakingAIAgentConfiguration,
}).annotate({ title: "NoteTakingAIAgentConfiguration" });

const CaseSummarizationAIAgentConfiguration = Schema.Struct({
  CaseSummarizationAIPromptId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  CaseSummarizationAIGuardrailId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "CaseSummarizationAIAgentConfiguration" });

const ResourceInputProperties_7 = Schema.Struct({
  CaseSummarizationAIAgentConfiguration: CaseSummarizationAIAgentConfiguration,
}).annotate({ title: "CaseSummarizationAIAgentConfiguration" });

const AIAgentConfiguration = Schema.Union(
  [
    ResourceInputProperties,
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    Schema.Struct({
      OrchestrationAIAgentConfiguration: OrchestrationAIAgentConfiguration,
    }).annotate({ title: "OrchestrationAIAgentConfiguration" }),
    ResourceInputProperties_6,
    ResourceInputProperties_7,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AIAgentConfiguration" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "Tags" });

const AIAgentType = Schema.Literals([
  "MANUAL_SEARCH",
  "ANSWER_RECOMMENDATION",
  "SELF_SERVICE",
  "EMAIL_RESPONSE",
  "EMAIL_OVERVIEW",
  "EMAIL_GENERATIVE_ANSWER",
  "ORCHESTRATION",
  "NOTE_TAKING",
  "CASE_SUMMARIZATION",
]).annotate({ identifier: "AIAgentType" });

const ToolConfiguration_1 = Schema.Struct({
  ToolName: Schema.String.check(Schema.isMinLength(1)),
  ToolType: ToolType,
  Title: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  ToolId: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Description: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  Instruction: Schema.optionalKey(ToolInstruction),
  OverrideInputValues: Schema.optionalKey(ToolOverrideInputValueList),
  OutputFilters: Schema.optionalKey(ToolOutputFilterList),
  InputSchema: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  OutputSchema: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Annotations: Schema.optionalKey(Annotation),
  UserInteractionConfiguration: Schema.optionalKey(
    UserInteractionConfiguration,
  ),
}).annotate({ identifier: "ToolConfiguration_1" });

const ToolConfigurationList_1 = Schema.Array(ToolConfiguration_1).annotate({
  identifier: "ToolConfigurationList_1",
});

const OrchestrationAIAgentConfiguration_1 = Schema.Struct({
  OrchestrationAIPromptId: Schema.String.check(resourcePattern_3),
  OrchestrationAIGuardrailId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  ConnectInstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  Locale: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  ToolConfigurations: Schema.optionalKey(ToolConfigurationList_1),
}).annotate({ identifier: "OrchestrationAIAgentConfiguration_1" });

const AIAgentConfiguration_1 = Schema.Union(
  [
    ResourceInputProperties,
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    Schema.Struct({
      OrchestrationAIAgentConfiguration: OrchestrationAIAgentConfiguration_1,
    }).annotate({ title: "OrchestrationAIAgentConfiguration" }),
    ResourceInputProperties_6,
    ResourceInputProperties_7,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AIAgentConfiguration_1" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({ identifier: "Tags_1" });

export type AWSAIAgentProps = typeof AWSAIAgentPropsSchema.Type;

export const AWSAIAgentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "wisdom",
  resource: "aiagent",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AssistantId"], ["Name"], ["Tags"], ["Type"]],
  },
  primaryIdentifier: ["/properties/AIAgentId", "/properties/AssistantId"],
});

export const AWSAIAgentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssistantId: Schema.String.check(resourcePattern_5),
    Configuration: AIAgentConfiguration,
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_6,
      ),
    ),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_6,
      ),
    ),
    Tags: Schema.optionalKey(Tags),
    Type: AIAgentType,
  }),
  AWSAIAgentResourceSchema,
);

export type AWSAIAgentOutputs = typeof AWSAIAgentOutputsSchema.Type;

export const AWSAIAgentOutputsSchema = Schema.Struct({
  AIAgentArn: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  AIAgentId: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_9)),
  ModifiedTimeSeconds: Schema.optionalKey(Schema.Finite),
  AssistantId: Schema.String.check(resourcePattern_5),
});

export type AWSAIAgentRequest = typeof AWSAIAgentRequestSchema.Type;

export const AWSAIAgentRequestSchema = Schema.Struct({
  AssistantId: Schema.String.check(resourcePattern_5),
  Configuration: AIAgentConfiguration_1,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_6,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_6,
    ),
  ),
  Tags: Schema.optionalKey(Tags_1),
  Type: AIAgentType,
});

/**
 * The AWSAIAgentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAIAgentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("aiagent"),
});

/**
 * The AWSAIAgentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAIAgentResource<
  Props = AWSAIAgentProps,
> extends ResourceDeclaration<typeof AWSAIAgentResourceTypeSchema.Type, Props> {
  /**
   * The AIAgentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIAgentArn() {
    return this.readOutput(
      "AIAgentArn",
      Schema.requiredKey(AWSAIAgentOutputsSchema.fields.AIAgentArn),
    );
  }
  /**
   * The AIAgentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIAgentId() {
    return this.readOutput(
      "AIAgentId",
      Schema.requiredKey(AWSAIAgentOutputsSchema.fields.AIAgentId),
    );
  }
  /**
   * The AssistantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantArn() {
    return this.readOutput(
      "AssistantArn",
      Schema.requiredKey(AWSAIAgentOutputsSchema.fields.AssistantArn),
    );
  }
  /**
   * The ModifiedTimeSeconds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedTimeSeconds() {
    return this.readOutput(
      "ModifiedTimeSeconds",
      Schema.requiredKey(AWSAIAgentOutputsSchema.fields.ModifiedTimeSeconds),
    );
  }
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      AWSAIAgentOutputsSchema.fields.AssistantId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAIAgentOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAIAgentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAIAgentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAIAgentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAIAgentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAIAgentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAIAgentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAIAgentResource(fields);
}

/**
 * The AWSAIAgent function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAIAgent = Effect.fn("AWSAIAgent")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAIAgentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAIAgentPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAIAgentResourceTypeSchema,
    {
      propsSchema: AWSAIAgentPropsSchema,
      requestSchema: AWSAIAgentRequestSchema,
      outputsSchema: AWSAIAgentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAIAgentResource = createAWSAIAgentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
