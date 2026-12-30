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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:s3:::[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/[A-Za-z0-9][^\\s]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):secretsmanager:[a-z0-9-]{1,20}:([0-9]{12}|):secret:[a-zA-Z0-9!/_+=.@-]{1,512}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^https?:\\/\\/[A-Za-z0-9][^\\s]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/.{1,128}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:(bedrock):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const DataSourceType = Schema.Literals([
  "S3",
  "CONFLUENCE",
  "SALESFORCE",
  "SHAREPOINT",
  "WEB",
  "CUSTOM",
  "REDSHIFT_METADATA",
  "MANAGED_KNOWLEDGE_BASE_CONNECTOR",
]).annotate({
  description: "The type of the data source location.",
  identifier: "DataSourceType",
});

const S3DataSourceConfiguration = Schema.Struct({
  BucketArn: Schema.String.annotate({
    description: "The ARN of the bucket that contains the data source.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  InclusionPrefixes: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "Prefix for s3 object." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(300),
      ),
    )
      .annotate({
        description:
          "A list of S3 prefixes that define the object containing the data sources.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
  BucketOwnerAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account ID for the owner of the S3 bucket.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
}).annotate({
  description:
    "The configuration information to connect to Amazon S3 as your data source.",
  identifier: "S3DataSourceConfiguration",
});

const ConfluenceSourceConfiguration = Schema.Struct({
  HostUrl: Schema.String.annotate({
    description: "The Confluence host URL or instance URL.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  HostType: Schema.Literal("SAAS").annotate({
    description:
      "The supported host type, whether online/cloud or server/on-premises.",
  }),
  AuthType: Schema.Literals(["BASIC", "OAUTH2_CLIENT_CREDENTIALS"]).annotate({
    description:
      "The supported authentication type to authenticate and connect to your Confluence instance.",
  }),
  CredentialsSecretArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name of an AWS Secrets Manager secret that stores your authentication credentials for your Confluence instance URL. For more information on the key-value pairs that must be included in your secret, depending on your authentication type, see Confluence connection configuration.",
  }).check(resourcePattern_4),
}).annotate({
  description:
    "The endpoint information to connect to your Confluence data source.",
  identifier: "ConfluenceSourceConfiguration",
});

const FilterList = Schema.Array(
  Schema.String.annotate({
    description:
      "A list of one or more inclusion/exclusion regular expression patterns to include certain object types that adhere to the pattern. If you specify an inclusion and exclusion filter/pattern and both match a document, the exclusion filter takes precedence and the document isn't crawled.",
  }).check(Schema.isMaxCodePoints(1000)),
)
  .annotate({
    description:
      "A set of regular expression filter patterns for a type of object.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(25).annotate({
      expected: "a value with a length of at most 25",
      identifier: "FilterList",
    }),
  );

