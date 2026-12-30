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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const WithoutMetadata = Schema.Literal("Yes").annotate({
  description:
    "Indicates that you don't want to specify a schema for the table. This property is mutually exclusive to 'IcebergMetadata', and its only possible value is 'Yes'.",
  identifier: "WithoutMetadata",
});

const StorageClassConfiguration = Schema.Struct({
  StorageClass: Schema.optionalKey(
    Schema.Literals(["STANDARD", "INTELLIGENT_TIERING"]).annotate({
      description: "The storage class for the table",
    }),
  ),
}).annotate({
  description: "Specifies storage class settings for the table",
  identifier: "StorageClassConfiguration",
});

const Compaction = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals(["enabled", "disabled"]).annotate({
      description:
        "Indicates whether the Compaction maintenance action is enabled.",
    }),
  ),
  TargetFileSizeMB: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The target file size for the table in MB.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(64)),
  ),
}).annotate({
  description:
    "Settings governing the Compaction maintenance action. Contains details about the compaction settings for an Iceberg table.",
  identifier: "Compaction",
});

const Namespace = Schema.String.annotate({
  description: "The namespace that the table belongs to.",
  identifier: "Namespace",
});

const TableName = Schema.String.annotate({
  description: "The name for the table.",
  identifier: "TableName",
});

const TableBucketARN = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified table bucket.",
  examples: ["arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket"],
  identifier: "TableBucketARN",
});

const OpenTableFormat = Schema.Literal("ICEBERG").annotate({
  description: "Format of the table.",
  identifier: "OpenTableFormat",
});

const SchemaField = Schema.Struct({
  Type: Schema.String.annotate({ description: "The field type" }),
  Required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether values are required for each row in this field",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The unique identifier for the field",
    }).check(Schema.isInt()),
  ),
  Name: Schema.String.annotate({ description: "The name of the field" }),
}).annotate({
  description: "Contains details about the schema for an Iceberg table",
  identifier: "SchemaField",
});

const SchemaFieldList = Schema.Array(SchemaField).annotate({
  description: "Contains details about the schema for an Iceberg table",
  identifier: "SchemaFieldList",
});

const IcebergSchema = Schema.Struct({
  SchemaFieldList: SchemaFieldList,
}).annotate({
  description: "Contains details about the schema for an Iceberg table",
  identifier: "IcebergSchema",
});

const IcebergSortField = Schema.Struct({
  SourceId: Schema.Number.annotate({
    description: "The source column ID to sort on",
  }).check(Schema.isInt()),
  NullOrder: Schema.Literals(["nulls-first", "nulls-last"]).annotate({
    description: "Null value ordering (nulls-first or nulls-last)",
  }),
  Transform: Schema.String.annotate({
    description: "The sort transform function",
  }),
  Direction: Schema.Literals(["asc", "desc"]).annotate({
    description: "Sort direction (asc or desc)",
  }),
}).annotate({
  description: "A sort field specification for an Iceberg table",
  identifier: "IcebergSortField",
});

const IcebergSortFieldList = Schema.Array(IcebergSortField).annotate({
  description: "List of sort fields for an Iceberg table",
  identifier: "IcebergSortFieldList",
});

const IcebergSortOrder = Schema.Struct({
  Fields: IcebergSortFieldList,
  OrderId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The sort order ID (defaults to 1 if not specified, 0 is reserved for unsorted)",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Sort order specification for an Iceberg table",
  identifier: "IcebergSortOrder",
});

const SchemaV2Field = Schema.Struct({
  Type: Schema.Union(
    [Schema.String, Schema.Record(Schema.String, ResourceInputJsonSchema)],
    { mode: "oneOf" },
  ).annotate({
    description:
      "The field type. For primitive types, use a string (e.g., 'int', 'string', 'long'). For nested types, use an object (e.g., {'type': 'struct', 'fields': [...]} for struct, {'type': 'list', 'element-id': N, 'element': 'type'} for list, {'type': 'map', 'key-id': N, 'key': 'type', 'value-id': N, 'value': 'type'} for map).",
  }),
  Required: Schema.Boolean.annotate({
    description:
      "A Boolean value that specifies whether values are required for each row in this field",
  }),
  Doc: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional documentation for the field",
    }),
  ),
  Id: Schema.Number.annotate({
    description: "The unique identifier for the field",
  }).check(Schema.isInt()),
  Name: Schema.String.annotate({ description: "The name of the field" }),
}).annotate({
  description:
    "Contains details about a schema field for an Iceberg table that supports nested types (struct, list, map)",
  identifier: "SchemaV2Field",
});

const SchemaV2FieldList = Schema.Array(SchemaV2Field).annotate({
  description: "List of schema fields that support nested types",
  identifier: "SchemaV2FieldList",
});

const ResourceInputItems = Schema.Array(Schema.Int).annotate({
  description:
    "A list of field IDs that are used as the identifier fields for the table. Identifier fields uniquely identify a row in the table.",
});

