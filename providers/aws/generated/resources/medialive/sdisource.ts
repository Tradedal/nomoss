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

const SdiSourceMode = Schema.Literals(["QUADRANT", "INTERLEAVE"]).annotate({
  description: "The current state of the SdiSource.",
  identifier: "SdiSourceMode",
});

const SdiSourceType = Schema.Literals(["SINGLE", "QUAD"]).annotate({
  description: "The interface mode of the SdiSource.",
  identifier: "SdiSourceType",
});

const Tags = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  Mode: Schema.optionalKey(SdiSourceMode),
  Name: Schema.String.annotate({ description: "The name of the SdiSource." }),
  Type: SdiSourceType,
  Tags: Schema.optionalKey(
    Schema.Array(Tags).annotate({
      description: "A collection of key-value pairs.",
    }),
  ),
});

const SdiSourceState = Schema.Literals(["IDLE", "IN_USE", "DELETED"]).annotate({
  description: "The current state of the SdiSource.",
  identifier: "SdiSourceState",
});

export type AWSSdiSourceProps = typeof AWSSdiSourcePropsSchema.Type;

export const AWSSdiSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "sdisource",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSSdiSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSdiSourceResourceSchema,
);

export type AWSSdiSourceOutputs = typeof AWSSdiSourceOutputsSchema.Type;

export const AWSSdiSourceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the SdiSource.",
    }),
  ),
  State: Schema.optionalKey(SdiSourceState),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The unique arn of the SdiSource." }),
  ),
  Inputs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The list of inputs currently using this SDI source.",
    }),
  ),
});

export type AWSSdiSourceRequest = typeof AWSSdiSourceRequestSchema.Type;

export const AWSSdiSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSSdiSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSdiSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("sdisource"),
});

/**
 * The AWSSdiSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSdiSourceResource<
  Props = AWSSdiSourceProps,
> extends ResourceDeclaration<
  typeof AWSSdiSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSdiSourceOutputsSchema.fields.Id),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSSdiSourceOutputsSchema.fields.State),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSdiSourceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Inputs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Inputs() {
    return this.readOutput(
      "Inputs",
      Schema.requiredKey(AWSSdiSourceOutputsSchema.fields.Inputs),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSdiSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSdiSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSdiSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSdiSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSdiSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSdiSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSdiSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSdiSourceResource(fields);
}

/**
 * The AWSSdiSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSdiSource = Effect.fn("AWSSdiSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSdiSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSdiSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSdiSourceResourceTypeSchema,
    {
      propsSchema: AWSSdiSourcePropsSchema,
      requestSchema: AWSSdiSourceRequestSchema,
      outputsSchema: AWSSdiSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSdiSourceResource = createAWSSdiSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
