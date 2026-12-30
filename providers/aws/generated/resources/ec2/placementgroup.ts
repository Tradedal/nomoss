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
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Strategy: Schema.optionalKey(
    Schema.String.annotate({ description: "The placement strategy." }),
  ),
  SpreadLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Spread Level of Placement Group is an enum where it accepts either host or rack when strategy is spread",
    }),
  ),
  PartitionCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of partitions. Valid only when **Strategy** is set to `partition`",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSPlacementGroupProps = typeof AWSPlacementGroupPropsSchema.Type;

export const AWSPlacementGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "placementgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Tags"], ["Strategy"], ["SpreadLevel"], ["PartitionCount"]],
    },
    primaryIdentifier: ["/properties/GroupName"],
  });

export const AWSPlacementGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPlacementGroupResourceSchema,
);

export type AWSPlacementGroupOutputs =
  typeof AWSPlacementGroupOutputsSchema.Type;

export const AWSPlacementGroupOutputsSchema = Schema.Struct({
  GroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Group Name of Placement Group.",
    }),
  ),
});

export type AWSPlacementGroupRequest =
  typeof AWSPlacementGroupRequestSchema.Type;

export const AWSPlacementGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSPlacementGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPlacementGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("placementgroup"),
});

/**
 * The AWSPlacementGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPlacementGroupResource<
  Props = AWSPlacementGroupProps,
> extends ResourceDeclaration<
  typeof AWSPlacementGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The GroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupName() {
    return this.readOutput(
      "GroupName",
      Schema.requiredKey(AWSPlacementGroupOutputsSchema.fields.GroupName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPlacementGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPlacementGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPlacementGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPlacementGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPlacementGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPlacementGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPlacementGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPlacementGroupResource(fields);
}

/**
 * The AWSPlacementGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlacementGroup = Effect.fn("AWSPlacementGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPlacementGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPlacementGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPlacementGroupResourceTypeSchema,
      {
        propsSchema: AWSPlacementGroupPropsSchema,
        requestSchema: AWSPlacementGroupRequestSchema,
        outputsSchema: AWSPlacementGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPlacementGroupResource =
      createAWSPlacementGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
