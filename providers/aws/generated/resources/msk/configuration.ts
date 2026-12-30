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

const KafkaVersionsList = Schema.Array(Schema.String).annotate({
  identifier: "KafkaVersionsList",
});

const LatestRevision = Schema.Struct({
  CreationTime: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  Revision: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "LatestRevision" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  ServerProperties: Schema.String,
  KafkaVersionsList: Schema.optionalKey(KafkaVersionsList),
  LatestRevision: Schema.optionalKey(LatestRevision),
});

export type AWSConfigurationProps = typeof AWSConfigurationPropsSchema.Type;

export const AWSConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "msk",
    resource: "configuration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KafkaVersionsList"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfigurationResourceSchema,
);

export type AWSConfigurationOutputs = typeof AWSConfigurationOutputsSchema.Type;

export const AWSConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSConfigurationRequest = typeof AWSConfigurationRequestSchema.Type;

export const AWSConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("configuration"),
});

/**
 * The AWSConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationResource<
  Props = AWSConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConfigurationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationResource(fields);
}

/**
 * The AWSConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfiguration = Effect.fn("AWSConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfigurationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationResourceTypeSchema,
      {
        propsSchema: AWSConfigurationPropsSchema,
        requestSchema: AWSConfigurationRequestSchema,
        outputsSchema: AWSConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationResource =
      createAWSConfigurationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
