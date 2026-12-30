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

export type AWSTransitGatewayRouteTableAssociationProps =
  typeof AWSTransitGatewayRouteTableAssociationPropsSchema.Type;

export const AWSTransitGatewayRouteTableAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayroutetableassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["TransitGatewayRouteTableId"],
        ["TransitGatewayAttachmentId"],
      ],
    },
    primaryIdentifier: [
      "/properties/TransitGatewayRouteTableId",
      "/properties/TransitGatewayAttachmentId",
    ],
  });

export const AWSTransitGatewayRouteTableAssociationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("transitgatewayroutetable"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TransitGatewayRouteTableId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The ID of transit gateway route table.",
        }),
      ]),
      TransitGatewayAttachmentId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("transitgatewayattachment"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The ID of transit gateway attachment.",
        }),
      ]),
    }),
    AWSTransitGatewayRouteTableAssociationResourceSchema,
  );

export type AWSTransitGatewayRouteTableAssociationOutputs =
  typeof AWSTransitGatewayRouteTableAssociationOutputsSchema.Type;

export const AWSTransitGatewayRouteTableAssociationOutputsSchema =
  Schema.Struct({
    TransitGatewayRouteTableId: Schema.String.annotate({
      description: "The ID of transit gateway route table.",
    }),
    TransitGatewayAttachmentId: Schema.String.annotate({
      description: "The ID of transit gateway attachment.",
    }),
  });

export type AWSTransitGatewayRouteTableAssociationRequest =
  typeof AWSTransitGatewayRouteTableAssociationRequestSchema.Type;

export const AWSTransitGatewayRouteTableAssociationRequestSchema =
  Schema.Struct({
    TransitGatewayRouteTableId: Schema.String.annotate({
      description: "The ID of transit gateway route table.",
    }),
    TransitGatewayAttachmentId: Schema.String.annotate({
      description: "The ID of transit gateway attachment.",
    }),
  });

/**
 * The AWSTransitGatewayRouteTableAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayRouteTableAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewayroutetableassociation"),
  });

/**
 * The AWSTransitGatewayRouteTableAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayRouteTableAssociationResource<
  Props = AWSTransitGatewayRouteTableAssociationProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayRouteTableAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayRouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayRouteTableId() {
    return this.readOutput(
      "TransitGatewayRouteTableId",
      AWSTransitGatewayRouteTableAssociationOutputsSchema.fields
        .TransitGatewayRouteTableId,
    );
  }
  /**
   * The TransitGatewayAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayAttachmentId() {
    return this.readOutput(
      "TransitGatewayAttachmentId",
      AWSTransitGatewayRouteTableAssociationOutputsSchema.fields
        .TransitGatewayAttachmentId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayRouteTableAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayRouteTableAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayRouteTableAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayRouteTableAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayRouteTableAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayRouteTableAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayRouteTableAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayRouteTableAssociationResource(fields);
}

/**
 * The AWSTransitGatewayRouteTableAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayRouteTableAssociation = Effect.fn(
  "AWSTransitGatewayRouteTableAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayRouteTableAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayRouteTableAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayRouteTableAssociationResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayRouteTableAssociationPropsSchema,
      requestSchema: AWSTransitGatewayRouteTableAssociationRequestSchema,
      outputsSchema: AWSTransitGatewayRouteTableAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayRouteTableAssociationResource =
    createAWSTransitGatewayRouteTableAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
