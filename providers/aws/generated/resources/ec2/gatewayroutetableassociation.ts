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

export type AWSGatewayRouteTableAssociationProps =
  typeof AWSGatewayRouteTableAssociationPropsSchema.Type;

export const AWSGatewayRouteTableAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "gatewayroutetableassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GatewayId"]],
    },
    primaryIdentifier: ["/properties/GatewayId"],
  });

export const AWSGatewayRouteTableAssociationPropsSchema =
  annotateResourceSchema(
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
        Schema.String.annotate({ description: "The ID of the route table." }),
      ]),
      GatewayId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("internetgateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InternetGatewayId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpngateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VPNGatewayId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "The ID of the gateway." }),
      ]),
    }),
    AWSGatewayRouteTableAssociationResourceSchema,
  );

export type AWSGatewayRouteTableAssociationOutputs =
  typeof AWSGatewayRouteTableAssociationOutputsSchema.Type;

export const AWSGatewayRouteTableAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({ description: "The route table association ID." }),
  ),
  GatewayId: Schema.String.annotate({ description: "The ID of the gateway." }),
});

export type AWSGatewayRouteTableAssociationRequest =
  typeof AWSGatewayRouteTableAssociationRequestSchema.Type;

export const AWSGatewayRouteTableAssociationRequestSchema = Schema.Struct({
  RouteTableId: Schema.String.annotate({
    description: "The ID of the route table.",
  }),
  GatewayId: Schema.String.annotate({ description: "The ID of the gateway." }),
});

/**
 * The AWSGatewayRouteTableAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGatewayRouteTableAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("gatewayroutetableassociation"),
});

/**
 * The AWSGatewayRouteTableAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGatewayRouteTableAssociationResource<
  Props = AWSGatewayRouteTableAssociationProps,
> extends ResourceDeclaration<
  typeof AWSGatewayRouteTableAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(
        AWSGatewayRouteTableAssociationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The GatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayId() {
    return this.readOutput(
      "GatewayId",
      AWSGatewayRouteTableAssociationOutputsSchema.fields.GatewayId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSGatewayRouteTableAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSGatewayRouteTableAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSGatewayRouteTableAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGatewayRouteTableAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSGatewayRouteTableAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayRouteTableAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGatewayRouteTableAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGatewayRouteTableAssociationResource(fields);
}

/**
 * The AWSGatewayRouteTableAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGatewayRouteTableAssociation = Effect.fn(
  "AWSGatewayRouteTableAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGatewayRouteTableAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSGatewayRouteTableAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGatewayRouteTableAssociationResourceTypeSchema,
    {
      propsSchema: AWSGatewayRouteTableAssociationPropsSchema,
      requestSchema: AWSGatewayRouteTableAssociationRequestSchema,
      outputsSchema: AWSGatewayRouteTableAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGatewayRouteTableAssociationResource =
    createAWSGatewayRouteTableAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
