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

const SecretArnList = Schema.Array(Schema.String).annotate({
  identifier: "SecretArnList",
});

const ResourceInputProperties = Schema.Struct({
  ClusterArn: Schema.String,
  SecretArnList: Schema.optionalKey(SecretArnList),
});

export type AWSBatchScramSecretProps =
  typeof AWSBatchScramSecretPropsSchema.Type;

export const AWSBatchScramSecretResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "msk",
    resource: "batchscramsecret",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ClusterArn"]],
    },
    primaryIdentifier: ["/properties/ClusterArn"],
  });

export const AWSBatchScramSecretPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBatchScramSecretResourceSchema,
);

export type AWSBatchScramSecretOutputs =
  typeof AWSBatchScramSecretOutputsSchema.Type;

export const AWSBatchScramSecretOutputsSchema = Schema.Struct({
  ClusterArn: Schema.String,
});

export type AWSBatchScramSecretRequest =
  typeof AWSBatchScramSecretRequestSchema.Type;

export const AWSBatchScramSecretRequestSchema = ResourceInputProperties;

/**
 * The AWSBatchScramSecretResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBatchScramSecretResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("batchscramsecret"),
});

/**
 * The AWSBatchScramSecretResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBatchScramSecretResource<
  Props = AWSBatchScramSecretProps,
> extends ResourceDeclaration<
  typeof AWSBatchScramSecretResourceTypeSchema.Type,
  Props
> {
  /**
   * The ClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterArn() {
    return this.readOutput(
      "ClusterArn",
      AWSBatchScramSecretOutputsSchema.fields.ClusterArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBatchScramSecretOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBatchScramSecretOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBatchScramSecretDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBatchScramSecretDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBatchScramSecretResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBatchScramSecretResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBatchScramSecretResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBatchScramSecretResource(fields);
}

/**
 * The AWSBatchScramSecret function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBatchScramSecret = Effect.fn("AWSBatchScramSecret")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBatchScramSecretProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBatchScramSecretPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBatchScramSecretResourceTypeSchema,
      {
        propsSchema: AWSBatchScramSecretPropsSchema,
        requestSchema: AWSBatchScramSecretRequestSchema,
        outputsSchema: AWSBatchScramSecretOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBatchScramSecretResource =
      createAWSBatchScramSecretDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
