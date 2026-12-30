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

const ResourceInputProperties = Schema.Struct({
  ServiceToken: Schema.String,
  ServiceTimeout: Schema.optionalKey(Schema.Int),
});

export type AWSCustomResourceProps = typeof AWSCustomResourcePropsSchema.Type;

export const AWSCustomResourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "customresource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ServiceToken"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCustomResourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomResourceResourceSchema,
);

export type AWSCustomResourceOutputs =
  typeof AWSCustomResourceOutputsSchema.Type;

export const AWSCustomResourceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSCustomResourceRequest =
  typeof AWSCustomResourceRequestSchema.Type;

export const AWSCustomResourceRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomResourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomResourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("customresource"),
});

/**
 * The AWSCustomResourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomResourceResource<
  Props = AWSCustomResourceProps,
> extends ResourceDeclaration<
  typeof AWSCustomResourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCustomResourceOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomResourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomResourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomResourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomResourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomResourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomResourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomResourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomResourceResource(fields);
}

/**
 * The AWSCustomResource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomResource = Effect.fn("AWSCustomResource")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomResourceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCustomResourcePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomResourceResourceTypeSchema,
      {
        propsSchema: AWSCustomResourcePropsSchema,
        requestSchema: AWSCustomResourceRequestSchema,
        outputsSchema: AWSCustomResourceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomResourceResource =
      createAWSCustomResourceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
