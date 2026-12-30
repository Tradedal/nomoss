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

const PrivateIpAddressSpecification = Schema.Struct({
  PrivateIpAddress: Schema.String,
  Primary: Schema.Boolean,
}).annotate({ identifier: "PrivateIpAddressSpecification" });

const ResourceInputItems = Schema.Array(PrivateIpAddressSpecification).annotate(
  {
    description:
      "Assigns a list of private IP addresses to the network interface. You can specify a primary private IP address by setting the value of the Primary property to true in the PrivateIpAddressSpecification property. If you want EC2 to automatically assign private IP addresses, use the SecondaryPrivateIpAddressCount property and do not specify this property.",
  },
);

const Ipv4PrefixSpecification = Schema.Struct({
  Ipv4Prefix: Schema.String,
}).annotate({ identifier: "Ipv4PrefixSpecification" });

const ResourceInputItems_1 = Schema.Array(Ipv4PrefixSpecification).annotate({
  description:
    "Assigns a list of IPv4 prefixes to the network interface. If you want EC2 to automatically assign IPv4 prefixes, use the Ipv4PrefixCount property and do not specify this property. Presently, only /28 prefixes are supported. You can't specify IPv4 prefixes if you've specified one of the following: a count of IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.",
});

const InstanceIpv6Address = Schema.Struct({
  Ipv6Address: Schema.String,
}).annotate({ identifier: "InstanceIpv6Address" });

const ResourceInputItems_2 = Schema.Array(InstanceIpv6Address)
  .annotate({
    description:
      "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet to associate with the network interface. If you're specifying a number of IPv6 addresses, use the Ipv6AddressCount property and don't specify this property.",
  })
  .check(Schema.isUnique());

const Ipv6PrefixSpecification = Schema.Struct({
  Ipv6Prefix: Schema.String,
}).annotate({ identifier: "Ipv6PrefixSpecification" });

const ResourceInputItems_3 = Schema.Array(Ipv6PrefixSpecification).annotate({
  description:
    "Assigns a list of IPv6 prefixes to the network interface. If you want EC2 to automatically assign IPv6 prefixes, use the Ipv6PrefixCount property and do not specify this property. Presently, only /80 prefixes are supported. You can't specify IPv6 prefixes if you've specified one of the following: a count of IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.",
});

const ConnectionTrackingSpecification = Schema.Struct({
  TcpEstablishedTimeout: Schema.optionalKey(Schema.Int),
  UdpStreamTimeout: Schema.optionalKey(Schema.Int),
  UdpTimeout: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ConnectionTrackingSpecification" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_4 = Schema.Array(Tag).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this network interface.",
});

const ResourceInputAlternatives = Schema.Literals([
  "public-dual-stack-dns-name",
  "public-ipv4-dns-name",
  "public-ipv6-dns-name",
]).annotate({ description: "Public IP DNS hostname type" });

const PublicIpDnsNameOptions = Schema.Struct({
  DnsHostnameType: Schema.optionalKey(Schema.String),
  PublicIpv4DnsName: Schema.optionalKey(Schema.String),
  PublicIpv6DnsName: Schema.optionalKey(Schema.String),
  PublicDualStackDnsName: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Describes the public hostname type options, including public hostname type, IPv4-enabled public hostname, IPv6-enabled public hostname, and dual-stack public hostname.",
  identifier: "PublicIpDnsNameOptions",
});

export type AWSNetworkInterfaceProps =
  typeof AWSNetworkInterfacePropsSchema.Type;

