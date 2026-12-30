// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputProperties = Schema.Struct({
  RouteServerId: Schema.String.annotate({ description: "Route Server ID" }),
  VpcId: Schema.String.annotate({ description: "VPC ID" }),
});

export type AWSRouteServerAssociationProps =
  typeof AWSRouteServerAssociationPropsSchema.Type;

export const AWSRouteServerAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "routeserverassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RouteServerId"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/RouteServerId", "/properties/VpcId"],
  });

export const AWSRouteServerAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouteServerAssociationResourceSchema,
);

export type AWSRouteServerAssociationOutputs =
  typeof AWSRouteServerAssociationOutputsSchema.Type;

export const AWSRouteServerAssociationOutputsSchema = Schema.Struct({
  RouteServerId: Schema.String.annotate({ description: "Route Server ID" }),
  VpcId: Schema.String.annotate({ description: "VPC ID" }),
});

export type AWSRouteServerAssociationRequest =
  typeof AWSRouteServerAssociationRequestSchema.Type;

export const AWSRouteServerAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSRouteServerAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteServerAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("routeserverassociation"),
});

/**
 * The AWSRouteServerAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteServerAssociationResource<
  Props = AWSRouteServerAssociationProps,
> extends ResourceDeclaration<
  typeof AWSRouteServerAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The RouteServerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteServerId() {
    return this.readOutput(
      "RouteServerId",
      AWSRouteServerAssociationOutputsSchema.fields.RouteServerId,
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      AWSRouteServerAssociationOutputsSchema.fields.VpcId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRouteServerAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRouteServerAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRouteServerAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteServerAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteServerAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteServerAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteServerAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteServerAssociationResource(fields);
}

/**
 * The AWSRouteServerAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteServerAssociation = Effect.fn("AWSRouteServerAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRouteServerAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSRouteServerAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRouteServerAssociationResourceTypeSchema,
      {
        propsSchema: AWSRouteServerAssociationPropsSchema,
        requestSchema: AWSRouteServerAssociationRequestSchema,
        outputsSchema: AWSRouteServerAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRouteServerAssociationResource =
      createAWSRouteServerAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
