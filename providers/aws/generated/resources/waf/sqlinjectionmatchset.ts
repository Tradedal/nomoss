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
  Data: Schema.optionalKey(Schema.String),
  Type: Schema.String,
}).annotate({ identifier: "FieldToMatch" });

const SqlInjectionMatchTuple = Schema.Struct({
  FieldToMatch: FieldToMatch,
  TextTransformation: Schema.String,
}).annotate({ identifier: "SqlInjectionMatchTuple" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String,
  SqlInjectionMatchTuples: Schema.optionalKey(
    Schema.Array(SqlInjectionMatchTuple).check(Schema.isUnique()),
  ),
});

export type AWSSqlInjectionMatchSetProps =
  typeof AWSSqlInjectionMatchSetPropsSchema.Type;

export const AWSSqlInjectionMatchSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "waf",
    resource: "sqlinjectionmatchset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSqlInjectionMatchSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSqlInjectionMatchSetResourceSchema,
);

export type AWSSqlInjectionMatchSetOutputs =
  typeof AWSSqlInjectionMatchSetOutputsSchema.Type;

export const AWSSqlInjectionMatchSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSqlInjectionMatchSetRequest =
  typeof AWSSqlInjectionMatchSetRequestSchema.Type;

export const AWSSqlInjectionMatchSetRequestSchema = ResourceInputProperties;

/**
 * The AWSSqlInjectionMatchSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSqlInjectionMatchSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("waf"),
  resource: Schema.tag("sqlinjectionmatchset"),
});

/**
 * The AWSSqlInjectionMatchSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSqlInjectionMatchSetResource<
  Props = AWSSqlInjectionMatchSetProps,
> extends ResourceDeclaration<
  typeof AWSSqlInjectionMatchSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSqlInjectionMatchSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSqlInjectionMatchSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSSqlInjectionMatchSetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSqlInjectionMatchSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSqlInjectionMatchSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSqlInjectionMatchSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSqlInjectionMatchSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSqlInjectionMatchSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSqlInjectionMatchSetResource(fields);
}

/**
 * The AWSSqlInjectionMatchSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSqlInjectionMatchSet = Effect.fn("AWSSqlInjectionMatchSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSqlInjectionMatchSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSqlInjectionMatchSetPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSqlInjectionMatchSetResourceTypeSchema,
      {
        propsSchema: AWSSqlInjectionMatchSetPropsSchema,
        requestSchema: AWSSqlInjectionMatchSetRequestSchema,
        outputsSchema: AWSSqlInjectionMatchSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSqlInjectionMatchSetResource =
      createAWSSqlInjectionMatchSetDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
