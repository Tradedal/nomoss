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
  new globalThis.RegExp("^s3:\\/\\/.{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]+)?:[a-z0-9-]+:[a-z0-9-]{1,20}:[0-9]{0,12}:[a-zA-Z0-9-:/._+]+)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kendra:[a-z0-9-]{1,20}:([0-9]{12}|):index\\/([a-zA-Z0-9][a-zA-Z0-9-]{35}|[a-zA-Z0-9][a-zA-Z0-9-]{35}-[a-zA-Z0-9][a-zA-Z0-9-]{35})$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^.*\\.*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws(-[a-z]+)*):redshift-serverless:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:workgroup\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):secretsmanager:[a-z0-9-]{1,20}:([0-9]{12}|):secret:[a-zA-Z0-9!/_+=.@-]{1,512}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^.*\\..*\\..*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov|-iso):aoss:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:collection\\/[a-z0-9-]{3,32}$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):rds:[a-zA-Z0-9-]*:[0-9]{12}:cluster:[a-zA-Z0-9-]{1,63}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]+$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+\\.mongodb\\.net$",
    "u",
  ),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:arn:aws(?:-us-gov|-cn|-iso|-iso-[a-z])*:.+:.*:\\d+:.+\\/.+$|[a-zA-Z0-9*]+[a-zA-Z0-9._-]*)$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):neptune-graph:[a-zA-Z0-9-]*:[0-9]{12}:graph\\/g-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:es:([a-z]{2,}-){2,}\\d:\\d{12}:domain\\/[a-z][a-z0-9-]{3,28}$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/.*$", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("^(?![\\-_+.])[a-z0-9][a-z0-9\\-_\\.]*$", "u"),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_22 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$", "u"),
);

const resourcePattern_23 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_24 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]+$",
    "u",
  ),
);

const KnowledgeBaseType = Schema.Literals([
  "VECTOR",
  "KENDRA",
  "SQL",
  "MANAGED",
]).annotate({
  description: "The type of a knowledge base.",
  identifier: "KnowledgeBaseType",
});

const FixedLengthDuration = Schema.Number.annotate({
  description: "Duration in seconds to segment the multi modal media",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(30).annotate({
    expected: "a value less than or equal to 30",
    identifier: "FixedLengthDuration",
  }),
);

const AudioSegmentationConfiguration = Schema.Struct({
  FixedLengthDuration: FixedLengthDuration,
}).annotate({
  description:
    "Configure the audio segmentation configuration for multi modal ingestion.",
  identifier: "AudioSegmentationConfiguration",
});

const AudioConfiguration = Schema.Struct({
  SegmentationConfiguration: AudioSegmentationConfiguration,
}).annotate({
  description: "Configure the audio configuration for multi modal ingestion.",
  identifier: "AudioConfiguration",
});

const AudioConfigurations = Schema.Array(AudioConfiguration)
  .annotate({
    description: "List of audio configurations for multi modal ingestion.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "AudioConfigurations",
    }),
  );

const VideoSegmentationConfiguration = Schema.Struct({
  FixedLengthDuration: FixedLengthDuration,
}).annotate({
  description:
    "Configure the video segmentation configuration for multi modal ingestion.",
  identifier: "VideoSegmentationConfiguration",
});

const VideoConfiguration = Schema.Struct({
  SegmentationConfiguration: VideoSegmentationConfiguration,
}).annotate({
  description: "Configure the video configuration for multi modal ingestion.",
  identifier: "VideoConfiguration",
});

const VideoConfigurations = Schema.Array(VideoConfiguration)
  .annotate({
    description: "List of video configurations for multi modal ingestion.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "VideoConfigurations",
    }),
  );

const BedrockEmbeddingModelConfiguration = Schema.Struct({
  Dimensions: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The dimensions details for the vector configuration used on the Bedrock embeddings model.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4096),
    ),
  ),
  EmbeddingDataType: Schema.optionalKey(
    Schema.Literals(["FLOAT32", "BINARY"]).annotate({
      description:
        "The data type for the vectors when using a model to convert text into vector embeddings.",
    }),
  ),
  Audio: Schema.optionalKey(AudioConfigurations),
  Video: Schema.optionalKey(VideoConfigurations),
}).annotate({
  description:
    "The vector configuration details for the Bedrock embeddings model.",
  identifier: "BedrockEmbeddingModelConfiguration",
});

const EmbeddingModelConfiguration = Schema.Struct({
  BedrockEmbeddingModelConfiguration: Schema.optionalKey(
    BedrockEmbeddingModelConfiguration,
  ),
}).annotate({
  description:
    "The embeddings model configuration details for the vector model used in Knowledge Base.",
  identifier: "EmbeddingModelConfiguration",
});

