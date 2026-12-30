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
  PublicIpv4Pool: Schema.String.annotate({
    description: "The ID of the public IPv4 pool.",
  }),
  RouteTableId: Schema.String.annotate({
    description: "The ID of the route table.",
  }),
});

export type AWSIpPoolRouteTableAssociationProps =
  typeof AWSIpPoolRouteTableAssociationPropsSchema.Type;

export const AWSIpPoolRouteTableAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "ippoolroutetableassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PublicIpv4Pool"], ["RouteTableId"]],
    },
    primaryIdentifier: ["/properties/AssociationId"],
  });

export const AWSIpPoolRouteTableAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIpPoolRouteTableAssociationResourceSchema,
);

export type AWSIpPoolRouteTableAssociationOutputs =
  typeof AWSIpPoolRouteTableAssociationOutputsSchema.Type;

export const AWSIpPoolRouteTableAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({ description: "The route table association ID." }),
  ),
});

export type AWSIpPoolRouteTableAssociationRequest =
  typeof AWSIpPoolRouteTableAssociationRequestSchema.Type;

export const AWSIpPoolRouteTableAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSIpPoolRouteTableAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIpPoolRouteTableAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ippoolroutetableassociation"),
});

/**
 * The AWSIpPoolRouteTableAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIpPoolRouteTableAssociationResource<
  Props = AWSIpPoolRouteTableAssociationProps,
> extends ResourceDeclaration<
  typeof AWSIpPoolRouteTableAssociationResourceTypeSchema.Type,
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
        AWSIpPoolRouteTableAssociationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSIpPoolRouteTableAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIpPoolRouteTableAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIpPoolRouteTableAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIpPoolRouteTableAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSIpPoolRouteTableAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIpPoolRouteTableAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIpPoolRouteTableAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIpPoolRouteTableAssociationResource(fields);
}

/**
 * The AWSIpPoolRouteTableAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIpPoolRouteTableAssociation = Effect.fn(
  "AWSIpPoolRouteTableAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIpPoolRouteTableAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIpPoolRouteTableAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIpPoolRouteTableAssociationResourceTypeSchema,
    {
      propsSchema: AWSIpPoolRouteTableAssociationPropsSchema,
      requestSchema: AWSIpPoolRouteTableAssociationRequestSchema,
      outputsSchema: AWSIpPoolRouteTableAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIpPoolRouteTableAssociationResource =
    createAWSIpPoolRouteTableAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
