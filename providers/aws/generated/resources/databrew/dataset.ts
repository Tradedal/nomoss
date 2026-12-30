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
  new globalThis.RegExp("^:[A-Za-z0-9_]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[><0-9A-Za-z_.,:)(!= ]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(Z|[-+](\\d|\\d{2}|\\d{2}:?\\d{2}))$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_\\.#@\\-]+$", "u"),
);

const JsonOptions = Schema.Struct({
  MultiLine: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: "Json options", identifier: "JsonOptions" });

const ExcelOptions = Schema.Union(
  [
    Schema.Struct({
      SheetNames: Schema.Array(Schema.String).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(1),
      ),
      SheetIndexes: Schema.optionalKey(
        Schema.Array(Schema.Int).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(1),
        ),
      ),
      HeaderRow: Schema.optionalKey(Schema.Boolean),
    }),
    Schema.Struct({
      SheetNames: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(1),
        ),
      ),
      SheetIndexes: Schema.Array(Schema.Int).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(1),
      ),
      HeaderRow: Schema.optionalKey(Schema.Boolean),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ExcelOptions" });

const CsvOptions = Schema.Struct({
  Delimiter: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1)),
  ),
  HeaderRow: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: "Csv options", identifier: "CsvOptions" });

const FormatOptions = Schema.Struct({
  Json: Schema.optionalKey(JsonOptions),
  Excel: Schema.optionalKey(ExcelOptions),
  Csv: Schema.optionalKey(CsvOptions),
}).annotate({
  description: "Format options for dataset",
  identifier: "FormatOptions",
});

const BucketOwner = Schema.String.annotate({
  description: "Bucket owner",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12).annotate({
    expected: "a string with at most 12 code points",
    identifier: "BucketOwner",
  }),
);

const S3Location = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.optionalKey(Schema.String),
  BucketOwner: Schema.optionalKey(BucketOwner),
}).annotate({ description: "Input location", identifier: "S3Location" });

const DataCatalogInputDefinition = Schema.Struct({
  CatalogId: Schema.optionalKey(
    Schema.String.annotate({ description: "Catalog id" }),
  ),
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({ description: "Database name" }),
  ),
  TableName: Schema.optionalKey(
    Schema.String.annotate({ description: "Table name" }),
  ),
  TempDirectory: Schema.optionalKey(S3Location),
}).annotate({ identifier: "DataCatalogInputDefinition" });

const DatabaseInputDefinition = Schema.Struct({
  GlueConnectionName: Schema.String.annotate({
    description: "Glue connection name",
  }),
  DatabaseTableName: Schema.optionalKey(
    Schema.String.annotate({ description: "Database table name" }),
  ),
  TempDirectory: Schema.optionalKey(S3Location),
  QueryString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Custom SQL to run against the provided AWS Glue connection. This SQL will be used as the input for DataBrew projects and jobs.",
    }),
  ),
}).annotate({ identifier: "DatabaseInputDefinition" });

const Metadata = Schema.Struct({
  SourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Arn of the source of the dataset. For e.g.: AppFlow Flow ARN.",
    }),
  ),
}).annotate({ identifier: "Metadata" });

const Input = Schema.Struct({
  S3InputDefinition: Schema.optionalKey(S3Location),
  DataCatalogInputDefinition: Schema.optionalKey(DataCatalogInputDefinition),
  DatabaseInputDefinition: Schema.optionalKey(DatabaseInputDefinition),
  Metadata: Schema.optionalKey(Metadata),
}).annotate({ description: "Input", identifier: "Input" });

const FilesLimit = Schema.Struct({
  MaxFiles: Schema.Number.annotate({
    description: "Maximum number of files",
  }).check(Schema.isInt()),
  OrderedBy: Schema.optionalKey(
    Schema.Literal("LAST_MODIFIED_DATE").annotate({
      description: "Ordered by",
    }),
  ),
  Order: Schema.optionalKey(
    Schema.Literals(["ASCENDING", "DESCENDING"]).annotate({
      description: "Order",
    }),
  ),
}).annotate({ identifier: "FilesLimit" });

