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
  new globalThis.RegExp("^[0-9a-zA-Z-_ !?.]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s_.,-]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const GuardrailTopicType = Schema.Literal("DENY").annotate({
  description: "Type of topic in a policy",
  identifier: "GuardrailTopicType",
});

const GuardrailTopicConfig = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of topic in topic policy",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  Definition: Schema.String.annotate({
    description: "Definition of topic in topic policy",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  Examples: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Text example in topic policy",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    )
      .annotate({ description: "List of text examples" })
      .check(Schema.isMinLength(0)),
  ),
  Type: GuardrailTopicType,
}).annotate({
  description: "Topic config in topic policy.",
  identifier: "GuardrailTopicConfig",
});

const AIGuardrailTopicPolicyConfig = Schema.Struct({
  TopicsConfig: Schema.Array(GuardrailTopicConfig)
    .annotate({ description: "List of topic configs in topic policy." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "Topic policy config for a guardrail.",
  identifier: "AIGuardrailTopicPolicyConfig",
});

const GuardrailContentFilterType = Schema.Literals([
  "SEXUAL",
  "VIOLENCE",
  "HATE",
  "INSULTS",
  "MISCONDUCT",
  "PROMPT_ATTACK",
]).annotate({
  description: "Type of text to text filter in content policy",
  identifier: "GuardrailContentFilterType",
});

const GuardrailFilterStrength = Schema.Literals([
  "NONE",
  "LOW",
  "MEDIUM",
  "HIGH",
]).annotate({
  description: "Strength for filters",
  identifier: "GuardrailFilterStrength",
});

const GuardrailContentFilterConfig = Schema.Struct({
  Type: GuardrailContentFilterType,
  InputStrength: GuardrailFilterStrength,
  OutputStrength: GuardrailFilterStrength,
}).annotate({
  description: "Content filter config in content policy.",
  identifier: "GuardrailContentFilterConfig",
});

const AIGuardrailContentPolicyConfig = Schema.Struct({
  FiltersConfig: Schema.Array(GuardrailContentFilterConfig)
    .annotate({
      description: "List of content filter configs in content policy.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(6)),
}).annotate({
  description: "Content policy config for a guardrail.",
  identifier: "AIGuardrailContentPolicyConfig",
});

const GuardrailWordConfig = Schema.Struct({
  Text: Schema.String.annotate({ description: "The custom word text." }).check(
    Schema.isMinLength(1),
  ),
}).annotate({
  description: "A custom word config.",
  identifier: "GuardrailWordConfig",
});

const GuardrailManagedWordsType = Schema.Literal("PROFANITY").annotate({
  description: "Options for managed words.",
  identifier: "GuardrailManagedWordsType",
});

const GuardrailManagedWordsConfig = Schema.Struct({
  Type: GuardrailManagedWordsType,
}).annotate({
  description: "A managed words config.",
  identifier: "GuardrailManagedWordsConfig",
});

const AIGuardrailWordPolicyConfig = Schema.Struct({
  WordsConfig: Schema.optionalKey(
    Schema.Array(GuardrailWordConfig)
      .annotate({ description: "List of custom word configs." })
      .check(Schema.isMinLength(1)),
  ),
  ManagedWordListsConfig: Schema.optionalKey(
    Schema.Array(GuardrailManagedWordsConfig).annotate({
      description: "A config for the list of managed words.",
    }),
  ),
}).annotate({
  description: "Word policy config for a guardrail.",
  identifier: "AIGuardrailWordPolicyConfig",
});

const GuardrailPiiEntityType = Schema.Literals([
  "ADDRESS",
  "AGE",
  "AWS_ACCESS_KEY",
  "AWS_SECRET_KEY",
  "CA_HEALTH_NUMBER",
  "CA_SOCIAL_INSURANCE_NUMBER",
  "CREDIT_DEBIT_CARD_CVV",
  "CREDIT_DEBIT_CARD_EXPIRY",
  "CREDIT_DEBIT_CARD_NUMBER",
  "DRIVER_ID",
  "EMAIL",
  "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
  "IP_ADDRESS",
  "LICENSE_PLATE",
  "MAC_ADDRESS",
  "NAME",
  "PASSWORD",
  "PHONE",
  "PIN",
  "SWIFT_CODE",
  "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
  "UK_NATIONAL_INSURANCE_NUMBER",
  "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
  "URL",
  "USERNAME",
  "US_BANK_ACCOUNT_NUMBER",
  "US_BANK_ROUTING_NUMBER",
  "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
  "US_PASSPORT_NUMBER",
  "US_SOCIAL_SECURITY_NUMBER",
  "VEHICLE_IDENTIFICATION_NUMBER",
]).annotate({
  description: "The currently supported PII entities",
  identifier: "GuardrailPiiEntityType",
});

const GuardrailSensitiveInformationAction = Schema.Literals([
  "BLOCK",
  "ANONYMIZE",
]).annotate({
  description: "Options for sensitive information action.",
  identifier: "GuardrailSensitiveInformationAction",
});

const GuardrailPiiEntityConfig = Schema.Struct({
  Type: GuardrailPiiEntityType,
  Action: GuardrailSensitiveInformationAction,
}).annotate({
  description: "Pii entity configuration.",
  identifier: "GuardrailPiiEntityConfig",
});

const GuardrailRegexConfig = Schema.Struct({
  Name: Schema.String.annotate({ description: "The regex name." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The regex description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
    ),
  ),
  Pattern: Schema.String.annotate({ description: "The regex pattern." }).check(
    Schema.isMinLength(1),
  ),
  Action: GuardrailSensitiveInformationAction,
}).annotate({
  description: "A regex configuration.",
  identifier: "GuardrailRegexConfig",
});

const AIGuardrailSensitiveInformationPolicyConfig = Schema.Struct({
  PiiEntitiesConfig: Schema.optionalKey(
    Schema.Array(GuardrailPiiEntityConfig)
      .annotate({ description: "List of entities." })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  RegexesConfig: Schema.optionalKey(
    Schema.Array(GuardrailRegexConfig)
      .annotate({ description: "List of regex." })
      .check(Schema.isMinLength(1)),
  ),
}).annotate({
  description: "Sensitive information policy config for a guardrail.",
  identifier: "AIGuardrailSensitiveInformationPolicyConfig",
});

const GuardrailContextualGroundingFilterType = Schema.Literals([
  "GROUNDING",
  "RELEVANCE",
]).annotate({
  description: "Type of contextual grounding filter",
  identifier: "GuardrailContextualGroundingFilterType",
});

const GuardrailContextualGroundingFilterConfig = Schema.Struct({
  Type: GuardrailContextualGroundingFilterType,
  Threshold: Schema.Number.annotate({
    description: "The threshold for this filter.",
  }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({
  description: "A config for grounding filter.",
  identifier: "GuardrailContextualGroundingFilterConfig",
});

const AIGuardrailContextualGroundingPolicyConfig = Schema.Struct({
  FiltersConfig: Schema.Array(GuardrailContextualGroundingFilterConfig)
    .annotate({ description: "List of contextual grounding filter configs." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "Contextual grounding policy config for a guardrail.",
  identifier: "AIGuardrailContextualGroundingPolicyConfig",
});

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "Tags" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({ identifier: "Tags_1" });

export type AWSAIGuardrailProps = typeof AWSAIGuardrailPropsSchema.Type;

export const AWSAIGuardrailResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "wisdom",
    resource: "aiguardrail",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AssistantId"], ["Name"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/AIGuardrailId", "/properties/AssistantId"],
  },
);

export const AWSAIGuardrailPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssistantId: Schema.String.check(resourcePattern_3),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_4,
      ),
    ),
    BlockedInputMessaging: Schema.String.annotate({
      description: "Messaging for when violations are detected in text",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
    BlockedOutputsMessaging: Schema.String.annotate({
      description: "Messaging for when violations are detected in text",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the guardrail or its version",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    TopicPolicyConfig: Schema.optionalKey(AIGuardrailTopicPolicyConfig),
    ContentPolicyConfig: Schema.optionalKey(AIGuardrailContentPolicyConfig),
    WordPolicyConfig: Schema.optionalKey(AIGuardrailWordPolicyConfig),
    SensitiveInformationPolicyConfig: Schema.optionalKey(
      AIGuardrailSensitiveInformationPolicyConfig,
    ),
    ContextualGroundingPolicyConfig: Schema.optionalKey(
      AIGuardrailContextualGroundingPolicyConfig,
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSAIGuardrailResourceSchema,
);

export type AWSAIGuardrailOutputs = typeof AWSAIGuardrailOutputsSchema.Type;

export const AWSAIGuardrailOutputsSchema = Schema.Struct({
  AIGuardrailArn: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  AIGuardrailId: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  ModifiedTimeSeconds: Schema.optionalKey(Schema.Finite),
  AssistantId: Schema.String.check(resourcePattern_3),
});

export type AWSAIGuardrailRequest = typeof AWSAIGuardrailRequestSchema.Type;

export const AWSAIGuardrailRequestSchema = Schema.Struct({
  AssistantId: Schema.String.check(resourcePattern_3),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_4,
    ),
  ),
  BlockedInputMessaging: Schema.String.annotate({
    description: "Messaging for when violations are detected in text",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  BlockedOutputsMessaging: Schema.String.annotate({
    description: "Messaging for when violations are detected in text",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the guardrail or its version",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  TopicPolicyConfig: Schema.optionalKey(AIGuardrailTopicPolicyConfig),
  ContentPolicyConfig: Schema.optionalKey(AIGuardrailContentPolicyConfig),
  WordPolicyConfig: Schema.optionalKey(AIGuardrailWordPolicyConfig),
  SensitiveInformationPolicyConfig: Schema.optionalKey(
    AIGuardrailSensitiveInformationPolicyConfig,
  ),
  ContextualGroundingPolicyConfig: Schema.optionalKey(
    AIGuardrailContextualGroundingPolicyConfig,
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSAIGuardrailResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAIGuardrailResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("aiguardrail"),
});

/**
 * The AWSAIGuardrailResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAIGuardrailResource<
  Props = AWSAIGuardrailProps,
> extends ResourceDeclaration<
  typeof AWSAIGuardrailResourceTypeSchema.Type,
  Props
> {
  /**
   * The AIGuardrailArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIGuardrailArn() {
    return this.readOutput(
      "AIGuardrailArn",
      Schema.requiredKey(AWSAIGuardrailOutputsSchema.fields.AIGuardrailArn),
    );
  }
  /**
   * The AIGuardrailId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIGuardrailId() {
    return this.readOutput(
      "AIGuardrailId",
      Schema.requiredKey(AWSAIGuardrailOutputsSchema.fields.AIGuardrailId),
    );
  }
  /**
   * The AssistantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantArn() {
    return this.readOutput(
      "AssistantArn",
      Schema.requiredKey(AWSAIGuardrailOutputsSchema.fields.AssistantArn),
    );
  }
  /**
   * The ModifiedTimeSeconds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedTimeSeconds() {
    return this.readOutput(
      "ModifiedTimeSeconds",
      Schema.requiredKey(
        AWSAIGuardrailOutputsSchema.fields.ModifiedTimeSeconds,
      ),
    );
  }
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      AWSAIGuardrailOutputsSchema.fields.AssistantId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAIGuardrailOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAIGuardrailOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAIGuardrailDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAIGuardrailDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAIGuardrailResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAIGuardrailResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAIGuardrailResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAIGuardrailResource(fields);
}

/**
 * The AWSAIGuardrail function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAIGuardrail = Effect.fn("AWSAIGuardrail")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAIGuardrailProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAIGuardrailPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAIGuardrailResourceTypeSchema,
    {
      propsSchema: AWSAIGuardrailPropsSchema,
      requestSchema: AWSAIGuardrailRequestSchema,
      outputsSchema: AWSAIGuardrailOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAIGuardrailResource = createAWSAIGuardrailDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
