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
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the route table.",
});

export type AWSRouteTableProps = typeof AWSRouteTablePropsSchema.Type;

export const AWSRouteTableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "routetable",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["VpcId"]],
  },
  primaryIdentifier: ["/properties/RouteTableId"],
});

export const AWSRouteTablePropsSchema = annotateResourceSchema(
  Schema.Struct({
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The ID of the VPC." }),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSRouteTableResourceSchema,
);

export type AWSRouteTableOutputs = typeof AWSRouteTableOutputsSchema.Type;

export const AWSRouteTableOutputsSchema = Schema.Struct({
  RouteTableId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSRouteTableRequest = typeof AWSRouteTableRequestSchema.Type;

export const AWSRouteTableRequestSchema = Schema.Struct({
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSRouteTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("routetable"),
});

/**
 * The AWSRouteTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteTableResource<
  Props = AWSRouteTableProps,
> extends ResourceDeclaration<
  typeof AWSRouteTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The RouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteTableId() {
    return this.readOutput(
      "RouteTableId",
      Schema.requiredKey(AWSRouteTableOutputsSchema.fields.RouteTableId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteTableOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRouteTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteTableResource(fields);
}

/**
 * The AWSRouteTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteTable = Effect.fn("AWSRouteTable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouteTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRouteTablePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRouteTableResourceTypeSchema,
    {
      propsSchema: AWSRouteTablePropsSchema,
      requestSchema: AWSRouteTableRequestSchema,
      outputsSchema: AWSRouteTableOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRouteTableResource = createAWSRouteTableDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
