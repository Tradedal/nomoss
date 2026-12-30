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
  new globalThis.RegExp("^[A-Z_]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9]{1,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z_][A-Z\\\\d_]*$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "SSE-KMS",
  "SSE-S3",
]).annotate({ description: "Encryption mode" });

const ResourceInputAlternatives_1 = Schema.Literals([
  "PROFILE",
  "RECIPE",
]).annotate({ description: "Job type" });

const ResourceInputAlternatives_2 = Schema.Literals([
  "ENABLE",
  "DISABLE",
]).annotate({ description: "Log subscription" });

const CsvOutputOptions = Schema.Struct({
  Delimiter: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1)),
  ),
}).annotate({
  description: "Output Csv options",
  identifier: "CsvOutputOptions",
});

const OutputFormatOptions = Schema.Struct({
  Csv: Schema.optionalKey(CsvOutputOptions),
}).annotate({
  description: "Format options for job Output",
  identifier: "OutputFormatOptions",
});

const S3Location = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.optionalKey(Schema.String),
  BucketOwner: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(12), Schema.isMaxCodePoints(12)),
  ),
}).annotate({ description: "S3 Output location", identifier: "S3Location" });

const Output = Schema.Struct({
  CompressionFormat: Schema.optionalKey(
    Schema.Literals([
      "GZIP",
      "LZ4",
      "SNAPPY",
      "BZIP2",
      "DEFLATE",
      "LZO",
      "BROTLI",
      "ZSTD",
      "ZLIB",
    ]),
  ),
  Format: Schema.optionalKey(
    Schema.Literals([
      "CSV",
      "JSON",
      "PARQUET",
      "GLUEPARQUET",
      "AVRO",
      "ORC",
      "XML",
      "TABLEAUHYPER",
    ]),
  ),
  FormatOptions: Schema.optionalKey(OutputFormatOptions),
  PartitionColumns: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  Location: S3Location,
  Overwrite: Schema.optionalKey(Schema.Boolean),
  MaxOutputFiles: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999),
    ),
  ),
}).annotate({ identifier: "Output" });

const ResourceInputItems = Schema.Array(Output);

const S3TableOutputOptions = Schema.Struct({ Location: S3Location }).annotate({
  identifier: "S3TableOutputOptions",
});

const DatabaseTableOutputOptions = Schema.Struct({
  TempDirectory: Schema.optionalKey(S3Location),
  TableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
}).annotate({ identifier: "DatabaseTableOutputOptions" });

const DataCatalogOutput = Schema.Struct({
  CatalogId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  DatabaseName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  TableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  S3Options: Schema.optionalKey(S3TableOutputOptions),
  DatabaseOptions: Schema.optionalKey(DatabaseTableOutputOptions),
  Overwrite: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DataCatalogOutput" });

const ResourceInputItems_1 = Schema.Array(DataCatalogOutput);

const DatabaseOutput = Schema.Struct({
  GlueConnectionName: Schema.String.annotate({
    description: "Glue connection name",
  }),
  DatabaseOutputMode: Schema.optionalKey(
    Schema.Literal("NEW_TABLE").annotate({
      description: "Database table name",
    }),
  ),
  DatabaseOptions: DatabaseTableOutputOptions,
}).annotate({ identifier: "DatabaseOutput" });

const ResourceInputItems_2 = Schema.Array(DatabaseOutput);

const OutputLocation = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.optionalKey(Schema.String),
  BucketOwner: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(12), Schema.isMaxCodePoints(12)),
  ),
}).annotate({ description: "Output location", identifier: "OutputLocation" });

const Recipe = Schema.Struct({
  Name: Schema.String.annotate({ description: "Recipe name" }),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "Recipe version" }),
  ),
}).annotate({ identifier: "Recipe" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_3 = Schema.Array(Tag);

const SampleMode = Schema.Literals(["FULL_DATASET", "CUSTOM_ROWS"]).annotate({
  description: "Sample configuration mode for profile jobs.",
  identifier: "SampleMode",
});

const JobSize = Schema.Number.annotate({
  description: "Sample configuration size for profile jobs.",
  format: "int64",
}).check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "JobSize" }),
);

const JobSample = Schema.Struct({
  Mode: Schema.optionalKey(SampleMode),
  Size: Schema.optionalKey(JobSize),
}).annotate({ description: "Job Sample", identifier: "JobSample" });

const Statistic = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[A-Z_]+$",
    identifier: "Statistic",
  }),
);

const ResourceInputItems_4 = Schema.Array(Statistic).check(
  Schema.isMinLength(1),
);

const ParameterMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "ParameterMap" });

const StatisticOverride = Schema.Struct({
  Statistic: Statistic,
  Parameters: ParameterMap,
}).annotate({ identifier: "StatisticOverride" });

const ResourceInputItems_5 = Schema.Array(StatisticOverride).check(
  Schema.isMinLength(1),
);

const StatisticsConfiguration = Schema.Struct({
  IncludedStatistics: Schema.optionalKey(ResourceInputItems_4),
  Overrides: Schema.optionalKey(ResourceInputItems_5),
}).annotate({ identifier: "StatisticsConfiguration" });

const ColumnSelector = Schema.Struct({
  Regex: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "ColumnSelector" });

const ResourceInputItems_6 = Schema.Array(ColumnSelector).check(
  Schema.isMinLength(1),
);

const ResourceInputItems_7 = Schema.Array(ColumnSelector).check(
  Schema.isMinLength(1),
);

const StatisticsConfiguration_1 = Schema.Struct({
  IncludedStatistics: Schema.optionalKey(ResourceInputItems_4),
  Overrides: Schema.optionalKey(ResourceInputItems_5),
}).annotate({ identifier: "StatisticsConfiguration_1" });

const ColumnStatisticsConfiguration = Schema.Struct({
  Selectors: Schema.optionalKey(ResourceInputItems_7),
  Statistics: StatisticsConfiguration_1,
}).annotate({ identifier: "ColumnStatisticsConfiguration" });

const AllowedStatistics = Schema.Struct({
  Statistics: Schema.Array(Statistic).check(Schema.isMinLength(1)),
}).annotate({ identifier: "AllowedStatistics" });

const EntityDetectorConfiguration = Schema.Struct({
  EntityTypes: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ).check(Schema.isMinLength(1)),
  AllowedStatistics: Schema.optionalKey(AllowedStatistics),
}).annotate({ identifier: "EntityDetectorConfiguration" });

const ProfileConfiguration = Schema.Struct({
  DatasetStatisticsConfiguration: Schema.optionalKey(StatisticsConfiguration),
  ProfileColumns: Schema.optionalKey(ResourceInputItems_6),
  ColumnStatisticsConfigurations: Schema.optionalKey(
    Schema.Array(ColumnStatisticsConfiguration).check(Schema.isMinLength(1)),
  ),
  EntityDetectorConfiguration: Schema.optionalKey(EntityDetectorConfiguration),
}).annotate({ identifier: "ProfileConfiguration" });

const ValidationMode = Schema.Literal("CHECK_ALL").annotate({
  identifier: "ValidationMode",
});

