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
  new globalThis.RegExp("arn:aws(-(cn|us-gov|iso(-[bef])?))?:glue:.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A key to identify the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "Corresponding tag value for the key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "Name of the registry to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark.  No whitespace.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description of the registry. If description is not provided, there will not be any default value for this.",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "List of tags to tag the Registry" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
});

export type AWSRegistryProps = typeof AWSRegistryPropsSchema.Type;

export const AWSRegistryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "registry",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRegistryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRegistryResourceSchema,
);

export type AWSRegistryOutputs = typeof AWSRegistryOutputsSchema.Type;

export const AWSRegistryOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name for the created Registry.",
    }).check(resourcePattern_1),
  ),
});

export type AWSRegistryRequest = typeof AWSRegistryRequestSchema.Type;

export const AWSRegistryRequestSchema = ResourceInputProperties;

/**
 * The AWSRegistryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRegistryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("registry"),
});

/**
 * The AWSRegistryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRegistryResource<
  Props = AWSRegistryProps,
> extends ResourceDeclaration<
  typeof AWSRegistryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRegistryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRegistryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRegistryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRegistryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRegistryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRegistryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegistryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRegistryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRegistryResource(fields);
}

/**
 * The AWSRegistry function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRegistry = Effect.fn("AWSRegistry")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRegistryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRegistryPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRegistryResourceTypeSchema,
    {
      propsSchema: AWSRegistryPropsSchema,
      requestSchema: AWSRegistryRequestSchema,
      outputsSchema: AWSRegistryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRegistryResource = createAWSRegistryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
