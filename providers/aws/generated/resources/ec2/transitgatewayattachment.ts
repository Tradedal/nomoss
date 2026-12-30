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

const ResourceInputProperties = Schema.Struct({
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
        "Indicates whether to enable Security Group referencing support for Vpc Attachment. Valid Values: enable | disable",
    }),
  ),
  DnsSupport: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether to enable DNS Support for Vpc Attachment. Valid Values: enable | disable",
    }),
  ),
}).annotate({
  description: "The options for the transit gateway vpc attachment.",
});

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

export type AWSTransitGatewayAttachmentProps =
  typeof AWSTransitGatewayAttachmentPropsSchema.Type;

export const AWSTransitGatewayAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TransitGatewayId"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTransitGatewayAttachmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Options: Schema.optionalKey(ResourceInputProperties),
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
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    SubnetIds: Schema.Array(
      Schema.Union([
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
        Schema.String,
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSTransitGatewayAttachmentResourceSchema,
);

export type AWSTransitGatewayAttachmentOutputs =
  typeof AWSTransitGatewayAttachmentOutputsSchema.Type;

export const AWSTransitGatewayAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSTransitGatewayAttachmentRequest =
  typeof AWSTransitGatewayAttachmentRequestSchema.Type;

export const AWSTransitGatewayAttachmentRequestSchema = Schema.Struct({
  Options: Schema.optionalKey(ResourceInputProperties),
  TransitGatewayId: Schema.String,
  VpcId: Schema.String,
  SubnetIds: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSTransitGatewayAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewayattachment"),
});

/**
 * The AWSTransitGatewayAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayAttachmentResource<
  Props = AWSTransitGatewayAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTransitGatewayAttachmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransitGatewayAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransitGatewayAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayAttachmentResource(fields);
}

/**
 * The AWSTransitGatewayAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayAttachment = Effect.fn(
  "AWSTransitGatewayAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayAttachmentResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayAttachmentPropsSchema,
      requestSchema: AWSTransitGatewayAttachmentRequestSchema,
      outputsSchema: AWSTransitGatewayAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayAttachmentResource =
    createAWSTransitGatewayAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
