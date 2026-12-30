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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s_.,-]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const AIPromptAPIFormat = Schema.Literals([
  "ANTHROPIC_CLAUDE_MESSAGES",
  "ANTHROPIC_CLAUDE_TEXT_COMPLETIONS",
  "MESSAGES",
  "TEXT_COMPLETIONS",
]).annotate({ identifier: "AIPromptAPIFormat" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "Tags" });

const TextFullAIPromptEditTemplateConfiguration = Schema.Struct({
  Text: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200000),
  ),
}).annotate({ identifier: "TextFullAIPromptEditTemplateConfiguration" });

const AIPromptTemplateConfiguration = Schema.Struct({
  TextFullAIPromptEditTemplateConfiguration:
    TextFullAIPromptEditTemplateConfiguration,
}).annotate({
  title: "TextFullAIPromptEditTemplateConfiguration",
  identifier: "AIPromptTemplateConfiguration",
});

const AIPromptTemplateType = Schema.Literal("TEXT").annotate({
  identifier: "AIPromptTemplateType",
});

const AIPromptType = Schema.Literals([
  "ANSWER_GENERATION",
  "INTENT_LABELING_GENERATION",
  "QUERY_REFORMULATION",
  "SELF_SERVICE_PRE_PROCESSING",
  "SELF_SERVICE_ANSWER_GENERATION",
  "EMAIL_RESPONSE",
  "EMAIL_OVERVIEW",
  "EMAIL_GENERATIVE_ANSWER",
  "EMAIL_QUERY_REFORMULATION",
  "ORCHESTRATION",
  "NOTE_TAKING",
  "CASE_SUMMARIZATION",
]).annotate({ identifier: "AIPromptType" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({ identifier: "Tags_1" });

export type AWSAIPromptProps = typeof AWSAIPromptPropsSchema.Type;

export const AWSAIPromptResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "wisdom",
  resource: "aiprompt",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ApiFormat"],
      ["AssistantId"],
      ["Name"],
      ["Tags"],
      ["TemplateType"],
      ["Type"],
    ],
  },
  primaryIdentifier: ["/properties/AIPromptId", "/properties/AssistantId"],
});

export const AWSAIPromptPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiFormat: AIPromptAPIFormat,
    AssistantId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ),
    ModelId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ),
    Tags: Schema.optionalKey(Tags),
    TemplateConfiguration: AIPromptTemplateConfiguration,
    TemplateType: AIPromptTemplateType,
    Type: AIPromptType,
  }),
  AWSAIPromptResourceSchema,
);

export type AWSAIPromptOutputs = typeof AWSAIPromptOutputsSchema.Type;

export const AWSAIPromptOutputsSchema = Schema.Struct({
  AIPromptArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  AIPromptId: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  ModifiedTimeSeconds: Schema.optionalKey(Schema.Finite),
  AssistantId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
});

export type AWSAIPromptRequest = typeof AWSAIPromptRequestSchema.Type;

export const AWSAIPromptRequestSchema = Schema.Struct({
  ApiFormat: AIPromptAPIFormat,
  AssistantId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  ModelId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(Tags_1),
  TemplateConfiguration: AIPromptTemplateConfiguration,
  TemplateType: AIPromptTemplateType,
  Type: AIPromptType,
});

/**
 * The AWSAIPromptResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAIPromptResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("aiprompt"),
});

/**
 * The AWSAIPromptResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAIPromptResource<
  Props = AWSAIPromptProps,
> extends ResourceDeclaration<
  typeof AWSAIPromptResourceTypeSchema.Type,
  Props
> {
  /**
   * The AIPromptArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIPromptArn() {
    return this.readOutput(
      "AIPromptArn",
      Schema.requiredKey(AWSAIPromptOutputsSchema.fields.AIPromptArn),
    );
  }
  /**
   * The AIPromptId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIPromptId() {
    return this.readOutput(
      "AIPromptId",
      Schema.requiredKey(AWSAIPromptOutputsSchema.fields.AIPromptId),
    );
  }
  /**
   * The AssistantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantArn() {
    return this.readOutput(
      "AssistantArn",
      Schema.requiredKey(AWSAIPromptOutputsSchema.fields.AssistantArn),
    );
  }
  /**
   * The ModifiedTimeSeconds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedTimeSeconds() {
    return this.readOutput(
      "ModifiedTimeSeconds",
      Schema.requiredKey(AWSAIPromptOutputsSchema.fields.ModifiedTimeSeconds),
    );
  }
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      Schema.requiredKey(AWSAIPromptOutputsSchema.fields.AssistantId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAIPromptOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAIPromptOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAIPromptDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAIPromptDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAIPromptResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAIPromptResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAIPromptResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAIPromptResource(fields);
}

/**
 * The AWSAIPrompt function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAIPrompt = Effect.fn("AWSAIPrompt")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAIPromptProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAIPromptPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAIPromptResourceTypeSchema,
    {
      propsSchema: AWSAIPromptPropsSchema,
      requestSchema: AWSAIPromptRequestSchema,
      outputsSchema: AWSAIPromptOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAIPromptResource = createAWSAIPromptDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
