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

const Phase2EncryptionAlgorithmsRequestListValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Literals([
      "AES128",
      "AES256",
      "AES128-GCM-16",
      "AES256-GCM-16",
    ]).annotate({ description: "The encryption algorithm." }),
  ),
}).annotate({
  description:
    "Specifies the encryption algorithm for the VPN tunnel for phase 2 IKE negotiations.",
  identifier: "Phase2EncryptionAlgorithmsRequestListValue",
});

const Phase2DHGroupNumbersRequestListValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Literals([
      2, 5, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
    ]).annotate({ description: "The Diffie-Hellmann group number." }),
  ),
}).annotate({
  description:
    "Specifies a Diffie-Hellman group number for the VPN tunnel for phase 2 IKE negotiations.",
  identifier: "Phase2DHGroupNumbersRequestListValue",
});

const IKEVersionsRequestListValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Literals(["ikev1", "ikev2"]).annotate({
      description: "The IKE version.",
    }),
  ),
}).annotate({
  description: "The IKE version that is permitted for the VPN tunnel.",
  identifier: "IKEVersionsRequestListValue",
});

const CloudwatchLogOptionsSpecification = Schema.Struct({
  BgpLogEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to enable BGP logging for the VPN connection. Default value is ``False``.\n Valid values: ``True`` | ``False``",
    }),
  ),
  LogEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enable or disable VPN tunnel logging feature. Default value is ``False``.\n Valid values: ``True`` | ``False``",
    }),
  ),
  LogOutputFormat: Schema.optionalKey(
    Schema.Literals(["json", "text"]).annotate({
      description:
        "Set log format. Default format is ``json``.\n Valid values: ``json`` | ``text``",
    }),
  ),
  BgpLogGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the CloudWatch log group where BGP logs will be sent.",
    }),
  ),
  LogGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to.",
    }),
  ),
  BgpLogOutputFormat: Schema.optionalKey(
    Schema.Literals(["json", "text"]).annotate({
      description:
        "The desired output format for BGP logs to be sent to CloudWatch. Default format is ``json``.\n Valid values: ``json`` | ``text``",
    }),
  ),
}).annotate({
  description: "Options for sending VPN tunnel logs to CloudWatch.",
  identifier: "CloudwatchLogOptionsSpecification",
});

const VpnTunnelLogOptionsSpecification = Schema.Struct({
  CloudwatchLogOptions: Schema.optionalKey(CloudwatchLogOptionsSpecification),
}).annotate({
  description: "Options for logging VPN tunnel activity.",
  identifier: "VpnTunnelLogOptionsSpecification",
});

const Phase1DHGroupNumbersRequestListValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Literals([2, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]).annotate({
      description: "The Diffie-Hellmann group number.",
    }),
  ),
}).annotate({
  description:
    "Specifies a Diffie-Hellman group number for the VPN tunnel for phase 1 IKE negotiations.",
  identifier: "Phase1DHGroupNumbersRequestListValue",
});

const Phase2IntegrityAlgorithmsRequestListValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Literals(["SHA1", "SHA2-256", "SHA2-384", "SHA2-512"]).annotate({
      description: "The integrity algorithm.",
    }),
  ),
}).annotate({
  description:
    "Specifies the integrity algorithm for the VPN tunnel for phase 2 IKE negotiations.",
  identifier: "Phase2IntegrityAlgorithmsRequestListValue",
});

const Phase1IntegrityAlgorithmsRequestListValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Literals(["SHA1", "SHA2-256", "SHA2-384", "SHA2-512"]).annotate({
      description: "The value for the integrity algorithm.",
    }),
  ),
}).annotate({
  description:
    "Specifies the integrity algorithm for the VPN tunnel for phase 1 IKE negotiations.",
  identifier: "Phase1IntegrityAlgorithmsRequestListValue",
});

const Phase1EncryptionAlgorithmsRequestListValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Literals([
      "AES128",
      "AES256",
      "AES128-GCM-16",
      "AES256-GCM-16",
    ]).annotate({ description: "The value for the encryption algorithm." }),
  ),
}).annotate({
  description:
    "Specifies the encryption algorithm for the VPN tunnel for phase 1 IKE negotiations.",
  identifier: "Phase1EncryptionAlgorithmsRequestListValue",
});

