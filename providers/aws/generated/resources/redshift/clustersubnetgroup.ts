// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "The list of tags for the cluster parameter group.",
  })
  .check(Schema.isMaxLength(50));

export type AWSClusterSubnetGroupProps =
  typeof AWSClusterSubnetGroupPropsSchema.Type;

export const AWSClusterSubnetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "clustersubnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ClusterSubnetGroupName"],
  });

export const AWSClusterSubnetGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.String.annotate({
      description: "The description of the parameter group.",
    }),
    SubnetIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    )
      .annotate({ description: "The list of VPC subnet IDs" })
      .check(Schema.isMaxLength(20)),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSClusterSubnetGroupResourceSchema,
);

export type AWSClusterSubnetGroupOutputs =
  typeof AWSClusterSubnetGroupOutputsSchema.Type;

export const AWSClusterSubnetGroupOutputsSchema = Schema.Struct({
  ClusterSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This name must be unique for all subnet groups that are created by your AWS account. If costumer do not provide it, cloudformation will generate it. Must not be "Default". ',
    }).check(Schema.isMaxCodePoints(255)),
  ),
});

export type AWSClusterSubnetGroupRequest =
  typeof AWSClusterSubnetGroupRequestSchema.Type;

export const AWSClusterSubnetGroupRequestSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description: "The description of the parameter group.",
  }),
  SubnetIds: Schema.Array(Schema.String)
    .annotate({ description: "The list of VPC subnet IDs" })
    .check(Schema.isMaxLength(20)),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSClusterSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
  resource: Schema.tag("clustersubnetgroup"),
});

/**
 * The AWSClusterSubnetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterSubnetGroupResource<
  Props = AWSClusterSubnetGroupProps,
> extends ResourceDeclaration<
  typeof AWSClusterSubnetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ClusterSubnetGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterSubnetGroupName() {
    return this.readOutput(
      "ClusterSubnetGroupName",
      Schema.requiredKey(
        AWSClusterSubnetGroupOutputsSchema.fields.ClusterSubnetGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterSubnetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSClusterSubnetGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSClusterSubnetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterSubnetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterSubnetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterSubnetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterSubnetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterSubnetGroupResource(fields);
}

/**
 * The AWSClusterSubnetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClusterSubnetGroup = Effect.fn("AWSClusterSubnetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSClusterSubnetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSClusterSubnetGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSClusterSubnetGroupResourceTypeSchema,
      {
        propsSchema: AWSClusterSubnetGroupPropsSchema,
        requestSchema: AWSClusterSubnetGroupRequestSchema,
        outputsSchema: AWSClusterSubnetGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSClusterSubnetGroupResource =
      createAWSClusterSubnetGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
