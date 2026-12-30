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
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:automated-reasoning-policy\\/[a-z0-9]{12}(:([1-9][0-9]{0,11}))?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail-profile\\/[a-z0-9-]+[.]{1}guardrail[.]{1}v[0-9:]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-_ !?.]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-_]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT))$", "u"),
);

const AutomatedReasoningPolicyConfig = Schema.Struct({
  ConfidenceThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The confidence threshold for triggering guardrail actions based on Automated Reasoning policy violations.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  Policies: Schema.Array(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Automated Reasoning policy",
    }).check(
      Schema.isMinCodePoints(15),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  )
    .annotate({
      description:
        "The list of Automated Reasoning policy ARNs to include in the guardrail configuration",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(2), Schema.isUnique()),
}).annotate({
  description:
    "Optional configuration for integrating Automated Reasoning policies with the guardrail.",
  identifier: "AutomatedReasoningPolicyConfig",
});

const ContentFilterType = Schema.Literals([
  "SEXUAL",
  "VIOLENCE",
  "HATE",
  "INSULTS",
  "MISCONDUCT",
  "PROMPT_ATTACK",
]).annotate({
  description: "Type of filter in content policy",
  identifier: "ContentFilterType",
});

const FilterStrength = Schema.Literals([
  "NONE",
  "LOW",
  "MEDIUM",
  "HIGH",
]).annotate({
  description: "Strength for filters",
  identifier: "FilterStrength",
});

const Modality = Schema.Literals(["TEXT", "IMAGE"]).annotate({
  description: "Modality for filters",
  identifier: "Modality",
});

const ContentFilterAction = Schema.Literals(["BLOCK", "NONE"]).annotate({
  identifier: "ContentFilterAction",
});

const ContentFilterConfig = Schema.Struct({
  Type: ContentFilterType,
  InputStrength: FilterStrength,
  OutputStrength: FilterStrength,
  InputModalities: Schema.optionalKey(
    Schema.Array(Modality)
      .annotate({ description: "List of modalities" })
      .check(Schema.isMinLength(1)),
  ),
  OutputModalities: Schema.optionalKey(
    Schema.Array(Modality)
      .annotate({ description: "List of modalities" })
      .check(Schema.isMinLength(1)),
  ),
  InputAction: Schema.optionalKey(ContentFilterAction),
  OutputAction: Schema.optionalKey(ContentFilterAction),
  InputEnabled: Schema.optionalKey(Schema.Boolean),
  OutputEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "Content filter config in content policy.",
  identifier: "ContentFilterConfig",
});

const ContentFiltersTierName = Schema.Literals([
  "CLASSIC",
  "STANDARD",
]).annotate({
  description: "Tier name for tier configuration in content filters policy",
  identifier: "ContentFiltersTierName",
});

