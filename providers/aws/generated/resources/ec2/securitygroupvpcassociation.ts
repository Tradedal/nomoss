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
  GroupId: Schema.String.annotate({
    description: "The group ID of the specified security group.",
  }),
  VpcId: Schema.String.annotate({
    description: "The ID of the VPC in the security group vpc association.",
  }),
});

const SecurityGroupVpcAssociationState = Schema.Literals([
  "associating",
  "associated",
  "association-failed",
  "disassociating",
  "disassociated",
  "disassociation-failed",
]).annotate({ identifier: "SecurityGroupVpcAssociationState" });

export type AWSSecurityGroupVpcAssociationProps =
  typeof AWSSecurityGroupVpcAssociationPropsSchema.Type;

export const AWSSecurityGroupVpcAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "securitygroupvpcassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GroupId"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/GroupId", "/properties/VpcId"],
  });

export const AWSSecurityGroupVpcAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityGroupVpcAssociationResourceSchema,
);

export type AWSSecurityGroupVpcAssociationOutputs =
  typeof AWSSecurityGroupVpcAssociationOutputsSchema.Type;

export const AWSSecurityGroupVpcAssociationOutputsSchema = Schema.Struct({
  VpcOwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The owner of the VPC in the security group vpc association.",
    }),
  ),
  State: Schema.optionalKey(SecurityGroupVpcAssociationState),
  StateReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for the state of the security group vpc association.",
    }),
  ),
  GroupId: Schema.String.annotate({
    description: "The group ID of the specified security group.",
  }),
  VpcId: Schema.String.annotate({
    description: "The ID of the VPC in the security group vpc association.",
  }),
});

export type AWSSecurityGroupVpcAssociationRequest =
  typeof AWSSecurityGroupVpcAssociationRequestSchema.Type;

export const AWSSecurityGroupVpcAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSSecurityGroupVpcAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityGroupVpcAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("securitygroupvpcassociation"),
});

/**
 * The AWSSecurityGroupVpcAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityGroupVpcAssociationResource<
  Props = AWSSecurityGroupVpcAssociationProps,
> extends ResourceDeclaration<
  typeof AWSSecurityGroupVpcAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The VpcOwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcOwnerId() {
    return this.readOutput(
      "VpcOwnerId",
      Schema.requiredKey(
        AWSSecurityGroupVpcAssociationOutputsSchema.fields.VpcOwnerId,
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
        AWSSecurityGroupVpcAssociationOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The StateReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateReason() {
    return this.readOutput(
      "StateReason",
      Schema.requiredKey(
        AWSSecurityGroupVpcAssociationOutputsSchema.fields.StateReason,
      ),
    );
  }
  /**
   * The GroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupId() {
    return this.readOutput(
      "GroupId",
      AWSSecurityGroupVpcAssociationOutputsSchema.fields.GroupId,
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      AWSSecurityGroupVpcAssociationOutputsSchema.fields.VpcId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSSecurityGroupVpcAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSecurityGroupVpcAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSecurityGroupVpcAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityGroupVpcAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSecurityGroupVpcAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupVpcAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityGroupVpcAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityGroupVpcAssociationResource(fields);
}

/**
 * The AWSSecurityGroupVpcAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityGroupVpcAssociation = Effect.fn(
  "AWSSecurityGroupVpcAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSecurityGroupVpcAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSecurityGroupVpcAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSecurityGroupVpcAssociationResourceTypeSchema,
    {
      propsSchema: AWSSecurityGroupVpcAssociationPropsSchema,
      requestSchema: AWSSecurityGroupVpcAssociationRequestSchema,
      outputsSchema: AWSSecurityGroupVpcAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSecurityGroupVpcAssociationResource =
    createAWSSecurityGroupVpcAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