export const AWSNetworkInterfaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkinterface",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PrivateIpAddress"], ["InterfaceType"], ["SubnetId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSNetworkInterfacePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description for the network interface.",
      }),
    ),
    PrivateIpAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Assigns a single private IP address to the network interface, which is used as the primary private IP address. If you want to specify multiple private IP address, use the PrivateIpAddresses property. ",
      }),
    ),
    PrivateIpAddresses: Schema.optionalKey(ResourceInputItems),
    SecondaryPrivateIpAddressCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of secondary private IPv4 addresses to assign to a network interface. When you specify a number of secondary IPv4 addresses, Amazon EC2 selects these IP addresses within the subnet's IPv4 CIDR range. You can't specify this option and specify more than one private IP address using privateIpAddresses",
      }).check(Schema.isInt()),
    ),
    Ipv4Prefixes: Schema.optionalKey(ResourceInputItems_1),
    Ipv4PrefixCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of IPv4 prefixes to assign to a network interface. When you specify a number of IPv4 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /28 prefixes. You can't specify a count of IPv4 prefixes if you've specified one of the following: specific IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.",
      }).check(Schema.isInt()),
    ),
    GroupSet: Schema.optionalKey(
      Schema.Array(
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
      ).annotate({
        description:
          "A list of security group IDs associated with this network interface.",
      }),
    ),
    Ipv6Addresses: Schema.optionalKey(ResourceInputItems_2),
    Ipv6Prefixes: Schema.optionalKey(ResourceInputItems_3),
    Ipv6PrefixCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of IPv6 prefixes to assign to a network interface. When you specify a number of IPv6 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /80 prefixes. You can't specify a count of IPv6 prefixes if you've specified one of the following: specific IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.",
      }).check(Schema.isInt()),
    ),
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
          "The ID of the subnet to associate with the network interface.",
      }),
    ]),
    SourceDestCheck: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether traffic to or from the instance is validated.",
      }),
    ),
    InterfaceType: Schema.optionalKey(
      Schema.String.annotate({
        description: "Indicates the type of network interface.",
      }),
    ),
    Ipv6AddressCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. To specify specific IPv6 addresses, use the Ipv6Addresses property and don't specify this property.",
      }).check(Schema.isInt()),
    ),
    EnablePrimaryIpv6: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If you have instances or ENIs that rely on the IPv6 address not changing, to avoid disrupting traffic to instances or ENIs, you can enable a primary IPv6 address. Enable this option to automatically assign an IPv6 associated with the ENI attached to your instance to be the primary IPv6 address. When you enable an IPv6 address to be a primary IPv6, you cannot disable it. Traffic will be routed to the primary IPv6 address until the instance is terminated or the ENI is detached. If you have multiple IPv6 addresses associated with an ENI and you enable a primary IPv6 address, the first IPv6 address associated with the ENI becomes the primary IPv6 address.",
      }),
    ),
    ConnectionTrackingSpecification: Schema.optionalKey(
      ConnectionTrackingSpecification,
    ),
    Tags: Schema.optionalKey(ResourceInputItems_4),
    PublicIpDnsHostnameTypeSpecification: Schema.optionalKey(
      ResourceInputAlternatives,
    ),
  }),
  AWSNetworkInterfaceResourceSchema,
);

export type AWSNetworkInterfaceOutputs =
  typeof AWSNetworkInterfaceOutputsSchema.Type;

export const AWSNetworkInterfaceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Network interface id." }),
  ),
  SecondaryPrivateIpAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Returns the secondary private IP addresses of the network interface.",
    }),
  ),
  PrimaryPrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Returns the primary private IP address of the network interface.",
    }),
  ),
  PrimaryIpv6Address: Schema.optionalKey(
    Schema.String.annotate({ description: "The primary IPv6 address" }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the VPC" }),
  ),
  PublicIpDnsNameOptions: Schema.optionalKey(PublicIpDnsNameOptions),
});

export type AWSNetworkInterfaceRequest =
  typeof AWSNetworkInterfaceRequestSchema.Type;

export const AWSNetworkInterfaceRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the network interface.",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Assigns a single private IP address to the network interface, which is used as the primary private IP address. If you want to specify multiple private IP address, use the PrivateIpAddresses property. ",
    }),
  ),
  PrivateIpAddresses: Schema.optionalKey(ResourceInputItems),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of secondary private IPv4 addresses to assign to a network interface. When you specify a number of secondary IPv4 addresses, Amazon EC2 selects these IP addresses within the subnet's IPv4 CIDR range. You can't specify this option and specify more than one private IP address using privateIpAddresses",
    }).check(Schema.isInt()),
  ),
  Ipv4Prefixes: Schema.optionalKey(ResourceInputItems_1),
  Ipv4PrefixCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv4 prefixes to assign to a network interface. When you specify a number of IPv4 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /28 prefixes. You can't specify a count of IPv4 prefixes if you've specified one of the following: specific IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.",
    }).check(Schema.isInt()),
  ),
  GroupSet: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of security group IDs associated with this network interface.",
    }),
  ),
  Ipv6Addresses: Schema.optionalKey(ResourceInputItems_2),
  Ipv6Prefixes: Schema.optionalKey(ResourceInputItems_3),
  Ipv6PrefixCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv6 prefixes to assign to a network interface. When you specify a number of IPv6 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /80 prefixes. You can't specify a count of IPv6 prefixes if you've specified one of the following: specific IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.",
    }).check(Schema.isInt()),
  ),
  SubnetId: Schema.String.annotate({
    description:
      "The ID of the subnet to associate with the network interface.",
  }),
  SourceDestCheck: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether traffic to or from the instance is validated.",
    }),
  ),
  InterfaceType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Indicates the type of network interface.",
    }),
  ),
  Ipv6AddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. To specify specific IPv6 addresses, use the Ipv6Addresses property and don't specify this property.",
    }).check(Schema.isInt()),
  ),
  EnablePrimaryIpv6: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you have instances or ENIs that rely on the IPv6 address not changing, to avoid disrupting traffic to instances or ENIs, you can enable a primary IPv6 address. Enable this option to automatically assign an IPv6 associated with the ENI attached to your instance to be the primary IPv6 address. When you enable an IPv6 address to be a primary IPv6, you cannot disable it. Traffic will be routed to the primary IPv6 address until the instance is terminated or the ENI is detached. If you have multiple IPv6 addresses associated with an ENI and you enable a primary IPv6 address, the first IPv6 address associated with the ENI becomes the primary IPv6 address.",
    }),
  ),
  ConnectionTrackingSpecification: Schema.optionalKey(
    ConnectionTrackingSpecification,
  ),
  Tags: Schema.optionalKey(ResourceInputItems_4),
  PublicIpDnsHostnameTypeSpecification: Schema.optionalKey(
    ResourceInputAlternatives,
  ),
});

/**
 * The AWSNetworkInterfaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkInterfaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkinterface"),
});

/**
 * The AWSNetworkInterfaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkInterfaceResource<
  Props = AWSNetworkInterfaceProps,
> extends ResourceDeclaration<
  typeof AWSNetworkInterfaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNetworkInterfaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The SecondaryPrivateIpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecondaryPrivateIpAddresses() {
    return this.readOutput(
      "SecondaryPrivateIpAddresses",
      Schema.requiredKey(
        AWSNetworkInterfaceOutputsSchema.fields.SecondaryPrivateIpAddresses,
      ),
    );
  }
  /**
   * The PrimaryPrivateIpAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrimaryPrivateIpAddress() {
    return this.readOutput(
      "PrimaryPrivateIpAddress",
      Schema.requiredKey(
        AWSNetworkInterfaceOutputsSchema.fields.PrimaryPrivateIpAddress,
      ),
    );
  }
  /**
   * The PrimaryIpv6Address getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrimaryIpv6Address() {
    return this.readOutput(
      "PrimaryIpv6Address",
      Schema.requiredKey(
        AWSNetworkInterfaceOutputsSchema.fields.PrimaryIpv6Address,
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
      Schema.requiredKey(AWSNetworkInterfaceOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The PublicIpDnsNameOptions getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublicIpDnsNameOptions() {
    return this.readOutput(
      "PublicIpDnsNameOptions",
      Schema.requiredKey(
        AWSNetworkInterfaceOutputsSchema.fields.PublicIpDnsNameOptions,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNetworkInterfaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNetworkInterfaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNetworkInterfaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkInterfaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkInterfaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkInterfaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkInterfaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkInterfaceResource(fields);
}

/**
 * The AWSNetworkInterface function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkInterface = Effect.fn("AWSNetworkInterface")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNetworkInterfaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNetworkInterfacePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNetworkInterfaceResourceTypeSchema,
      {
        propsSchema: AWSNetworkInterfacePropsSchema,
        requestSchema: AWSNetworkInterfaceRequestSchema,
        outputsSchema: AWSNetworkInterfaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNetworkInterfaceResource =
      createAWSNetworkInterfaceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
