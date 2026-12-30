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

const TagsEntry = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "TagsEntry" });

const ResourceInputProperties = Schema.Struct({
  RegistryName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the schema registry." }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the registry to be created.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagsEntry).annotate({
      description: "Tags associated with the resource.",
    }),
  ),
});

export type AWSRegistryProps = typeof AWSRegistryPropsSchema.Type;

export const AWSRegistryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eventschemas",
  resource: "registry",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RegistryName"]],
  },
  primaryIdentifier: ["/properties/RegistryArn"],
});

export const AWSRegistryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRegistryResourceSchema,
);

export type AWSRegistryOutputs = typeof AWSRegistryOutputsSchema.Type;

export const AWSRegistryOutputsSchema = Schema.Struct({
  RegistryArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the registry." }),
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
  service: Schema.tag("eventschemas"),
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
   * The RegistryArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegistryArn() {
    return this.readOutput(
      "RegistryArn",
      Schema.requiredKey(AWSRegistryOutputsSchema.fields.RegistryArn),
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
