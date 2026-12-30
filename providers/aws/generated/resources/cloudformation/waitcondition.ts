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
  Count: Schema.optionalKey(Schema.Int),
  Handle: Schema.optionalKey(Schema.String),
  Timeout: Schema.optionalKey(Schema.String),
});

export type AWSWaitConditionProps = typeof AWSWaitConditionPropsSchema.Type;

export const AWSWaitConditionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "waitcondition",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSWaitConditionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWaitConditionResourceSchema,
);

export type AWSWaitConditionOutputs = typeof AWSWaitConditionOutputsSchema.Type;

export const AWSWaitConditionOutputsSchema = Schema.Struct({
  Data: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSWaitConditionRequest = typeof AWSWaitConditionRequestSchema.Type;

export const AWSWaitConditionRequestSchema = ResourceInputProperties;

/**
 * The AWSWaitConditionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWaitConditionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("waitcondition"),
});

/**
 * The AWSWaitConditionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWaitConditionResource<
  Props = AWSWaitConditionProps,
> extends ResourceDeclaration<
  typeof AWSWaitConditionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Data getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Data() {
    return this.readOutput(
      "Data",
      Schema.requiredKey(AWSWaitConditionOutputsSchema.fields.Data),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWaitConditionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWaitConditionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWaitConditionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWaitConditionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWaitConditionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWaitConditionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWaitConditionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWaitConditionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWaitConditionResource(fields);
}

/**
 * The AWSWaitCondition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWaitCondition = Effect.fn("AWSWaitCondition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWaitConditionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWaitConditionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWaitConditionResourceTypeSchema,
      {
        propsSchema: AWSWaitConditionPropsSchema,
        requestSchema: AWSWaitConditionRequestSchema,
        outputsSchema: AWSWaitConditionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWaitConditionResource =
      createAWSWaitConditionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