const IcebergSchemaV2 = Schema.Struct({
  SchemaV2FieldList: SchemaV2FieldList,
  SchemaV2FieldType: Schema.Literal("struct").annotate({
    description: "The type of the top-level schema, which is always 'struct'",
  }),
  SchemaId: Schema.optionalKey(
    Schema.Number.annotate({
      description: "An optional unique identifier for the schema",
    }).check(Schema.isInt()),
  ),
  IdentifierFieldIds: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description:
    "Contains details about the schema version 2 (V2) for an Iceberg table that supports Apache Iceberg Nested Types (struct, list, map). Primitive types are also supported.",
  identifier: "IcebergSchemaV2",
});

const IcebergPartitionField = Schema.Struct({
  SourceId: Schema.Number.annotate({
    description: "The source column ID to partition on",
  }).check(Schema.isInt()),
  FieldId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The partition field ID (auto-assigned starting from 1000 if not specified)",
    }).check(Schema.isInt()),
  ),
  Transform: Schema.String.annotate({
    description:
      "The partition transform function (identity, bucket[N], truncate[N], year, month, day, hour)",
  }),
  Name: Schema.String.annotate({
    description: "The name of the partition field",
  }),
}).annotate({
  description: "A partition field specification for an Iceberg table",
  identifier: "IcebergPartitionField",
});

const IcebergPartitionFieldList = Schema.Array(IcebergPartitionField).annotate({
  description: "List of partition fields for an Iceberg table",
  identifier: "IcebergPartitionFieldList",
});

const IcebergPartitionSpec = Schema.Struct({
  Fields: IcebergPartitionFieldList,
  SpecId: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The partition spec ID (defaults to 0 if not specified)",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Partition specification for an Iceberg table",
  identifier: "IcebergPartitionSpec",
});

const TableProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description:
    "Iceberg table properties (e.g., format-version, write.parquet.compression-codec)",
  identifier: "TableProperties",
});

const IcebergMetadata = Schema.Struct({
  IcebergSchema: Schema.optionalKey(IcebergSchema),
  IcebergSortOrder: Schema.optionalKey(IcebergSortOrder),
  IcebergSchemaV2: Schema.optionalKey(IcebergSchemaV2),
  IcebergPartitionSpec: Schema.optionalKey(IcebergPartitionSpec),
  TableProperties: Schema.optionalKey(TableProperties),
}).annotate({
  description:
    "Contains details about the metadata for an Iceberg table. Specify either IcebergSchema (for simple flat schemas with primitive types only) or IcebergSchemaV2 (for schemas with nested types like struct, list, map), but not both.",
  identifier: "IcebergMetadata",
});

const SnapshotManagement = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals(["enabled", "disabled"]).annotate({
      description:
        "Indicates whether the SnapshotManagement maintenance action is enabled.",
    }),
  ),
  MinSnapshotsToKeep: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum number of snapshots to keep.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  MaxSnapshotAgeHours: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum age of a snapshot before it can be expired.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({
  description:
    "Contains details about the snapshot management settings for an Iceberg table. A snapshot is expired when it exceeds MinSnapshotsToKeep and MaxSnapshotAgeHours.",
  identifier: "SnapshotManagement",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description: "User tags (key-value pairs) to associate with the table.",
  })
  .check(Schema.isUnique());

const TableARN = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified table.",
  examples: [
    "arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket/table/813aadd1-a378-4d0f-8467-e3247306f309",
  ],
  identifier: "TableARN",
});

const WarehouseLocation = Schema.String.annotate({
  description: "The warehouse location of the table.",
  identifier: "WarehouseLocation",
});

const VersionToken = Schema.String.annotate({
  description: "The version token of the table",
  identifier: "VersionToken",
});

const SchemaV2Field_1 = Schema.Struct({
  Type: Schema.Union(
    [
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
    { mode: "oneOf" },
  ).annotate({
    description:
      "The field type. For primitive types, use a string (e.g., 'int', 'string', 'long'). For nested types, use an object (e.g., {'type': 'struct', 'fields': [...]} for struct, {'type': 'list', 'element-id': N, 'element': 'type'} for list, {'type': 'map', 'key-id': N, 'key': 'type', 'value-id': N, 'value': 'type'} for map).",
  }),
  Required: Schema.Boolean.annotate({
    description:
      "A Boolean value that specifies whether values are required for each row in this field",
  }),
  Doc: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional documentation for the field",
    }),
  ),
  Id: Schema.Number.annotate({
    description: "The unique identifier for the field",
  }).check(Schema.isInt()),
  Name: Schema.String.annotate({ description: "The name of the field" }),
}).annotate({
  description:
    "Contains details about a schema field for an Iceberg table that supports nested types (struct, list, map)",
  identifier: "SchemaV2Field_1",
});

