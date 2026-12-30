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

const DestinationSchema = Schema.Struct({
  RecordFormatType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DestinationSchema" });

const LambdaOutput = Schema.Struct({
  ResourceARN: Schema.String,
  RoleARN: Schema.String,
}).annotate({ identifier: "LambdaOutput" });

const KinesisFirehoseOutput = Schema.Struct({
  ResourceARN: Schema.String,
  RoleARN: Schema.String,
}).annotate({ identifier: "KinesisFirehoseOutput" });

const KinesisStreamsOutput = Schema.Struct({
  ResourceARN: Schema.String,
  RoleARN: Schema.String,
}).annotate({ identifier: "KinesisStreamsOutput" });

const Output = Schema.Struct({
  DestinationSchema: DestinationSchema,
  LambdaOutput: Schema.optionalKey(LambdaOutput),
  KinesisFirehoseOutput: Schema.optionalKey(KinesisFirehoseOutput),
  KinesisStreamsOutput: Schema.optionalKey(KinesisStreamsOutput),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Output" });

const ResourceInputProperties = Schema.Struct({
  ApplicationName: Schema.String,
  Output: Output,
});

export type AWSApplicationOutputProps =
  typeof AWSApplicationOutputPropsSchema.Type;

export const AWSApplicationOutputResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kinesisanalytics",
    resource: "applicationoutput",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSApplicationOutputPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationOutputResourceSchema,
);

export type AWSApplicationOutputOutputs =
  typeof AWSApplicationOutputOutputsSchema.Type;

export const AWSApplicationOutputOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSApplicationOutputRequest =
  typeof AWSApplicationOutputRequestSchema.Type;

export const AWSApplicationOutputRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationOutputResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationOutputResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesisanalytics"),
  resource: Schema.tag("applicationoutput"),
});

/**
 * The AWSApplicationOutputResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationOutputResource<
  Props = AWSApplicationOutputProps,
> extends ResourceDeclaration<
  typeof AWSApplicationOutputResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApplicationOutputOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationOutputDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationOutputDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationOutputResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationOutputResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationOutputResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationOutputResource(fields);
}

/**
 * The AWSApplicationOutput function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationOutput = Effect.fn("AWSApplicationOutput")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSApplicationOutputProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSApplicationOutputPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSApplicationOutputResourceTypeSchema,
      {
        propsSchema: AWSApplicationOutputPropsSchema,
        requestSchema: AWSApplicationOutputRequestSchema,
        outputsSchema: AWSApplicationOutputOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSApplicationOutputResource =
      createAWSApplicationOutputDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