const PatternObjectFilter = Schema.Struct({
  ObjectType: Schema.String.annotate({
    description:
      "The supported object type or content type of the data source.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  InclusionFilters: Schema.optionalKey(FilterList),
  ExclusionFilters: Schema.optionalKey(FilterList),
}).annotate({
  description:
    "The specific filters applied to your data source content. You can filter out or include certain content.",
  identifier: "PatternObjectFilter",
});

const PatternObjectFilterList = Schema.Array(PatternObjectFilter)
  .annotate({ description: "Contains information" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(25).annotate({
      expected: "a value with a length of at most 25",
      identifier: "PatternObjectFilterList",
    }),
  );

const PatternObjectFilterConfiguration = Schema.Struct({
  Filters: PatternObjectFilterList,
}).annotate({
  description:
    "The configuration of specific filters applied to your data source content. You can filter out or include certain content.",
  identifier: "PatternObjectFilterConfiguration",
});

const CrawlFilterConfiguration = Schema.Struct({
  Type: Schema.Literal("PATTERN").annotate({
    description: "The crawl filter type.",
  }),
  PatternObjectFilter: Schema.optionalKey(PatternObjectFilterConfiguration),
}).annotate({
  description:
    "The type of filtering that you want to apply to certain objects or content of the data source. For example, the PATTERN type is regular expression patterns you can apply to filter your content.",
  identifier: "CrawlFilterConfiguration",
});

const ConfluenceCrawlerConfiguration = Schema.Struct({
  FilterConfiguration: Schema.optionalKey(CrawlFilterConfiguration),
}).annotate({
  description:
    "The configuration of the Confluence content. For example, configuring specific types of Confluence content.",
  identifier: "ConfluenceCrawlerConfiguration",
});

const ConfluenceDataSourceConfiguration = Schema.Struct({
  SourceConfiguration: ConfluenceSourceConfiguration,
  CrawlerConfiguration: Schema.optionalKey(ConfluenceCrawlerConfiguration),
}).annotate({
  description:
    "The configuration information to connect to Confluence as your data source.",
  identifier: "ConfluenceDataSourceConfiguration",
});

const SalesforceSourceConfiguration = Schema.Struct({
  HostUrl: Schema.String.annotate({
    description: "The Salesforce host URL or instance URL.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  AuthType: Schema.Literal("OAUTH2_CLIENT_CREDENTIALS").annotate({
    description:
      "The supported authentication type to authenticate and connect to your Salesforce instance.",
  }),
  CredentialsSecretArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name of an AWS Secrets Manager secret that stores your authentication credentials for your Salesforce instance URL. For more information on the key-value pairs that must be included in your secret, depending on your authentication type, see Salesforce connection configuration.",
  }).check(resourcePattern_4),
}).annotate({
  description:
    "The endpoint information to connect to your Salesforce data source.",
  identifier: "SalesforceSourceConfiguration",
});

const SalesforceCrawlerConfiguration = Schema.Struct({
  FilterConfiguration: Schema.optionalKey(CrawlFilterConfiguration),
}).annotate({
  description:
    "The configuration of filtering the Salesforce content. For example, configuring regular expression patterns to include or exclude certain content.",
  identifier: "SalesforceCrawlerConfiguration",
});

const SalesforceDataSourceConfiguration = Schema.Struct({
  SourceConfiguration: SalesforceSourceConfiguration,
  CrawlerConfiguration: Schema.optionalKey(SalesforceCrawlerConfiguration),
}).annotate({
  description:
    "The configuration information to connect to Salesforce as your data source.",
  identifier: "SalesforceDataSourceConfiguration",
});

const SharePointSourceConfiguration = Schema.Struct({
  SiteUrls: Schema.Array(
    Schema.String.annotate({ description: "A forced-HTTPS web url." }).check(
      resourcePattern_3,
    ),
  )
    .annotate({ description: "A list of one or more SharePoint site URLs." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  HostType: Schema.Literal("ONLINE").annotate({
    description:
      "The supported host type, whether online/cloud or server/on-premises.",
  }),
  AuthType: Schema.Literals([
    "OAUTH2_CLIENT_CREDENTIALS",
    "OAUTH2_SHAREPOINT_APP_ONLY_CLIENT_CREDENTIALS",
  ]).annotate({
    description:
      "The supported authentication type to authenticate and connect to your SharePoint site/sites.",
  }),
  CredentialsSecretArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name of an AWS Secrets Manager secret that stores your authentication credentials for your SharePoint site/sites. For more information on the key-value pairs that must be included in your secret, depending on your authentication type, see SharePoint connection configuration.",
  }).check(resourcePattern_4),
  TenantId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of your Microsoft 365 tenant.",
    }).check(resourcePattern_5),
  ),
  Domain: Schema.String.annotate({
    description: "The domain of your SharePoint instance or site URL/URLs.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
}).annotate({
  description:
    "The endpoint information to connect to your SharePoint data source.",
  identifier: "SharePointSourceConfiguration",
});

const SharePointCrawlerConfiguration = Schema.Struct({
  FilterConfiguration: Schema.optionalKey(CrawlFilterConfiguration),
}).annotate({
  description:
    "The configuration of the SharePoint content. For example, configuring specific types of SharePoint content.",
  identifier: "SharePointCrawlerConfiguration",
});

const SharePointDataSourceConfiguration = Schema.Struct({
  SourceConfiguration: SharePointSourceConfiguration,
  CrawlerConfiguration: Schema.optionalKey(SharePointCrawlerConfiguration),
}).annotate({
  description:
    "The configuration information to connect to SharePoint as your data source.",
  identifier: "SharePointDataSourceConfiguration",
});

