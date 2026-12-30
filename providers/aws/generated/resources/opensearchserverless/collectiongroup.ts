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
  new globalThis.RegExp("^[a-z][a-z0-9-]{2,31}$", "u"),
);

const CapacityLimits = Schema.Struct({
  MaxSearchCapacityInOcu: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum search capacity for collections in the group.",
    }).check(Schema.isFinite(), Schema.isMultipleOf(0.5)),
  ),
  MaxIndexingCapacityInOcu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum indexing capacity for collections in the group.",
    }).check(Schema.isFinite(), Schema.isMultipleOf(0.5)),
  ),
  MinSearchCapacityInOcu: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum search capacity for collections in the group.",
    }).check(Schema.isFinite(), Schema.isMultipleOf(0.5)),
  ),
  MinIndexingCapacityInOcu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum indexing capacity for collections in the group.",
    }).check(Schema.isFinite(), Schema.isMultipleOf(0.5)),
  ),
}).annotate({ identifier: "CapacityLimits" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key in the key-value pair",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value in the key-value pair",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A map of key-value pairs associated with the collection group.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the collection group.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the collection group.",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  StandbyReplicas: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
    description:
      "Indicates whether standby replicas are used for the collection group.",
  }),
  Generation: Schema.optionalKey(
    Schema.Literals(["CLASSIC", "NEXTGEN"]).annotate({
      description:
        "The generation of Amazon OpenSearch Serverless for the collection group. Valid values are CLASSIC and NEXTGEN.",
    }),
  ),
  CapacityLimits: Schema.optionalKey(CapacityLimits),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSCollectionGroupProps = typeof AWSCollectionGroupPropsSchema.Type;

export const AWSCollectionGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "opensearchserverless",
    resource: "collectiongroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["StandbyReplicas"], ["Generation"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCollectionGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCollectionGroupResourceSchema,
);

export type AWSCollectionGroupOutputs =
  typeof AWSCollectionGroupOutputsSchema.Type;

export const AWSCollectionGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the collection group.",
    }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(40)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the collection group.",
    }),
  ),
});

export type AWSCollectionGroupRequest =
  typeof AWSCollectionGroupRequestSchema.Type;

export const AWSCollectionGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSCollectionGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCollectionGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("collectiongroup"),
});

/**
 * The AWSCollectionGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCollectionGroupResource<
  Props = AWSCollectionGroupProps,
> extends ResourceDeclaration<
  typeof AWSCollectionGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCollectionGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCollectionGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCollectionGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCollectionGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCollectionGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCollectionGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCollectionGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCollectionGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCollectionGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCollectionGroupResource(fields);
}

/**
 * The AWSCollectionGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCollectionGroup = Effect.fn("AWSCollectionGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCollectionGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCollectionGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCollectionGroupResourceTypeSchema,
      {
        propsSchema: AWSCollectionGroupPropsSchema,
        requestSchema: AWSCollectionGroupRequestSchema,
        outputsSchema: AWSCollectionGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCollectionGroupResource =
      createAWSCollectionGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
