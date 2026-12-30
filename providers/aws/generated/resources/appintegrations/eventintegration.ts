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
  new globalThis.RegExp("^aws\\.(partner\\/.*|cases)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/\\._\\-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const EventFilter = Schema.Struct({
  Source: Schema.String.annotate({
    description: "The source of the events.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
}).annotate({ identifier: "EventFilter" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A key to identify the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "Corresponding tag value for the key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The event integration description.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the event integration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  EventBridgeBus: Schema.String.annotate({
    description: "The Amazon Eventbridge bus for the event integration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  EventFilter: EventFilter,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the event integration.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSEventIntegrationProps =
  typeof AWSEventIntegrationPropsSchema.Type;

export const AWSEventIntegrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appintegrations",
    resource: "eventintegration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["EventBridgeBus"], ["EventFilter"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSEventIntegrationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventIntegrationResourceSchema,
);

export type AWSEventIntegrationOutputs =
  typeof AWSEventIntegrationOutputsSchema.Type;

export const AWSEventIntegrationOutputsSchema = Schema.Struct({
  EventIntegrationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the event integration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the event integration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
});

export type AWSEventIntegrationRequest =
  typeof AWSEventIntegrationRequestSchema.Type;

export const AWSEventIntegrationRequestSchema = ResourceInputProperties;

/**
 * The AWSEventIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appintegrations"),
  resource: Schema.tag("eventintegration"),
});

/**
 * The AWSEventIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventIntegrationResource<
  Props = AWSEventIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSEventIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The EventIntegrationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventIntegrationArn() {
    return this.readOutput(
      "EventIntegrationArn",
      Schema.requiredKey(
        AWSEventIntegrationOutputsSchema.fields.EventIntegrationArn,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSEventIntegrationOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventIntegrationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventIntegrationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventIntegrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventIntegrationResource(fields);
}

/**
 * The AWSEventIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventIntegration = Effect.fn("AWSEventIntegration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEventIntegrationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEventIntegrationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEventIntegrationResourceTypeSchema,
      {
        propsSchema: AWSEventIntegrationPropsSchema,
        requestSchema: AWSEventIntegrationRequestSchema,
        outputsSchema: AWSEventIntegrationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEventIntegrationResource =
      createAWSEventIntegrationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