const SeedUrl = Schema.Struct({
  Url: Schema.String.annotate({ description: "A web url." }).check(
    resourcePattern_6,
  ),
}).annotate({ description: "A seed url object.", identifier: "SeedUrl" });

const SeedUrls = Schema.Array(SeedUrl)
  .annotate({ description: "A list of web urls." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "SeedUrls",
    }),
  );

const UrlConfiguration = Schema.Struct({ SeedUrls: SeedUrls }).annotate({
  description: "A url configuration.",
  identifier: "UrlConfiguration",
});

const WebSourceConfiguration = Schema.Struct({
  UrlConfiguration: UrlConfiguration,
}).annotate({
  description: "A web source configuration.",
  identifier: "WebSourceConfiguration",
});

const WebCrawlerLimits = Schema.Struct({
  RateLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Rate of web URLs retrieved per minute.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  MaxPages: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum number of pages the crawler can crawl.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({
  description: "Limit settings for the web crawler.",
  identifier: "WebCrawlerLimits",
});

const WebScopeType = Schema.Literals(["HOST_ONLY", "SUBDOMAINS"]).annotate({
  description: "The scope that a web crawl job will be restricted to.",
  identifier: "WebScopeType",
});

const WebCrawlerConfiguration = Schema.Struct({
  CrawlerLimits: Schema.optionalKey(WebCrawlerLimits),
  InclusionFilters: Schema.optionalKey(FilterList),
  ExclusionFilters: Schema.optionalKey(FilterList),
  Scope: Schema.optionalKey(WebScopeType),
  UserAgent: Schema.optionalKey(
    Schema.String.annotate({
      description: "The suffix that will be included in the user agent header.",
    }).check(Schema.isMinCodePoints(15), Schema.isMaxCodePoints(40)),
  ),
  UserAgentHeader: Schema.optionalKey(
    Schema.String.annotate({
      description: "The full user agent header, including UUID and suffix.",
    }).check(Schema.isMinCodePoints(61), Schema.isMaxCodePoints(86)),
  ),
}).annotate({
  description: "Configuration for the web crawler.",
  identifier: "WebCrawlerConfiguration",
});

const WebDataSourceConfiguration = Schema.Struct({
  SourceConfiguration: WebSourceConfiguration,
  CrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
}).annotate({
  description: "Configures a web data source location.",
  identifier: "WebDataSourceConfiguration",
});

const EnabledOrDisabledState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description: "Indicates whether a feature is enabled or disabled.",
  identifier: "EnabledOrDisabledState",
});

const DeletionProtectionConfiguration = Schema.Struct({
  DeletionProtectionStatus: EnabledOrDisabledState,
  DeletionProtectionThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Threshold for deletion protection.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({
  description: "Configuration for deletion protection.",
  identifier: "DeletionProtectionConfiguration",
});

const ImageExtractionConfiguration = Schema.Struct({
  ImageExtractionStatus: EnabledOrDisabledState,
}).annotate({
  description: "Configuration for image extraction.",
  identifier: "ImageExtractionConfiguration",
});

const AudioExtractionConfiguration = Schema.Struct({
  AudioExtractionStatus: EnabledOrDisabledState,
}).annotate({
  description: "Configuration for audio extraction.",
  identifier: "AudioExtractionConfiguration",
});

const VideoExtractionConfiguration = Schema.Struct({
  VideoExtractionStatus: EnabledOrDisabledState,
}).annotate({
  description: "Configuration for video extraction.",
  identifier: "VideoExtractionConfiguration",
});

const MediaExtractionConfiguration = Schema.Struct({
  ImageExtractionConfiguration: Schema.optionalKey(
    ImageExtractionConfiguration,
  ),
  AudioExtractionConfiguration: Schema.optionalKey(
    AudioExtractionConfiguration,
  ),
  VideoExtractionConfiguration: Schema.optionalKey(
    VideoExtractionConfiguration,
  ),
}).annotate({
  description: "Configuration for media extraction settings.",
  identifier: "MediaExtractionConfiguration",
});

const ManagedKnowledgeBaseConnectorConfiguration = Schema.Struct({
  DeletionProtectionConfiguration: Schema.optionalKey(
    DeletionProtectionConfiguration,
  ),
  MediaExtractionConfiguration: Schema.optionalKey(
    MediaExtractionConfiguration,
  ),
  ConnectorParameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Connector-specific parameters.",
    }),
  ),
}).annotate({
  description:
    "Configuration for managed knowledge base connector data sources.",
  identifier: "ManagedKnowledgeBaseConnectorConfiguration",
});

