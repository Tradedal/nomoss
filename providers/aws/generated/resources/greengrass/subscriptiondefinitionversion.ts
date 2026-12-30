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

const Subscription = Schema.Struct({
  Target: Schema.String,
  Id: Schema.String,
  Source: Schema.String,
  Subject: Schema.String,
}).annotate({ identifier: "Subscription" });

const ResourceInputProperties = Schema.Struct({
  SubscriptionDefinitionId: Schema.String,
  Subscriptions: Schema.Array(Subscription),
});

export type AWSSubscriptionDefinitionVersionProps =
  typeof AWSSubscriptionDefinitionVersionPropsSchema.Type;

export const AWSSubscriptionDefinitionVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "subscriptiondefinitionversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Subscriptions"], ["SubscriptionDefinitionId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSubscriptionDefinitionVersionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSSubscriptionDefinitionVersionResourceSchema,
  );

export type AWSSubscriptionDefinitionVersionOutputs =
  typeof AWSSubscriptionDefinitionVersionOutputsSchema.Type;

export const AWSSubscriptionDefinitionVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSubscriptionDefinitionVersionRequest =
  typeof AWSSubscriptionDefinitionVersionRequestSchema.Type;

export const AWSSubscriptionDefinitionVersionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSSubscriptionDefinitionVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubscriptionDefinitionVersionResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("greengrass"),
    resource: Schema.tag("subscriptiondefinitionversion"),
  },
);

/**
 * The AWSSubscriptionDefinitionVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubscriptionDefinitionVersionResource<
  Props = AWSSubscriptionDefinitionVersionProps,
> extends ResourceDeclaration<
  typeof AWSSubscriptionDefinitionVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSSubscriptionDefinitionVersionOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSSubscriptionDefinitionVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSubscriptionDefinitionVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSubscriptionDefinitionVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubscriptionDefinitionVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSubscriptionDefinitionVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriptionDefinitionVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubscriptionDefinitionVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubscriptionDefinitionVersionResource(fields);
}

/**
 * The AWSSubscriptionDefinitionVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubscriptionDefinitionVersion = Effect.fn(
  "AWSSubscriptionDefinitionVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubscriptionDefinitionVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSubscriptionDefinitionVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubscriptionDefinitionVersionResourceTypeSchema,
    {
      propsSchema: AWSSubscriptionDefinitionVersionPropsSchema,
      requestSchema: AWSSubscriptionDefinitionVersionRequestSchema,
      outputsSchema: AWSSubscriptionDefinitionVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubscriptionDefinitionVersionResource =
    createAWSSubscriptionDefinitionVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