const VpnTunnelOptionsSpecification = Schema.Struct({
  Phase2EncryptionAlgorithms: Schema.optionalKey(
    Schema.Array(Phase2EncryptionAlgorithmsRequestListValue).annotate({
      description:
        "One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.\n Valid values: ``AES128`` | ``AES256`` | ``AES128-GCM-16`` | ``AES256-GCM-16``",
    }),
  ),
  Phase2DHGroupNumbers: Schema.optionalKey(
    Schema.Array(Phase2DHGroupNumbersRequestListValue).annotate({
      description:
        "One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE negotiations.\n Valid values: ``2`` | ``5`` | ``14`` | ``15`` | ``16`` | ``17`` | ``18`` | ``19`` | ``20`` | ``21`` | ``22`` | ``23`` | ``24``",
    }),
  ),
  TunnelInsideIpv6Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same transit gateway.\n Constraints: A size /126 CIDR block from the local ``fd00::/8`` range.",
    }),
  ),
  StartupAction: Schema.optionalKey(
    Schema.Literals(["add", "start"]).annotate({
      description:
        "The action to take when the establishing the tunnel for the VPN connection. By default, your customer gateway device must initiate the IKE negotiation and bring up the tunnel. Specify ``start`` for AWS to initiate the IKE negotiation.\n Valid Values: ``add`` | ``start``\n Default: ``add``",
    }),
  ),
  TunnelInsideCidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The range of inside IP addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same virtual private gateway.\n Constraints: A size /30 CIDR block from the ``169.254.0.0/16`` range. The following CIDR blocks are reserved and cannot be used:\n  +   ``169.254.0.0/30``\n  +   ``169.254.1.0/30``\n  +   ``169.254.2.0/30``\n  +   ``169.254.3.0/30``\n  +   ``169.254.4.0/30``\n  +   ``169.254.5.0/30``\n  +   ``169.254.169.252/30``",
    }),
  ),
  IKEVersions: Schema.optionalKey(
    Schema.Array(IKEVersionsRequestListValue).annotate({
      description:
        "The IKE versions that are permitted for the VPN tunnel.\n Valid values: ``ikev1`` | ``ikev2``",
    }),
  ),
  LogOptions: Schema.optionalKey(VpnTunnelLogOptionsSpecification),
  Phase1DHGroupNumbers: Schema.optionalKey(
    Schema.Array(Phase1DHGroupNumbersRequestListValue).annotate({
      description:
        "One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE negotiations.\n Valid values: ``2`` | ``14`` | ``15`` | ``16`` | ``17`` | ``18`` | ``19`` | ``20`` | ``21`` | ``22`` | ``23`` | ``24``",
    }),
  ),
  ReplayWindowSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of packets in an IKE replay window.\n Constraints: A value between 64 and 2048.\n Default: ``1024``",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(64),
      Schema.isLessThanOrEqualTo(2048),
    ),
  ),
  EnableTunnelLifecycleControl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Turn on or off tunnel endpoint lifecycle control feature.",
    }),
  ),
  RekeyMarginTimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The margin time, in seconds, before the phase 2 lifetime expires, during which the AWS side of the VPN connection performs an IKE rekey. The exact time of the rekey is randomly selected based on the value for ``RekeyFuzzPercentage``.\n Constraints: A value between 60 and half of ``Phase2LifetimeSeconds``.\n Default: ``270``",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60)),
  ),
  DPDTimeoutAction: Schema.optionalKey(
    Schema.Literals(["clear", "none", "restart"]).annotate({
      description:
        "The action to take after DPD timeout occurs. Specify ``restart`` to restart the IKE initiation. Specify ``clear`` to end the IKE session.\n Valid Values: ``clear`` | ``none`` | ``restart``\n Default: ``clear``",
    }),
  ),
  Phase2LifetimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The lifetime for phase 2 of the IKE negotiation, in seconds.\n Constraints: A value between 900 and 3,600. The value must be less than the value for ``Phase1LifetimeSeconds``.\n Default: ``3600``",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(900),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
  Phase2IntegrityAlgorithms: Schema.optionalKey(
    Schema.Array(Phase2IntegrityAlgorithmsRequestListValue).annotate({
      description:
        "One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.\n Valid values: ``SHA1`` | ``SHA2-256`` | ``SHA2-384`` | ``SHA2-512``",
    }),
  ),
  Phase1IntegrityAlgorithms: Schema.optionalKey(
    Schema.Array(Phase1IntegrityAlgorithmsRequestListValue).annotate({
      description:
        "One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.\n Valid values: ``SHA1`` | ``SHA2-256`` | ``SHA2-384`` | ``SHA2-512``",
    }),
  ),
  PreSharedKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and customer gateway.\n Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot start with zero (0).",
    }),
  ),
  Phase1LifetimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The lifetime for phase 1 of the IKE negotiation, in seconds.\n Constraints: A value between 900 and 28,800.\n Default: ``28800``",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(900),
      Schema.isLessThanOrEqualTo(28800),
    ),
  ),
  RekeyFuzzPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of the rekey window (determined by ``RekeyMarginTimeSeconds``) during which the rekey time is randomly selected.\n Constraints: A value between 0 and 100.\n Default: ``100``",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  Phase1EncryptionAlgorithms: Schema.optionalKey(
    Schema.Array(Phase1EncryptionAlgorithmsRequestListValue).annotate({
      description:
        "One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.\n Valid values: ``AES128`` | ``AES256`` | ``AES128-GCM-16`` | ``AES256-GCM-16``",
    }),
  ),
  DPDTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds after which a DPD timeout occurs.\n Constraints: A value greater than or equal to 30.\n Default: ``30``",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(30)),
  ),
}).annotate({
  description: "The tunnel options for a single VPN tunnel.",
  identifier: "VpnTunnelOptionsSpecification",
});

