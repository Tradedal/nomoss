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

const ResourceInputAlternatives = Schema.Literals([
  "IPV4_ONLY",
  "IPV6_ONLY",
  "DUAL_STACK",
]).annotate({
  description:
    "The IP address type for the mount target. The possible values are ``IPV4_ONLY`` (only IPv4 addresses), ``IPV6_ONLY`` (only IPv6 addresses), and ``DUAL_STACK`` (dual-stack, both IPv4 and IPv6 addresses). If you don’t specify an ``IpAddressType``, then ``IPV4_ONLY`` is used.\n  The ``IPAddressType`` must match the IP type of the subnet. Additionally, the ``IPAddressType`` parameter overrides the value set as the default IP address for the subnet in the VPC. For example, if the ``IPAddressType`` is ``IPV4_ONLY`` and ``AssignIpv6AddressOnCreation`` is ``true``, then IPv4 is used for the mount target. For more information, see [Modify the IP addressing attributes of your subnet](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-public-ip.html).",
});

export type AWSMountTargetProps = typeof AWSMountTargetPropsSchema.Type;

export const AWSMountTargetResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "efs",
    resource: "mounttarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["IpAddress"],
        ["Ipv6Address"],
        ["IpAddressType"],
        ["SubnetId"],
        ["FileSystemId"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSMountTargetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IpAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the ``IpAddressType`` for the mount target is IPv4 ( ``IPV4_ONLY`` or ``DUAL_STACK``), then specify the IPv4 address to use. If you do not specify an ``IpAddress``, then Amazon EFS selects an unused IP address from the subnet specified for ``SubnetId``.",
      }),
    ),
    Ipv6Address: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the ``IPAddressType`` for the mount target is IPv6 (``IPV6_ONLY`` or ``DUAL_STACK``), then specify the IPv6 address to use. If you do not specify an ``Ipv6Address``, then Amazon EFS selects an unused IP address from the subnet specified for ``SubnetId``.",
      }),
    ),
    IpAddressType: Schema.optionalKey(ResourceInputAlternatives),
    FileSystemId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("efs"),
            resource: Schema.Literal("filesystem"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FileSystemId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the file system for which to create the mount target.",
      }),
    ]),
    SecurityGroups: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("securitygroup"),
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
    )
      .annotate({
        description:
          "VPC security group IDs, of the form ``sg-xxxxxxxx``. These must be for the same VPC as the subnet specified. The maximum number of security groups depends on account quota. For more information, see [Amazon VPC Quotas](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html) in the *Amazon VPC User Guide* (see the *Security Groups* table). If you don't specify a security group, then Amazon EFS uses the default security group for the subnet's VPC.",
      })
      .check(Schema.isUnique()),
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
      Schema.String.annotate({
        description:
          "The ID of the subnet to add the mount target in. For One Zone file systems, use the subnet that is associated with the file system's Availability Zone. The subnet type must be the same type as the ``IpAddressType``.",
      }),
    ]),
  }),
  AWSMountTargetResourceSchema,
);

export type AWSMountTargetOutputs = typeof AWSMountTargetOutputsSchema.Type;

export const AWSMountTargetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSMountTargetRequest = typeof AWSMountTargetRequestSchema.Type;

export const AWSMountTargetRequestSchema = Schema.Struct({
  IpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the ``IpAddressType`` for the mount target is IPv4 ( ``IPV4_ONLY`` or ``DUAL_STACK``), then specify the IPv4 address to use. If you do not specify an ``IpAddress``, then Amazon EFS selects an unused IP address from the subnet specified for ``SubnetId``.",
    }),
  ),
  Ipv6Address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the ``IPAddressType`` for the mount target is IPv6 (``IPV6_ONLY`` or ``DUAL_STACK``), then specify the IPv6 address to use. If you do not specify an ``Ipv6Address``, then Amazon EFS selects an unused IP address from the subnet specified for ``SubnetId``.",
    }),
  ),
  IpAddressType: Schema.optionalKey(ResourceInputAlternatives),
  FileSystemId: Schema.String.annotate({
    description:
      "The ID of the file system for which to create the mount target.",
  }),
  SecurityGroups: Schema.Array(Schema.String)
    .annotate({
      description:
        "VPC security group IDs, of the form ``sg-xxxxxxxx``. These must be for the same VPC as the subnet specified. The maximum number of security groups depends on account quota. For more information, see [Amazon VPC Quotas](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html) in the *Amazon VPC User Guide* (see the *Security Groups* table). If you don't specify a security group, then Amazon EFS uses the default security group for the subnet's VPC.",
    })
    .check(Schema.isUnique()),
  SubnetId: Schema.String.annotate({
    description:
      "The ID of the subnet to add the mount target in. For One Zone file systems, use the subnet that is associated with the file system's Availability Zone. The subnet type must be the same type as the ``IpAddressType``.",
  }),
});

/**
 * The AWSMountTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMountTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("efs"),
  resource: Schema.tag("mounttarget"),
});

/**
 * The AWSMountTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMountTargetResource<
  Props = AWSMountTargetProps,
> extends ResourceDeclaration<
  typeof AWSMountTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMountTargetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMountTargetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMountTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMountTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMountTargetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMountTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMountTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMountTargetResource(fields);
}

/**
 * The AWSMountTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMountTarget = Effect.fn("AWSMountTarget")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMountTargetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMountTargetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMountTargetResourceTypeSchema,
    {
      propsSchema: AWSMountTargetPropsSchema,
      requestSchema: AWSMountTargetRequestSchema,
      outputsSchema: AWSMountTargetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMountTargetResource = createAWSMountTargetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