const DataSourceConfiguration = Schema.Struct({
  Type: DataSourceType,
  S3Configuration: Schema.optionalKey(S3DataSourceConfiguration),
  ConfluenceConfiguration: Schema.optionalKey(
    ConfluenceDataSourceConfiguration,
  ),
  SalesforceConfiguration: Schema.optionalKey(
    SalesforceDataSourceConfiguration,
  ),
  SharePointConfiguration: Schema.optionalKey(
    SharePointDataSourceConfiguration,
  ),
  WebConfiguration: Schema.optionalKey(WebDataSourceConfiguration),
  ManagedKnowledgeBaseConnectorConfiguration: Schema.optionalKey(
    ManagedKnowledgeBaseConnectorConfiguration,
  ),
}).annotate({
  description: "Specifies a raw data source location to ingest.",
  identifier: "DataSourceConfiguration",
});

const ServerSideEncryptionConfiguration = Schema.Struct({
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the AWS KMS key used to encrypt the resource.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
}).annotate({
  description:
    "Contains details about the server-side encryption for the data source.",
  identifier: "ServerSideEncryptionConfiguration",
});

const ChunkingStrategy = Schema.Literals([
  "FIXED_SIZE",
  "NONE",
  "HIERARCHICAL",
  "SEMANTIC",
]).annotate({
  description:
    "Knowledge base can split your source data into chunks. A chunk refers to an excerpt from a data source that is returned when the knowledge base that it belongs to is queried. You have the following options for chunking your data. If you opt for NONE, then you may want to pre-process your files by splitting them up such that each file corresponds to a chunk.",
  identifier: "ChunkingStrategy",
});

