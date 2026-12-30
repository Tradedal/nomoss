// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const RecordColumn = Schema.Struct({
  Mapping: Schema.optionalKey(Schema.String),
  SqlType: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "RecordColumn" });

const JSONMappingParameters = Schema.Struct({
  RecordRowPath: Schema.String,
}).annotate({ identifier: "JSONMappingParameters" });

const CSVMappingParameters = Schema.Struct({
  RecordRowDelimiter: Schema.String,
  RecordColumnDelimiter: Schema.String,
}).annotate({ identifier: "CSVMappingParameters" });

const MappingParameters = Schema.Struct({
  JSONMappingParameters: Schema.optionalKey(JSONMappingParameters),
  CSVMappingParameters: Schema.optionalKey(CSVMappingParameters),
}).annotate({ identifier: "MappingParameters" });

const RecordFormat = Schema.Struct({
  MappingParameters: Schema.optionalKey(MappingParameters),
  RecordFormatType: Schema.String,
}).annotate({ identifier: "RecordFormat" });

const ReferenceSchema = Schema.Struct({
  RecordEncoding: Schema.optionalKey(Schema.String),
  RecordColumns: Schema.Array(RecordColumn),
  RecordFormat: RecordFormat,
}).annotate({ identifier: "ReferenceSchema" });

const S3ReferenceDataSource = Schema.Struct({
  BucketARN: Schema.String,
  FileKey: Schema.String,
  ReferenceRoleARN: Schema.String,
}).annotate({ identifier: "S3ReferenceDataSource" });

const ReferenceDataSource = Schema.Struct({
  ReferenceSchema: ReferenceSchema,
  TableName: Schema.optionalKey(Schema.String),
  S3ReferenceDataSource: Schema.optionalKey(S3ReferenceDataSource),
}).annotate({ identifier: "ReferenceDataSource" });

const ResourceInputProperties = Schema.Struct({
  ApplicationName: Schema.String,
  ReferenceDataSource: ReferenceDataSource,
});

export type AWSApplicationReferenceDataSourceProps =
  typeof AWSApplicationReferenceDataSourcePropsSchema.Type;

export const AWSApplicationReferenceDataSourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kinesisanalytics",
    resource: "applicationreferencedatasource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSApplicationReferenceDataSourcePropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSApplicationReferenceDataSourceResourceSchema,
  );

export type AWSApplicationReferenceDataSourceOutputs =
  typeof AWSApplicationReferenceDataSourceOutputsSchema.Type;

export const AWSApplicationReferenceDataSourceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSApplicationReferenceDataSourceRequest =
  typeof AWSApplicationReferenceDataSourceRequestSchema.Type;

export const AWSApplicationReferenceDataSourceRequestSchema =
  ResourceInputProperties;

/**
 * The AWSApplicationReferenceDataSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationReferenceDataSourceResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("kinesisanalytics"),
    resource: Schema.tag("applicationreferencedatasource"),
  });

/**
 * The AWSApplicationReferenceDataSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationReferenceDataSourceResource<
  Props = AWSApplicationReferenceDataSourceProps,
> extends ResourceDeclaration<
  typeof AWSApplicationReferenceDataSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSApplicationReferenceDataSourceOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSApplicationReferenceDataSourceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApplicationReferenceDataSourceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationReferenceDataSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationReferenceDataSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSApplicationReferenceDataSourceResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationReferenceDataSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationReferenceDataSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationReferenceDataSourceResource(fields);
}

/**
 * The AWSApplicationReferenceDataSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationReferenceDataSource = Effect.fn(
  "AWSApplicationReferenceDataSource",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationReferenceDataSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSApplicationReferenceDataSourcePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationReferenceDataSourceResourceTypeSchema,
    {
      propsSchema: AWSApplicationReferenceDataSourcePropsSchema,
      requestSchema: AWSApplicationReferenceDataSourceRequestSchema,
      outputsSchema: AWSApplicationReferenceDataSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationReferenceDataSourceResource =
    createAWSApplicationReferenceDataSourceDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
