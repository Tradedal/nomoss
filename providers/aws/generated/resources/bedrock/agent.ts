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
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z0-9-]{1,20}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\.\\-!\\*_'\\(\\)a-zA-Z0-9][\\.\\-!\\*_'\\(\\)\\/a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}(([:][a-z0-9-]{1,63}){0,2})?\\/[a-z0-9]{12})|(:foundation-model\\/([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}))|([0-9]{12}:(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+))|(([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}))|(([0-9a-zA-Z][_-]?)+)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(([0-9]{1,8})|(DRAFT))$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^DRAFT$", "u"),
);

const ActionGroupSignature = Schema.Literals([
  "AMAZON.UserInput",
  "AMAZON.CodeInterpreter",
]).annotate({
  description: "Action Group Signature for a BuiltIn Action",
  identifier: "ActionGroupSignature",
});

const CustomControlMethod = Schema.Literal("RETURN_CONTROL").annotate({
  description: "Custom control of action execution",
  identifier: "CustomControlMethod",
});

const ActionGroupExecutor = Schema.Union(
  [
    Schema.Struct({
      Lambda: Schema.String.annotate({ description: "ARN of a Lambda." }).check(
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    }).annotate({ title: "Lambda" }),
    Schema.Struct({ CustomControl: CustomControlMethod }).annotate({
      title: "CustomControl",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Type of Executors for an Action Group",
  identifier: "ActionGroupExecutor",
});

const S3Identifier = Schema.Struct({
  S3BucketName: Schema.optionalKey(
    Schema.String.annotate({ description: "A bucket in S3." }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_2,
    ),
  ),
  S3ObjectKey: Schema.optionalKey(
    Schema.String.annotate({ description: "A object key in S3." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_3,
    ),
  ),
}).annotate({
  description: "The identifier for the S3 resource.",
  identifier: "S3Identifier",
});

const APISchema = Schema.Union(
  [
    Schema.Struct({ S3: S3Identifier }).annotate({ title: "S3" }),
    Schema.Struct({
      Payload: Schema.String.annotate({
        description: "String OpenAPI Payload",
      }),
    }).annotate({ title: "Payload" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Contains information about the API Schema for the Action Group",
  identifier: "APISchema",
});

const ActionGroupState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "State of the action group",
  identifier: "ActionGroupState",
});

const Type = Schema.Literals([
  "string",
  "number",
  "integer",
  "boolean",
  "array",
]).annotate({ description: "Parameter Type", identifier: "Type" });

const ParameterDetail = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of function parameter.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  Type: Type,
  Required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Information about if a parameter is required for function call. Default to false.",
    }),
  ),
}).annotate({ description: "Parameter detail", identifier: "ParameterDetail" });

const ParameterMap = Schema.Record(
  Schema.String.check(resourcePattern_4),
  ParameterDetail,
).annotate({
  description: "A map of parameter name and detail",
  identifier: "ParameterMap",
});

const RequireConfirmation = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "ENUM to check if action requires user confirmation",
  identifier: "RequireConfirmation",
});

const Function = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name for a resource." }).check(
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of function" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1200),
    ),
  ),
  Parameters: Schema.optionalKey(ParameterMap),
  RequireConfirmation: Schema.optionalKey(RequireConfirmation),
}).annotate({ description: "Function definition", identifier: "Function" });

const FunctionSchema = Schema.Struct({
  Functions: Schema.Array(Function).annotate({
    description: "List of Function definitions",
  }),
}).annotate({
  title: "Functions",
  description: "Schema of Functions",
  identifier: "FunctionSchema",
});

