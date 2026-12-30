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

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. Valid characters are Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @ ",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. Valid characters are Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @ ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  AutoEnableMembers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.",
    }),
  ),
});

export type AWSGraphProps = typeof AWSGraphPropsSchema.Type;

export const AWSGraphResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "detective",
  resource: "graph",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSGraphPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGraphResourceSchema,
);

export type AWSGraphOutputs = typeof AWSGraphOutputsSchema.Type;

export const AWSGraphOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The Detective graph ARN" }),
  ),
});

export type AWSGraphRequest = typeof AWSGraphRequestSchema.Type;

export const AWSGraphRequestSchema = ResourceInputProperties;

/**
 * The AWSGraphResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGraphResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("detective"),
  resource: Schema.tag("graph"),
});

/**
 * The AWSGraphResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGraphResource<
  Props = AWSGraphProps,
> extends ResourceDeclaration<typeof AWSGraphResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGraphOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGraphOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGraphOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGraphDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGraphDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSGraphResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGraphResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGraphResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGraphResource(fields);
}

/**
 * The AWSGraph function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGraph = Effect.fn("AWSGraph")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGraphProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGraphPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSGraphResourceTypeSchema, {
    propsSchema: AWSGraphPropsSchema,
    requestSchema: AWSGraphRequestSchema,
    outputsSchema: AWSGraphOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSGraphResource = createAWSGraphDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
