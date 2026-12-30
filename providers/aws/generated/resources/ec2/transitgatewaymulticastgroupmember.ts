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

export type AWSTransitGatewayMulticastGroupMemberProps =
  typeof AWSTransitGatewayMulticastGroupMemberPropsSchema.Type;

export const AWSTransitGatewayMulticastGroupMemberResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaymulticastgroupmember",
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

export const AWSTransitGatewayMulticastGroupMemberPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTransitGatewayMulticastGroupMemberResourceSchema,
  );

export type AWSTransitGatewayMulticastGroupMemberOutputs =
  typeof AWSTransitGatewayMulticastGroupMemberOutputsSchema.Type;

export const AWSTransitGatewayMulticastGroupMemberOutputsSchema = Schema.Struct(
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
    MemberType: Schema.optionalKey(
      Schema.String.annotate({
        description: "The member type (for example, static).",
      }),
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

export type AWSTransitGatewayMulticastGroupMemberRequest =
  typeof AWSTransitGatewayMulticastGroupMemberRequestSchema.Type;

export const AWSTransitGatewayMulticastGroupMemberRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayMulticastGroupMemberResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayMulticastGroupMemberResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewaymulticastgroupmember"),
  });

/**
 * The AWSTransitGatewayMulticastGroupMemberResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayMulticastGroupMemberResource<
  Props = AWSTransitGatewayMulticastGroupMemberProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayMulticastGroupMemberResourceTypeSchema.Type,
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
        AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields.SubnetId,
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
        AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields.ResourceId,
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
        AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields.ResourceType,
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
        AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields.GroupSource,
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
        AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields.GroupMember,
      ),
    );
  }
  /**
   * The MemberType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemberType() {
    return this.readOutput(
      "MemberType",
      Schema.requiredKey(
        AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields.MemberType,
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
        AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields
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
      AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields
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
      AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields.GroupIpAddress,
    );
  }
  /**
   * The NetworkInterfaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaceId() {
    return this.readOutput(
      "NetworkInterfaceId",
      AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields
        .NetworkInterfaceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayMulticastGroupMemberOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayMulticastGroupMemberDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayMulticastGroupMemberDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayMulticastGroupMemberResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayMulticastGroupMemberResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayMulticastGroupMemberResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayMulticastGroupMemberResource(fields);
}

/**
 * The AWSTransitGatewayMulticastGroupMember function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayMulticastGroupMember = Effect.fn(
  "AWSTransitGatewayMulticastGroupMember",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayMulticastGroupMemberProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayMulticastGroupMemberPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayMulticastGroupMemberResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayMulticastGroupMemberPropsSchema,
      requestSchema: AWSTransitGatewayMulticastGroupMemberRequestSchema,
      outputsSchema: AWSTransitGatewayMulticastGroupMemberOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayMulticastGroupMemberResource =
    createAWSTransitGatewayMulticastGroupMemberDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
