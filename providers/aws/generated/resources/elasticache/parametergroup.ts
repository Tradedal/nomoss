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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "Tags are composed of a Key/Value pair. You can use tags to categorize and track each parameter group. The tag value null is permitted.",
});

export type AWSParameterGroupProps = typeof AWSParameterGroupPropsSchema.Type;

export const AWSParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticache",
    resource: "parametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CacheParameterGroupFamily"]],
    },
    primaryIdentifier: ["/properties/CacheParameterGroupName"],
  });

export const AWSParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.String.annotate({
      description: "The description for this cache parameter group.",
    }),
    Properties: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "A comma-delimited list of parameter name/value pairs. For more information see ModifyCacheParameterGroup in the Amazon ElastiCache API Reference Guide.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    CacheParameterGroupFamily: Schema.String.annotate({
      description:
        "The name of the cache parameter group family that this cache parameter group is compatible with.",
    }),
  }),
  AWSParameterGroupResourceSchema,
);

export type AWSParameterGroupOutputs =
  typeof AWSParameterGroupOutputsSchema.Type;

export const AWSParameterGroupOutputsSchema = Schema.Struct({
  CacheParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Cache Parameter Group.",
    }),
  ),
});

export type AWSParameterGroupRequest =
  typeof AWSParameterGroupRequestSchema.Type;

export const AWSParameterGroupRequestSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description: "The description for this cache parameter group.",
  }),
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "A comma-delimited list of parameter name/value pairs. For more information see ModifyCacheParameterGroup in the Amazon ElastiCache API Reference Guide.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  CacheParameterGroupFamily: Schema.String.annotate({
    description:
      "The name of the cache parameter group family that this cache parameter group is compatible with.",
  }),
});

/**
 * The AWSParameterGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSParameterGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("parametergroup"),
});

/**
 * The AWSParameterGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSParameterGroupResource<
  Props = AWSParameterGroupProps,
> extends ResourceDeclaration<
  typeof AWSParameterGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The CacheParameterGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CacheParameterGroupName() {
    return this.readOutput(
      "CacheParameterGroupName",
      Schema.requiredKey(
        AWSParameterGroupOutputsSchema.fields.CacheParameterGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSParameterGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSParameterGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSParameterGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSParameterGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSParameterGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSParameterGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSParameterGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSParameterGroupResource(fields);
}

/**
 * The AWSParameterGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSParameterGroup = Effect.fn("AWSParameterGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSParameterGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSParameterGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSParameterGroupResourceTypeSchema,
      {
        propsSchema: AWSParameterGroupPropsSchema,
        requestSchema: AWSParameterGroupRequestSchema,
        outputsSchema: AWSParameterGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSParameterGroupResource =
      createAWSParameterGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
