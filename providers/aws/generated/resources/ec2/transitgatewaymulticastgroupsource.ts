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
  GroupIpAddress: Schema.String.annotate({
    description:
      "The IP address assigned to the transit gateway multicast group.",
  }),
  TransitGatewayMulticastDomainId: Schema.String.annotate({
    description: "The ID of the transit gateway multicast domain.",
  }),
  NetworkInterfaceId: Schema.String.annotate({
    description: "The ID of the transit gateway attachment.",
  }),
});

export type AWSTransitGatewayMulticastGroupSourceProps =
  typeof AWSTransitGatewayMulticastGroupSourcePropsSchema.Type;

export const AWSTransitGatewayMulticastGroupSourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaymulticastgroupsource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["TransitGatewayMulticastDomainId"],
        ["GroupIpAddress"],
        ["NetworkInterfaceId"],
      ],
    },
    primaryIdentifier: [
      "/properties/TransitGatewayMulticastDomainId",
      "/properties/GroupIpAddress",
      "/properties/NetworkInterfaceId",
    ],
  });

export const AWSTransitGatewayMulticastGroupSourcePropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTransitGatewayMulticastGroupSourceResourceSchema,
  );

export type AWSTransitGatewayMulticastGroupSourceOutputs =
  typeof AWSTransitGatewayMulticastGroupSourceOutputsSchema.Type;

export const AWSTransitGatewayMulticastGroupSourceOutputsSchema = Schema.Struct(
  {
    SubnetId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the subnet." }),
    ),
    ResourceId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the resource." }),
    ),
    ResourceType: Schema.optionalKey(
      Schema.String.annotate({
        description: "The type of resource, for example a VPC attachment.",
      }),
    ),
    GroupSource: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates that the resource is a transit gateway multicast group member.",
      }),
    ),
    GroupMember: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates that the resource is a transit gateway multicast group member.",
      }),
    ),
    SourceType: Schema.optionalKey(
      Schema.String.annotate({ description: "The source type." }),
    ),
    TransitGatewayAttachmentId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the transit gateway attachment.",
      }),
    ),
    TransitGatewayMulticastDomainId: Schema.String.annotate({
      description: "The ID of the transit gateway multicast domain.",
    }),
    GroupIpAddress: Schema.String.annotate({
      description:
        "The IP address assigned to the transit gateway multicast group.",
    }),
    NetworkInterfaceId: Schema.String.annotate({
      description: "The ID of the transit gateway attachment.",
    }),
  },
);

export type AWSTransitGatewayMulticastGroupSourceRequest =
  typeof AWSTransitGatewayMulticastGroupSourceRequestSchema.Type;

export const AWSTransitGatewayMulticastGroupSourceRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayMulticastGroupSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayMulticastGroupSourceResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewaymulticastgroupsource"),
  });

/**
 * The AWSTransitGatewayMulticastGroupSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayMulticastGroupSourceResource<
  Props = AWSTransitGatewayMulticastGroupSourceProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayMulticastGroupSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubnetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubnetId() {
    return this.readOutput(
      "SubnetId",
      Schema.requiredKey(
        AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields.SubnetId,
      ),
    );
  }
  /**
   * The ResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceId() {
    return this.readOutput(
      "ResourceId",
      Schema.requiredKey(
        AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields.ResourceId,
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
        AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields.ResourceType,
      ),
    );
  }
  /**
   * The GroupSource getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupSource() {
    return this.readOutput(
      "GroupSource",
      Schema.requiredKey(
        AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields.GroupSource,
      ),
    );
  }
  /**
   * The GroupMember getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupMember() {
    return this.readOutput(
      "GroupMember",
      Schema.requiredKey(
        AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields.GroupMember,
      ),
    );
  }
  /**
   * The SourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceType() {
    return this.readOutput(
      "SourceType",
      Schema.requiredKey(
        AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields.SourceType,
      ),
    );
  }
  /**
   * The TransitGatewayAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayAttachmentId() {
    return this.readOutput(
      "TransitGatewayAttachmentId",
      Schema.requiredKey(
        AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields
          .TransitGatewayAttachmentId,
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
      AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields
        .TransitGatewayMulticastDomainId,
    );
  }
  /**
   * The GroupIpAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupIpAddress() {
    return this.readOutput(
      "GroupIpAddress",
      AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields.GroupIpAddress,
    );
  }
  /**
   * The NetworkInterfaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaceId() {
    return this.readOutput(
      "NetworkInterfaceId",
      AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields
        .NetworkInterfaceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayMulticastGroupSourceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayMulticastGroupSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayMulticastGroupSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayMulticastGroupSourceResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayMulticastGroupSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayMulticastGroupSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayMulticastGroupSourceResource(fields);
}

/**
 * The AWSTransitGatewayMulticastGroupSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayMulticastGroupSource = Effect.fn(
  "AWSTransitGatewayMulticastGroupSource",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayMulticastGroupSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayMulticastGroupSourcePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayMulticastGroupSourceResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayMulticastGroupSourcePropsSchema,
      requestSchema: AWSTransitGatewayMulticastGroupSourceRequestSchema,
      outputsSchema: AWSTransitGatewayMulticastGroupSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayMulticastGroupSourceResource =
    createAWSTransitGatewayMulticastGroupSourceDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
