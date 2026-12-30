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

const Tags = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tags" });

const ResourceInputProperties = Schema.Struct({
  PoolName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tags)),
});

export type AWSDedicatedIpPoolProps = typeof AWSDedicatedIpPoolPropsSchema.Type;

export const AWSDedicatedIpPoolResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpointemail",
    resource: "dedicatedippool",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PoolName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDedicatedIpPoolPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDedicatedIpPoolResourceSchema,
);

export type AWSDedicatedIpPoolOutputs =
  typeof AWSDedicatedIpPoolOutputsSchema.Type;

export const AWSDedicatedIpPoolOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDedicatedIpPoolRequest =
  typeof AWSDedicatedIpPoolRequestSchema.Type;

export const AWSDedicatedIpPoolRequestSchema = ResourceInputProperties;

/**
 * The AWSDedicatedIpPoolResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDedicatedIpPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpointemail"),
  resource: Schema.tag("dedicatedippool"),
});

/**
 * The AWSDedicatedIpPoolResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDedicatedIpPoolResource<
  Props = AWSDedicatedIpPoolProps,
> extends ResourceDeclaration<
  typeof AWSDedicatedIpPoolResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDedicatedIpPoolOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDedicatedIpPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDedicatedIpPoolOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDedicatedIpPoolDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDedicatedIpPoolDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDedicatedIpPoolResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDedicatedIpPoolResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDedicatedIpPoolResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDedicatedIpPoolResource(fields);
}

/**
 * The AWSDedicatedIpPool function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDedicatedIpPool = Effect.fn("AWSDedicatedIpPool")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDedicatedIpPoolProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDedicatedIpPoolPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDedicatedIpPoolResourceTypeSchema,
      {
        propsSchema: AWSDedicatedIpPoolPropsSchema,
        requestSchema: AWSDedicatedIpPoolRequestSchema,
        outputsSchema: AWSDedicatedIpPoolOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDedicatedIpPoolResource =
      createAWSDedicatedIpPoolDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
