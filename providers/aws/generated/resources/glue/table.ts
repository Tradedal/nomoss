// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ViewRepresentation = Schema.Struct({
  Dialect: Schema.optionalKey(Schema.String),
  ViewOriginalText: Schema.optionalKey(Schema.String),
  DialectVersion: Schema.optionalKey(Schema.String),
  ViewExpandedText: Schema.optionalKey(Schema.String),
  ValidationConnection: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ViewRepresentation" });

const ViewDefinition = Schema.Struct({
  Definer: Schema.optionalKey(Schema.String),
  SubObjects: Schema.optionalKey(Schema.Array(Schema.String)),
  Representations: Schema.optionalKey(Schema.Array(ViewRepresentation)),
  IsProtected: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ViewDefinition" });

const ResourceInputItems = Schema.Array(Schema.String);

const Column = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
  Name: Schema.String,
}).annotate({ identifier: "Column" });

const ResourceInputItems_1 = Schema.Array(Column);

const SerdeInfo = Schema.Struct({
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  SerializationLibrary: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SerdeInfo" });

const Order = Schema.Struct({
  Column: Schema.String,
  SortOrder: Schema.Int,
}).annotate({ identifier: "Order" });

const ResourceInputItems_2 = Schema.Array(Order);

const SchemaId = Schema.Struct({
  RegistryName: Schema.optionalKey(Schema.String),
  SchemaName: Schema.optionalKey(Schema.String),
  SchemaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SchemaId" });

const SchemaReference = Schema.Struct({
  SchemaId: Schema.optionalKey(SchemaId),
  SchemaVersionId: Schema.optionalKey(Schema.String),
  SchemaVersionNumber: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SchemaReference" });

const ResourceInputItems_3 = Schema.Array(Schema.String);

const ResourceInputItems_4 = Schema.Array(Schema.String);

const SkewedInfo = Schema.Struct({
  SkewedColumnValues: Schema.optionalKey(ResourceInputItems_3),
  SkewedColumnValueLocationMaps: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  SkewedColumnNames: Schema.optionalKey(ResourceInputItems_4),
}).annotate({ identifier: "SkewedInfo" });

const StorageDescriptor = Schema.Struct({
  StoredAsSubDirectories: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  BucketColumns: Schema.optionalKey(ResourceInputItems),
  NumberOfBuckets: Schema.optionalKey(Schema.Int),
  OutputFormat: Schema.optionalKey(Schema.String),
  Columns: Schema.optionalKey(ResourceInputItems_1),
  SerdeInfo: Schema.optionalKey(SerdeInfo),
  SortColumns: Schema.optionalKey(ResourceInputItems_2),
  Compressed: Schema.optionalKey(Schema.Boolean),
  SchemaReference: Schema.optionalKey(SchemaReference),
  SkewedInfo: Schema.optionalKey(SkewedInfo),
  InputFormat: Schema.optionalKey(Schema.String),
  Location: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StorageDescriptor" });

const TableIdentifier = Schema.Struct({
  DatabaseName: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  CatalogId: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TableIdentifier" });

const ResourceInputItems_5 = Schema.Array(Column);

const TableInput = Schema.Struct({
  Owner: Schema.optionalKey(Schema.String),
  ViewOriginalText: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  TableType: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  ViewDefinition: Schema.optionalKey(ViewDefinition),
  StorageDescriptor: Schema.optionalKey(StorageDescriptor),
  Retention: Schema.optionalKey(Schema.Int),
  Name: Schema.optionalKey(Schema.String),
  ViewExpandedText: Schema.optionalKey(Schema.String),
  TargetTable: Schema.optionalKey(TableIdentifier),
  PartitionKeys: Schema.optionalKey(ResourceInputItems_5),
}).annotate({ identifier: "TableInput" });

const IcebergSortField = Schema.Struct({
  NullOrder: Schema.String,
  Transform: Schema.String,
  Direction: Schema.String,
  SourceId: Schema.Int,
}).annotate({ identifier: "IcebergSortField" });

const IcebergSortOrder = Schema.Struct({
  OrderId: Schema.Int,
  Fields: Schema.Array(IcebergSortField),
}).annotate({ identifier: "IcebergSortOrder" });

const IcebergPartitionField = Schema.Struct({
  Transform: Schema.String,
  SourceId: Schema.Int,
  FieldId: Schema.optionalKey(Schema.Int),
  Name: Schema.String,
}).annotate({ identifier: "IcebergPartitionField" });

const IcebergPartitionSpec = Schema.Struct({
  SpecId: Schema.optionalKey(Schema.Int),
  Fields: Schema.Array(IcebergPartitionField),
}).annotate({ identifier: "IcebergPartitionSpec" });

const IcebergStructField = Schema.Struct({
  Doc: Schema.optionalKey(Schema.String),
  Type: Schema.String,
  Id: Schema.Int,
  Required: Schema.Boolean,
  Name: Schema.String,
}).annotate({ identifier: "IcebergStructField" });

const IcebergSchema = Schema.Struct({
  SchemaId: Schema.optionalKey(Schema.Int),
  Type: Schema.optionalKey(Schema.String),
  Fields: Schema.Array(IcebergStructField),
  IdentifierFieldIds: Schema.optionalKey(Schema.Array(Schema.Int)),
}).annotate({ identifier: "IcebergSchema" });

const IcebergTableInput = Schema.Struct({
  WriteOrder: Schema.optionalKey(IcebergSortOrder),
  Properties: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  PartitionSpec: Schema.optionalKey(IcebergPartitionSpec),
  Schema: IcebergSchema,
  Location: Schema.String,
}).annotate({ identifier: "IcebergTableInput" });

const MetadataOperation = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "MetadataOperation",
});

const IcebergInput = Schema.Struct({
  IcebergTableInput: Schema.optionalKey(IcebergTableInput),
  MetadataOperation: Schema.optionalKey(MetadataOperation),
  Version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IcebergInput" });

const OpenTableFormatInput = Schema.Struct({
  IcebergInput: Schema.optionalKey(IcebergInput),
}).annotate({ identifier: "OpenTableFormatInput" });

const SerdeInfo_1 = Schema.Struct({
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  SerializationLibrary: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SerdeInfo_1" });

const SkewedInfo_1 = Schema.Struct({
  SkewedColumnValues: Schema.optionalKey(ResourceInputItems_3),
  SkewedColumnValueLocationMaps: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  SkewedColumnNames: Schema.optionalKey(ResourceInputItems_4),
}).annotate({ identifier: "SkewedInfo_1" });

const StorageDescriptor_1 = Schema.Struct({
  StoredAsSubDirectories: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  BucketColumns: Schema.optionalKey(ResourceInputItems),
  NumberOfBuckets: Schema.optionalKey(Schema.Int),
  OutputFormat: Schema.optionalKey(Schema.String),
  Columns: Schema.optionalKey(ResourceInputItems_1),
  SerdeInfo: Schema.optionalKey(SerdeInfo_1),
  SortColumns: Schema.optionalKey(ResourceInputItems_2),
  Compressed: Schema.optionalKey(Schema.Boolean),
  SchemaReference: Schema.optionalKey(SchemaReference),
  SkewedInfo: Schema.optionalKey(SkewedInfo_1),
  InputFormat: Schema.optionalKey(Schema.String),
  Location: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StorageDescriptor_1" });

const TableInput_1 = Schema.Struct({
  Owner: Schema.optionalKey(Schema.String),
  ViewOriginalText: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  TableType: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  ViewDefinition: Schema.optionalKey(ViewDefinition),
  StorageDescriptor: Schema.optionalKey(StorageDescriptor_1),
  Retention: Schema.optionalKey(Schema.Int),
  Name: Schema.optionalKey(Schema.String),
  ViewExpandedText: Schema.optionalKey(Schema.String),
  TargetTable: Schema.optionalKey(TableIdentifier),
  PartitionKeys: Schema.optionalKey(ResourceInputItems_5),
}).annotate({ identifier: "TableInput_1" });

const IcebergTableInput_1 = Schema.Struct({
  WriteOrder: Schema.optionalKey(IcebergSortOrder),
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  PartitionSpec: Schema.optionalKey(IcebergPartitionSpec),
  Schema: IcebergSchema,
  Location: Schema.String,
}).annotate({ identifier: "IcebergTableInput_1" });

const IcebergInput_1 = Schema.Struct({
  IcebergTableInput: Schema.optionalKey(IcebergTableInput_1),
  MetadataOperation: Schema.optionalKey(MetadataOperation),
  Version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IcebergInput_1" });

const OpenTableFormatInput_1 = Schema.Struct({
  IcebergInput: Schema.optionalKey(IcebergInput_1),
}).annotate({ identifier: "OpenTableFormatInput_1" });

export type AWSTableProps = typeof AWSTablePropsSchema.Type;

export const AWSTableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "table",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["DatabaseName"], ["CatalogId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSTablePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DatabaseName: Schema.String,
    TableInput: Schema.optionalKey(TableInput),
    OpenTableFormatInput: Schema.optionalKey(OpenTableFormatInput),
    CatalogId: Schema.String,
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSTableResourceSchema,
);

export type AWSTableOutputs = typeof AWSTableOutputsSchema.Type;

export const AWSTableOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSTableRequest = typeof AWSTableRequestSchema.Type;

export const AWSTableRequestSchema = Schema.Struct({
  DatabaseName: Schema.String,
  TableInput: Schema.optionalKey(TableInput_1),
  OpenTableFormatInput: Schema.optionalKey(OpenTableFormatInput_1),
  CatalogId: Schema.String,
  Name: Schema.optionalKey(Schema.String),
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
  service: Schema.tag("glue"),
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
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTableOutputsSchema.fields.Id),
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
