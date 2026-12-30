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

const ResourceInputProperties = Schema.Struct({
  TaskSetId: Schema.String.annotate({
    description: "The ID or full Amazon Resource Name (ARN) of the task set.",
  }),
  Cluster: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to create the task set in.",
  }),
  Service: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the service to create the task set in.",
  }),
});

export type AWSPrimaryTaskSetProps = typeof AWSPrimaryTaskSetPropsSchema.Type;

export const AWSPrimaryTaskSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecs",
    resource: "primarytaskset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Cluster"], ["Service"]],
    },
    primaryIdentifier: ["/properties/Cluster", "/properties/Service"],
  });

export const AWSPrimaryTaskSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPrimaryTaskSetResourceSchema,
);

export type AWSPrimaryTaskSetOutputs =
  typeof AWSPrimaryTaskSetOutputsSchema.Type;

export const AWSPrimaryTaskSetOutputsSchema = Schema.Struct({
  Cluster: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to create the task set in.",
  }),
  Service: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the service to create the task set in.",
  }),
});

export type AWSPrimaryTaskSetRequest =
  typeof AWSPrimaryTaskSetRequestSchema.Type;

export const AWSPrimaryTaskSetRequestSchema = ResourceInputProperties;

/**
 * The AWSPrimaryTaskSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPrimaryTaskSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecs"),
  resource: Schema.tag("primarytaskset"),
});

/**
 * The AWSPrimaryTaskSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPrimaryTaskSetResource<
  Props = AWSPrimaryTaskSetProps,
> extends ResourceDeclaration<
  typeof AWSPrimaryTaskSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Cluster getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Cluster() {
    return this.readOutput(
      "Cluster",
      AWSPrimaryTaskSetOutputsSchema.fields.Cluster,
    );
  }
  /**
   * The Service getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Service() {
    return this.readOutput(
      "Service",
      AWSPrimaryTaskSetOutputsSchema.fields.Service,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPrimaryTaskSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPrimaryTaskSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPrimaryTaskSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPrimaryTaskSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPrimaryTaskSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPrimaryTaskSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPrimaryTaskSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPrimaryTaskSetResource(fields);
}

/**
 * The AWSPrimaryTaskSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrimaryTaskSet = Effect.fn("AWSPrimaryTaskSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPrimaryTaskSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPrimaryTaskSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPrimaryTaskSetResourceTypeSchema,
      {
        propsSchema: AWSPrimaryTaskSetPropsSchema,
        requestSchema: AWSPrimaryTaskSetRequestSchema,
        outputsSchema: AWSPrimaryTaskSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPrimaryTaskSetResource =
      createAWSPrimaryTaskSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
