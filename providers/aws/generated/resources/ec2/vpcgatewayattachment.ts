// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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
export interface AWSVPCGatewayAttachmentProps {
  readonly InternetGatewayId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "internetgateway";
      }>
    | string;
  readonly VpcId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly VpnGatewayId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpngateway";
      }>
    | string;
}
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
export interface AWSVPCGatewayAttachmentOutputs {
  readonly AttachmentType?: string;
  readonly VpcId: string;
}
export const AWSVPCGatewayAttachmentOutputsSchema = Schema.Struct({
  AttachmentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used to identify if this resource is an Internet Gateway or Vpn Gateway Attachment ",
    }),
  ),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
});
export interface AWSVPCGatewayAttachmentRequest {
  readonly InternetGatewayId?: string;
  readonly VpcId: string;
  readonly VpnGatewayId?: string;
}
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
 * The AWSVPCGatewayAttachmentRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSVPCGatewayAttachmentRelationshipIssues = [];
export const AWSVPCGatewayAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("vpcgatewayattachment"),
});
/**
 * The AWSVPCGatewayAttachmentResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSVPCGatewayAttachment resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSVPCGatewayAttachment = Effect.fn("AWSVPCGatewayAttachment")(
  function* (input: {
    logicalId: string;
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
