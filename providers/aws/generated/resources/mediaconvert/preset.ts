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

export type AWSPresetProps = typeof AWSPresetPropsSchema.Type;

export const AWSPresetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediaconvert",
  resource: "preset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSPresetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Category: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    SettingsJson: Schema.Record(Schema.String, ResourceInputJsonSchema),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSPresetResourceSchema,
);

export type AWSPresetOutputs = typeof AWSPresetOutputsSchema.Type;

export const AWSPresetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSPresetRequest = typeof AWSPresetRequestSchema.Type;

export const AWSPresetRequestSchema = Schema.Struct({
  Category: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  SettingsJson: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSPresetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPresetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconvert"),
  resource: Schema.tag("preset"),
});

/**
 * The AWSPresetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPresetResource<
  Props = AWSPresetProps,
> extends ResourceDeclaration<typeof AWSPresetResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPresetOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPresetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPresetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPresetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPresetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPresetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPresetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPresetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPresetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPresetResource(fields);
}

/**
 * The AWSPreset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPreset = Effect.fn("AWSPreset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPresetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPresetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPresetResourceTypeSchema,
    {
      propsSchema: AWSPresetPropsSchema,
      requestSchema: AWSPresetRequestSchema,
      outputsSchema: AWSPresetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPresetResource = createAWSPresetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
