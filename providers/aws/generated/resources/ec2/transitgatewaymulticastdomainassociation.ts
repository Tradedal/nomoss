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
  TransitGatewayMulticastDomainId: Schema.String.annotate({
    description: "The ID of the transit gateway multicast domain.",
  }),
  TransitGatewayAttachmentId: Schema.String.annotate({
    description: "The ID of the transit gateway attachment.",
  }),
  SubnetId: Schema.String.annotate({
    description:
      "The IDs of the subnets to associate with the transit gateway multicast domain.",
  }),
});

export type AWSTransitGatewayMulticastDomainAssociationProps =
  typeof AWSTransitGatewayMulticastDomainAssociationPropsSchema.Type;

export const AWSTransitGatewayMulticastDomainAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaymulticastdomainassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["TransitGatewayMulticastDomainId"],
        ["TransitGatewayAttachmentId"],
        ["SubnetId"],
      ],
    },
    primaryIdentifier: [
      "/properties/TransitGatewayMulticastDomainId",
      "/properties/TransitGatewayAttachmentId",
      "/properties/SubnetId",
    ],
  });

export const AWSTransitGatewayMulticastDomainAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTransitGatewayMulticastDomainAssociationResourceSchema,
  );

export type AWSTransitGatewayMulticastDomainAssociationOutputs =
  typeof AWSTransitGatewayMulticastDomainAssociationOutputsSchema.Type;

export const AWSTransitGatewayMulticastDomainAssociationOutputsSchema =
  Schema.Struct({
    ResourceId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the resource." }),
    ),
    ResourceType: Schema.optionalKey(
      Schema.String.annotate({
        description: "The type of resource, for example a VPC attachment.",
      }),
    ),
    State: Schema.optionalKey(
      Schema.String.annotate({
        description: "The state of the subnet association.",
      }),
    ),
    TransitGatewayMulticastDomainId: Schema.String.annotate({
      description: "The ID of the transit gateway multicast domain.",
    }),
    TransitGatewayAttachmentId: Schema.String.annotate({
      description: "The ID of the transit gateway attachment.",
    }),
    SubnetId: Schema.String.annotate({
      description:
        "The IDs of the subnets to associate with the transit gateway multicast domain.",
    }),
  });

export type AWSTransitGatewayMulticastDomainAssociationRequest =
  typeof AWSTransitGatewayMulticastDomainAssociationRequestSchema.Type;

export const AWSTransitGatewayMulticastDomainAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayMulticastDomainAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayMulticastDomainAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewaymulticastdomainassociation"),
  });

/**
 * The AWSTransitGatewayMulticastDomainAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayMulticastDomainAssociationResource<
  Props = AWSTransitGatewayMulticastDomainAssociationProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayMulticastDomainAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceId() {
    return this.readOutput(
      "ResourceId",
      Schema.requiredKey(
        AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields
          .ResourceId,
      ),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      Schema.requiredKey(
        AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields
          .ResourceType,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(
        AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The TransitGatewayMulticastDomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayMulticastDomainId() {
    return this.readOutput(
      "TransitGatewayMulticastDomainId",
      AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields
        .TransitGatewayMulticastDomainId,
    );
  }
  /**
   * The TransitGatewayAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayAttachmentId() {
    return this.readOutput(
      "TransitGatewayAttachmentId",
      AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields
        .TransitGatewayAttachmentId,
    );
  }
  /**
   * The SubnetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubnetId() {
    return this.readOutput(
      "SubnetId",
      AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields.SubnetId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayMulticastDomainAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayMulticastDomainAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayMulticastDomainAssociationDeclaration<
  Props,
>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayMulticastDomainAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayMulticastDomainAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () =>
      AWSTransitGatewayMulticastDomainAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayMulticastDomainAssociationResource(fields);
}

/**
 * The AWSTransitGatewayMulticastDomainAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayMulticastDomainAssociation = Effect.fn(
  "AWSTransitGatewayMulticastDomainAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayMulticastDomainAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayMulticastDomainAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayMulticastDomainAssociationResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayMulticastDomainAssociationPropsSchema,
      requestSchema: AWSTransitGatewayMulticastDomainAssociationRequestSchema,
      outputsSchema: AWSTransitGatewayMulticastDomainAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayMulticastDomainAssociationResource =
    createAWSTransitGatewayMulticastDomainAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
