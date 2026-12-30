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

/**
 * The AWSSubnetRouteTableAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubnetRouteTableAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("subnetroutetableassociation"),
});

/**
 * The AWSSubnetRouteTableAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubnetRouteTableAssociationResource<
  Props = AWSSubnetRouteTableAssociationProps,
> extends ResourceDeclaration<
  typeof AWSSubnetRouteTableAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSubnetRouteTableAssociationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSSubnetRouteTableAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSubnetRouteTableAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSubnetRouteTableAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubnetRouteTableAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSubnetRouteTableAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetRouteTableAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubnetRouteTableAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubnetRouteTableAssociationResource(fields);
}

/**
 * The AWSSubnetRouteTableAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubnetRouteTableAssociation = Effect.fn(
  "AWSSubnetRouteTableAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubnetRouteTableAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSubnetRouteTableAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubnetRouteTableAssociationResourceTypeSchema,
    {
      propsSchema: AWSSubnetRouteTableAssociationPropsSchema,
      requestSchema: AWSSubnetRouteTableAssociationRequestSchema,
      outputsSchema: AWSSubnetRouteTableAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubnetRouteTableAssociationResource =
    createAWSSubnetRouteTableAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
