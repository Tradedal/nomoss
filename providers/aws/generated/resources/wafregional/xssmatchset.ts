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

const XssMatchTuple = Schema.Struct({
  TextTransformation: Schema.String,
  FieldToMatch: FieldToMatch,
}).annotate({ identifier: "XssMatchTuple" });

const ResourceInputProperties = Schema.Struct({
  XssMatchTuples: Schema.optionalKey(Schema.Array(XssMatchTuple)),
  Name: Schema.String,
});

export type AWSXssMatchSetProps = typeof AWSXssMatchSetPropsSchema.Type;

export const AWSXssMatchSetResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "wafregional",
    resource: "xssmatchset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSXssMatchSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSXssMatchSetResourceSchema,
);

export type AWSXssMatchSetOutputs = typeof AWSXssMatchSetOutputsSchema.Type;

export const AWSXssMatchSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSXssMatchSetRequest = typeof AWSXssMatchSetRequestSchema.Type;

export const AWSXssMatchSetRequestSchema = ResourceInputProperties;

/**
 * The AWSXssMatchSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSXssMatchSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafregional"),
  resource: Schema.tag("xssmatchset"),
});

/**
 * The AWSXssMatchSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSXssMatchSetResource<
  Props = AWSXssMatchSetProps,
> extends ResourceDeclaration<
  typeof AWSXssMatchSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSXssMatchSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSXssMatchSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSXssMatchSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSXssMatchSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSXssMatchSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSXssMatchSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSXssMatchSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSXssMatchSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSXssMatchSetResource(fields);
}

/**
 * The AWSXssMatchSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSXssMatchSet = Effect.fn("AWSXssMatchSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSXssMatchSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSXssMatchSetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSXssMatchSetResourceTypeSchema,
    {
      propsSchema: AWSXssMatchSetPropsSchema,
      requestSchema: AWSXssMatchSetRequestSchema,
      outputsSchema: AWSXssMatchSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSXssMatchSetResource = createAWSXssMatchSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