const ValidationConfiguration = Schema.Struct({
  RulesetArn: Schema.String.annotate({
    description: "Arn of the Ruleset",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ValidationMode: Schema.optionalKey(ValidationMode),
}).annotate({
  description: "Configuration to attach Rulesets to the job",
  identifier: "ValidationConfiguration",
});

const ResourceInputItems_8 = Schema.Array(ValidationConfiguration).annotate({
  description: "Data quality rules configuration",
});

const ParameterMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String,
).annotate({ identifier: "ParameterMap_1" });

const StatisticOverride_1 = Schema.Struct({
  Statistic: Statistic,
  Parameters: ParameterMap_1,
}).annotate({ identifier: "StatisticOverride_1" });

const StatisticsConfiguration_2 = Schema.Struct({
  IncludedStatistics: Schema.optionalKey(ResourceInputItems_4),
  Overrides: Schema.optionalKey(
    Schema.Array(StatisticOverride_1).check(Schema.isMinLength(1)),
  ),
}).annotate({ identifier: "StatisticsConfiguration_2" });

const ColumnStatisticsConfiguration_1 = Schema.Struct({
  Selectors: Schema.optionalKey(ResourceInputItems_7),
  Statistics: StatisticsConfiguration_2,
}).annotate({ identifier: "ColumnStatisticsConfiguration_1" });

const ProfileConfiguration_1 = Schema.Struct({
  DatasetStatisticsConfiguration: Schema.optionalKey(StatisticsConfiguration_2),
  ProfileColumns: Schema.optionalKey(ResourceInputItems_6),
  ColumnStatisticsConfigurations: Schema.optionalKey(
    Schema.Array(ColumnStatisticsConfiguration_1).check(Schema.isMinLength(1)),
  ),
  EntityDetectorConfiguration: Schema.optionalKey(EntityDetectorConfiguration),
}).annotate({ identifier: "ProfileConfiguration_1" });

export type AWSJobProps = typeof AWSJobPropsSchema.Type;

export const AWSJobResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "databrew",
  resource: "job",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Type"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSJobPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DatasetName: Schema.optionalKey(
      Schema.String.annotate({ description: "Dataset name" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
      ),
    ),
    EncryptionKeyArn: Schema.optionalKey(
      Schema.String.annotate({ description: "Encryption Key Arn" }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
      ),
    ),
    EncryptionMode: Schema.optionalKey(ResourceInputAlternatives),
    Name: Schema.String.annotate({ description: "Job name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
    Type: ResourceInputAlternatives_1,
    LogSubscription: Schema.optionalKey(ResourceInputAlternatives_2),
    MaxCapacity: Schema.optionalKey(
      Schema.Number.annotate({ description: "Max capacity" }).check(
        Schema.isInt(),
      ),
    ),
    MaxRetries: Schema.optionalKey(
      Schema.Number.annotate({ description: "Max retries" }).check(
        Schema.isInt(),
      ),
    ),
    Outputs: Schema.optionalKey(ResourceInputItems),
    DataCatalogOutputs: Schema.optionalKey(ResourceInputItems_1),
    DatabaseOutputs: Schema.optionalKey(ResourceInputItems_2),
    OutputLocation: Schema.optionalKey(OutputLocation),
    ProjectName: Schema.optionalKey(
      Schema.String.annotate({ description: "Project name" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
      ),
    ),
    Recipe: Schema.optionalKey(Recipe),
    RoleArn: Schema.String.annotate({ description: "Role arn" }),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    Timeout: Schema.optionalKey(
      Schema.Number.annotate({ description: "Timeout" }).check(Schema.isInt()),
    ),
    JobSample: Schema.optionalKey(JobSample),
    ProfileConfiguration: Schema.optionalKey(ProfileConfiguration),
    ValidationConfigurations: Schema.optionalKey(ResourceInputItems_8),
  }),
  AWSJobResourceSchema,
);

export type AWSJobOutputs = typeof AWSJobOutputsSchema.Type;

export const AWSJobOutputsSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Job name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
});

export type AWSJobRequest = typeof AWSJobRequestSchema.Type;

export const AWSJobRequestSchema = Schema.Struct({
  DatasetName: Schema.optionalKey(
    Schema.String.annotate({ description: "Dataset name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
  EncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Encryption Key Arn" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  EncryptionMode: Schema.optionalKey(ResourceInputAlternatives),
  Name: Schema.String.annotate({ description: "Job name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Type: ResourceInputAlternatives_1,
  LogSubscription: Schema.optionalKey(ResourceInputAlternatives_2),
  MaxCapacity: Schema.optionalKey(
    Schema.Number.annotate({ description: "Max capacity" }).check(
      Schema.isInt(),
    ),
  ),
  MaxRetries: Schema.optionalKey(
    Schema.Number.annotate({ description: "Max retries" }).check(
      Schema.isInt(),
    ),
  ),
  Outputs: Schema.optionalKey(ResourceInputItems),
  DataCatalogOutputs: Schema.optionalKey(ResourceInputItems_1),
  DatabaseOutputs: Schema.optionalKey(ResourceInputItems_2),
  OutputLocation: Schema.optionalKey(OutputLocation),
  ProjectName: Schema.optionalKey(
    Schema.String.annotate({ description: "Project name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
  Recipe: Schema.optionalKey(Recipe),
  RoleArn: Schema.String.annotate({ description: "Role arn" }),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  Timeout: Schema.optionalKey(
    Schema.Number.annotate({ description: "Timeout" }).check(Schema.isInt()),
  ),
  JobSample: Schema.optionalKey(JobSample),
  ProfileConfiguration: Schema.optionalKey(ProfileConfiguration_1),
  ValidationConfigurations: Schema.optionalKey(ResourceInputItems_8),
});

/**
 * The AWSJobResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSJobResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("databrew"),
  resource: Schema.tag("job"),
});

/**
 * The AWSJobResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSJobResource<Props = AWSJobProps> extends ResourceDeclaration<
  typeof AWSJobResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSJobOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSJobOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSJobOutputsSchema.fields, name);
  }
}

/**
 * The createAWSJobDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSJobDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSJobResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSJobResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSJobResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSJobResource(fields);
}

/**
 * The AWSJob function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSJob = Effect.fn("AWSJob")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSJobProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSJobPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSJobResourceTypeSchema, {
    propsSchema: AWSJobPropsSchema,
    requestSchema: AWSJobRequestSchema,
    outputsSchema: AWSJobOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSJobResource = createAWSJobDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