const SupplementalDataStorageLocationType = Schema.Literal("S3").annotate({
  description: "Supplemental data storage location type.",
  identifier: "SupplementalDataStorageLocationType",
});

const S3Location = Schema.Struct({
  URI: Schema.String.annotate({ description: "The location's URI" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({
  description: "An Amazon S3 location.",
  identifier: "S3Location",
});

const SupplementalDataStorageLocation = Schema.Struct({
  SupplementalDataStorageLocationType: SupplementalDataStorageLocationType,
  S3Location: Schema.optionalKey(S3Location),
}).annotate({
  description: "Supplemental data storage location.",
  identifier: "SupplementalDataStorageLocation",
});

const SupplementalDataStorageLocations = Schema.Array(
  SupplementalDataStorageLocation,
)
  .annotate({ description: "List of supplemental data storage locations." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "SupplementalDataStorageLocations",
    }),
  );

const SupplementalDataStorageConfiguration = Schema.Struct({
  SupplementalDataStorageLocations: SupplementalDataStorageLocations,
}).annotate({
  description: "Configurations for supplemental data storage.",
  identifier: "SupplementalDataStorageConfiguration",
});

const VectorKnowledgeBaseConfiguration = Schema.Struct({
  EmbeddingModelArn: Schema.String.annotate({
    description:
      "The ARN of the model used to create vector embeddings for the knowledge base.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  EmbeddingModelConfiguration: Schema.optionalKey(EmbeddingModelConfiguration),
  SupplementalDataStorageConfiguration: Schema.optionalKey(
    SupplementalDataStorageConfiguration,
  ),
}).annotate({
  description:
    "Contains details about the model used to create vector embeddings for the knowledge base.",
  identifier: "VectorKnowledgeBaseConfiguration",
});

const KendraIndexArn = Schema.String.annotate({
  description: "Arn of a Kendra index",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(|-cn|-us-gov):kendra:[a-z0-9-]{1,20}:([0-9]{12}|):index\\/([a-zA-Z0-9][a-zA-Z0-9-]{35}|[a-zA-Z0-9][a-zA-Z0-9-]{35}-[a-zA-Z0-9][a-zA-Z0-9-]{35})$",
    identifier: "KendraIndexArn",
  }),
);

const KendraKnowledgeBaseConfiguration = Schema.Struct({
  KendraIndexArn: KendraIndexArn,
}).annotate({
  description: "Configurations for a Kendra knowledge base",
  identifier: "KendraKnowledgeBaseConfiguration",
});

const QueryEngineType = Schema.Literal("REDSHIFT").annotate({
  description: "SQL query engine type",
  identifier: "QueryEngineType",
});

const RedshiftQueryEngineStorageType = Schema.Literals([
  "REDSHIFT",
  "AWS_DATA_CATALOG",
]).annotate({
  description: "Redshift query engine storage type",
  identifier: "RedshiftQueryEngineStorageType",
});

const AwsDataCatalogTableName = Schema.String.annotate({
  description: "AWS Data Catalog table name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(200),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^.*\\.*$",
    identifier: "AwsDataCatalogTableName",
  }),
);

const AwsDataCatalogTableNames = Schema.Array(AwsDataCatalogTableName)
  .annotate({
    description:
      "List of table names in AWS Data Catalog. Must follow two part notation",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000).annotate({
      expected: "a value with a length of at most 1000",
      identifier: "AwsDataCatalogTableNames",
    }),
  );

const RedshiftQueryEngineAwsDataCatalogStorageConfiguration = Schema.Struct({
  TableNames: AwsDataCatalogTableNames,
}).annotate({
  description:
    "Configurations for Redshift query engine AWS Data Catalog backed storage",
  identifier: "RedshiftQueryEngineAwsDataCatalogStorageConfiguration",
});

const RedshiftDatabase = Schema.String.annotate({
  description: "Redshift database name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(200).annotate({
    expected: "a string with at most 200 code points",
    identifier: "RedshiftDatabase",
  }),
);

const RedshiftQueryEngineRedshiftStorageConfiguration = Schema.Struct({
  DatabaseName: RedshiftDatabase,
}).annotate({
  description:
    "Configurations for Redshift query engine Redshift backed storage",
  identifier: "RedshiftQueryEngineRedshiftStorageConfiguration",
});

const RedshiftQueryEngineStorageConfiguration = Schema.Struct({
  Type: RedshiftQueryEngineStorageType,
  AwsDataCatalogConfiguration: Schema.optionalKey(
    RedshiftQueryEngineAwsDataCatalogStorageConfiguration,
  ),
  RedshiftConfiguration: Schema.optionalKey(
    RedshiftQueryEngineRedshiftStorageConfiguration,
  ),
}).annotate({
  description:
    "Configurations for available Redshift query engine storage types",
  identifier: "RedshiftQueryEngineStorageConfiguration",
});

const RedshiftQueryEngineStorageConfigurations = Schema.Array(
  RedshiftQueryEngineStorageConfiguration,
)
  .annotate({
    description:
      "List of configurations for available Redshift query engine storage types",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "RedshiftQueryEngineStorageConfigurations",
    }),
  );

const RedshiftQueryEngineType = Schema.Literals([
  "SERVERLESS",
  "PROVISIONED",
]).annotate({
  description: "Redshift query engine type",
  identifier: "RedshiftQueryEngineType",
});

const WorkgroupArn = Schema.String.annotate({
  description: "Workgroup arn",
}).check(
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^(arn:(aws(-[a-z]+)*):redshift-serverless:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:workgroup\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
    identifier: "WorkgroupArn",
  }),
);

