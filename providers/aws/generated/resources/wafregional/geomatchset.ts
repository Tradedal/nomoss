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

const GeoMatchConstraint = Schema.Struct({
  Type: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "GeoMatchConstraint" });

const ResourceInputProperties = Schema.Struct({
  GeoMatchConstraints: Schema.optionalKey(Schema.Array(GeoMatchConstraint)),
  Name: Schema.String,
});

export type AWSGeoMatchSetProps = typeof AWSGeoMatchSetPropsSchema.Type;

export const AWSGeoMatchSetResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "wafregional",
    resource: "geomatchset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSGeoMatchSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGeoMatchSetResourceSchema,
);

export type AWSGeoMatchSetOutputs = typeof AWSGeoMatchSetOutputsSchema.Type;

export const AWSGeoMatchSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSGeoMatchSetRequest = typeof AWSGeoMatchSetRequestSchema.Type;

export const AWSGeoMatchSetRequestSchema = ResourceInputProperties;

/**
 * The AWSGeoMatchSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGeoMatchSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafregional"),
  resource: Schema.tag("geomatchset"),
});

/**
 * The AWSGeoMatchSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGeoMatchSetResource<
  Props = AWSGeoMatchSetProps,
> extends ResourceDeclaration<
  typeof AWSGeoMatchSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGeoMatchSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGeoMatchSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGeoMatchSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGeoMatchSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGeoMatchSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGeoMatchSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGeoMatchSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGeoMatchSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGeoMatchSetResource(fields);
}

/**
 * The AWSGeoMatchSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGeoMatchSet = Effect.fn("AWSGeoMatchSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGeoMatchSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGeoMatchSetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGeoMatchSetResourceTypeSchema,
    {
      propsSchema: AWSGeoMatchSetPropsSchema,
      requestSchema: AWSGeoMatchSetRequestSchema,
      outputsSchema: AWSGeoMatchSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGeoMatchSetResource = createAWSGeoMatchSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
