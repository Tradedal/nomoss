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

const RecordingStrategy = Schema.Struct({ UseOnly: Schema.String }).annotate({
  identifier: "RecordingStrategy",
});

const ExclusionByResourceTypes = Schema.Struct({
  ResourceTypes: Schema.Array(Schema.String).check(Schema.isUnique()),
}).annotate({ identifier: "ExclusionByResourceTypes" });

const RecordingGroup = Schema.Struct({
  IncludeGlobalResourceTypes: Schema.optionalKey(Schema.Boolean),
  ResourceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  RecordingStrategy: Schema.optionalKey(RecordingStrategy),
  ExclusionByResourceTypes: Schema.optionalKey(ExclusionByResourceTypes),
  AllSupported: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RecordingGroup" });

const RecordingModeOverride = Schema.Struct({
  ResourceTypes: Schema.Array(Schema.String).check(Schema.isUnique()),
  RecordingFrequency: Schema.String,
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RecordingModeOverride" });

const RecordingMode = Schema.Struct({
  RecordingModeOverrides: Schema.optionalKey(
    Schema.Array(RecordingModeOverride).check(Schema.isUnique()),
  ),
  RecordingFrequency: Schema.String,
}).annotate({ identifier: "RecordingMode" });

const ResourceInputProperties = Schema.Struct({
  RecordingGroup: Schema.optionalKey(RecordingGroup),
  RecordingMode: Schema.optionalKey(RecordingMode),
  RoleARN: Schema.String,
  Name: Schema.optionalKey(Schema.String),
});

export type AWSConfigurationRecorderProps =
  typeof AWSConfigurationRecorderPropsSchema.Type;

export const AWSConfigurationRecorderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "configurationrecorder",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConfigurationRecorderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfigurationRecorderResourceSchema,
);

export type AWSConfigurationRecorderOutputs =
  typeof AWSConfigurationRecorderOutputsSchema.Type;

export const AWSConfigurationRecorderOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSConfigurationRecorderRequest =
  typeof AWSConfigurationRecorderRequestSchema.Type;

export const AWSConfigurationRecorderRequestSchema = ResourceInputProperties;

/**
 * The AWSConfigurationRecorderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationRecorderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("configurationrecorder"),
});

/**
 * The AWSConfigurationRecorderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationRecorderResource<
  Props = AWSConfigurationRecorderProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationRecorderResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConfigurationRecorderOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSConfigurationRecorderOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfigurationRecorderOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationRecorderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationRecorderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationRecorderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationRecorderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationRecorderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationRecorderResource(fields);
}

/**
 * The AWSConfigurationRecorder function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationRecorder = Effect.fn("AWSConfigurationRecorder")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationRecorderProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSConfigurationRecorderPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationRecorderResourceTypeSchema,
      {
        propsSchema: AWSConfigurationRecorderPropsSchema,
        requestSchema: AWSConfigurationRecorderRequestSchema,
        outputsSchema: AWSConfigurationRecorderOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationRecorderResource =
      createAWSConfigurationRecorderDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