const ContentPolicyConfig = Schema.Struct({
  FiltersConfig: Schema.Array(ContentFilterConfig)
    .annotate({
      description: "List of content filter configs in content policy.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(6)),
  ContentFiltersTierConfig: Schema.optionalKey(
    Schema.Struct({ TierName: ContentFiltersTierName }).annotate({
      description: "Guardrail tier config for content policy",
    }),
  ),
}).annotate({
  description: "Content policy config for a guardrail.",
  identifier: "ContentPolicyConfig",
});

const ContextualGroundingFilterType = Schema.Literals([
  "GROUNDING",
  "RELEVANCE",
]).annotate({
  description: "Type of contextual grounding filter",
  identifier: "ContextualGroundingFilterType",
});

const ContextualGroundingAction = Schema.Literals(["BLOCK", "NONE"]).annotate({
  identifier: "ContextualGroundingAction",
});

const ContextualGroundingFilterConfig = Schema.Struct({
  Type: ContextualGroundingFilterType,
  Threshold: Schema.Number.annotate({
    description: "The threshold for this filter.",
  }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(0)),
  Action: Schema.optionalKey(ContextualGroundingAction),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "A config for grounding filter.",
  identifier: "ContextualGroundingFilterConfig",
});

const ContextualGroundingPolicyConfig = Schema.Struct({
  FiltersConfig: Schema.Array(ContextualGroundingFilterConfig)
    .annotate({ description: "List of contextual grounding filter configs." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "Contextual grounding policy config for a guardrail.",
  identifier: "ContextualGroundingPolicyConfig",
});

const GuardrailCrossRegionConfig = Schema.Struct({
  GuardrailProfileArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the guardrail profile",
  }).check(
    Schema.isMinCodePoints(15),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
}).annotate({
  description:
    "The system-defined guardrail profile that you’re using with your guardrail",
  identifier: "GuardrailCrossRegionConfig",
});

const PiiEntityType = Schema.Literals([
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
  identifier: "PiiEntityType",
});

const SensitiveInformationAction = Schema.Literals([
  "BLOCK",
  "ANONYMIZE",
  "NONE",
]).annotate({
  description: "Options for sensitive information action.",
  identifier: "SensitiveInformationAction",
});

const PiiEntityConfig = Schema.Struct({
  Type: PiiEntityType,
  Action: SensitiveInformationAction,
  InputAction: Schema.optionalKey(SensitiveInformationAction),
  OutputAction: Schema.optionalKey(SensitiveInformationAction),
  InputEnabled: Schema.optionalKey(Schema.Boolean),
  OutputEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "Pii entity configuration.",
  identifier: "PiiEntityConfig",
});

const RegexConfig = Schema.Struct({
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
  Action: SensitiveInformationAction,
  InputAction: Schema.optionalKey(SensitiveInformationAction),
  OutputAction: Schema.optionalKey(SensitiveInformationAction),
  InputEnabled: Schema.optionalKey(Schema.Boolean),
  OutputEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "A regex configuration.",
  identifier: "RegexConfig",
});

const SensitiveInformationPolicyConfig = Schema.Struct({
  PiiEntitiesConfig: Schema.optionalKey(
    Schema.Array(PiiEntityConfig)
      .annotate({ description: "List of entities." })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  RegexesConfig: Schema.optionalKey(
    Schema.Array(RegexConfig)
      .annotate({ description: "List of regex." })
      .check(Schema.isMinLength(1)),
  ),
}).annotate({
  description: "Sensitive information policy config for a guardrail.",
  identifier: "SensitiveInformationPolicyConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Tag Key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({ description: "Tag Value" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({
  description: "Definition of the key/value pair for a tag",
  identifier: "Tag",
});

const TopicType = Schema.Literal("DENY").annotate({
  description: "Type of topic in a policy",
  identifier: "TopicType",
});

const TopicAction = Schema.Literals(["BLOCK", "NONE"]).annotate({
  identifier: "TopicAction",
});

const TopicConfig = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of topic in topic policy",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_4,
  ),
  Definition: Schema.String.annotate({
    description: "Definition of topic in topic policy",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  Examples: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Text example in topic policy",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    )
      .annotate({ description: "List of text examples" })
      .check(Schema.isMinLength(0)),
  ),
  Type: TopicType,
  InputAction: Schema.optionalKey(TopicAction),
  OutputAction: Schema.optionalKey(TopicAction),
  InputEnabled: Schema.optionalKey(Schema.Boolean),
  OutputEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "Topic config in topic policy.",
  identifier: "TopicConfig",
});

const TopicsTierName = Schema.Literals(["CLASSIC", "STANDARD"]).annotate({
  description: "Tier name for tier configuration in topic policy",
  identifier: "TopicsTierName",
});

const TopicPolicyConfig = Schema.Struct({
  TopicsConfig: Schema.Array(TopicConfig)
    .annotate({ description: "List of topic configs in topic policy." })
    .check(Schema.isMinLength(1)),
  TopicsTierConfig: Schema.optionalKey(
    Schema.Struct({ TierName: TopicsTierName }).annotate({
      description: "Guardrail tier config for topic policy",
    }),
  ),
}).annotate({
  description: "Topic policy config for a guardrail.",
  identifier: "TopicPolicyConfig",
});

const WordAction = Schema.Literals(["BLOCK", "NONE"]).annotate({
  identifier: "WordAction",
});

const WordConfig = Schema.Struct({
  Text: Schema.String.annotate({ description: "The custom word text." }).check(
    Schema.isMinLength(1),
  ),
  InputAction: Schema.optionalKey(WordAction),
  OutputAction: Schema.optionalKey(WordAction),
  InputEnabled: Schema.optionalKey(Schema.Boolean),
  OutputEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: "A custom word config.", identifier: "WordConfig" });

const ManagedWordsType = Schema.Literal("PROFANITY").annotate({
  description: "Options for managed words.",
  identifier: "ManagedWordsType",
});

const ManagedWordsConfig = Schema.Struct({
  Type: ManagedWordsType,
  InputAction: Schema.optionalKey(WordAction),
  OutputAction: Schema.optionalKey(WordAction),
  InputEnabled: Schema.optionalKey(Schema.Boolean),
  OutputEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "A managed words config.",
  identifier: "ManagedWordsConfig",
});

const WordPolicyConfig = Schema.Struct({
  WordsConfig: Schema.optionalKey(
    Schema.Array(WordConfig)
      .annotate({ description: "List of custom word configs." })
      .check(Schema.isMinLength(1)),
  ),
  ManagedWordListsConfig: Schema.optionalKey(
    Schema.Array(ManagedWordsConfig).annotate({
      description: "A config for the list of managed words.",
    }),
  ),
}).annotate({
  description: "Word policy config for a guardrail.",
  identifier: "WordPolicyConfig",
});

const ResourceInputProperties = Schema.Struct({
  BlockedInputMessaging: Schema.String.annotate({
    description: "Messaging for when violations are detected in text",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  BlockedOutputsMessaging: Schema.String.annotate({
    description: "Messaging for when violations are detected in text",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  AutomatedReasoningPolicyConfig: Schema.optionalKey(
    AutomatedReasoningPolicyConfig,
  ),
  ContentPolicyConfig: Schema.optionalKey(ContentPolicyConfig),
  ContextualGroundingPolicyConfig: Schema.optionalKey(
    ContextualGroundingPolicyConfig,
  ),
  CrossRegionConfig: Schema.optionalKey(GuardrailCrossRegionConfig),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the guardrail or its version",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key with which the guardrail was encrypted at rest",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  Name: Schema.String.annotate({ description: "Name of the guardrail" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_6,
  ),
  SensitiveInformationPolicyConfig: Schema.optionalKey(
    SensitiveInformationPolicyConfig,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "List of Tags" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  TopicPolicyConfig: Schema.optionalKey(TopicPolicyConfig),
  WordPolicyConfig: Schema.optionalKey(WordPolicyConfig),
});

const GuardrailStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "VERSIONING",
  "READY",
  "FAILED",
  "DELETING",
]).annotate({
  description: "Status of the guardrail",
  identifier: "GuardrailStatus",
});

export type AWSGuardrailProps = typeof AWSGuardrailPropsSchema.Type;

export const AWSGuardrailResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "guardrail",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/GuardrailArn"],
});

export const AWSGuardrailPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGuardrailResourceSchema,
);

export type AWSGuardrailOutputs = typeof AWSGuardrailOutputsSchema.Type;

export const AWSGuardrailOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
  FailureRecommendations: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Recommendation for guardrail failure status",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    )
      .annotate({ description: "List of failure recommendations" })
      .check(Schema.isMaxLength(100)),
  ),
  GuardrailArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Arn representation for the guardrail",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_7),
  ),
  GuardrailId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique id for the guardrail",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_8),
  ),
  Status: Schema.optionalKey(GuardrailStatus),
  StatusReasons: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Reason for guardrail status",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    )
      .annotate({ description: "List of status reasons" })
      .check(Schema.isMaxLength(100)),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "Guardrail version" }).check(
      resourcePattern_9,
    ),
  ),
});