const AgentActionGroup = Schema.Struct({
  ActionGroupName: Schema.String.annotate({
    description: "Name of the action group",
  }).check(resourcePattern_4),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of action group",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  ParentActionGroupSignature: Schema.optionalKey(ActionGroupSignature),
  ActionGroupExecutor: Schema.optionalKey(ActionGroupExecutor),
  ApiSchema: Schema.optionalKey(APISchema),
  ActionGroupState: Schema.optionalKey(ActionGroupState),
  FunctionSchema: Schema.optionalKey(FunctionSchema),
  SkipResourceInUseCheckOnDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to allow deleting action group while it is in use.",
    }),
  ),
}).annotate({
  description: "Contains the information of an Agent Action Group",
  identifier: "AgentActionGroup",
});

const ResourceInputItems = Schema.Array(AgentActionGroup).annotate({
  description: "List of ActionGroups",
});

const OrchestrationExecutor = Schema.Struct({
  Lambda: Schema.String.annotate({ description: "ARN of a Lambda." }).check(
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({
  title: "Lambda",
  description: "Types of executors for custom orchestration strategy",
  identifier: "OrchestrationExecutor",
});

const CustomOrchestration = Schema.Struct({
  Executor: Schema.optionalKey(OrchestrationExecutor),
}).annotate({
  description: "Structure for custom orchestration",
  identifier: "CustomOrchestration",
});

const FoundationModel = Schema.String.annotate({
  description: "ARN or name of a Bedrock model.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}(([:][a-z0-9-]{1,63}){0,2})?\\/[a-z0-9]{12})|(:foundation-model\\/([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}))|([0-9]{12}:(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+))|(([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}))|(([0-9a-zA-Z][_-]?)+)$",
    identifier: "FoundationModel",
  }),
);

const GuardrailConfiguration = Schema.Struct({
  GuardrailIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifier for the guardrail, could be the id or the arn",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_6),
  ),
  GuardrailVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "Version of the guardrail" }).check(
      resourcePattern_7,
    ),
  ),
}).annotate({
  description: "Configuration for a guardrail.",
  identifier: "GuardrailConfiguration",
});

const MemoryType = Schema.Literal("SESSION_SUMMARY").annotate({
  description: "Memory type",
  identifier: "MemoryType",
});

const EnabledMemoryTypes = Schema.Array(MemoryType).annotate({
  description: "Types of session storage persisted in memory",
  identifier: "EnabledMemoryTypes",
});

const SessionSummaryConfiguration = Schema.Struct({
  MaxRecentSessions: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum number of Sessions to Summarize",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "Configuration for Session Summarization",
  identifier: "SessionSummaryConfiguration",
});

const MemoryConfiguration = Schema.Struct({
  EnabledMemoryTypes: Schema.optionalKey(EnabledMemoryTypes),
  StorageDays: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum number of days to store session details",
    }).check(Schema.isFinite()),
  ),
  SessionSummaryConfiguration: Schema.optionalKey(SessionSummaryConfiguration),
}).annotate({
  description: "Configuration for memory storage",
  identifier: "MemoryConfiguration",
});

const AgentCollaboration = Schema.Literals([
  "DISABLED",
  "SUPERVISOR",
  "SUPERVISOR_ROUTER",
]).annotate({
  description: "Agent collaboration state",
  identifier: "AgentCollaboration",
});

const KnowledgeBaseState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "State of the knowledge base; whether it is enabled or disabled",
  identifier: "KnowledgeBaseState",
});

const AgentKnowledgeBase = Schema.Struct({
  KnowledgeBaseId: Schema.String.annotate({
    description: "Identifier for a resource.",
  }).check(resourcePattern_8),
  Description: Schema.String.annotate({
    description: "Description of the Resource.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  KnowledgeBaseState: Schema.optionalKey(KnowledgeBaseState),
}).annotate({
  description: "Agent Knowledge Base",
  identifier: "AgentKnowledgeBase",
});

const ResourceInputItems_1 = Schema.Array(AgentKnowledgeBase).annotate({
  description: "List of Agent Knowledge Bases",
});

const RelayConversationHistory = Schema.Literals([
  "TO_COLLABORATOR",
  "DISABLED",
]).annotate({
  description: "Relay conversation history state",
  identifier: "RelayConversationHistory",
});

const AgentCollaborator = Schema.Struct({
  AgentDescriptor: Schema.Struct({
    AliasArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "Alias ARN for agent descriptor",
      }).check(resourcePattern_9),
    ),
  }).annotate({ description: "Agent descriptor for agent collaborator" }),
  CollaborationInstruction: Schema.String.annotate({
    description: "Agent collaborator instruction",
  }),
  CollaboratorName: Schema.String.annotate({
    description: "Agent collaborator name",
  }),
  RelayConversationHistory: Schema.optionalKey(RelayConversationHistory),
}).annotate({
  description: "Agent Collaborator",
  identifier: "AgentCollaborator",
});