const RedshiftServerlessAuthType = Schema.Literals([
  "IAM",
  "USERNAME_PASSWORD",
]).annotate({
  description: "Serverless Redshift auth type",
  identifier: "RedshiftServerlessAuthType",
});

const SecretArn = Schema.String.annotate({
  description: "Arn of a SecretsManager Secret",
}).check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(|-cn|-us-gov):secretsmanager:[a-z0-9-]{1,20}:([0-9]{12}|):secret:[a-zA-Z0-9!/_+=.@-]{1,512}$",
    identifier: "SecretArn",
  }),
);

const RedshiftServerlessAuthConfiguration = Schema.Struct({
  Type: RedshiftServerlessAuthType,
  UsernamePasswordSecretArn: Schema.optionalKey(SecretArn),
}).annotate({
  description: "Configurations for Redshift query engine serverless auth setup",
  identifier: "RedshiftServerlessAuthConfiguration",
});

const RedshiftServerlessConfiguration = Schema.Struct({
  WorkgroupArn: WorkgroupArn,
  AuthConfiguration: RedshiftServerlessAuthConfiguration,
}).annotate({
  description: "Configurations for serverless Redshift query engine",
  identifier: "RedshiftServerlessConfiguration",
});

const RedshiftClusterIdentifier = Schema.String.annotate({
  description: "Redshift cluster identifier",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "RedshiftClusterIdentifier",
  }),
);

const RedshiftProvisionedAuthType = Schema.Literals([
  "IAM",
  "USERNAME_PASSWORD",
  "USERNAME",
]).annotate({
  description: "Provisioned Redshift auth type",
  identifier: "RedshiftProvisionedAuthType",
});

const RedshiftProvisionedAuthConfiguration = Schema.Struct({
  Type: RedshiftProvisionedAuthType,
  DatabaseUser: Schema.optionalKey(
    Schema.String.annotate({ description: "Redshift database user" }),
  ),
  UsernamePasswordSecretArn: Schema.optionalKey(SecretArn),
}).annotate({
  description:
    "Configurations for Redshift query engine provisioned auth setup",
  identifier: "RedshiftProvisionedAuthConfiguration",
});

const RedshiftProvisionedConfiguration = Schema.Struct({
  ClusterIdentifier: RedshiftClusterIdentifier,
  AuthConfiguration: RedshiftProvisionedAuthConfiguration,
}).annotate({
  description: "Configurations for provisioned Redshift query engine",
  identifier: "RedshiftProvisionedConfiguration",
});

const RedshiftQueryEngineConfiguration = Schema.Struct({
  Type: RedshiftQueryEngineType,
  ServerlessConfiguration: Schema.optionalKey(RedshiftServerlessConfiguration),
  ProvisionedConfiguration: Schema.optionalKey(
    RedshiftProvisionedConfiguration,
  ),
}).annotate({
  description: "Configurations for Redshift query engine",
  identifier: "RedshiftQueryEngineConfiguration",
});

const QueryExecutionTimeoutSeconds = Schema.Number.annotate({
  description: "Max query execution timeout",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(200).annotate({
    expected: "a value less than or equal to 200",
    identifier: "QueryExecutionTimeoutSeconds",
  }),
);

const QueryGenerationTableName = Schema.String.annotate({
  description: "Query generation table name. Must follow three-part notation",
}).check(
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^.*\\..*\\..*$",
    identifier: "QueryGenerationTableName",
  }),
);

