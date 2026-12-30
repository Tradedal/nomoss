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
    "^arn:[a-z-]+?:[a-z-]+?:[a-z0-9-]*?:([0-9]{12})?:[a-zA-Z0-9-:/]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^https?:\\/\\/[A-Za-z0-9][^\\s]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/anthropic.claude-3-haiku-20240307-v1:0$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
    "u",
  ),
);

const KnowledgeBaseType = Schema.Literals([
  "EXTERNAL",
  "CUSTOM",
  "MESSAGE_TEMPLATES",
  "MANAGED",
  "QUICK_RESPONSES",
]).annotate({ identifier: "KnowledgeBaseType" });

const RenderingConfiguration = Schema.Struct({
  TemplateUri: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
}).annotate({ identifier: "RenderingConfiguration" });

const ServerSideEncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
}).annotate({ identifier: "ServerSideEncryptionConfiguration" });

const AppIntegrationsConfiguration = Schema.Struct({
  ObjectFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
  AppIntegrationArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({ identifier: "AppIntegrationsConfiguration" });

const SeedUrl = Schema.Struct({
  Url: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
}).annotate({ identifier: "SeedUrl" });

const UrlFilterPattern = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "UrlFilterPattern",
  }),
);

const UrlFilterList = Schema.Array(UrlFilterPattern).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(25).annotate({
    expected: "a value with a length of at most 25",
    identifier: "UrlFilterList",
  }),
);

const WebCrawlerConfiguration = Schema.Struct({
  UrlConfiguration: Schema.Struct({
    SeedUrls: Schema.optionalKey(
      Schema.Array(SeedUrl).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(100),
      ),
    ),
  }),
  CrawlerLimits: Schema.optionalKey(
    Schema.Struct({
      RateLimit: Schema.optionalKey(
        Schema.Finite.check(
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(3000),
        ),
      ),
    }),
  ),
  InclusionFilters: Schema.optionalKey(UrlFilterList),
  ExclusionFilters: Schema.optionalKey(UrlFilterList),
  Scope: Schema.optionalKey(Schema.Literals(["HOST_ONLY", "SUBDOMAINS"])),
}).annotate({ identifier: "WebCrawlerConfiguration" });

const ManagedSourceConfiguration = Schema.Union(
  [Schema.Struct({ WebCrawlerConfiguration: WebCrawlerConfiguration })],
  { mode: "oneOf" },
).annotate({ identifier: "ManagedSourceConfiguration" });

const SourceConfiguration = Schema.Union(
  [
    Schema.Struct({ AppIntegrations: AppIntegrationsConfiguration }).annotate({
      title: "AppIntegrationsConfiguration",
    }),
    Schema.Struct({
      ManagedSourceConfiguration: ManagedSourceConfiguration,
    }).annotate({ title: "ManagedSourceConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SourceConfiguration" });

const FixedSizeChunkingConfiguration = Schema.Struct({
  MaxTokens: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  OverlapPercentage: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(99),
  ),
}).annotate({ identifier: "FixedSizeChunkingConfiguration" });

const HierarchicalChunkingLevelConfiguration = Schema.Struct({
  MaxTokens: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(8192),
  ),
}).annotate({ identifier: "HierarchicalChunkingLevelConfiguration" });

const HierarchicalChunkingConfiguration = Schema.Struct({
  LevelConfigurations: Schema.Array(
    HierarchicalChunkingLevelConfiguration,
  ).check(Schema.isMinLength(2), Schema.isMaxLength(2)),
  OverlapTokens: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "HierarchicalChunkingConfiguration" });

const SemanticChunkingConfiguration = Schema.Struct({
  MaxTokens: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  BufferSize: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  BreakpointPercentileThreshold: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(50),
    Schema.isLessThanOrEqualTo(99),
  ),
}).annotate({ identifier: "SemanticChunkingConfiguration" });

const BedrockFoundationModelConfiguration = Schema.Struct({
  ModelArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  ParsingPrompt: Schema.optionalKey(
    Schema.Struct({
      ParsingPromptText: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(10000),
      ),
    }),
  ),
}).annotate({ identifier: "BedrockFoundationModelConfiguration" });

