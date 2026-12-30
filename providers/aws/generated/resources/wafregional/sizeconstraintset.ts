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

const FieldToMatch = Schema.Struct({
  Type: Schema.String,
  Data: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FieldToMatch" });

const SizeConstraint = Schema.Struct({
  ComparisonOperator: Schema.String,
  Size: Schema.Int,
  TextTransformation: Schema.String,
  FieldToMatch: FieldToMatch,
}).annotate({ identifier: "SizeConstraint" });

const ResourceInputProperties = Schema.Struct({
  SizeConstraints: Schema.optionalKey(Schema.Array(SizeConstraint)),
  Name: Schema.String,
});

export type AWSSizeConstraintSetProps =
  typeof AWSSizeConstraintSetPropsSchema.Type;

export const AWSSizeConstraintSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wafregional",
    resource: "sizeconstraintset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSizeConstraintSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSizeConstraintSetResourceSchema,
);

export type AWSSizeConstraintSetOutputs =
  typeof AWSSizeConstraintSetOutputsSchema.Type;

export const AWSSizeConstraintSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSizeConstraintSetRequest =
  typeof AWSSizeConstraintSetRequestSchema.Type;

export const AWSSizeConstraintSetRequestSchema = ResourceInputProperties;

/**
 * The AWSSizeConstraintSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSizeConstraintSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafregional"),
  resource: Schema.tag("sizeconstraintset"),
});

/**
 * The AWSSizeConstraintSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSizeConstraintSetResource<
  Props = AWSSizeConstraintSetProps,
> extends ResourceDeclaration<
  typeof AWSSizeConstraintSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSizeConstraintSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSizeConstraintSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSizeConstraintSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSizeConstraintSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSizeConstraintSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSizeConstraintSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSizeConstraintSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSizeConstraintSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSizeConstraintSetResource(fields);
}

/**
 * The AWSSizeConstraintSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSizeConstraintSet = Effect.fn("AWSSizeConstraintSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSizeConstraintSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSizeConstraintSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSizeConstraintSetResourceTypeSchema,
      {
        propsSchema: AWSSizeConstraintSetPropsSchema,
        requestSchema: AWSSizeConstraintSetRequestSchema,
        outputsSchema: AWSSizeConstraintSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSizeConstraintSetResource =
      createAWSSizeConstraintSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
