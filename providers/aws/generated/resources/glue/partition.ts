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
  SortOrder: Schema.optionalKey(Schema.Int),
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

const ResourceInputItems_5 = Schema.Array(Schema.String);

const PartitionInput = Schema.Struct({
  StorageDescriptor: Schema.optionalKey(StorageDescriptor),
  Values: ResourceInputItems_5,
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
}).annotate({ identifier: "PartitionInput" });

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

const PartitionInput_1 = Schema.Struct({
  StorageDescriptor: Schema.optionalKey(StorageDescriptor_1),
  Values: ResourceInputItems_5,
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
}).annotate({ identifier: "PartitionInput_1" });

export type AWSPartitionProps = typeof AWSPartitionPropsSchema.Type;

export const AWSPartitionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "partition",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["TableName"], ["DatabaseName"], ["CatalogId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSPartitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DatabaseName: Schema.String,
    TableName: Schema.String,
    CatalogId: Schema.String,
    PartitionInput: PartitionInput,
  }),
  AWSPartitionResourceSchema,
);

export type AWSPartitionOutputs = typeof AWSPartitionOutputsSchema.Type;

export const AWSPartitionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSPartitionRequest = typeof AWSPartitionRequestSchema.Type;

export const AWSPartitionRequestSchema = Schema.Struct({
  DatabaseName: Schema.String,
  TableName: Schema.String,
  CatalogId: Schema.String,
  PartitionInput: PartitionInput_1,
});

/**
 * The AWSPartitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPartitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("partition"),
});

/**
 * The AWSPartitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPartitionResource<
  Props = AWSPartitionProps,
> extends ResourceDeclaration<
  typeof AWSPartitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPartitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPartitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPartitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPartitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPartitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPartitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPartitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPartitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPartitionResource(fields);
}

/**
 * The AWSPartition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPartition = Effect.fn("AWSPartition")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPartitionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPartitionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPartitionResourceTypeSchema,
    {
      propsSchema: AWSPartitionPropsSchema,
      requestSchema: AWSPartitionRequestSchema,
      outputsSchema: AWSPartitionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPartitionResource = createAWSPartitionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
