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

interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }),
  Value: Schema.String.annotate({ description: "The tag value." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Add tags to a resource](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#cloudformation-add-tag-specifications).",
  identifier: "Tag",
});
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "Any tags assigned to the Elastic IP address.\n  Updates to the ``Tags`` property may require *some interruptions*. Updates on an EIP reassociates the address on its associated resource.",
});
export interface AWSEIPProps {
  readonly Domain?: string;
  readonly NetworkBorderGroup?: string;
  readonly TransferAddress?: string;
  readonly InstanceId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "instance";
      }>
    | string;
  readonly PublicIpv4Pool?: string;
  readonly IpamPoolId?: string;
  readonly Address?: string;
  readonly Tags?: ResourceInputItems;
}
export const AWSEIPResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "eip",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["NetworkBorderGroup"],
      ["TransferAddress"],
      ["IpamPoolId"],
      ["Address"],
    ],
  },
  primaryIdentifier: ["/properties/PublicIp", "/properties/AllocationId"],
});
export const AWSEIPPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Domain: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The network (``vpc``).\n If you define an Elastic IP address and associate it with a VPC that is defined in the same template, you must declare a dependency on the VPC-gateway attachment by using the [DependsOn Attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html) on this resource.",
      }),
    ),
    NetworkBorderGroup: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A unique set of Availability Zones, Local Zones, or Wavelength Zones from which AWS advertises IP addresses. Use this parameter to limit the IP address to this location. IP addresses cannot move between network border groups.\n Use [DescribeAvailabilityZones](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeAvailabilityZones.html) to view the network border groups.",
      }),
    ),
    TransferAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Elastic IP address you are accepting for transfer. You can only accept one transferred address. For more information on Elastic IP address transfers, see [Transfer Elastic IP addresses](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro) in the *Amazon Virtual Private Cloud User Guide*.",
      }),
    ),
    InstanceId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("instance"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InstanceId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the instance.\n  Updates to the ``InstanceId`` property may require *some interruptions*. Updates on an EIP reassociates the address on its associated resource.",
        }),
      ]),
    ),
    PublicIpv4Pool: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an address pool that you own. Use this parameter to let Amazon EC2 select an address from the address pool.\n  Updates to the ``PublicIpv4Pool`` property may require *some interruptions*. Updates on an EIP reassociates the address on its associated resource.",
      }),
    ),
    IpamPoolId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    Address: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSEIPResourceSchema,
);
export interface AWSEIPOutputs {
  readonly PublicIp?: string;
  readonly AllocationId?: string;
}
export const AWSEIPOutputsSchema = Schema.Struct({
  PublicIp: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AllocationId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSEIPRequest {
  readonly Domain?: string;
  readonly NetworkBorderGroup?: string;
  readonly TransferAddress?: string;
  readonly InstanceId?: string;
  readonly PublicIpv4Pool?: string;
  readonly IpamPoolId?: string;
  readonly Address?: string;
  readonly Tags?: ResourceInputItems;
}
export const AWSEIPRequestSchema = Schema.Struct({
  Domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The network (``vpc``).\n If you define an Elastic IP address and associate it with a VPC that is defined in the same template, you must declare a dependency on the VPC-gateway attachment by using the [DependsOn Attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html) on this resource.",
    }),
  ),
  NetworkBorderGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique set of Availability Zones, Local Zones, or Wavelength Zones from which AWS advertises IP addresses. Use this parameter to limit the IP address to this location. IP addresses cannot move between network border groups.\n Use [DescribeAvailabilityZones](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeAvailabilityZones.html) to view the network border groups.",
    }),
  ),
  TransferAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Elastic IP address you are accepting for transfer. You can only accept one transferred address. For more information on Elastic IP address transfers, see [Transfer Elastic IP addresses](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro) in the *Amazon Virtual Private Cloud User Guide*.",
    }),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the instance.\n  Updates to the ``InstanceId`` property may require *some interruptions*. Updates on an EIP reassociates the address on its associated resource.",
    }),
  ),
  PublicIpv4Pool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an address pool that you own. Use this parameter to let Amazon EC2 select an address from the address pool.\n  Updates to the ``PublicIpv4Pool`` property may require *some interruptions*. Updates on an EIP reassociates the address on its associated resource.",
    }),
  ),
  IpamPoolId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Address: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Tags: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSEIPRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSEIPRelationshipIssues = [];
export const AWSEIPResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("eip"),
});
/**
 * The AWSEIPResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSEIPResource<Props = AWSEIPProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "eip";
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
        resource: "eip",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PublicIp(): Required<AWSEIPOutputs>["PublicIp"] {
    const value: Required<AWSEIPOutputs>["PublicIp"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PublicIp",
        Schema.requiredKey(AWSEIPOutputsSchema.fields.PublicIp),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AllocationId(): Required<AWSEIPOutputs>["AllocationId"] {
    const value: Required<AWSEIPOutputs>["AllocationId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AllocationId",
        Schema.requiredKey(AWSEIPOutputsSchema.fields.AllocationId),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSEIPOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSEIPOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSEIPDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEIPResource<Props> {
  const resource: AWSEIPResource<Props> = new AWSEIPResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSEIP resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSEIP = Effect.fn("AWSEIP")(function* (input: {
  logicalId: string;
  props: AWSEIPProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSEIPPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSEIPResourceTypeSchema, {
    propsSchema: AWSEIPPropsSchema,
    requestSchema: AWSEIPRequestSchema,
    outputsSchema: AWSEIPOutputsSchema,
    props,
  });
  const resource: AWSEIPResource = createAWSEIPDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
