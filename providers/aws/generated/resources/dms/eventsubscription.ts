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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  SourceType: Schema.optionalKey(Schema.String),
  EventCategories: Schema.optionalKey(Schema.Array(Schema.String)),
  Enabled: Schema.optionalKey(Schema.Boolean),
  SubscriptionName: Schema.optionalKey(Schema.String),
  SnsTopicArn: Schema.String,
  SourceIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSEventSubscriptionProps =
  typeof AWSEventSubscriptionPropsSchema.Type;

export const AWSEventSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "eventsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SubscriptionName"], ["SourceIds"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEventSubscriptionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventSubscriptionResourceSchema,
);

export type AWSEventSubscriptionOutputs =
  typeof AWSEventSubscriptionOutputsSchema.Type;

export const AWSEventSubscriptionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSEventSubscriptionRequest =
  typeof AWSEventSubscriptionRequestSchema.Type;

export const AWSEventSubscriptionRequestSchema = ResourceInputProperties;

/**
 * The AWSEventSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("eventsubscription"),
});

/**
 * The AWSEventSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventSubscriptionResource<
  Props = AWSEventSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSEventSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEventSubscriptionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventSubscriptionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventSubscriptionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventSubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventSubscriptionResource(fields);
}

/**
 * The AWSEventSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventSubscription = Effect.fn("AWSEventSubscription")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEventSubscriptionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEventSubscriptionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEventSubscriptionResourceTypeSchema,
      {
        propsSchema: AWSEventSubscriptionPropsSchema,
        requestSchema: AWSEventSubscriptionRequestSchema,
        outputsSchema: AWSEventSubscriptionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEventSubscriptionResource =
      createAWSEventSubscriptionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