const VectorIngestionConfiguration = Schema.Struct({
  ChunkingConfiguration: Schema.optionalKey(
    Schema.Struct({
      ChunkingStrategy: Schema.Literals([
        "FIXED_SIZE",
        "NONE",
        "HIERARCHICAL",
        "SEMANTIC",
      ]),
      FixedSizeChunkingConfiguration: Schema.optionalKey(
        FixedSizeChunkingConfiguration,
      ),
      HierarchicalChunkingConfiguration: Schema.optionalKey(
        HierarchicalChunkingConfiguration,
      ),
      SemanticChunkingConfiguration: Schema.optionalKey(
        SemanticChunkingConfiguration,
      ),
    }),
  ),
  ParsingConfiguration: Schema.optionalKey(
    Schema.Struct({
      ParsingStrategy: Schema.Literal("BEDROCK_FOUNDATION_MODEL"),
      BedrockFoundationModelConfiguration: Schema.optionalKey(
        BedrockFoundationModelConfiguration,
      ),
    }),
  ),
}).annotate({ identifier: "VectorIngestionConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  KnowledgeBaseType: KnowledgeBaseType,
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  RenderingConfiguration: Schema.optionalKey(RenderingConfiguration),
  ServerSideEncryptionConfiguration: Schema.optionalKey(
    ServerSideEncryptionConfiguration,
  ),
  SourceConfiguration: Schema.optionalKey(SourceConfiguration),
  VectorIngestionConfiguration: Schema.optionalKey(
    VectorIngestionConfiguration,
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSKnowledgeBaseProps = typeof AWSKnowledgeBasePropsSchema.Type;

export const AWSKnowledgeBaseResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "knowledgebase",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Description"],
        ["KnowledgeBaseType"],
        ["Name"],
        ["ServerSideEncryptionConfiguration"],
        ["SourceConfiguration"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/KnowledgeBaseId"],
  });

export const AWSKnowledgeBasePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSKnowledgeBaseResourceSchema,
);

export type AWSKnowledgeBaseOutputs = typeof AWSKnowledgeBaseOutputsSchema.Type;

export const AWSKnowledgeBaseOutputsSchema = Schema.Struct({
  KnowledgeBaseId: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  KnowledgeBaseArn: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
});

export type AWSKnowledgeBaseRequest = typeof AWSKnowledgeBaseRequestSchema.Type;

export const AWSKnowledgeBaseRequestSchema = ResourceInputProperties;

/**
 * The AWSKnowledgeBaseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKnowledgeBaseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("knowledgebase"),
});

/**
 * The AWSKnowledgeBaseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSKnowledgeBaseResource<
  Props = AWSKnowledgeBaseProps,
> extends ResourceDeclaration<
  typeof AWSKnowledgeBaseResourceTypeSchema.Type,
  Props
> {
  /**
   * The KnowledgeBaseId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KnowledgeBaseId() {
    return this.readOutput(
      "KnowledgeBaseId",
      Schema.requiredKey(AWSKnowledgeBaseOutputsSchema.fields.KnowledgeBaseId),
    );
  }
  /**
   * The KnowledgeBaseArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KnowledgeBaseArn() {
    return this.readOutput(
      "KnowledgeBaseArn",
      Schema.requiredKey(AWSKnowledgeBaseOutputsSchema.fields.KnowledgeBaseArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSKnowledgeBaseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSKnowledgeBaseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSKnowledgeBaseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSKnowledgeBaseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSKnowledgeBaseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSKnowledgeBaseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSKnowledgeBaseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSKnowledgeBaseResource(fields);
}

/**
 * The AWSKnowledgeBase function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSKnowledgeBase = Effect.fn("AWSKnowledgeBase")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSKnowledgeBaseProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSKnowledgeBasePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSKnowledgeBaseResourceTypeSchema,
      {
        propsSchema: AWSKnowledgeBasePropsSchema,
        requestSchema: AWSKnowledgeBaseRequestSchema,
        outputsSchema: AWSKnowledgeBaseOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSKnowledgeBaseResource =
      createAWSKnowledgeBaseDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
