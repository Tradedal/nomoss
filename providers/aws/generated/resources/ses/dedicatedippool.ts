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
  new globalThis.RegExp("^[a-z0-9_-]{0,64}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(STANDARD|MANAGED)$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  PoolName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the dedicated IP pool.",
    }).check(resourcePattern_1),
  ),
  ScalingMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies whether the dedicated IP pool is managed or not. The default value is STANDARD.",
    }).check(resourcePattern_2),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the dedicated IP pool.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSDedicatedIpPoolProps = typeof AWSDedicatedIpPoolPropsSchema.Type;

export const AWSDedicatedIpPoolResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "dedicatedippool",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PoolName"]],
    },
    primaryIdentifier: ["/properties/PoolName"],
  });

export const AWSDedicatedIpPoolPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDedicatedIpPoolResourceSchema,
);

export type AWSDedicatedIpPoolOutputs =
  typeof AWSDedicatedIpPoolOutputsSchema.Type;

export const AWSDedicatedIpPoolOutputsSchema = Schema.Struct({
  PoolName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the dedicated IP pool.",
    }).check(resourcePattern_1),
  ),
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
  service: Schema.tag("ses"),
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
   * The PoolName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PoolName() {
    return this.readOutput(
      "PoolName",
      Schema.requiredKey(AWSDedicatedIpPoolOutputsSchema.fields.PoolName),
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
