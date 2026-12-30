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

export type AWSSubnetNetworkAclAssociationProps =
  typeof AWSSubnetNetworkAclAssociationPropsSchema.Type;

export const AWSSubnetNetworkAclAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "subnetnetworkaclassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["SubnetId"], ["NetworkAclId"]],
    },
    primaryIdentifier: ["/properties/AssociationId"],
  });

export const AWSSubnetNetworkAclAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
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
      Schema.String.annotate({ description: "The ID of the subnet" }),
    ]),
    NetworkAclId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("networkacl"),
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
      Schema.String.annotate({ description: "The ID of the network ACL" }),
    ]),
  }),
  AWSSubnetNetworkAclAssociationResourceSchema,
);

export type AWSSubnetNetworkAclAssociationOutputs =
  typeof AWSSubnetNetworkAclAssociationOutputsSchema.Type;

export const AWSSubnetNetworkAclAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(Schema.String),
});

export type AWSSubnetNetworkAclAssociationRequest =
  typeof AWSSubnetNetworkAclAssociationRequestSchema.Type;

export const AWSSubnetNetworkAclAssociationRequestSchema = Schema.Struct({
  SubnetId: Schema.String.annotate({ description: "The ID of the subnet" }),
  NetworkAclId: Schema.String.annotate({
    description: "The ID of the network ACL",
  }),
});

/**
 * The AWSSubnetNetworkAclAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubnetNetworkAclAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("subnetnetworkaclassociation"),
});

/**
 * The AWSSubnetNetworkAclAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubnetNetworkAclAssociationResource<
  Props = AWSSubnetNetworkAclAssociationProps,
> extends ResourceDeclaration<
  typeof AWSSubnetNetworkAclAssociationResourceTypeSchema.Type,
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
        AWSSubnetNetworkAclAssociationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSSubnetNetworkAclAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSubnetNetworkAclAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSubnetNetworkAclAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubnetNetworkAclAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSubnetNetworkAclAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetNetworkAclAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubnetNetworkAclAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubnetNetworkAclAssociationResource(fields);
}

/**
 * The AWSSubnetNetworkAclAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubnetNetworkAclAssociation = Effect.fn(
  "AWSSubnetNetworkAclAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubnetNetworkAclAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSubnetNetworkAclAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubnetNetworkAclAssociationResourceTypeSchema,
    {
      propsSchema: AWSSubnetNetworkAclAssociationPropsSchema,
      requestSchema: AWSSubnetNetworkAclAssociationRequestSchema,
      outputsSchema: AWSSubnetNetworkAclAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubnetNetworkAclAssociationResource =
    createAWSSubnetNetworkAclAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
