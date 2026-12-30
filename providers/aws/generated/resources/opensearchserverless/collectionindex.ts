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
  new globalThis.RegExp("^[a-z0-9]{3,40}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?![_-])[a-z][a-z0-9_-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The identifier of the collection",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(40),
    resourcePattern_1,
  ),
  IndexName: Schema.String.annotate({
    description: "The name of the collection index",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  IndexSchema: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Mappings for the collection index",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2480),
      resourcePattern_3,
    ),
  ),
});

export type AWSCollectionIndexProps = typeof AWSCollectionIndexPropsSchema.Type;

export const AWSCollectionIndexResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "opensearchserverless",
    resource: "collectionindex",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Id"], ["IndexName"]],
    },
    primaryIdentifier: ["/properties/Id", "/properties/IndexName"],
  });

export const AWSCollectionIndexPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCollectionIndexResourceSchema,
);

export type AWSCollectionIndexOutputs =
  typeof AWSCollectionIndexOutputsSchema.Type;

export const AWSCollectionIndexOutputsSchema = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The identifier of the collection",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(40),
    resourcePattern_1,
  ),
  IndexName: Schema.String.annotate({
    description: "The name of the collection index",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
});

export type AWSCollectionIndexRequest =
  typeof AWSCollectionIndexRequestSchema.Type;

export const AWSCollectionIndexRequestSchema = ResourceInputProperties;

/**
 * The AWSCollectionIndexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCollectionIndexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("collectionindex"),
});

/**
 * The AWSCollectionIndexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCollectionIndexResource<
  Props = AWSCollectionIndexProps,
> extends ResourceDeclaration<
  typeof AWSCollectionIndexResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput("Id", AWSCollectionIndexOutputsSchema.fields.Id);
  }
  /**
   * The IndexName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexName() {
    return this.readOutput(
      "IndexName",
      AWSCollectionIndexOutputsSchema.fields.IndexName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCollectionIndexOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCollectionIndexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCollectionIndexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCollectionIndexDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCollectionIndexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCollectionIndexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCollectionIndexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCollectionIndexResource(fields);
}

/**
 * The AWSCollectionIndex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCollectionIndex = Effect.fn("AWSCollectionIndex")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCollectionIndexProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCollectionIndexPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCollectionIndexResourceTypeSchema,
      {
        propsSchema: AWSCollectionIndexPropsSchema,
        requestSchema: AWSCollectionIndexRequestSchema,
        outputsSchema: AWSCollectionIndexOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCollectionIndexResource =
      createAWSCollectionIndexDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
