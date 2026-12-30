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

const InputSchema = Schema.Struct({
  RecordEncoding: Schema.optionalKey(Schema.String),
  RecordColumns: Schema.Array(RecordColumn),
  RecordFormat: RecordFormat,
}).annotate({ identifier: "InputSchema" });

const KinesisStreamsInput = Schema.Struct({
  ResourceARN: Schema.String,
  RoleARN: Schema.String,
}).annotate({ identifier: "KinesisStreamsInput" });

const KinesisFirehoseInput = Schema.Struct({
  ResourceARN: Schema.String,
  RoleARN: Schema.String,
}).annotate({ identifier: "KinesisFirehoseInput" });

const InputLambdaProcessor = Schema.Struct({
  ResourceARN: Schema.String,
  RoleARN: Schema.String,
}).annotate({ identifier: "InputLambdaProcessor" });

const InputProcessingConfiguration = Schema.Struct({
  InputLambdaProcessor: Schema.optionalKey(InputLambdaProcessor),
}).annotate({ identifier: "InputProcessingConfiguration" });

const InputParallelism = Schema.Struct({
  Count: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "InputParallelism" });

const Input = Schema.Struct({
  NamePrefix: Schema.String,
  InputSchema: InputSchema,
  KinesisStreamsInput: Schema.optionalKey(KinesisStreamsInput),
  KinesisFirehoseInput: Schema.optionalKey(KinesisFirehoseInput),
  InputProcessingConfiguration: Schema.optionalKey(
    InputProcessingConfiguration,
  ),
  InputParallelism: Schema.optionalKey(InputParallelism),
}).annotate({ identifier: "Input" });

const ResourceInputProperties = Schema.Struct({
  ApplicationName: Schema.optionalKey(Schema.String),
  Inputs: Schema.Array(Input),
  ApplicationDescription: Schema.optionalKey(Schema.String),
  ApplicationCode: Schema.optionalKey(Schema.String),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "kinesisanalytics",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesisanalytics"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
