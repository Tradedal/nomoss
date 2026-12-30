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

const MLUserDataEncryption = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  MLUserDataEncryptionMode: Schema.String,
}).annotate({ identifier: "MLUserDataEncryption" });

const TransformEncryption = Schema.Struct({
  TaskRunSecurityConfigurationName: Schema.optionalKey(Schema.String),
  MLUserDataEncryption: Schema.optionalKey(MLUserDataEncryption),
}).annotate({ identifier: "TransformEncryption" });

const FindMatchesParameters = Schema.Struct({
  PrecisionRecallTradeoff: Schema.optionalKey(Schema.Finite),
  EnforceProvidedLabels: Schema.optionalKey(Schema.Boolean),
  PrimaryKeyColumnName: Schema.String,
  AccuracyCostTradeoff: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "FindMatchesParameters" });

const TransformParameters = Schema.Struct({
  TransformType: Schema.String,
  FindMatchesParameters: Schema.optionalKey(FindMatchesParameters),
}).annotate({ identifier: "TransformParameters" });

const GlueTables = Schema.Struct({
  ConnectionName: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.String,
  TableName: Schema.String,
  CatalogId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GlueTables" });

const InputRecordTables = Schema.Struct({
  GlueTables: Schema.optionalKey(Schema.Array(GlueTables)),
}).annotate({ identifier: "InputRecordTables" });

export type AWSMLTransformProps = typeof AWSMLTransformPropsSchema.Type;

export const AWSMLTransformResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "glue",
    resource: "mltransform",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InputRecordTables"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSMLTransformPropsSchema = annotateResourceSchema(
  Schema.Struct({
    MaxRetries: Schema.optionalKey(Schema.Int),
    Description: Schema.optionalKey(Schema.String),
    TransformEncryption: Schema.optionalKey(TransformEncryption),
    Timeout: Schema.optionalKey(Schema.Int),
    Name: Schema.optionalKey(Schema.String),
    Role: Schema.String,
    WorkerType: Schema.optionalKey(Schema.String),
    GlueVersion: Schema.optionalKey(Schema.String),
    TransformParameters: TransformParameters,
    InputRecordTables: InputRecordTables,
    NumberOfWorkers: Schema.optionalKey(Schema.Int),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    MaxCapacity: Schema.optionalKey(Schema.Finite),
  }),
  AWSMLTransformResourceSchema,
);

export type AWSMLTransformOutputs = typeof AWSMLTransformOutputsSchema.Type;

export const AWSMLTransformOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSMLTransformRequest = typeof AWSMLTransformRequestSchema.Type;

export const AWSMLTransformRequestSchema = Schema.Struct({
  MaxRetries: Schema.optionalKey(Schema.Int),
  Description: Schema.optionalKey(Schema.String),
  TransformEncryption: Schema.optionalKey(TransformEncryption),
  Timeout: Schema.optionalKey(Schema.Int),
  Name: Schema.optionalKey(Schema.String),
  Role: Schema.String,
  WorkerType: Schema.optionalKey(Schema.String),
  GlueVersion: Schema.optionalKey(Schema.String),
  TransformParameters: TransformParameters,
  InputRecordTables: InputRecordTables,
  NumberOfWorkers: Schema.optionalKey(Schema.Int),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  MaxCapacity: Schema.optionalKey(Schema.Finite),
});

/**
 * The AWSMLTransformResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMLTransformResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("mltransform"),
});

/**
 * The AWSMLTransformResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMLTransformResource<
  Props = AWSMLTransformProps,
> extends ResourceDeclaration<
  typeof AWSMLTransformResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMLTransformOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMLTransformOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMLTransformOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMLTransformDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMLTransformDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMLTransformResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMLTransformResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMLTransformResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMLTransformResource(fields);
}

/**
 * The AWSMLTransform function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMLTransform = Effect.fn("AWSMLTransform")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMLTransformProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMLTransformPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMLTransformResourceTypeSchema,
    {
      propsSchema: AWSMLTransformPropsSchema,
      requestSchema: AWSMLTransformRequestSchema,
      outputsSchema: AWSMLTransformOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMLTransformResource = createAWSMLTransformDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
