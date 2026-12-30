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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ResourceGroupTags: Schema.Array(Tag),
});

export type AWSResourceGroupProps = typeof AWSResourceGroupPropsSchema.Type;

export const AWSResourceGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "inspector",
    resource: "resourcegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceGroupTags"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResourceGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceGroupResourceSchema,
);

export type AWSResourceGroupOutputs = typeof AWSResourceGroupOutputsSchema.Type;

export const AWSResourceGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSResourceGroupRequest = typeof AWSResourceGroupRequestSchema.Type;

export const AWSResourceGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("inspector"),
  resource: Schema.tag("resourcegroup"),
});

/**
 * The AWSResourceGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceGroupResource<
  Props = AWSResourceGroupProps,
> extends ResourceDeclaration<
  typeof AWSResourceGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourceGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceGroupResource(fields);
}

/**
 * The AWSResourceGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceGroup = Effect.fn("AWSResourceGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceGroupResourceTypeSchema,
      {
        propsSchema: AWSResourceGroupPropsSchema,
        requestSchema: AWSResourceGroupRequestSchema,
        outputsSchema: AWSResourceGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceGroupResource =
      createAWSResourceGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