const DescriptionString = Schema.String.annotate({
  description: "Description for the attached entity",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(200).annotate({
    expected: "a string with at most 200 code points",
    identifier: "DescriptionString",
  }),
);

const InclusionType = Schema.Literals(["INCLUDE", "EXCLUDE"]).annotate({
  description: "Include or Exclude status for an entity",
  identifier: "InclusionType",
});

const QueryGenerationColumnName = Schema.String.annotate({
  description: "Query generation column name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(127).annotate({
    expected: "a string with at most 127 code points",
    identifier: "QueryGenerationColumnName",
  }),
);

const QueryGenerationColumn = Schema.Struct({
  Name: Schema.optionalKey(QueryGenerationColumnName),
  Description: Schema.optionalKey(DescriptionString),
  Inclusion: Schema.optionalKey(InclusionType),
}).annotate({
  description: "Redshift query generation column",
  identifier: "QueryGenerationColumn",
});

const QueryGenerationColumns = Schema.Array(QueryGenerationColumn).annotate({
  description: "List of Redshift query generation columns",
  identifier: "QueryGenerationColumns",
});

const QueryGenerationTable = Schema.Struct({
  Name: QueryGenerationTableName,
  Description: Schema.optionalKey(DescriptionString),
  Inclusion: Schema.optionalKey(InclusionType),
  Columns: Schema.optionalKey(QueryGenerationColumns),
}).annotate({
  description: "Tables used for Redshift query generation context",
  identifier: "QueryGenerationTable",
});

const QueryGenerationTables = Schema.Array(QueryGenerationTable)
  .annotate({
    description: "List of tables used for Redshift query generation context",
  })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "QueryGenerationTables",
    }),
  );

const NaturalLanguageString = Schema.String.annotate({
  description: "Question for the curated query",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "NaturalLanguageString",
  }),
);

const SqlString = Schema.String.annotate({
  description: "Answer for the curated query",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "SqlString",
  }),
);

const CuratedQuery = Schema.Struct({
  NaturalLanguage: NaturalLanguageString,
  Sql: SqlString,
}).annotate({
  description: "Curated query or question and answer pair",
  identifier: "CuratedQuery",
});

const CuratedQueries = Schema.Array(CuratedQuery)
  .annotate({ description: "List of example queries and results" })
  .check(
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "CuratedQueries",
    }),
  );

const QueryGenerationContext = Schema.Struct({
  Tables: Schema.optionalKey(QueryGenerationTables),
  CuratedQueries: Schema.optionalKey(CuratedQueries),
}).annotate({
  description: "Context used to improve query generation",
  identifier: "QueryGenerationContext",
});

const QueryGenerationConfiguration = Schema.Struct({
  ExecutionTimeoutSeconds: Schema.optionalKey(QueryExecutionTimeoutSeconds),
  GenerationContext: Schema.optionalKey(QueryGenerationContext),
}).annotate({
  description: "Configurations for generating Redshift engine queries",
  identifier: "QueryGenerationConfiguration",
});

const RedshiftConfiguration = Schema.Struct({
  StorageConfigurations: RedshiftQueryEngineStorageConfigurations,
  QueryEngineConfiguration: RedshiftQueryEngineConfiguration,
  QueryGenerationConfiguration: Schema.optionalKey(
    QueryGenerationConfiguration,
  ),
}).annotate({
  description: "Configurations for a Redshift knowledge base",
  identifier: "RedshiftConfiguration",
});

const SqlKnowledgeBaseConfiguration = Schema.Struct({
  Type: QueryEngineType,
  RedshiftConfiguration: Schema.optionalKey(RedshiftConfiguration),
}).annotate({
  description: "Configurations for a SQL knowledge base",
  identifier: "SqlKnowledgeBaseConfiguration",
});

const EmbeddingModelType = Schema.Literals(["CUSTOM", "MANAGED"]).annotate({
  description:
    "The type of embedding model to use for the managed knowledge base.",
  identifier: "EmbeddingModelType",
});

const ManagedKnowledgeBaseServerSideEncryptionConfiguration = Schema.Struct({
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the AWS KMS key used to encrypt the managed knowledge base.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
}).annotate({
  description:
    "Contains details about the server-side encryption for the managed knowledge base.",
  identifier: "ManagedKnowledgeBaseServerSideEncryptionConfiguration",
});

const ManagedKnowledgeBaseConfiguration = Schema.Struct({
  EmbeddingModelArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the model used to create vector embeddings for the knowledge base.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  EmbeddingModelType: Schema.optionalKey(EmbeddingModelType),
  EmbeddingModelConfiguration: Schema.optionalKey(EmbeddingModelConfiguration),
  ServerSideEncryptionConfiguration: Schema.optionalKey(
    ManagedKnowledgeBaseServerSideEncryptionConfiguration,
  ),
}).annotate({
  description:
    "Contains details about the model used to create vector embeddings for a managed knowledge base.",
  identifier: "ManagedKnowledgeBaseConfiguration",
});

