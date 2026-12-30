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
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[-._\\w]+$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  ConsumerArn: Schema.String.check(
    Schema.isMaxCodePoints(1600),
    resourcePattern_1,
  ),
  TrackerName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
});

export type AWSTrackerConsumerProps = typeof AWSTrackerConsumerPropsSchema.Type;

export const AWSTrackerConsumerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "location",
    resource: "trackerconsumer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TrackerName"], ["ConsumerArn"]],
    },
    primaryIdentifier: ["/properties/TrackerName", "/properties/ConsumerArn"],
  });

export const AWSTrackerConsumerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrackerConsumerResourceSchema,
);

export type AWSTrackerConsumerOutputs =
  typeof AWSTrackerConsumerOutputsSchema.Type;

export const AWSTrackerConsumerOutputsSchema = Schema.Struct({
  TrackerName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  ConsumerArn: Schema.String.check(
    Schema.isMaxCodePoints(1600),
    resourcePattern_1,
  ),
});

export type AWSTrackerConsumerRequest =
  typeof AWSTrackerConsumerRequestSchema.Type;

export const AWSTrackerConsumerRequestSchema = ResourceInputProperties;

/**
 * The AWSTrackerConsumerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrackerConsumerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("location"),
  resource: Schema.tag("trackerconsumer"),
});

/**
 * The AWSTrackerConsumerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrackerConsumerResource<
  Props = AWSTrackerConsumerProps,
> extends ResourceDeclaration<
  typeof AWSTrackerConsumerResourceTypeSchema.Type,
  Props
> {
  /**
   * The TrackerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrackerName() {
    return this.readOutput(
      "TrackerName",
      AWSTrackerConsumerOutputsSchema.fields.TrackerName,
    );
  }
  /**
   * The ConsumerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConsumerArn() {
    return this.readOutput(
      "ConsumerArn",
      AWSTrackerConsumerOutputsSchema.fields.ConsumerArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrackerConsumerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTrackerConsumerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrackerConsumerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrackerConsumerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrackerConsumerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrackerConsumerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrackerConsumerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrackerConsumerResource(fields);
}

/**
 * The AWSTrackerConsumer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrackerConsumer = Effect.fn("AWSTrackerConsumer")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTrackerConsumerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTrackerConsumerPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTrackerConsumerResourceTypeSchema,
      {
        propsSchema: AWSTrackerConsumerPropsSchema,
        requestSchema: AWSTrackerConsumerRequestSchema,
        outputsSchema: AWSTrackerConsumerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTrackerConsumerResource =
      createAWSTrackerConsumerDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
