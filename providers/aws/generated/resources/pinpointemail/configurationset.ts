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

const SendingOptions = Schema.Struct({
  SendingEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SendingOptions" });

const TrackingOptions = Schema.Struct({
  CustomRedirectDomain: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TrackingOptions" });

const ReputationOptions = Schema.Struct({
  ReputationMetricsEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ReputationOptions" });

const DeliveryOptions = Schema.Struct({
  SendingPoolName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DeliveryOptions" });

const Tags = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tags" });

const ResourceInputProperties = Schema.Struct({
  SendingOptions: Schema.optionalKey(SendingOptions),
  TrackingOptions: Schema.optionalKey(TrackingOptions),
  ReputationOptions: Schema.optionalKey(ReputationOptions),
  DeliveryOptions: Schema.optionalKey(DeliveryOptions),
  Tags: Schema.optionalKey(Schema.Array(Tags)),
  Name: Schema.String,
});

export type AWSConfigurationSetProps =
  typeof AWSConfigurationSetPropsSchema.Type;

export const AWSConfigurationSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpointemail",
    resource: "configurationset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConfigurationSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfigurationSetResourceSchema,
);

export type AWSConfigurationSetOutputs =
  typeof AWSConfigurationSetOutputsSchema.Type;

export const AWSConfigurationSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSConfigurationSetRequest =
  typeof AWSConfigurationSetRequestSchema.Type;

export const AWSConfigurationSetRequestSchema = ResourceInputProperties;

/**
 * The AWSConfigurationSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpointemail"),
  resource: Schema.tag("configurationset"),
});

/**
 * The AWSConfigurationSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationSetResource<
  Props = AWSConfigurationSetProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConfigurationSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConfigurationSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfigurationSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationSetResource(fields);
}

/**
 * The AWSConfigurationSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationSet = Effect.fn("AWSConfigurationSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfigurationSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationSetResourceTypeSchema,
      {
        propsSchema: AWSConfigurationSetPropsSchema,
        requestSchema: AWSConfigurationSetRequestSchema,
        outputsSchema: AWSConfigurationSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationSetResource =
      createAWSConfigurationSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