const KnowledgeBaseConfiguration = Schema.Struct({
  Type: KnowledgeBaseType,
  VectorKnowledgeBaseConfiguration: Schema.optionalKey(
    VectorKnowledgeBaseConfiguration,
  ),
  KendraKnowledgeBaseConfiguration: Schema.optionalKey(
    KendraKnowledgeBaseConfiguration,
  ),
  SqlKnowledgeBaseConfiguration: Schema.optionalKey(
    SqlKnowledgeBaseConfiguration,
  ),
  ManagedKnowledgeBaseConfiguration: Schema.optionalKey(
    ManagedKnowledgeBaseConfiguration,
  ),
}).annotate({
  description:
    "Contains details about the embeddings model used for the knowledge base.",
  identifier: "KnowledgeBaseConfiguration",
});

const KnowledgeBaseStorageType = Schema.Literals([
  "OPENSEARCH_SERVERLESS",
  "PINECONE",
  "RDS",
  "MONGO_DB_ATLAS",
  "NEPTUNE_ANALYTICS",
  "S3_VECTORS",
  "OPENSEARCH_MANAGED_CLUSTER",
]).annotate({
  description: "The storage type of a knowledge base.",
  identifier: "KnowledgeBaseStorageType",
});

const OpenSearchServerlessFieldMapping = Schema.Struct({
  VectorField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  TextField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  MetadataField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores metadata about the vector store.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
}).annotate({
  description:
    "A mapping of Bedrock Knowledge Base fields to OpenSearch Serverless field names",
  identifier: "OpenSearchServerlessFieldMapping",
});

const OpenSearchServerlessConfiguration = Schema.Struct({
  CollectionArn: Schema.String.annotate({
    description: "The ARN of the OpenSearch Service vector store.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_10),
  VectorIndexName: Schema.String.annotate({
    description: "The name of the vector store.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  FieldMapping: OpenSearchServerlessFieldMapping,
}).annotate({
  description:
    "Contains the storage configuration of the knowledge base in Amazon OpenSearch Service.",
  identifier: "OpenSearchServerlessConfiguration",
});

const PineconeFieldMapping = Schema.Struct({
  TextField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  MetadataField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores metadata about the vector store.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
}).annotate({
  description:
    "Contains the names of the fields to which to map information about the vector store.",
  identifier: "PineconeFieldMapping",
});

const PineconeConfiguration = Schema.Struct({
  ConnectionString: Schema.String.annotate({
    description: "The endpoint URL for your index management page.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  CredentialsSecretArn: Schema.String.annotate({
    description:
      "The ARN of the secret that you created in AWS Secrets Manager that is linked to your Pinecone API key.",
  }).check(resourcePattern_6),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace to be used to write new data to your database.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
  FieldMapping: PineconeFieldMapping,
}).annotate({
  description:
    "Contains the storage configuration of the knowledge base in Pinecone.",
  identifier: "PineconeConfiguration",
});

const RdsFieldMapping = Schema.Struct({
  PrimaryKeyField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the ID for each entry.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_11),
  VectorField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_11),
  TextField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_11),
  MetadataField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores metadata about the vector store.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_11),
  CustomMetadataField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the field in which Amazon Bedrock stores custom metadata about the vector store.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_11),
  ),
}).annotate({
  description:
    "Contains the names of the fields to which to map information about the vector store.",
  identifier: "RdsFieldMapping",
});

