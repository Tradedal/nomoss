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

export type AWSSubnetRouteTableAssociationProps =
  typeof AWSSubnetRouteTableAssociationPropsSchema.Type;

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

export type AWSSubnetRouteTableAssociationOutputs =
  typeof AWSSubnetRouteTableAssociationOutputsSchema.Type;

export const AWSSubnetRouteTableAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSSubnetRouteTableAssociationRequest =
  typeof AWSSubnetRouteTableAssociationRequestSchema.Type;

export const AWSSubnetRouteTableAssociationRequestSchema = Schema.Struct({
  RouteTableId: Schema.String.annotate({
    description:
      "The ID of the route table.\n The physical ID changes when the route table ID is changed.",
  }),
  SubnetId: Schema.String.annotate({ description: "The ID of the subnet." }),
});

export const AWSSubnetRouteTableAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("subnetroutetableassociation"),
});

/**
 * The AWSSubnetRouteTableAssociationResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSSubnetRouteTableAssociationDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSSubnetRouteTableAssociation = Effect.fn(
  "AWSSubnetRouteTableAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
      retainOnDelete: input.retainOnDelete,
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