const ResourceInputItems_2 = Schema.Array(AgentCollaborator).annotate({
  description: "List of Agent Collaborators",
});

const OrchestrationType = Schema.Literals([
  "DEFAULT",
  "CUSTOM_ORCHESTRATION",
]).annotate({
  description: "Types of orchestration strategy for agents",
  identifier: "OrchestrationType",
});

const PromptType = Schema.Literals([
  "PRE_PROCESSING",
  "ORCHESTRATION",
  "POST_PROCESSING",
  "ROUTING_CLASSIFIER",
  "MEMORY_SUMMARIZATION",
  "KNOWLEDGE_BASE_RESPONSE_GENERATION",
]).annotate({ description: "Prompt Type.", identifier: "PromptType" });

const CreationMode = Schema.Literals(["DEFAULT", "OVERRIDDEN"]).annotate({
  description: "Creation Mode for Prompt Configuration.",
  identifier: "CreationMode",
});

const PromptState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "Prompt State.",
  identifier: "PromptState",
});

const InferenceConfiguration = Schema.Struct({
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
  TopK: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Sample from the k most likely next tokens",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(500),
    ),
  ),
  MaximumLength: Schema.optionalKey(
    Schema.Number.annotate({ description: "Maximum length of output" }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(131072),
    ),
  ),
  StopSequences: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "List of stop sequences" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(4)),
  ),
}).annotate({
  description: "Configuration for inference in prompt configuration",
  identifier: "InferenceConfiguration",
});

const AdditionalModelRequestFields = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description: "Additional Model Request Fields for Prompt Configuration",
  identifier: "AdditionalModelRequestFields",
});

const PromptConfiguration = Schema.Struct({
  PromptType: Schema.optionalKey(PromptType),
  PromptCreationMode: Schema.optionalKey(CreationMode),
  PromptState: Schema.optionalKey(PromptState),
  BasePromptTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: "Base Prompt Template." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100000),
    ),
  ),
  InferenceConfiguration: Schema.optionalKey(InferenceConfiguration),
  ParserMode: Schema.optionalKey(CreationMode),
  FoundationModel: Schema.optionalKey(FoundationModel),
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields,
  ),
}).annotate({
  description: "BasePromptConfiguration per Prompt Type.",
  identifier: "PromptConfiguration",
});

const PromptOverrideConfiguration = Schema.Struct({
  PromptConfigurations: Schema.Array(PromptConfiguration)
    .annotate({ description: "List of BasePromptConfiguration" })
    .check(Schema.isMaxLength(10)),
  OverrideLambda: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of a Lambda." }).check(
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "Configuration for prompt override.",
  identifier: "PromptOverrideConfiguration",
});

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_10),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_10,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_10,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const AgentStatus = Schema.Literals([
  "CREATING",
  "PREPARING",
  "PREPARED",
  "NOT_PREPARED",
  "DELETING",
  "FAILED",
  "VERSIONING",
  "UPDATING",
]).annotate({
  description: "Schema Type for Action APIs.",
  identifier: "AgentStatus",
});

const AdditionalModelRequestFields_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description: "Additional Model Request Fields for Prompt Configuration",
  identifier: "AdditionalModelRequestFields_1",
});

