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

const ResourceInputItems = Schema.Array(Schema.String);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const ResourceInputItems_2 = Schema.Array(Schema.String);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_3 = Schema.Array(Tag);

const ResourceInputProperties = Schema.Struct({
  DnsSupport: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether to enable DNS Support for Vpc Attachment. Valid Values: enable | disable",
    }),
  ),
  Ipv6Support: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether to enable Ipv6 Support for Vpc Attachment. Valid Values: enable | disable",
    }),
  ),
  ApplianceModeSupport: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether to enable Ipv6 Support for Vpc Attachment. Valid Values: enable | disable",
    }),
  ),
  SecurityGroupReferencingSupport: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether to enable Security Group referencing support for Vpc Attachment. Valid values: enable | disable",
    }),
  ),
}).annotate({
  description: "The options for the transit gateway vpc attachment.",
});

export type AWSTransitGatewayVpcAttachmentProps =
  typeof AWSTransitGatewayVpcAttachmentPropsSchema.Type;

export const AWSTransitGatewayVpcAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayvpcattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TransitGatewayId"], ["SubnetIds"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTransitGatewayVpcAttachmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TransitGatewayId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("transitgateway"),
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
      Schema.String,
    ]),
    VpcId: Schema.String,
    SubnetIds: ResourceInputItems,
    AddSubnetIds: Schema.optionalKey(ResourceInputItems_1),
    RemoveSubnetIds: Schema.optionalKey(ResourceInputItems_2),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    Options: Schema.optionalKey(ResourceInputProperties),
  }),
  AWSTransitGatewayVpcAttachmentResourceSchema,
);

export type AWSTransitGatewayVpcAttachmentOutputs =
  typeof AWSTransitGatewayVpcAttachmentOutputsSchema.Type;

export const AWSTransitGatewayVpcAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSTransitGatewayVpcAttachmentRequest =
  typeof AWSTransitGatewayVpcAttachmentRequestSchema.Type;

export const AWSTransitGatewayVpcAttachmentRequestSchema = Schema.Struct({
  TransitGatewayId: Schema.String,
  VpcId: Schema.String,
  SubnetIds: ResourceInputItems,
  AddSubnetIds: Schema.optionalKey(ResourceInputItems_1),
  RemoveSubnetIds: Schema.optionalKey(ResourceInputItems_2),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  Options: Schema.optionalKey(ResourceInputProperties),
});

/**
 * The AWSTransitGatewayVpcAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayVpcAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewayvpcattachment"),
});

/**
 * The AWSTransitGatewayVpcAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayVpcAttachmentResource<
  Props = AWSTransitGatewayVpcAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayVpcAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTransitGatewayVpcAttachmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayVpcAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayVpcAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayVpcAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayVpcAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayVpcAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayVpcAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayVpcAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayVpcAttachmentResource(fields);
}

/**
 * The AWSTransitGatewayVpcAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayVpcAttachment = Effect.fn(
  "AWSTransitGatewayVpcAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayVpcAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayVpcAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayVpcAttachmentResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayVpcAttachmentPropsSchema,
      requestSchema: AWSTransitGatewayVpcAttachmentRequestSchema,
      outputsSchema: AWSTransitGatewayVpcAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayVpcAttachmentResource =
    createAWSTransitGatewayVpcAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