const SchemaV2FieldList_1 = Schema.Array(SchemaV2Field_1).annotate({
  description: "List of schema fields that support nested types",
  identifier: "SchemaV2FieldList_1",
});

const IcebergSchemaV2_1 = Schema.Struct({
  SchemaV2FieldList: SchemaV2FieldList_1,
  SchemaV2FieldType: Schema.Literal("struct").annotate({
    description: "The type of the top-level schema, which is always 'struct'",
  }),
  SchemaId: Schema.optionalKey(
    Schema.Number.annotate({
      description: "An optional unique identifier for the schema",
    }).check(Schema.isInt()),
  ),
  IdentifierFieldIds: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description:
    "Contains details about the schema version 2 (V2) for an Iceberg table that supports Apache Iceberg Nested Types (struct, list, map). Primitive types are also supported.",
  identifier: "IcebergSchemaV2_1",
});

const TableProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({
  description:
    "Iceberg table properties (e.g., format-version, write.parquet.compression-codec)",
  identifier: "TableProperties_1",
});

const IcebergMetadata_1 = Schema.Struct({
  IcebergSchema: Schema.optionalKey(IcebergSchema),
  IcebergSortOrder: Schema.optionalKey(IcebergSortOrder),
  IcebergSchemaV2: Schema.optionalKey(IcebergSchemaV2_1),
  IcebergPartitionSpec: Schema.optionalKey(IcebergPartitionSpec),
  TableProperties: Schema.optionalKey(TableProperties_1),
}).annotate({
  description:
    "Contains details about the metadata for an Iceberg table. Specify either IcebergSchema (for simple flat schemas with primitive types only) or IcebergSchemaV2 (for schemas with nested types like struct, list, map), but not both.",
  identifier: "IcebergMetadata_1",
});

export type AWSTableProps = typeof AWSTablePropsSchema.Type;

export const AWSTableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "s3tables",
  resource: "table",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["TableBucketARN"],
      ["OpenTableFormat"],
      ["IcebergMetadata"],
      ["WithoutMetadata"],
      ["StorageClassConfiguration"],
    ],
  },
  primaryIdentifier: ["/properties/TableARN"],
});

export const AWSTablePropsSchema = annotateResourceSchema(
  Schema.Struct({
    WithoutMetadata: Schema.optionalKey(WithoutMetadata),
    StorageClassConfiguration: Schema.optionalKey(StorageClassConfiguration),
    Compaction: Schema.optionalKey(Compaction),
    Namespace: Namespace,
    TableName: TableName,
    TableBucketARN: TableBucketARN,
    OpenTableFormat: OpenTableFormat,
    IcebergMetadata: Schema.optionalKey(IcebergMetadata),
    SnapshotManagement: Schema.optionalKey(SnapshotManagement),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSTableResourceSchema,
);

export type AWSTableOutputs = typeof AWSTableOutputsSchema.Type;

export const AWSTableOutputsSchema = Schema.Struct({
  TableARN: Schema.optionalKey(TableARN),
  WarehouseLocation: Schema.optionalKey(WarehouseLocation),
  VersionToken: Schema.optionalKey(VersionToken),
});

export type AWSTableRequest = typeof AWSTableRequestSchema.Type;

export const AWSTableRequestSchema = Schema.Struct({
  WithoutMetadata: Schema.optionalKey(WithoutMetadata),
  StorageClassConfiguration: Schema.optionalKey(StorageClassConfiguration),
  Compaction: Schema.optionalKey(Compaction),
  Namespace: Namespace,
  TableName: TableName,
  TableBucketARN: TableBucketARN,
  OpenTableFormat: OpenTableFormat,
  IcebergMetadata: Schema.optionalKey(IcebergMetadata_1),
  SnapshotManagement: Schema.optionalKey(SnapshotManagement),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3tables"),
  resource: Schema.tag("table"),
});

/**
 * The AWSTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTableResource<
  Props = AWSTableProps,
> extends ResourceDeclaration<typeof AWSTableResourceTypeSchema.Type, Props> {
  /**
   * The TableARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableARN() {
    return this.readOutput(
      "TableARN",
      Schema.requiredKey(AWSTableOutputsSchema.fields.TableARN),
    );
  }
  /**
   * The WarehouseLocation getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WarehouseLocation() {
    return this.readOutput(
      "WarehouseLocation",
      Schema.requiredKey(AWSTableOutputsSchema.fields.WarehouseLocation),
    );
  }
  /**
   * The VersionToken getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionToken() {
    return this.readOutput(
      "VersionToken",
      Schema.requiredKey(AWSTableOutputsSchema.fields.VersionToken),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTableOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTableDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTableResource(fields);
}

/**
 * The AWSTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTable = Effect.fn("AWSTable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTablePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTableResourceTypeSchema, {
    propsSchema: AWSTablePropsSchema,
    requestSchema: AWSTableRequestSchema,
    outputsSchema: AWSTableOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTableResource = createAWSTableDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