export type AWSGuardrailRequest = typeof AWSGuardrailRequestSchema.Type;

export const AWSGuardrailRequestSchema = ResourceInputProperties;

/**
 * The AWSGuardrailResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGuardrailResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("guardrail"),
});

/**
 * The AWSGuardrailResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGuardrailResource<
  Props = AWSGuardrailProps,
> extends ResourceDeclaration<
  typeof AWSGuardrailResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSGuardrailOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The FailureRecommendations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureRecommendations() {
    return this.readOutput(
      "FailureRecommendations",
      Schema.requiredKey(
        AWSGuardrailOutputsSchema.fields.FailureRecommendations,
      ),
    );
  }
  /**
   * The GuardrailArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GuardrailArn() {
    return this.readOutput(
      "GuardrailArn",
      Schema.requiredKey(AWSGuardrailOutputsSchema.fields.GuardrailArn),
    );
  }
  /**
   * The GuardrailId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GuardrailId() {
    return this.readOutput(
      "GuardrailId",
      Schema.requiredKey(AWSGuardrailOutputsSchema.fields.GuardrailId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSGuardrailOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReasons() {
    return this.readOutput(
      "StatusReasons",
      Schema.requiredKey(AWSGuardrailOutputsSchema.fields.StatusReasons),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSGuardrailOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSGuardrailOutputsSchema.fields.Version),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGuardrailOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGuardrailOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGuardrailDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGuardrailDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGuardrailResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGuardrailResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGuardrailResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGuardrailResource(fields);
}

/**
 * The AWSGuardrail function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGuardrail = Effect.fn("AWSGuardrail")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGuardrailProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGuardrailPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGuardrailResourceTypeSchema,
    {
      propsSchema: AWSGuardrailPropsSchema,
      requestSchema: AWSGuardrailRequestSchema,
      outputsSchema: AWSGuardrailOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGuardrailResource = createAWSGuardrailDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