const RdsConfiguration = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description: "The ARN of the vector store.",
  }).check(resourcePattern_12),
  CredentialsSecretArn: Schema.String.annotate({
    description:
      "The ARN of the secret that you created in AWS Secrets Manager that is linked to your Amazon RDS database.",
  }).check(resourcePattern_6),
  DatabaseName: Schema.String.annotate({
    description: "The name of your Amazon RDS database.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_11),
  TableName: Schema.String.annotate({
    description: "The name of the table in the database.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_13),
  FieldMapping: RdsFieldMapping,
}).annotate({
  description:
    "Contains details about the storage configuration of the knowledge base in Amazon RDS. For more information, see Create a vector index in Amazon RDS.",
  identifier: "RdsConfiguration",
});

const MongoDbAtlasFieldMapping = Schema.Struct({
  VectorField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  TextField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  MetadataField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores metadata about the vector store.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
}).annotate({
  description:
    "Contains the names of the fields to which to map information about the vector store.",
  identifier: "MongoDbAtlasFieldMapping",
});

const MongoDbAtlasConfiguration = Schema.Struct({
  Endpoint: Schema.String.annotate({
    description: "MongoDB Atlas endpoint.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_14),
  CredentialsSecretArn: Schema.String.annotate({
    description:
      "The ARN of the secret that you created in AWS Secrets Manager that is linked to your Amazon Mongo database.",
  }).check(resourcePattern_6),
  DatabaseName: Schema.String.annotate({
    description: "Name of the database within MongoDB Atlas.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_9),
  CollectionName: Schema.String.annotate({
    description: "Name of the collection within MongoDB Atlas.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_9),
  VectorIndexName: Schema.String.annotate({
    description: "Name of a MongoDB Atlas index.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  TextIndexName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of a MongoDB Atlas text index.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  ),
  EndpointServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "MongoDB Atlas endpoint service name.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_15),
  ),
  FieldMapping: MongoDbAtlasFieldMapping,
}).annotate({
  description:
    "Contains the storage configuration of the knowledge base in MongoDb Atlas Cloud.",
  identifier: "MongoDbAtlasConfiguration",
});

const NeptuneAnalyticsFieldMapping = Schema.Struct({
  TextField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  MetadataField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores metadata about the vector store.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
}).annotate({
  description:
    "A mapping of Bedrock Knowledge Base fields to Neptune Analytics fields.",
  identifier: "NeptuneAnalyticsFieldMapping",
});

const NeptuneAnalyticsConfiguration = Schema.Struct({
  GraphArn: Schema.String.annotate({
    description: "ARN for Neptune Analytics graph database.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_16,
  ),
  FieldMapping: NeptuneAnalyticsFieldMapping,
}).annotate({
  description:
    "Contains the configurations to use Neptune Analytics as Vector Store.",
  identifier: "NeptuneAnalyticsConfiguration",
});

const S3VectorsConfiguration = Schema.Union(
  [
    Schema.Struct({
      VectorBucketArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the S3 bucket where vector embeddings are stored. This bucket contains the vector data used by the knowledge base.",
        }),
      ),
      IndexArn: Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the vector index used for the knowledge base. This ARN identifies the specific vector index resource within Amazon Bedrock.",
      }),
      IndexName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the vector index used for the knowledge base. This name identifies the vector index within the Amazon Bedrock service.",
        }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(63)),
      ),
    }).annotate({
      description:
        "Contains the storage configuration of the knowledge base for S3 vectors.",
    }),
    Schema.Struct({
      VectorBucketArn: Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the S3 bucket where vector embeddings are stored. This bucket contains the vector data used by the knowledge base.",
      }),
      IndexArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the vector index used for the knowledge base. This ARN identifies the specific vector index resource within Amazon Bedrock.",
        }),
      ),
      IndexName: Schema.String.annotate({
        description:
          "The name of the vector index used for the knowledge base. This name identifies the vector index within the Amazon Bedrock service.",
      }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(63)),
    }).annotate({
      description:
        "Contains the storage configuration of the knowledge base for S3 vectors.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "S3VectorsConfiguration" });

const OpenSearchManagedClusterFieldMapping = Schema.Struct({
  VectorField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  TextField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
  MetadataField: Schema.String.annotate({
    description:
      "The name of the field in which Amazon Bedrock stores metadata about the vector store.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_9),
}).annotate({
  description:
    "A mapping of Bedrock Knowledge Base fields to OpenSearch Managed Cluster field names",
  identifier: "OpenSearchManagedClusterFieldMapping",
});

const OpenSearchManagedClusterConfiguration = Schema.Struct({
  DomainArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the OpenSearch domain.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_17),
  DomainEndpoint: Schema.String.annotate({
    description: "The endpoint URL the OpenSearch domain.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_18),
  VectorIndexName: Schema.String.annotate({
    description: "The name of the vector store.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_19,
  ),
  FieldMapping: OpenSearchManagedClusterFieldMapping,
}).annotate({
  description:
    "Contains the storage configuration of the knowledge base in Amazon OpenSearch Service.",
  identifier: "OpenSearchManagedClusterConfiguration",
});

const StorageConfiguration = Schema.Union(
  [
    Schema.Struct({
      Type: KnowledgeBaseStorageType,
      OpensearchServerlessConfiguration: OpenSearchServerlessConfiguration,
      PineconeConfiguration: Schema.optionalKey(PineconeConfiguration),
      RdsConfiguration: Schema.optionalKey(RdsConfiguration),
      MongoDbAtlasConfiguration: Schema.optionalKey(MongoDbAtlasConfiguration),
      NeptuneAnalyticsConfiguration: Schema.optionalKey(
        NeptuneAnalyticsConfiguration,
      ),
      S3VectorsConfiguration: Schema.optionalKey(S3VectorsConfiguration),
      OpensearchManagedClusterConfiguration: Schema.optionalKey(
        OpenSearchManagedClusterConfiguration,
      ),
    }).annotate({
      description:
        "The vector store service in which the knowledge base is stored.",
    }),
    Schema.Struct({
      Type: KnowledgeBaseStorageType,
      OpensearchServerlessConfiguration: Schema.optionalKey(
        OpenSearchServerlessConfiguration,
      ),
      PineconeConfiguration: PineconeConfiguration,
      RdsConfiguration: Schema.optionalKey(RdsConfiguration),
      MongoDbAtlasConfiguration: Schema.optionalKey(MongoDbAtlasConfiguration),
      NeptuneAnalyticsConfiguration: Schema.optionalKey(
        NeptuneAnalyticsConfiguration,
      ),
      S3VectorsConfiguration: Schema.optionalKey(S3VectorsConfiguration),
      OpensearchManagedClusterConfiguration: Schema.optionalKey(
        OpenSearchManagedClusterConfiguration,
      ),
    }).annotate({
      description:
        "The vector store service in which the knowledge base is stored.",
    }),
    Schema.Struct({
      Type: KnowledgeBaseStorageType,
      OpensearchServerlessConfiguration: Schema.optionalKey(
        OpenSearchServerlessConfiguration,
      ),
      PineconeConfiguration: Schema.optionalKey(PineconeConfiguration),
      RdsConfiguration: RdsConfiguration,
      MongoDbAtlasConfiguration: Schema.optionalKey(MongoDbAtlasConfiguration),
      NeptuneAnalyticsConfiguration: Schema.optionalKey(
        NeptuneAnalyticsConfiguration,
      ),
      S3VectorsConfiguration: Schema.optionalKey(S3VectorsConfiguration),
      OpensearchManagedClusterConfiguration: Schema.optionalKey(
        OpenSearchManagedClusterConfiguration,
      ),
    }).annotate({
      description:
        "The vector store service in which the knowledge base is stored.",
    }),
    Schema.Struct({
      Type: KnowledgeBaseStorageType,
      OpensearchServerlessConfiguration: Schema.optionalKey(
        OpenSearchServerlessConfiguration,
      ),
      PineconeConfiguration: Schema.optionalKey(PineconeConfiguration),
      RdsConfiguration: Schema.optionalKey(RdsConfiguration),
      MongoDbAtlasConfiguration: Schema.optionalKey(MongoDbAtlasConfiguration),
      NeptuneAnalyticsConfiguration: NeptuneAnalyticsConfiguration,
      S3VectorsConfiguration: Schema.optionalKey(S3VectorsConfiguration),
      OpensearchManagedClusterConfiguration: Schema.optionalKey(
        OpenSearchManagedClusterConfiguration,
      ),
    }).annotate({
      description:
        "The vector store service in which the knowledge base is stored.",
    }),
    Schema.Struct({
      Type: KnowledgeBaseStorageType,
      OpensearchServerlessConfiguration: Schema.optionalKey(
        OpenSearchServerlessConfiguration,
      ),
      PineconeConfiguration: Schema.optionalKey(PineconeConfiguration),
      RdsConfiguration: Schema.optionalKey(RdsConfiguration),
      MongoDbAtlasConfiguration: Schema.optionalKey(MongoDbAtlasConfiguration),
      NeptuneAnalyticsConfiguration: Schema.optionalKey(
        NeptuneAnalyticsConfiguration,
      ),
      S3VectorsConfiguration: S3VectorsConfiguration,
      OpensearchManagedClusterConfiguration: Schema.optionalKey(
        OpenSearchManagedClusterConfiguration,
      ),
    }).annotate({
      description:
        "The vector store service in which the knowledge base is stored.",
    }),
    Schema.Struct({
      Type: KnowledgeBaseStorageType,
      OpensearchServerlessConfiguration: Schema.optionalKey(
        OpenSearchServerlessConfiguration,
      ),
      PineconeConfiguration: Schema.optionalKey(PineconeConfiguration),
      RdsConfiguration: Schema.optionalKey(RdsConfiguration),
      MongoDbAtlasConfiguration: MongoDbAtlasConfiguration,
      NeptuneAnalyticsConfiguration: Schema.optionalKey(
        NeptuneAnalyticsConfiguration,
      ),
      S3VectorsConfiguration: Schema.optionalKey(S3VectorsConfiguration),
      OpensearchManagedClusterConfiguration: Schema.optionalKey(
        OpenSearchManagedClusterConfiguration,
      ),
    }).annotate({
      description:
        "The vector store service in which the knowledge base is stored.",
    }),
    Schema.Struct({
      Type: KnowledgeBaseStorageType,
      OpensearchServerlessConfiguration: Schema.optionalKey(
        OpenSearchServerlessConfiguration,
      ),
      PineconeConfiguration: Schema.optionalKey(PineconeConfiguration),
      RdsConfiguration: Schema.optionalKey(RdsConfiguration),
      MongoDbAtlasConfiguration: Schema.optionalKey(MongoDbAtlasConfiguration),
      NeptuneAnalyticsConfiguration: Schema.optionalKey(
        NeptuneAnalyticsConfiguration,
      ),
      S3VectorsConfiguration: Schema.optionalKey(S3VectorsConfiguration),
      OpensearchManagedClusterConfiguration:
        OpenSearchManagedClusterConfiguration,
    }).annotate({
      description:
        "The vector store service in which the knowledge base is stored.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StorageConfiguration" });

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_20),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_20,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_20,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const KnowledgeBaseStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "DELETING",
  "UPDATING",
  "FAILED",
  "DELETE_UNSUCCESSFUL",
  "UPDATE_UNSUCCESSFUL",
]).annotate({
  description: "The status of a knowledge base.",
  identifier: "KnowledgeBaseStatus",
});

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_20),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_20,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSKnowledgeBaseProps = typeof AWSKnowledgeBasePropsSchema.Type;

export const AWSKnowledgeBaseResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "knowledgebase",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["StorageConfiguration"],
        ["KnowledgeBaseConfiguration", "Type"],
        ["KnowledgeBaseConfiguration", "VectorKnowledgeBaseConfiguration"],
        ["KnowledgeBaseConfiguration", "KendraKnowledgeBaseConfiguration"],
        ["KnowledgeBaseConfiguration", "ManagedKnowledgeBaseConfiguration"],
        ["KnowledgeBaseConfiguration", "SqlKnowledgeBaseConfiguration", "Type"],
        [
          "KnowledgeBaseConfiguration",
          "SqlKnowledgeBaseConfiguration",
          "RedshiftConfiguration",
          "StorageConfigurations",
        ],
        [
          "KnowledgeBaseConfiguration",
          "SqlKnowledgeBaseConfiguration",
          "RedshiftConfiguration",
          "QueryEngineConfiguration",
        ],
      ],
    },
    primaryIdentifier: ["/properties/KnowledgeBaseId"],
  });

