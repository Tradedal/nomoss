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

export type AWSVPCGatewayAttachmentProps =
  typeof AWSVPCGatewayAttachmentPropsSchema.Type;

export const AWSVPCGatewayAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcgatewayattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["VpcId"]],
    },
    primaryIdentifier: ["/properties/AttachmentType", "/properties/VpcId"],
  });

export const AWSVPCGatewayAttachmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InternetGatewayId: Schema.optionalKey(
      Schema.Union([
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
        ]),
        Schema.String.annotate({
          description:
            "The ID of the internet gateway. You must specify either InternetGatewayId or VpnGatewayId, but not both.",
        }),
      ]),
    ),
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
      Schema.String.annotate({ description: "The ID of the VPC." }),
    ]),
    VpnGatewayId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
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
        Schema.String.annotate({
          description:
            "The ID of the virtual private gateway. You must specify either InternetGatewayId or VpnGatewayId, but not both.",
        }),
      ]),
    ),
  }),
  AWSVPCGatewayAttachmentResourceSchema,
);

export type AWSVPCGatewayAttachmentOutputs =
  typeof AWSVPCGatewayAttachmentOutputsSchema.Type;

export const AWSVPCGatewayAttachmentOutputsSchema = Schema.Struct({
  AttachmentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used to identify if this resource is an Internet Gateway or Vpn Gateway Attachment ",
    }),
  ),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
});

export type AWSVPCGatewayAttachmentRequest =
  typeof AWSVPCGatewayAttachmentRequestSchema.Type;

export const AWSVPCGatewayAttachmentRequestSchema = Schema.Struct({
  InternetGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the internet gateway. You must specify either InternetGatewayId or VpnGatewayId, but not both.",
    }),
  ),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
  VpnGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the virtual private gateway. You must specify either InternetGatewayId or VpnGatewayId, but not both.",
    }),
  ),
});

/**
 * The AWSVPCGatewayAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCGatewayAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpcgatewayattachment"),
});

/**
 * The AWSVPCGatewayAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCGatewayAttachmentResource<
  Props = AWSVPCGatewayAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSVPCGatewayAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The AttachmentType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentType() {
    return this.readOutput(
      "AttachmentType",
      Schema.requiredKey(
        AWSVPCGatewayAttachmentOutputsSchema.fields.AttachmentType,
      ),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      AWSVPCGatewayAttachmentOutputsSchema.fields.VpcId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPCGatewayAttachmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVPCGatewayAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCGatewayAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCGatewayAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPCGatewayAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCGatewayAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCGatewayAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCGatewayAttachmentResource(fields);
}

/**
 * The AWSVPCGatewayAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCGatewayAttachment = Effect.fn("AWSVPCGatewayAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPCGatewayAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSVPCGatewayAttachmentPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPCGatewayAttachmentResourceTypeSchema,
      {
        propsSchema: AWSVPCGatewayAttachmentPropsSchema,
        requestSchema: AWSVPCGatewayAttachmentRequestSchema,
        outputsSchema: AWSVPCGatewayAttachmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPCGatewayAttachmentResource =
      createAWSVPCGatewayAttachmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