const ResourceInputItems = Schema.Array(VpnTunnelOptionsSpecification).annotate(
  { description: "The tunnel options for the VPN connection." },
);

const ResourceInputAlternatives = Schema.Literals([
  "standard",
  "large",
]).annotate({
  description:
    "The desired bandwidth specification for the VPN tunnel, used when creating or modifying VPN connection options to set the tunnel's throughput capacity. ``standard`` supports up to 1.25 Gbps per tunnel, while ``large`` supports up to 5 Gbps per tunnel. The default value is ``standard``. Existing VPN connections without a bandwidth setting will automatically default to ``standard``.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "Standard",
  "SecretsManager",
]).annotate({
  description:
    "Describes the storage location for an instance store-backed AMI.",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the VPN connection.",
});

export type AWSVPNConnectionProps = typeof AWSVPNConnectionPropsSchema.Type;

export const AWSVPNConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpnconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Type"],
        ["VpnConcentratorId"],
        ["EnableAcceleration"],
        ["LocalIpv4NetworkCidr"],
        ["LocalIpv6NetworkCidr"],
        ["OutsideIpAddressType"],
        ["RemoteIpv4NetworkCidr"],
        ["RemoteIpv6NetworkCidr"],
        ["StaticRoutesOnly"],
        ["TransportTransitGatewayAttachmentId"],
        ["TunnelInsideIpVersion"],
        ["PreSharedKeyStorage"],
      ],
    },
    primaryIdentifier: ["/properties/VpnConnectionId"],
  });

export const AWSVPNConnectionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    RemoteIpv6NetworkCidr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv6 CIDR on the AWS side of the VPN connection.\n Default: ``::/0``",
      }),
    ),
    RemoteIpv4NetworkCidr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv4 CIDR on the AWS side of the VPN connection.\n Default: ``0.0.0.0/0``",
      }),
    ),
    VpnTunnelOptionsSpecifications: Schema.optionalKey(ResourceInputItems),
    CustomerGatewayId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("customergateway"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["CustomerGatewayId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the customer gateway at your end of the VPN connection.",
      }),
    ]),
    OutsideIpAddressType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of IP address assigned to the outside interface of the customer gateway device.\n Valid values: ``PrivateIpv4`` | ``PublicIpv4`` | ``Ipv6``\n Default: ``PublicIpv4``",
      }),
    ),
    StaticRoutesOnly: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the VPN connection uses static routes only. Static routes must be used for devices that don't support BGP.\n If you are creating a VPN connection for a device that does not support Border Gateway Protocol (BGP), you must specify ``true``.",
      }),
    ),
    EnableAcceleration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicate whether to enable acceleration for the VPN connection.\n Default: ``false``",
      }),
    ),
    TransitGatewayId: Schema.optionalKey(
      Schema.Union([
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
        Schema.String.annotate({
          description:
            "The ID of the transit gateway associated with the VPN connection.\n You must specify either ``TransitGatewayId`` or ``VpnGatewayId``, but not both.",
        }),
      ]),
    ),
    Type: Schema.String.annotate({
      description: "The type of VPN connection.",
    }),
    TunnelBandwidth: Schema.optionalKey(ResourceInputAlternatives),
    LocalIpv4NetworkCidr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.\n Default: ``0.0.0.0/0``",
      }),
    ),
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
            "The ID of the virtual private gateway at the AWS side of the VPN connection.\n You must specify either ``TransitGatewayId`` or ``VpnGatewayId``, but not both.",
        }),
      ]),
    ),
    VpnConcentratorId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the VPN concentrator to associate with the VPN connection.",
      }),
    ),
    PreSharedKeyStorage: Schema.optionalKey(ResourceInputAlternatives_1),
    TransportTransitGatewayAttachmentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The transit gateway attachment ID to use for the VPN tunnel.\n Required if ``OutsideIpAddressType`` is set to ``PrivateIpv4``.",
      }),
    ),
    LocalIpv6NetworkCidr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.\n Default: ``::/0``",
      }),
    ),
    TunnelInsideIpVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.\n Default: ``ipv4``",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSVPNConnectionResourceSchema,
);