const PromptConfiguration_1 = Schema.Struct({
  PromptType: Schema.optionalKey(PromptType),
  PromptCreationMode: Schema.optionalKey(CreationMode),
  PromptState: Schema.optionalKey(PromptState),
  BasePromptTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: "Base Prompt Template." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100000),
    ),
  ),
  InferenceConfiguration: Schema.optionalKey(InferenceConfiguration),
  ParserMode: Schema.optionalKey(CreationMode),
  FoundationModel: Schema.optionalKey(FoundationModel),
  AdditionalModelRequestFields: Schema.optionalKey(
    AdditionalModelRequestFields_1,
  ),
}).annotate({
  description: "BasePromptConfiguration per Prompt Type.",
  identifier: "PromptConfiguration_1",
});

const PromptOverrideConfiguration_1 = Schema.Struct({
  PromptConfigurations: Schema.Array(PromptConfiguration_1)
    .annotate({ description: "List of BasePromptConfiguration" })
    .check(Schema.isMaxLength(10)),
  OverrideLambda: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of a Lambda." }).check(
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "Configuration for prompt override.",
  identifier: "PromptOverrideConfiguration_1",
});

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_10),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_10,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSAgentProps = typeof AWSAgentPropsSchema.Type;

export const AWSAgentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "agent",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AgentId"],
});

export const AWSAgentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ActionGroups: Schema.optionalKey(ResourceInputItems),
    AgentName: Schema.String.annotate({
      description: "Name for a resource.",
    }).check(resourcePattern_4),
    AgentResourceRoleArn: Schema.optionalKey(
      Schema.String.annotate({ description: "ARN of a IAM role." }).check(
        Schema.isMaxCodePoints(2048),
      ),
    ),
    AutoPrepare: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to automatically prepare after creating or updating the agent.",
      }),
    ),
    CustomOrchestration: Schema.optionalKey(CustomOrchestration),
    CustomerEncryptionKeyArn: Schema.optionalKey(
      Schema.String.annotate({ description: "A KMS key ARN" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_11,
      ),
    ),
    SkipResourceInUseCheckOnDelete: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to allow deleting agent while it is in use.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the Resource.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    FoundationModel: Schema.optionalKey(FoundationModel),
    GuardrailConfiguration: Schema.optionalKey(GuardrailConfiguration),
    MemoryConfiguration: Schema.optionalKey(MemoryConfiguration),
    IdleSessionTTLInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ description: "Max Session Time." }).check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(60),
        Schema.isLessThanOrEqualTo(5400),
      ),
    ),
    AgentCollaboration: Schema.optionalKey(AgentCollaboration),
    Instruction: Schema.optionalKey(
      Schema.String.annotate({
        description: "Instruction for the agent.",
      }).check(Schema.isMinCodePoints(40)),
    ),
    KnowledgeBases: Schema.optionalKey(ResourceInputItems_1),
    AgentCollaborators: Schema.optionalKey(ResourceInputItems_2),
    OrchestrationType: Schema.optionalKey(OrchestrationType),
    PromptOverrideConfiguration: Schema.optionalKey(
      PromptOverrideConfiguration,
    ),
    Tags: Schema.optionalKey(TagsMap),
    TestAliasTags: Schema.optionalKey(TagsMap),
  }),
  AWSAgentResourceSchema,
);

export type AWSAgentOutputs = typeof AWSAgentOutputsSchema.Type;

