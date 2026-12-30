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

const ByteMatchTuple = Schema.Struct({
  FieldToMatch: FieldToMatch,
  PositionalConstraint: Schema.String,
  TargetString: Schema.optionalKey(Schema.String),
  TargetStringBase64: Schema.optionalKey(Schema.String),
  TextTransformation: Schema.String,
}).annotate({ identifier: "ByteMatchTuple" });

const ResourceInputProperties = Schema.Struct({
  ByteMatchTuples: Schema.optionalKey(
    Schema.Array(ByteMatchTuple).check(Schema.isUnique()),
  ),
  Name: Schema.String,
});

export type AWSByteMatchSetProps = typeof AWSByteMatchSetPropsSchema.Type;

export const AWSByteMatchSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "waf",
    resource: "bytematchset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSByteMatchSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSByteMatchSetResourceSchema,
);

export type AWSByteMatchSetOutputs = typeof AWSByteMatchSetOutputsSchema.Type;

export const AWSByteMatchSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSByteMatchSetRequest = typeof AWSByteMatchSetRequestSchema.Type;

export const AWSByteMatchSetRequestSchema = ResourceInputProperties;

/**
 * The AWSByteMatchSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSByteMatchSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("waf"),
  resource: Schema.tag("bytematchset"),
});

/**
 * The AWSByteMatchSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSByteMatchSetResource<
  Props = AWSByteMatchSetProps,
> extends ResourceDeclaration<
  typeof AWSByteMatchSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSByteMatchSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSByteMatchSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSByteMatchSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSByteMatchSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSByteMatchSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSByteMatchSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSByteMatchSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSByteMatchSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSByteMatchSetResource(fields);
}

/**
 * The AWSByteMatchSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSByteMatchSet = Effect.fn("AWSByteMatchSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSByteMatchSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSByteMatchSetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSByteMatchSetResourceTypeSchema,
    {
      propsSchema: AWSByteMatchSetPropsSchema,
      requestSchema: AWSByteMatchSetRequestSchema,
      outputsSchema: AWSByteMatchSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSByteMatchSetResource = createAWSByteMatchSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
