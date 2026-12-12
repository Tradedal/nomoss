// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSRouteTableResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("routetable"),
});

/**
 * The AWSRouteTableResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRouteTableResource<
  Props = AWSRouteTableProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "routetable";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ec2",
        resource: "routetable",
      },
    });
  }
  /**
   * The RouteTableId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RouteTableId(): Required<AWSRouteTableOutputs>["RouteTableId"] {
    const value: Required<AWSRouteTableOutputs>["RouteTableId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RouteTableId",
        Schema.requiredKey(AWSRouteTableOutputsSchema.fields.RouteTableId),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSRouteTableOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRouteTableOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRouteTableDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRouteTableDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteTableResource<Props> {
  const resource: AWSRouteTableResource<Props> =
    new AWSRouteTableResource<Props>(key, props, binding);
  return resource;
}

export const AWSRouteTable = Effect.fn("AWSRouteTable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRouteTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRouteTablePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSRouteTableResourceTypeSchema, {
    propsSchema: AWSRouteTablePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRouteTableRequestSchema,
    outputsSchema: AWSRouteTableOutputsSchema,
    props,
  });
  const resource: AWSRouteTableResource = createAWSRouteTableDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