const FilterValue = Schema.Struct({
  ValueReference: Schema.String.annotate({
    description: "Variable name",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(1024)),
}).annotate({
  description:
    "A key-value pair to associate expression variable names with their values",
  identifier: "FilterValue",
});

const FilterExpression = Schema.Struct({
  Expression: Schema.String.annotate({
    description: "Filtering expression for a parameter",
  }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
  ValuesMap: Schema.Array(FilterValue),
}).annotate({ identifier: "FilterExpression" });

const PathParameterName = Schema.String.annotate({
  description: "Parameter name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "PathParameterName",
  }),
);

const DatetimeOptions = Schema.Struct({
  Format: Schema.String.annotate({
    description: "Date/time format of a date parameter",
  }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(100)),
  TimezoneOffset: Schema.optionalKey(
    Schema.String.annotate({ description: "Timezone offset" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(6),
      resourcePattern_3,
    ),
  ),
  LocaleCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Locale code for a date parameter",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(100),
      resourcePattern_4,
    ),
  ),
}).annotate({ identifier: "DatetimeOptions" });

const DatasetParameter = Schema.Struct({
  Name: PathParameterName,
  Type: Schema.Literals(["String", "Number", "Datetime"]).annotate({
    description: "Parameter type",
  }),
  DatetimeOptions: Schema.optionalKey(DatetimeOptions),
  CreateColumn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Add the value of this parameter as a column in a dataset.",
    }),
  ),
  Filter: Schema.optionalKey(FilterExpression),
}).annotate({ identifier: "DatasetParameter" });

const PathParameter = Schema.Struct({
  PathParameterName: PathParameterName,
  DatasetParameter: DatasetParameter,
}).annotate({
  description:
    "A key-value pair to associate dataset parameter name with its definition.",
  identifier: "PathParameter",
});

const PathOptions = Schema.Struct({
  FilesLimit: Schema.optionalKey(FilesLimit),
  LastModifiedDateCondition: Schema.optionalKey(FilterExpression),
  Parameters: Schema.optionalKey(Schema.Array(PathParameter)),
}).annotate({
  description: "Path options for dataset",
  identifier: "PathOptions",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Dataset name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Format: Schema.optionalKey(
    Schema.Literals(["CSV", "JSON", "PARQUET", "EXCEL", "ORC"]).annotate({
      description: "Dataset format",
    }),
  ),
  FormatOptions: Schema.optionalKey(FormatOptions),
  Input: Input,
  Source: Schema.optionalKey(
    Schema.Literals(["S3", "DATA-CATALOG", "DATABASE"]).annotate({
      description: "Source type of the dataset",
    }),
  ),
  PathOptions: Schema.optionalKey(PathOptions),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSDatasetProps = typeof AWSDatasetPropsSchema.Type;

export const AWSDatasetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "databrew",
  resource: "dataset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSDatasetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatasetResourceSchema,
);

export type AWSDatasetOutputs = typeof AWSDatasetOutputsSchema.Type;

export const AWSDatasetOutputsSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Dataset name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
});

export type AWSDatasetRequest = typeof AWSDatasetRequestSchema.Type;

export const AWSDatasetRequestSchema = ResourceInputProperties;

/**
 * The AWSDatasetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatasetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("databrew"),
  resource: Schema.tag("dataset"),
});

/**
 * The AWSDatasetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatasetResource<
  Props = AWSDatasetProps,
> extends ResourceDeclaration<typeof AWSDatasetResourceTypeSchema.Type, Props> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSDatasetOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatasetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDatasetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatasetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatasetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatasetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatasetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatasetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatasetResource(fields);
}

/**
 * The AWSDataset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataset = Effect.fn("AWSDataset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatasetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatasetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatasetResourceTypeSchema,
    {
      propsSchema: AWSDatasetPropsSchema,
      requestSchema: AWSDatasetRequestSchema,
      outputsSchema: AWSDatasetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatasetResource = createAWSDatasetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
