// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the route table.",
});
export interface AWSRouteTableProps {
  readonly VpcId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly Tags?: ResourceInputItems;
}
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
export interface AWSRouteTableOutputs {
  readonly RouteTableId?: string;
}
export const AWSRouteTableOutputsSchema = Schema.Struct({
  RouteTableId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSRouteTableRequest {
  readonly VpcId: string;
  readonly Tags?: ResourceInputItems;
}
export const AWSRouteTableRequestSchema = Schema.Struct({
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
  Tags: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSRouteTableRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRouteTableRelationshipIssues = [];
export const AWSRouteTableResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("routetable"),
});
/**
 * The AWSRouteTableResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRouteTable resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRouteTable = Effect.fn("AWSRouteTable")(function* (input: {
  logicalId: string;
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