export type AWSVPNConnectionOutputs = typeof AWSVPNConnectionOutputsSchema.Type;

export const AWSVPNConnectionOutputsSchema = Schema.Struct({
  VpnConnectionId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSVPNConnectionRequest = typeof AWSVPNConnectionRequestSchema.Type;

export const AWSVPNConnectionRequestSchema = Schema.Struct({
  RemoteIpv6NetworkCidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv6 CIDR on the AWS side of the VPN connection.\n Default: ``::/0``",
    }),
  ),
  RemoteIpv4NetworkCidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 CIDR on the AWS side of the VPN connection.\n Default: ``0.0.0.0/0``",
    }),
  ),
  VpnTunnelOptionsSpecifications: Schema.optionalKey(ResourceInputItems),
  CustomerGatewayId: Schema.String.annotate({
    description:
      "The ID of the customer gateway at your end of the VPN connection.",
  }),
  OutsideIpAddressType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of IP address assigned to the outside interface of the customer gateway device.\n Valid values: ``PrivateIpv4`` | ``PublicIpv4`` | ``Ipv6``\n Default: ``PublicIpv4``",
    }),
  ),
  StaticRoutesOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the VPN connection uses static routes only. Static routes must be used for devices that don't support BGP.\n If you are creating a VPN connection for a device that does not support Border Gateway Protocol (BGP), you must specify ``true``.",
    }),
  ),
  EnableAcceleration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicate whether to enable acceleration for the VPN connection.\n Default: ``false``",
    }),
  ),
  TransitGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the transit gateway associated with the VPN connection.\n You must specify either ``TransitGatewayId`` or ``VpnGatewayId``, but not both.",
    }),
  ),
  Type: Schema.String.annotate({ description: "The type of VPN connection." }),
  TunnelBandwidth: Schema.optionalKey(ResourceInputAlternatives),
  LocalIpv4NetworkCidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.\n Default: ``0.0.0.0/0``",
    }),
  ),
  VpnGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the virtual private gateway at the AWS side of the VPN connection.\n You must specify either ``TransitGatewayId`` or ``VpnGatewayId``, but not both.",
    }),
  ),
  VpnConcentratorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the VPN concentrator to associate with the VPN connection.",
    }),
  ),
  PreSharedKeyStorage: Schema.optionalKey(ResourceInputAlternatives_1),
  TransportTransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The transit gateway attachment ID to use for the VPN tunnel.\n Required if ``OutsideIpAddressType`` is set to ``PrivateIpv4``.",
    }),
  ),
  LocalIpv6NetworkCidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.\n Default: ``::/0``",
    }),
  ),
  TunnelInsideIpVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.\n Default: ``ipv4``",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSVPNConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPNConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpnconnection"),
});

/**
 * The AWSVPNConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPNConnectionResource<
  Props = AWSVPNConnectionProps,
> extends ResourceDeclaration<
  typeof AWSVPNConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The VpnConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpnConnectionId() {
    return this.readOutput(
      "VpnConnectionId",
      Schema.requiredKey(AWSVPNConnectionOutputsSchema.fields.VpnConnectionId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPNConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVPNConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVPNConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPNConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPNConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPNConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPNConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPNConnectionResource(fields);
}

/**
 * The AWSVPNConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPNConnection = Effect.fn("AWSVPNConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPNConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVPNConnectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPNConnectionResourceTypeSchema,
      {
        propsSchema: AWSVPNConnectionPropsSchema,
        requestSchema: AWSVPNConnectionRequestSchema,
        outputsSchema: AWSVPNConnectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPNConnectionResource =
      createAWSVPNConnectionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