const FixedSizeChunkingConfiguration = Schema.Struct({
  MaxTokens: Schema.Number.annotate({
    description: "The maximum number of tokens to include in a chunk.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  OverlapPercentage: Schema.Number.annotate({
    description:
      "The percentage of overlap between adjacent chunks of a data source.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(99),
  ),
}).annotate({
  description:
    "Configurations for when you choose fixed-size chunking. If you set the chunkingStrategy as NONE, exclude this field.",
  identifier: "FixedSizeChunkingConfiguration",
});

const HierarchicalChunkingLevelConfiguration = Schema.Struct({
  MaxTokens: Schema.Number.annotate({
    description:
      "The maximum number of tokens that a chunk can contain in this layer.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(8192),
  ),
}).annotate({
  description:
    "Token settings for a layer in a hierarchical chunking configuration.",
  identifier: "HierarchicalChunkingLevelConfiguration",
});

const HierarchicalChunkingConfiguration = Schema.Struct({
  LevelConfigurations: Schema.Array(HierarchicalChunkingLevelConfiguration)
    .annotate({ description: "Token settings for each layer." })
    .check(Schema.isMinLength(2), Schema.isMaxLength(2)),
  OverlapTokens: Schema.Number.annotate({
    description:
      "The number of tokens to repeat across chunks in the same layer.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
}).annotate({
  description:
    "Configurations for when you choose hierarchical chunking. If you set the chunkingStrategy as NONE, exclude this field.",
  identifier: "HierarchicalChunkingConfiguration",
});

const SemanticChunkingConfiguration = Schema.Struct({
  BreakpointPercentileThreshold: Schema.Number.annotate({
    description: "The dissimilarity threshold for splitting chunks.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(50),
    Schema.isLessThanOrEqualTo(99),
  ),
  BufferSize: Schema.Number.annotate({ description: "The buffer size." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  MaxTokens: Schema.Number.annotate({
    description: "The maximum number of tokens that a chunk can contain.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
}).annotate({
  description:
    "Configurations for when you choose semantic chunking. If you set the chunkingStrategy as NONE, exclude this field.",
  identifier: "SemanticChunkingConfiguration",
});

const ChunkingConfiguration = Schema.Struct({
  ChunkingStrategy: ChunkingStrategy,
  FixedSizeChunkingConfiguration: Schema.optionalKey(
    FixedSizeChunkingConfiguration,
  ),
  HierarchicalChunkingConfiguration: Schema.optionalKey(
    HierarchicalChunkingConfiguration,
  ),
  SemanticChunkingConfiguration: Schema.optionalKey(
    SemanticChunkingConfiguration,
  ),
}).annotate({
  description:
    "Details about how to chunk the documents in the data source. A chunk refers to an excerpt from a data source that is returned when the knowledge base that it belongs to is queried.",
  identifier: "ChunkingConfiguration",
});

const S3Location = Schema.Struct({
  URI: Schema.String.annotate({ description: "The location's URI" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_8,
  ),
}).annotate({
  description: "An Amazon S3 location.",
  identifier: "S3Location",
});

const IntermediateStorage = Schema.Struct({ S3Location: S3Location }).annotate({
  description:
    "A location for storing content from data sources temporarily as it is processed by custom components in the ingestion pipeline.",
  identifier: "IntermediateStorage",
});

const TransformationLambdaConfiguration = Schema.Struct({
  LambdaArn: Schema.String.annotate({
    description: "The function's ARN identifier.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
}).annotate({
  description: "A Lambda function that processes documents.",
  identifier: "TransformationLambdaConfiguration",
});

const TransformationFunction = Schema.Struct({
  TransformationLambdaConfiguration: TransformationLambdaConfiguration,
}).annotate({
  description: "A Lambda function that processes documents.",
  identifier: "TransformationFunction",
});

const Transformation = Schema.Struct({
  StepToApply: Schema.Literal("POST_CHUNKING").annotate({
    description: "When the service applies the transformation.",
  }),
  TransformationFunction: TransformationFunction,
}).annotate({
  description: "A Lambda function that processes documents.",
  identifier: "Transformation",
});

const CustomTransformationConfiguration = Schema.Struct({
  IntermediateStorage: IntermediateStorage,
  Transformations: Schema.Array(Transformation)
    .annotate({
      description: "A list of Lambda functions that process documents.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description:
    "Settings for customizing steps in the data source content ingestion pipeline.",
  identifier: "CustomTransformationConfiguration",
});

const ParsingStrategy = Schema.Literals([
  "BEDROCK_FOUNDATION_MODEL",
  "BEDROCK_DATA_AUTOMATION",
  "SMART_PARSING",
]).annotate({
  description: "The parsing strategy for the data source.",
  identifier: "ParsingStrategy",
});

const ModelArn = Schema.String.annotate({
  description: "The model's ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_10.annotate({
    expected:
      "a string matching the RegExp ^(arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:(bedrock):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
    identifier: "ModelArn",
  }),
);

const ParsingPrompt = Schema.Struct({
  ParsingPromptText: Schema.String.annotate({
    description: "Instructions for interpreting the contents of a document.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(10000)),
}).annotate({
  description: "Instructions for interpreting the contents of a document.",
  identifier: "ParsingPrompt",
});

const ParsingModality = Schema.Literal("MULTIMODAL").annotate({
  description: "Determine how will parsed content be stored.",
  identifier: "ParsingModality",
});

const BedrockFoundationModelConfiguration = Schema.Struct({
  ModelArn: ModelArn,
  ParsingPrompt: Schema.optionalKey(ParsingPrompt),
  ParsingModality: Schema.optionalKey(ParsingModality),
}).annotate({
  description:
    "Settings for a foundation model used to parse documents for a data source.",
  identifier: "BedrockFoundationModelConfiguration",
});

const BedrockDataAutomationConfiguration = Schema.Struct({
  ParsingModality: Schema.optionalKey(ParsingModality),
}).annotate({
  description:
    "Settings for a Bedrock Data Automation used to parse documents for a data source.",
  identifier: "BedrockDataAutomationConfiguration",
});

const ParsingConfiguration = Schema.Struct({
  ParsingStrategy: ParsingStrategy,
  BedrockFoundationModelConfiguration: Schema.optionalKey(
    BedrockFoundationModelConfiguration,
  ),
  BedrockDataAutomationConfiguration: Schema.optionalKey(
    BedrockDataAutomationConfiguration,
  ),
}).annotate({
  description: "Settings for parsing document contents",
  identifier: "ParsingConfiguration",
});

const ContextEnrichmentType = Schema.Literal(
  "BEDROCK_FOUNDATION_MODEL",
).annotate({
  description: "Enrichment type to be used for the vector database.",
  identifier: "ContextEnrichmentType",
});

const EnrichmentStrategyMethod = Schema.Literal(
  "CHUNK_ENTITY_EXTRACTION",
).annotate({
  description: "Enrichment Strategy method.",
  identifier: "EnrichmentStrategyMethod",
});

const EnrichmentStrategyConfiguration = Schema.Struct({
  Method: EnrichmentStrategyMethod,
}).annotate({
  description:
    "Strategy to be used when using Bedrock Foundation Model for Context Enrichment.",
  identifier: "EnrichmentStrategyConfiguration",
});

const BedrockFoundationModelContextEnrichmentConfiguration = Schema.Struct({
  EnrichmentStrategyConfiguration: EnrichmentStrategyConfiguration,
  ModelArn: ModelArn,
}).annotate({
  description:
    "Bedrock Foundation Model configuration to be used for Context Enrichment.",
  identifier: "BedrockFoundationModelContextEnrichmentConfiguration",
});

const ContextEnrichmentConfiguration = Schema.Struct({
  Type: ContextEnrichmentType,
  BedrockFoundationModelConfiguration: Schema.optionalKey(
    BedrockFoundationModelContextEnrichmentConfiguration,
  ),
}).annotate({
  description:
    "Additional Enrichment Configuration for example when using GraphRag.",
  identifier: "ContextEnrichmentConfiguration",
});

const VectorIngestionConfiguration = Schema.Struct({
  ChunkingConfiguration: Schema.optionalKey(ChunkingConfiguration),
  CustomTransformationConfiguration: Schema.optionalKey(
    CustomTransformationConfiguration,
  ),
  ParsingConfiguration: Schema.optionalKey(ParsingConfiguration),
  ContextEnrichmentConfiguration: Schema.optionalKey(
    ContextEnrichmentConfiguration,
  ),
}).annotate({
  description:
    "Details about how to chunk the documents in the data source. A chunk refers to an excerpt from a data source that is returned when the knowledge base that it belongs to is queried.",
  identifier: "VectorIngestionConfiguration",
});

const DataDeletionPolicy = Schema.Literals(["RETAIN", "DELETE"]).annotate({
  description: "The deletion policy for the data source.",
  identifier: "DataDeletionPolicy",
});

const DataSourceStatus = Schema.Literals([
  "AVAILABLE",
  "DELETING",
  "DELETE_UNSUCCESSFUL",
  "CREATING",
  "UPDATING",
  "FAILED",
]).annotate({
  description: "The status of a data source.",
  identifier: "DataSourceStatus",
});

const ManagedKnowledgeBaseConnectorConfiguration_1 = Schema.Struct({
  DeletionProtectionConfiguration: Schema.optionalKey(
    DeletionProtectionConfiguration,
  ),
  MediaExtractionConfiguration: Schema.optionalKey(
    MediaExtractionConfiguration,
  ),
  ConnectorParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "Connector-specific parameters." }),
  ),
}).annotate({
  description:
    "Configuration for managed knowledge base connector data sources.",
  identifier: "ManagedKnowledgeBaseConnectorConfiguration_1",
});

const DataSourceConfiguration_1 = Schema.Struct({
  Type: DataSourceType,
  S3Configuration: Schema.optionalKey(S3DataSourceConfiguration),
  ConfluenceConfiguration: Schema.optionalKey(
    ConfluenceDataSourceConfiguration,
  ),
  SalesforceConfiguration: Schema.optionalKey(
    SalesforceDataSourceConfiguration,
  ),
  SharePointConfiguration: Schema.optionalKey(
    SharePointDataSourceConfiguration,
  ),
  WebConfiguration: Schema.optionalKey(WebDataSourceConfiguration),
  ManagedKnowledgeBaseConnectorConfiguration: Schema.optionalKey(
    ManagedKnowledgeBaseConnectorConfiguration_1,
  ),
}).annotate({
  description: "Specifies a raw data source location to ingest.",
  identifier: "DataSourceConfiguration_1",
});

export type AWSDataSourceProps = typeof AWSDataSourcePropsSchema.Type;

export const AWSDataSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "datasource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["KnowledgeBaseId"],
      ["VectorIngestionConfiguration", "ChunkingConfiguration"],
      ["VectorIngestionConfiguration", "ParsingConfiguration"],
      ["DataSourceConfiguration", "Type"],
    ],
  },
  primaryIdentifier: [
    "/properties/KnowledgeBaseId",
    "/properties/DataSourceId",
  ],
});

export const AWSDataSourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DataSourceConfiguration: DataSourceConfiguration,
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the Resource.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    KnowledgeBaseId: Schema.String.annotate({
      description:
        "The unique identifier of the knowledge base to which to add the data source.",
    }).check(resourcePattern_11),
    Name: Schema.String.annotate({
      description: "The name of the data source.",
    }).check(resourcePattern_12),
    ServerSideEncryptionConfiguration: Schema.optionalKey(
      ServerSideEncryptionConfiguration,
    ),
    VectorIngestionConfiguration: Schema.optionalKey(
      VectorIngestionConfiguration,
    ),
    DataDeletionPolicy: Schema.optionalKey(DataDeletionPolicy),
  }),
  AWSDataSourceResourceSchema,
);

export type AWSDataSourceOutputs = typeof AWSDataSourceOutputsSchema.Type;

export const AWSDataSourceOutputsSchema = Schema.Struct({
  DataSourceId: Schema.optionalKey(
    Schema.String.annotate({ description: "Identifier for a resource." }).check(
      resourcePattern_11,
    ),
  ),
  DataSourceStatus: Schema.optionalKey(DataSourceStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the data source was created.",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the knowledge base was last updated.",
    }),
  ),
  FailureReasons: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Failure Reason for Error.",
      }).check(Schema.isMaxCodePoints(2048)),
    )
      .annotate({
        description:
          "The details of the failure reasons related to the data source.",
      })
      .check(Schema.isMaxLength(2048)),
  ),
  KnowledgeBaseId: Schema.String.annotate({
    description:
      "The unique identifier of the knowledge base to which to add the data source.",
  }).check(resourcePattern_11),
});