export const AWSKnowledgeBasePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the Resource.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    KnowledgeBaseConfiguration: KnowledgeBaseConfiguration,
    Name: Schema.String.annotate({
      description: "The name of the knowledge base.",
    }).check(resourcePattern_21),
    RoleArn: Schema.String.annotate({
      description:
        "The ARN of the IAM role with permissions to invoke API operations on the knowledge base. The ARN must begin with AmazonBedrockExecutionRoleForKnowledgeBase_",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_22),
    StorageConfiguration: Schema.optionalKey(StorageConfiguration),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSKnowledgeBaseResourceSchema,
);

export type AWSKnowledgeBaseOutputs = typeof AWSKnowledgeBaseOutputsSchema.Type;

export const AWSKnowledgeBaseOutputsSchema = Schema.Struct({
  KnowledgeBaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the knowledge base.",
    }).check(resourcePattern_23),
  ),
  KnowledgeBaseArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the knowledge base.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_24),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the knowledge base was created.",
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
          "A list of reasons that the API operation on the knowledge base failed.",
      })
      .check(Schema.isMaxLength(2048)),
  ),
  Status: Schema.optionalKey(KnowledgeBaseStatus),
});

export type AWSKnowledgeBaseRequest = typeof AWSKnowledgeBaseRequestSchema.Type;

export const AWSKnowledgeBaseRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Resource.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  KnowledgeBaseConfiguration: KnowledgeBaseConfiguration,
  Name: Schema.String.annotate({
    description: "The name of the knowledge base.",
  }).check(resourcePattern_21),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role with permissions to invoke API operations on the knowledge base. The ARN must begin with AmazonBedrockExecutionRoleForKnowledgeBase_",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_22),
  StorageConfiguration: Schema.optionalKey(StorageConfiguration),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSKnowledgeBaseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKnowledgeBaseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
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
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSKnowledgeBaseOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSKnowledgeBaseOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The FailureReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReasons() {
    return this.readOutput(
      "FailureReasons",
      Schema.requiredKey(AWSKnowledgeBaseOutputsSchema.fields.FailureReasons),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSKnowledgeBaseOutputsSchema.fields.Status),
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