export const AWSAgentOutputsSchema = Schema.Struct({
  AgentArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Arn representation of the Agent.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_12),
  ),
  AgentId: Schema.optionalKey(
    Schema.String.annotate({ description: "Identifier for a resource." }).check(
      resourcePattern_8,
    ),
  ),
  AgentStatus: Schema.optionalKey(AgentStatus),
  AgentVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "Draft Agent Version." }).check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(5),
      resourcePattern_13,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  FailureReasons: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Failure Reason for Error.",
      }).check(Schema.isMaxCodePoints(2048)),
    )
      .annotate({ description: "Failure Reasons for Error." })
      .check(Schema.isMaxLength(2048)),
  ),
  PreparedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  RecommendedActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          "The recommended action users can take to resolve an error in failureReasons.",
      }).check(Schema.isMaxCodePoints(2048)),
    )
      .annotate({
        description:
          "The recommended actions users can take to resolve an error in failureReasons.",
      })
      .check(Schema.isMaxLength(2048)),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
});

export type AWSAgentRequest = typeof AWSAgentRequestSchema.Type;

export const AWSAgentRequestSchema = Schema.Struct({
  ActionGroups: Schema.optionalKey(ResourceInputItems),
  AgentName: Schema.String.annotate({
    description: "Name for a resource.",
  }).check(resourcePattern_4),
  AgentResourceRoleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of a IAM role." }).check(
      Schema.isMaxCodePoints(2048),
    ),
  ),
  AutoPrepare: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to automatically prepare after creating or updating the agent.",
    }),
  ),
  CustomOrchestration: Schema.optionalKey(CustomOrchestration),
  CustomerEncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "A KMS key ARN" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_11,
    ),
  ),
  SkipResourceInUseCheckOnDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to allow deleting agent while it is in use.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Resource.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  FoundationModel: Schema.optionalKey(FoundationModel),
  GuardrailConfiguration: Schema.optionalKey(GuardrailConfiguration),
  MemoryConfiguration: Schema.optionalKey(MemoryConfiguration),
  IdleSessionTTLInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: "Max Session Time." }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(5400),
    ),
  ),
  AgentCollaboration: Schema.optionalKey(AgentCollaboration),
  Instruction: Schema.optionalKey(
    Schema.String.annotate({ description: "Instruction for the agent." }).check(
      Schema.isMinCodePoints(40),
    ),
  ),
  KnowledgeBases: Schema.optionalKey(ResourceInputItems_1),
  AgentCollaborators: Schema.optionalKey(ResourceInputItems_2),
  OrchestrationType: Schema.optionalKey(OrchestrationType),
  PromptOverrideConfiguration: Schema.optionalKey(
    PromptOverrideConfiguration_1,
  ),
  Tags: Schema.optionalKey(TagsMap_1),
  TestAliasTags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSAgentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAgentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("agent"),
});

/**
 * The AWSAgentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAgentResource<
  Props = AWSAgentProps,
> extends ResourceDeclaration<typeof AWSAgentResourceTypeSchema.Type, Props> {
  /**
   * The AgentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentArn() {
    return this.readOutput(
      "AgentArn",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.AgentArn),
    );
  }
  /**
   * The AgentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentId() {
    return this.readOutput(
      "AgentId",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.AgentId),
    );
  }
  /**
   * The AgentStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentStatus() {
    return this.readOutput(
      "AgentStatus",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.AgentStatus),
    );
  }
  /**
   * The AgentVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentVersion() {
    return this.readOutput(
      "AgentVersion",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.AgentVersion),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The FailureReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReasons() {
    return this.readOutput(
      "FailureReasons",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.FailureReasons),
    );
  }
  /**
   * The PreparedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PreparedAt() {
    return this.readOutput(
      "PreparedAt",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.PreparedAt),
    );
  }
  /**
   * The RecommendedActions getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecommendedActions() {
    return this.readOutput(
      "RecommendedActions",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.RecommendedActions),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAgentOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAgentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAgentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAgentDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAgentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAgentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAgentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAgentResource(fields);
}

/**
 * The AWSAgent function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAgent = Effect.fn("AWSAgent")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAgentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAgentPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAgentResourceTypeSchema, {
    propsSchema: AWSAgentPropsSchema,
    requestSchema: AWSAgentRequestSchema,
    outputsSchema: AWSAgentOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAgentResource = createAWSAgentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
