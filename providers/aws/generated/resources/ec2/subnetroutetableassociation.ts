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
export interface AWSSubnetRouteTableAssociationProps {
  readonly RouteTableId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "routetable";
      }>
    | string;
  readonly SubnetId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string;
}
export const AWSSubnetRouteTableAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "subnetroutetableassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["SubnetId"], ["RouteTableId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSSubnetRouteTableAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    RouteTableId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("routetable"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RouteTableId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the route table.\n The physical ID changes when the route table ID is changed.",
      }),
    ]),
    SubnetId: Schema.Union([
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
      Schema.String.annotate({ description: "The ID of the subnet." }),
    ]),
  }),
  AWSSubnetRouteTableAssociationResourceSchema,
);
export interface AWSSubnetRouteTableAssociationOutputs {
  readonly Id?: string;
}
export const AWSSubnetRouteTableAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSSubnetRouteTableAssociationRequest {
  readonly RouteTableId: string;
  readonly SubnetId: string;
}
export const AWSSubnetRouteTableAssociationRequestSchema = Schema.Struct({
  RouteTableId: Schema.String.annotate({
    description:
      "The ID of the route table.\n The physical ID changes when the route table ID is changed.",
  }),
  SubnetId: Schema.String.annotate({ description: "The ID of the subnet." }),
});
/**
 * The AWSSubnetRouteTableAssociationRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSubnetRouteTableAssociationRelationshipIssues = [];
export const AWSSubnetRouteTableAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("subnetroutetableassociation"),
});
/**
 * The AWSSubnetRouteTableAssociationResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSSubnetRouteTableAssociationResource<
  Props = AWSSubnetRouteTableAssociationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "subnetroutetableassociation";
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
        resource: "subnetroutetableassociation",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSSubnetRouteTableAssociationOutputs>["Id"] {
    const value: Required<AWSSubnetRouteTableAssociationOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(
          AWSSubnetRouteTableAssociationOutputsSchema.fields.Id,
        ),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<
    Name extends
      keyof typeof AWSSubnetRouteTableAssociationOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSubnetRouteTableAssociationOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSSubnetRouteTableAssociationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetRouteTableAssociationResource<Props> {
  const resource: AWSSubnetRouteTableAssociationResource<Props> =
    new AWSSubnetRouteTableAssociationResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSSubnetRouteTableAssociation resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSubnetRouteTableAssociation = Effect.fn(
  "AWSSubnetRouteTableAssociation",
)(function* (input: {
  logicalId: string;
  props: AWSSubnetRouteTableAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSSubnetRouteTableAssociationPropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSSubnetRouteTableAssociationResourceTypeSchema,
    {
      propsSchema: AWSSubnetRouteTableAssociationPropsSchema,
      requestSchema: AWSSubnetRouteTableAssociationRequestSchema,
      outputsSchema: AWSSubnetRouteTableAssociationOutputsSchema,
      props,
    },
  );
  const resource: AWSSubnetRouteTableAssociationResource =
    createAWSSubnetRouteTableAssociationDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});
