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

const Subscription = Schema.Struct({
  Target: Schema.String,
  Id: Schema.String,
  Source: Schema.String,
  Subject: Schema.String,
}).annotate({ identifier: "Subscription" });

const SubscriptionDefinitionVersion = Schema.Struct({
  Subscriptions: Schema.Array(Subscription),
}).annotate({ identifier: "SubscriptionDefinitionVersion" });

export type AWSSubscriptionDefinitionProps =
  typeof AWSSubscriptionDefinitionPropsSchema.Type;

export const AWSSubscriptionDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "subscriptiondefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InitialVersion"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSubscriptionDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(SubscriptionDefinitionVersion),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSSubscriptionDefinitionResourceSchema,
);

export type AWSSubscriptionDefinitionOutputs =
  typeof AWSSubscriptionDefinitionOutputsSchema.Type;

export const AWSSubscriptionDefinitionOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSubscriptionDefinitionRequest =
  typeof AWSSubscriptionDefinitionRequestSchema.Type;

export const AWSSubscriptionDefinitionRequestSchema = Schema.Struct({
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(SubscriptionDefinitionVersion),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSSubscriptionDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubscriptionDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("subscriptiondefinition"),
});

/**
 * The AWSSubscriptionDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubscriptionDefinitionResource<
  Props = AWSSubscriptionDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSSubscriptionDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The LatestVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersionArn() {
    return this.readOutput(
      "LatestVersionArn",
      Schema.requiredKey(
        AWSSubscriptionDefinitionOutputsSchema.fields.LatestVersionArn,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSubscriptionDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSubscriptionDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSubscriptionDefinitionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSubscriptionDefinitionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSubscriptionDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubscriptionDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubscriptionDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriptionDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubscriptionDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubscriptionDefinitionResource(fields);
}

/**
 * The AWSSubscriptionDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubscriptionDefinition = Effect.fn("AWSSubscriptionDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSubscriptionDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSubscriptionDefinitionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSubscriptionDefinitionResourceTypeSchema,
      {
        propsSchema: AWSSubscriptionDefinitionPropsSchema,
        requestSchema: AWSSubscriptionDefinitionRequestSchema,
        outputsSchema: AWSSubscriptionDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSubscriptionDefinitionResource =
      createAWSSubscriptionDefinitionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
