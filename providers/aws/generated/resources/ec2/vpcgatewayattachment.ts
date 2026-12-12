// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSVPCGatewayAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("vpcgatewayattachment"),
});

/**
 * The AWSVPCGatewayAttachmentResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSVPCGatewayAttachmentResource<
  Props = AWSVPCGatewayAttachmentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "vpcgatewayattachment";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ec2",
        resource: "vpcgatewayattachment",
      },
    });
  }
  /**
   * The AttachmentType getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get AttachmentType(): Required<AWSVPCGatewayAttachmentOutputs>["AttachmentType"] {
    const value: Required<AWSVPCGatewayAttachmentOutputs>["AttachmentType"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AttachmentType",
        Schema.requiredKey(
          AWSVPCGatewayAttachmentOutputsSchema.fields.AttachmentType,
        ),
      );
    return value;
  }
  /**
   * The VpcId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get VpcId(): Required<AWSVPCGatewayAttachmentOutputs>["VpcId"] {
    const value: Required<AWSVPCGatewayAttachmentOutputs>["VpcId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "VpcId",
        AWSVPCGatewayAttachmentOutputsSchema.fields.VpcId,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSVPCGatewayAttachmentOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSVPCGatewayAttachmentOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSVPCGatewayAttachmentDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSVPCGatewayAttachmentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCGatewayAttachmentResource<Props> {
  const resource: AWSVPCGatewayAttachmentResource<Props> =
    new AWSVPCGatewayAttachmentResource<Props>(key, props, binding);
  return resource;
}

export const AWSVPCGatewayAttachment = Effect.fn("AWSVPCGatewayAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSVPCGatewayAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSVPCGatewayAttachmentPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSVPCGatewayAttachmentResourceTypeSchema,
      {
        propsSchema: AWSVPCGatewayAttachmentPropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSVPCGatewayAttachmentRequestSchema,
        outputsSchema: AWSVPCGatewayAttachmentOutputsSchema,
        props,
      },
    );
    const resource: AWSVPCGatewayAttachmentResource =
      createAWSVPCGatewayAttachmentDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
