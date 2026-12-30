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
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }),
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An array of arbitrary tags (key-value pairs) to associate with the VPC link.",
  })
  .check(Schema.isUnique());

export type AWSVpcLinkProps = typeof AWSVpcLinkPropsSchema.Type;

export const AWSVpcLinkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "vpclink",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["TargetArns"]],
  },
  primaryIdentifier: ["/properties/VpcLinkId"],
});

export const AWSVpcLinkPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "" }),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    TargetArns: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("elasticloadbalancingv2"),
              resource: Schema.Literal("loadbalancer"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["LoadBalancerArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({ description: "" }),
  }),
  AWSVpcLinkResourceSchema,
);

export type AWSVpcLinkOutputs = typeof AWSVpcLinkOutputsSchema.Type;

export const AWSVpcLinkOutputsSchema = Schema.Struct({
  VpcLinkId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSVpcLinkRequest = typeof AWSVpcLinkRequestSchema.Type;

export const AWSVpcLinkRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "" }),
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Tags: Schema.optionalKey(ResourceInputItems),
  TargetArns: Schema.Array(Schema.String).annotate({ description: "" }),
});

/**
 * The AWSVpcLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("vpclink"),
});

/**
 * The AWSVpcLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcLinkResource<
  Props = AWSVpcLinkProps,
> extends ResourceDeclaration<typeof AWSVpcLinkResourceTypeSchema.Type, Props> {
  /**
   * The VpcLinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcLinkId() {
    return this.readOutput(
      "VpcLinkId",
      Schema.requiredKey(AWSVpcLinkOutputsSchema.fields.VpcLinkId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcLinkOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSVpcLinkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVpcLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcLinkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcLinkResource(fields);
}

/**
 * The AWSVpcLink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcLink = Effect.fn("AWSVpcLink")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVpcLinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVpcLinkPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVpcLinkResourceTypeSchema,
    {
      propsSchema: AWSVpcLinkPropsSchema,
      requestSchema: AWSVpcLinkRequestSchema,
      outputsSchema: AWSVpcLinkOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVpcLinkResource = createAWSVpcLinkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
