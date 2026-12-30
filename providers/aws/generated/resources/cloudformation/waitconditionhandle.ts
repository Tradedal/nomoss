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

const ResourceInputProperties = Schema.Record(Schema.String, Schema.Never);

export type AWSWaitConditionHandleProps =
  typeof AWSWaitConditionHandlePropsSchema.Type;

export const AWSWaitConditionHandleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "waitconditionhandle",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSWaitConditionHandlePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWaitConditionHandleResourceSchema,
);

export type AWSWaitConditionHandleOutputs =
  typeof AWSWaitConditionHandleOutputsSchema.Type;

export const AWSWaitConditionHandleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSWaitConditionHandleRequest =
  typeof AWSWaitConditionHandleRequestSchema.Type;

export const AWSWaitConditionHandleRequestSchema = ResourceInputProperties;

/**
 * The AWSWaitConditionHandleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWaitConditionHandleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("waitconditionhandle"),
});

/**
 * The AWSWaitConditionHandleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWaitConditionHandleResource<
  Props = AWSWaitConditionHandleProps,
> extends ResourceDeclaration<
  typeof AWSWaitConditionHandleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWaitConditionHandleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWaitConditionHandleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSWaitConditionHandleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSWaitConditionHandleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWaitConditionHandleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWaitConditionHandleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWaitConditionHandleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWaitConditionHandleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWaitConditionHandleResource(fields);
}

/**
 * The AWSWaitConditionHandle function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWaitConditionHandle = Effect.fn("AWSWaitConditionHandle")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWaitConditionHandleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWaitConditionHandlePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWaitConditionHandleResourceTypeSchema,
      {
        propsSchema: AWSWaitConditionHandlePropsSchema,
        requestSchema: AWSWaitConditionHandleRequestSchema,
        outputsSchema: AWSWaitConditionHandleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWaitConditionHandleResource =
      createAWSWaitConditionHandleDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
