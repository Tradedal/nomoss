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
  new globalThis.RegExp("[a-zA-Z0-9.\\-_]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9!_.*'()/{}:-]*\\/", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\s\\[\\]_,.'/:-]*", "u"),
);

const ServiceManagedS3 = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "ServiceManagedS3",
});

const CustomerManagedS3 = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
  KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "CustomerManagedS3" });

const CustomerManagedS3Storage = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "CustomerManagedS3Storage" });

const IotSiteWiseMultiLayerStorage = Schema.Struct({
  CustomerManagedS3Storage: Schema.optionalKey(CustomerManagedS3Storage),
}).annotate({ identifier: "IotSiteWiseMultiLayerStorage" });

const DatastoreStorage = Schema.Struct({
  ServiceManagedS3: Schema.optionalKey(ServiceManagedS3),
  CustomerManagedS3: Schema.optionalKey(CustomerManagedS3),
  IotSiteWiseMultiLayerStorage: Schema.optionalKey(
    IotSiteWiseMultiLayerStorage,
  ),
}).annotate({ identifier: "DatastoreStorage" });

const Partition = Schema.Struct({
  AttributeName: Schema.String.check(resourcePattern_3),
}).annotate({ identifier: "Partition" });

const TimestampPartition = Schema.Struct({
  AttributeName: Schema.String.check(resourcePattern_3),
  TimestampFormat: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
}).annotate({ identifier: "TimestampPartition" });

const DatastorePartition = Schema.Struct({
  Partition: Schema.optionalKey(Partition),
  TimestampPartition: Schema.optionalKey(TimestampPartition),
}).annotate({ identifier: "DatastorePartition" });

const DatastorePartitions = Schema.Struct({
  Partitions: Schema.optionalKey(
    Schema.Array(DatastorePartition).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(25),
    ),
  ),
}).annotate({ identifier: "DatastorePartitions" });

const JsonConfiguration = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "JsonConfiguration",
});

const Column = Schema.Struct({
  Type: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "Column" });

const SchemaDefinition = Schema.Struct({
  Columns: Schema.optionalKey(
    Schema.Array(Column).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
}).annotate({ identifier: "SchemaDefinition" });

const ParquetConfiguration = Schema.Struct({
  SchemaDefinition: Schema.optionalKey(SchemaDefinition),
}).annotate({ identifier: "ParquetConfiguration" });

const FileFormatConfiguration = Schema.Struct({
  JsonConfiguration: Schema.optionalKey(JsonConfiguration),
  ParquetConfiguration: Schema.optionalKey(ParquetConfiguration),
}).annotate({ identifier: "FileFormatConfiguration" });

const RetentionPeriod = Schema.Struct({
  NumberOfDays: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  Unlimited: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RetentionPeriod" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DatastoreStorage: Schema.optionalKey(DatastoreStorage),
  DatastoreName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  DatastorePartitions: Schema.optionalKey(DatastorePartitions),
  FileFormatConfiguration: Schema.optionalKey(FileFormatConfiguration),
  RetentionPeriod: Schema.optionalKey(RetentionPeriod),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
});

export type AWSDatastoreProps = typeof AWSDatastorePropsSchema.Type;

export const AWSDatastoreResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotanalytics",
  resource: "datastore",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatastoreName"]],
  },
  primaryIdentifier: ["/properties/DatastoreName"],
});

export const AWSDatastorePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatastoreResourceSchema,
);

export type AWSDatastoreOutputs = typeof AWSDatastoreOutputsSchema.Type;

export const AWSDatastoreOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  DatastoreName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSDatastoreRequest = typeof AWSDatastoreRequestSchema.Type;

export const AWSDatastoreRequestSchema = ResourceInputProperties;

/**
 * The AWSDatastoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatastoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotanalytics"),
  resource: Schema.tag("datastore"),
});

/**
 * The AWSDatastoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatastoreResource<
  Props = AWSDatastoreProps,
> extends ResourceDeclaration<
  typeof AWSDatastoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDatastoreOutputsSchema.fields.Id),
    );
  }
  /**
   * The DatastoreName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreName() {
    return this.readOutput(
      "DatastoreName",
      Schema.requiredKey(AWSDatastoreOutputsSchema.fields.DatastoreName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatastoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDatastoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatastoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatastoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatastoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatastoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatastoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatastoreResource(fields);
}

/**
 * The AWSDatastore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDatastore = Effect.fn("AWSDatastore")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatastoreProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatastorePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatastoreResourceTypeSchema,
    {
      propsSchema: AWSDatastorePropsSchema,
      requestSchema: AWSDatastoreRequestSchema,
      outputsSchema: AWSDatastoreOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatastoreResource = createAWSDatastoreDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
