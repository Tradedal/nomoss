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
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^queue-[0-9a-f]{32}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^queueenv-[0-9a-f]{32}$", "u"),
);

const EnvironmentTemplateType = Schema.Literals(["JSON", "YAML"]).annotate({
  identifier: "EnvironmentTemplateType",
});

const ResourceInputProperties = Schema.Struct({
  FarmId: Schema.String.check(resourcePattern_1),
  Priority: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10000),
  ),
  QueueId: Schema.String.check(resourcePattern_2),
  Template: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(15000),
  ),
  TemplateType: EnvironmentTemplateType,
});

export type AWSQueueEnvironmentProps =
  typeof AWSQueueEnvironmentPropsSchema.Type;

export const AWSQueueEnvironmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "deadline",
    resource: "queueenvironment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FarmId"], ["QueueId"]],
    },
    primaryIdentifier: [
      "/properties/FarmId",
      "/properties/QueueId",
      "/properties/QueueEnvironmentId",
    ],
  });

export const AWSQueueEnvironmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSQueueEnvironmentResourceSchema,
);

export type AWSQueueEnvironmentOutputs =
  typeof AWSQueueEnvironmentOutputsSchema.Type;

export const AWSQueueEnvironmentOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  QueueEnvironmentId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  FarmId: Schema.String.check(resourcePattern_1),
  QueueId: Schema.String.check(resourcePattern_2),
});

export type AWSQueueEnvironmentRequest =
  typeof AWSQueueEnvironmentRequestSchema.Type;

export const AWSQueueEnvironmentRequestSchema = ResourceInputProperties;

/**
 * The AWSQueueEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("queueenvironment"),
});

/**
 * The AWSQueueEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueueEnvironmentResource<
  Props = AWSQueueEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSQueueEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSQueueEnvironmentOutputsSchema.fields.Name),
    );
  }
  /**
   * The QueueEnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueueEnvironmentId() {
    return this.readOutput(
      "QueueEnvironmentId",
      Schema.requiredKey(
        AWSQueueEnvironmentOutputsSchema.fields.QueueEnvironmentId,
      ),
    );
  }
  /**
   * The FarmId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FarmId() {
    return this.readOutput(
      "FarmId",
      AWSQueueEnvironmentOutputsSchema.fields.FarmId,
    );
  }
  /**
   * The QueueId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueueId() {
    return this.readOutput(
      "QueueId",
      AWSQueueEnvironmentOutputsSchema.fields.QueueId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQueueEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSQueueEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQueueEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueueEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQueueEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueueEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueueEnvironmentResource(fields);
}

/**
 * The AWSQueueEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueueEnvironment = Effect.fn("AWSQueueEnvironment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSQueueEnvironmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSQueueEnvironmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSQueueEnvironmentResourceTypeSchema,
      {
        propsSchema: AWSQueueEnvironmentPropsSchema,
        requestSchema: AWSQueueEnvironmentRequestSchema,
        outputsSchema: AWSQueueEnvironmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSQueueEnvironmentResource =
      createAWSQueueEnvironmentDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
