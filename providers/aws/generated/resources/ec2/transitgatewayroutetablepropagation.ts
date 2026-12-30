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

export type AWSTransitGatewayRouteTablePropagationProps =
  typeof AWSTransitGatewayRouteTablePropagationPropsSchema.Type;

export const AWSTransitGatewayRouteTablePropagationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayroutetablepropagation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["TransitGatewayAttachmentId"],
        ["TransitGatewayRouteTableId"],
      ],
    },
    primaryIdentifier: [
      "/properties/TransitGatewayRouteTableId",
      "/properties/TransitGatewayAttachmentId",
    ],
  });

export const AWSTransitGatewayRouteTablePropagationPropsSchema =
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
    AWSTransitGatewayRouteTablePropagationResourceSchema,
  );

export type AWSTransitGatewayRouteTablePropagationOutputs =
  typeof AWSTransitGatewayRouteTablePropagationOutputsSchema.Type;

export const AWSTransitGatewayRouteTablePropagationOutputsSchema =
  Schema.Struct({
    TransitGatewayRouteTableId: Schema.String.annotate({
      description: "The ID of transit gateway route table.",
    }),
    TransitGatewayAttachmentId: Schema.String.annotate({
      description: "The ID of transit gateway attachment.",
    }),
  });

export type AWSTransitGatewayRouteTablePropagationRequest =
  typeof AWSTransitGatewayRouteTablePropagationRequestSchema.Type;

export const AWSTransitGatewayRouteTablePropagationRequestSchema =
  Schema.Struct({
    TransitGatewayRouteTableId: Schema.String.annotate({
      description: "The ID of transit gateway route table.",
    }),
    TransitGatewayAttachmentId: Schema.String.annotate({
      description: "The ID of transit gateway attachment.",
    }),
  });

/**
 * The AWSTransitGatewayRouteTablePropagationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayRouteTablePropagationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewayroutetablepropagation"),
  });

/**
 * The AWSTransitGatewayRouteTablePropagationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayRouteTablePropagationResource<
  Props = AWSTransitGatewayRouteTablePropagationProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayRouteTablePropagationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayRouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayRouteTableId() {
    return this.readOutput(
      "TransitGatewayRouteTableId",
      AWSTransitGatewayRouteTablePropagationOutputsSchema.fields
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
      AWSTransitGatewayRouteTablePropagationOutputsSchema.fields
        .TransitGatewayAttachmentId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayRouteTablePropagationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayRouteTablePropagationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayRouteTablePropagationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayRouteTablePropagationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayRouteTablePropagationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayRouteTablePropagationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayRouteTablePropagationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayRouteTablePropagationResource(fields);
}

/**
 * The AWSTransitGatewayRouteTablePropagation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayRouteTablePropagation = Effect.fn(
  "AWSTransitGatewayRouteTablePropagation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayRouteTablePropagationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayRouteTablePropagationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayRouteTablePropagationResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayRouteTablePropagationPropsSchema,
      requestSchema: AWSTransitGatewayRouteTablePropagationRequestSchema,
      outputsSchema: AWSTransitGatewayRouteTablePropagationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayRouteTablePropagationResource =
    createAWSTransitGatewayRouteTablePropagationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
