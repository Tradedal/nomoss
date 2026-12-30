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
  Description: Schema.optionalKey(Schema.String),
});

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sdb",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = ResourceInputProperties;

/**
 * The AWSDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sdb"),
  resource: Schema.tag("domain"),
});

/**
 * The AWSDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainResource<
  Props = AWSDomainProps,
> extends ResourceDeclaration<typeof AWSDomainResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainResource(fields);
}

/**
 * The AWSDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomain = Effect.fn("AWSDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainResourceTypeSchema,
    {
      propsSchema: AWSDomainPropsSchema,
      requestSchema: AWSDomainRequestSchema,
      outputsSchema: AWSDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainResource = createAWSDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
