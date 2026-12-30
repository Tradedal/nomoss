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
  new globalThis.RegExp("[a-z][a-z0-9\\-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    "u",
  ),
);

const TelemetryPipelineConfiguration = Schema.Struct({
  Body: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(24000),
  ),
}).annotate({ identifier: "TelemetryPipelineConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Configuration: TelemetryPipelineConfiguration,
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(28),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource",
      })
      .check(Schema.isUnique()),
  ),
});

const TelemetryPipelineStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "UPDATING",
  "DELETING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
]).annotate({ identifier: "TelemetryPipelineStatus" });

const TelemetryPipelineStatusReason = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TelemetryPipelineStatusReason" });

const TelemetryPipeline = Schema.Struct({
  CreatedTimeStamp: Schema.optionalKey(Schema.Finite),
  LastUpdateTimeStamp: Schema.optionalKey(Schema.Finite),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_2,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(28),
      resourcePattern_1,
    ),
  ),
  Configuration: Schema.optionalKey(TelemetryPipelineConfiguration),
  Status: Schema.optionalKey(TelemetryPipelineStatus),
  StatusReason: Schema.optionalKey(TelemetryPipelineStatusReason),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({ identifier: "TelemetryPipeline" });

export type AWSTelemetryPipelinesProps =
  typeof AWSTelemetryPipelinesPropsSchema.Type;

export const AWSTelemetryPipelinesResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "observabilityadmin",
    resource: "telemetrypipelines",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/PipelineIdentifier"],
  });

export const AWSTelemetryPipelinesPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTelemetryPipelinesResourceSchema,
);

export type AWSTelemetryPipelinesOutputs =
  typeof AWSTelemetryPipelinesOutputsSchema.Type;

export const AWSTelemetryPipelinesOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_2,
    ),
  ),
  Pipeline: Schema.optionalKey(TelemetryPipeline),
  PipelineIdentifier: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  Status: Schema.optionalKey(TelemetryPipelineStatus),
  StatusReason: Schema.optionalKey(TelemetryPipelineStatusReason),
});

export type AWSTelemetryPipelinesRequest =
  typeof AWSTelemetryPipelinesRequestSchema.Type;

export const AWSTelemetryPipelinesRequestSchema = ResourceInputProperties;

/**
 * The AWSTelemetryPipelinesResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTelemetryPipelinesResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("observabilityadmin"),
  resource: Schema.tag("telemetrypipelines"),
});

/**
 * The AWSTelemetryPipelinesResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTelemetryPipelinesResource<
  Props = AWSTelemetryPipelinesProps,
> extends ResourceDeclaration<
  typeof AWSTelemetryPipelinesResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTelemetryPipelinesOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Pipeline getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Pipeline() {
    return this.readOutput(
      "Pipeline",
      Schema.requiredKey(AWSTelemetryPipelinesOutputsSchema.fields.Pipeline),
    );
  }
  /**
   * The PipelineIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PipelineIdentifier() {
    return this.readOutput(
      "PipelineIdentifier",
      Schema.requiredKey(
        AWSTelemetryPipelinesOutputsSchema.fields.PipelineIdentifier,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTelemetryPipelinesOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(
        AWSTelemetryPipelinesOutputsSchema.fields.StatusReason,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTelemetryPipelinesOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTelemetryPipelinesOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTelemetryPipelinesDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTelemetryPipelinesDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTelemetryPipelinesResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTelemetryPipelinesResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTelemetryPipelinesResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTelemetryPipelinesResource(fields);
}

/**
 * The AWSTelemetryPipelines function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTelemetryPipelines = Effect.fn("AWSTelemetryPipelines")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTelemetryPipelinesProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTelemetryPipelinesPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTelemetryPipelinesResourceTypeSchema,
      {
        propsSchema: AWSTelemetryPipelinesPropsSchema,
        requestSchema: AWSTelemetryPipelinesRequestSchema,
        outputsSchema: AWSTelemetryPipelinesOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTelemetryPipelinesResource =
      createAWSTelemetryPipelinesDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
