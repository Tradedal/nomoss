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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }),
  Value: Schema.String.annotate({ description: "The tag value." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Add tags to a resource](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#cloudformation-add-tag-specifications).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "Any tags assigned to the Elastic IP address.\n  Updates to the ``Tags`` property may require *some interruptions*. Updates on an EIP reassociates the address on its associated resource.",
});

export type AWSEIPProps = typeof AWSEIPPropsSchema.Type;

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

export type AWSEIPOutputs = typeof AWSEIPOutputsSchema.Type;

export const AWSEIPOutputsSchema = Schema.Struct({
  PublicIp: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AllocationId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSEIPRequest = typeof AWSEIPRequestSchema.Type;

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
 * The AWSEIPResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEIPResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("eip"),
});

/**
 * The AWSEIPResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEIPResource<Props = AWSEIPProps> extends ResourceDeclaration<
  typeof AWSEIPResourceTypeSchema.Type,
  Props
> {
  /**
   * The PublicIp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublicIp() {
    return this.readOutput(
      "PublicIp",
      Schema.requiredKey(AWSEIPOutputsSchema.fields.PublicIp),
    );
  }
  /**
   * The AllocationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AllocationId() {
    return this.readOutput(
      "AllocationId",
      Schema.requiredKey(AWSEIPOutputsSchema.fields.AllocationId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEIPOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSEIPOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEIPDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEIPDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSEIPResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEIPResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEIPResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEIPResource(fields);
}

/**
 * The AWSEIP function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEIP = Effect.fn("AWSEIP")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEIPProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEIPPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSEIPResourceTypeSchema, {
    propsSchema: AWSEIPPropsSchema,
    requestSchema: AWSEIPRequestSchema,
    outputsSchema: AWSEIPOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSEIPResource = createAWSEIPDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