export type AWSDataSourceRequest = typeof AWSDataSourceRequestSchema.Type;

export const AWSDataSourceRequestSchema = Schema.Struct({
  DataSourceConfiguration: DataSourceConfiguration_1,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Resource.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  KnowledgeBaseId: Schema.String.annotate({
    description:
      "The unique identifier of the knowledge base to which to add the data source.",
  }).check(resourcePattern_11),
  Name: Schema.String.annotate({
    description: "The name of the data source.",
  }).check(resourcePattern_12),
  ServerSideEncryptionConfiguration: Schema.optionalKey(
    ServerSideEncryptionConfiguration,
  ),
  VectorIngestionConfiguration: Schema.optionalKey(
    VectorIngestionConfiguration,
  ),
  DataDeletionPolicy: Schema.optionalKey(DataDeletionPolicy),
});

/**
 * The AWSDataSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("datasource"),
});

/**
 * The AWSDataSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataSourceResource<
  Props = AWSDataSourceProps,
> extends ResourceDeclaration<
  typeof AWSDataSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The DataSourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSourceId() {
    return this.readOutput(
      "DataSourceId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.DataSourceId),
    );
  }
  /**
   * The DataSourceStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSourceStatus() {
    return this.readOutput(
      "DataSourceStatus",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.DataSourceStatus),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The FailureReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReasons() {
    return this.readOutput(
      "FailureReasons",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.FailureReasons),
    );
  }
  /**
   * The KnowledgeBaseId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KnowledgeBaseId() {
    return this.readOutput(
      "KnowledgeBaseId",
      AWSDataSourceOutputsSchema.fields.KnowledgeBaseId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataSourceResource(fields);
}

/**
 * The AWSDataSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataSource = Effect.fn("AWSDataSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataSourceResourceTypeSchema,
    {
      propsSchema: AWSDataSourcePropsSchema,
      requestSchema: AWSDataSourceRequestSchema,
      outputsSchema: AWSDataSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataSourceResource = createAWSDataSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
