// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Volume {
  readonly VolumeId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "volume";
      }>
    | string;
  readonly Device: string;
}

const Volume = Schema.Struct({
  VolumeId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("volume"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["VolumeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ID of the EBS volume. The volume and instance must be within the same Availability Zone.",
    }),
  ]),
  Device: Schema.String.annotate({
    description: "The device name (for example, /dev/sdh or xvdh).",
  }),
}).annotate({ identifier: "Volume" });

interface Tag {
  readonly Value: string;
  readonly Key: string;
}

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

interface LicenseSpecification {
  readonly LicenseConfigurationArn: string;
}

const LicenseSpecification = Schema.Struct({
  LicenseConfigurationArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the license configuration.",
  }),
}).annotate({ identifier: "LicenseSpecification" });

interface MetadataOptions {
  readonly HttpPutResponseHopLimit?: number;
  readonly HttpProtocolIpv6?: "disabled" | "enabled";
  readonly HttpTokens?: "optional" | "required";
  readonly InstanceMetadataTags?: "disabled" | "enabled";
  readonly HttpEndpoint?: "disabled" | "enabled";
}

const MetadataOptions = Schema.Struct({
  HttpPutResponseHopLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of network hops that the metadata token can travel. Maximum is 64.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
  ),
  HttpProtocolIpv6: Schema.optionalKey(
    Schema.Literals(["disabled", "enabled"]).annotate({
      description:
        "Enables or disables the IPv6 endpoint for the instance metadata service. To use this option, the instance must be a Nitro-based instance launched in a subnet that supports IPv6.",
    }),
  ),
  HttpTokens: Schema.optionalKey(
    Schema.Literals(["optional", "required"]).annotate({
      description: "Indicates whether IMDSv2 is required.",
    }),
  ),
  InstanceMetadataTags: Schema.optionalKey(
    Schema.Literals(["disabled", "enabled"]).annotate({
      description:
        "Indicates whether tags from the instance are propagated to the EBS volumes.",
    }),
  ),
  HttpEndpoint: Schema.optionalKey(
    Schema.Literals(["disabled", "enabled"]).annotate({
      description:
        "Enables or disables the HTTP metadata endpoint on your instances. If you specify a value of disabled, you cannot access your instance metadata.",
    }),
  ),
}).annotate({ identifier: "MetadataOptions" });

interface PrivateDnsNameOptions {
  readonly EnableResourceNameDnsARecord?: boolean;
  readonly HostnameType?: "ip-name" | "resource-name";
  readonly EnableResourceNameDnsAAAARecord?: boolean;
}

const PrivateDnsNameOptions = Schema.Struct({
  EnableResourceNameDnsARecord: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to respond to DNS queries for instance hostnames with DNS A records. For more information, see Amazon EC2 instance hostname types in the Amazon Elastic Compute Cloud User Guide.",
    }),
  ),
  HostnameType: Schema.optionalKey(
    Schema.Literals(["ip-name", "resource-name"]).annotate({
      description:
        "The type of hostnames to assign to instances in the subnet at launch. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For IPv6 only subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance IPv4 address or the instance ID. For more information, see Amazon EC2 instance hostname types in the Amazon Elastic Compute Cloud User Guide.",
    }),
  ),
  EnableResourceNameDnsAAAARecord: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records. For more information, see Amazon EC2 instance hostname types in the Amazon Elastic Compute Cloud User Guide.",
    }),
  ),
}).annotate({ identifier: "PrivateDnsNameOptions" });

interface AssociationParameter {
  readonly Value: ReadonlyArray<string>;
  readonly Key: string;
}

const AssociationParameter = Schema.Struct({
  Value: Schema.Array(Schema.String).annotate({
    description: "The value of an input parameter.",
  }),
  Key: Schema.String.annotate({
    description:
      "The name of an input parameter that is in the associated SSM document.",
  }),
}).annotate({ identifier: "AssociationParameter" });

interface Ebs {
  readonly SnapshotId?: string;
  readonly VolumeType?: string;
  readonly KmsKeyId?: string;
  readonly Encrypted?: boolean;
  readonly Iops?: number;
  readonly VolumeSize?: number;
  readonly DeleteOnTermination?: boolean;
}

const Ebs = Schema.Struct({
  SnapshotId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the snapshot." }),
  ),
  VolumeType: Schema.optionalKey(
    Schema.String.annotate({ description: "The volume type." }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the AWS Key Management Service (AWS KMS) customer managed CMK to use for Amazon EBS encryption. If KmsKeyId is specified, the encrypted state must be true. If the encrypted state is true but you do not specify KmsKeyId, your AWS managed CMK for EBS is used.",
    }),
  ),
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the volume should be encrypted.",
    }),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of I/O operations per second (IOPS). For gp3, io1, and io2 volumes, this represents the number of IOPS that are provisioned for the volume. For gp2 volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  VolumeSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you specify a snapshot, the default is the snapshot size. You can specify a volume size that is equal to or larger than the snapshot size.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the EBS volume is deleted on instance termination.",
    }),
  ),
}).annotate({ identifier: "Ebs" });

interface InstanceIpv6Address {
  readonly Ipv6Address: string;
}

const InstanceIpv6Address = Schema.Struct({
  Ipv6Address: Schema.String.annotate({ description: "The IPv6 address." }),
}).annotate({ identifier: "InstanceIpv6Address" });

interface ElasticGpuSpecification {
  readonly Type: string;
}

const ElasticGpuSpecification = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of Elastic Graphics accelerator. Amazon Elastic Graphics is no longer available.",
  }),
}).annotate({ identifier: "ElasticGpuSpecification" });

interface ElasticInferenceAccelerator {
  readonly Type: string;
  readonly Count?: number;
}

const ElasticInferenceAccelerator = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of elastic inference accelerator. Amazon Elastic Inference is no longer available.",
  }),
  Count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of elastic inference accelerators to attach to the instance. Amazon Elastic Inference is no longer available.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "ElasticInferenceAccelerator" });

type LaunchTemplateSpecification =
  | {
      readonly LaunchTemplateName: string;
      readonly Version:
        | ResourceEntity<{
            readonly provider: "aws";
            readonly service: "ec2";
            readonly resource: "launchtemplate";
          }>
        | string;
      readonly LaunchTemplateId?:
        | ResourceEntity<{
            readonly provider: "aws";
            readonly service: "ec2";
            readonly resource: "launchtemplate";
          }>
        | string;
    }
  | {
      readonly LaunchTemplateId:
        | ResourceEntity<{
            readonly provider: "aws";
            readonly service: "ec2";
            readonly resource: "launchtemplate";
          }>
        | string;
      readonly Version:
        | ResourceEntity<{
            readonly provider: "aws";
            readonly service: "ec2";
            readonly resource: "launchtemplate";
          }>
        | string;
      readonly LaunchTemplateName?: string;
    };

const LaunchTemplateSpecification = Schema.Union(
  [
    Schema.Struct({
      LaunchTemplateName: Schema.String.annotate({
        description:
          "The name of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
      }),
      Version: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("launchtemplate"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["LatestVersionNumber"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The version number of the launch template.",
        }),
      ]),
      LaunchTemplateId: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("launchtemplate"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["LaunchTemplateId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.annotate({
            description:
              "The ID of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
          }),
        ]),
      ),
    }),
    Schema.Struct({
      LaunchTemplateId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("launchtemplate"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["LaunchTemplateId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
        }),
      ]),
      Version: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("launchtemplate"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["LatestVersionNumber"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The version number of the launch template.",
        }),
      ]),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
        }),
      ),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "LaunchTemplateSpecification" });

interface PrivateIpAddressSpecification {
  readonly PrivateIpAddress: string;
  readonly Primary: boolean;
}

const PrivateIpAddressSpecification = Schema.Struct({
  PrivateIpAddress: Schema.String.annotate({
    description: "The private IPv4 addresses.",
  }),
  Primary: Schema.Boolean.annotate({
    description:
      "Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary.",
  }),
}).annotate({ identifier: "PrivateIpAddressSpecification" });

interface EnaSrdUdpSpecification {
  readonly EnaSrdUdpEnabled?: boolean;
}

const EnaSrdUdpSpecification = Schema.Struct({
  EnaSrdUdpEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether UDP traffic uses ENA Express for your instance.",
    }),
  ),
}).annotate({
  description:
    "Contains ENA Express settings for UDP network traffic for the network interface that's attached to the instance.",
  identifier: "EnaSrdUdpSpecification",
});

interface State {
  readonly Code?: string;
  readonly Name?: string;
}

const State = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the instance as a 16-bit unsigned integer.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current state of the instance.",
    }),
  ),
}).annotate({
  description: "The current state of the instance",
  identifier: "State",
});

interface Volume_1 {
  readonly VolumeId: string;
  readonly Device: string;
}

const Volume_1 = Schema.Struct({
  VolumeId: Schema.String.annotate({
    description:
      "The ID of the EBS volume. The volume and instance must be within the same Availability Zone.",
  }),
  Device: Schema.String.annotate({
    description: "The device name (for example, /dev/sdh or xvdh).",
  }),
}).annotate({ identifier: "Volume_1" });

type LaunchTemplateSpecification_1 =
  | {
      readonly LaunchTemplateName: string;
      readonly Version: string;
      readonly LaunchTemplateId?: string;
    }
  | {
      readonly LaunchTemplateId: string;
      readonly Version: string;
      readonly LaunchTemplateName?: string;
    };

const LaunchTemplateSpecification_1 = Schema.Union(
  [
    Schema.Struct({
      LaunchTemplateName: Schema.String.annotate({
        description:
          "The name of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
      }),
      Version: Schema.String.annotate({
        description: "The version number of the launch template.",
      }),
      LaunchTemplateId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
        }),
      ),
    }),
    Schema.Struct({
      LaunchTemplateId: Schema.String.annotate({
        description:
          "The ID of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
      }),
      Version: Schema.String.annotate({
        description: "The version number of the launch template.",
      }),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the launch template. You must specify the LaunchTemplateName or the LaunchTemplateId, but not both.",
        }),
      ),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "LaunchTemplateSpecification_1" });

interface SsmAssociation {
  readonly AssociationParameters?: ReadonlyArray<AssociationParameter>;
  readonly DocumentName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ssm";
        readonly resource: "document";
      }>
    | string;
}

const SsmAssociation = Schema.Struct({
  AssociationParameters: Schema.optionalKey(
    Schema.Array(AssociationParameter).annotate({
      description:
        "The input parameter values to use with the associated SSM document.",
    }),
  ),
  DocumentName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ssm"),
          resource: Schema.Literal("document"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The name of an SSM document to associate with the instance.",
    }),
  ]),
}).annotate({ identifier: "SsmAssociation" });

interface SsmAssociation_1 {
  readonly AssociationParameters?: ReadonlyArray<AssociationParameter>;
  readonly DocumentName: string;
}

const SsmAssociation_1 = Schema.Struct({
  AssociationParameters: Schema.optionalKey(
    Schema.Array(AssociationParameter).annotate({
      description:
        "The input parameter values to use with the associated SSM document.",
    }),
  ),
  DocumentName: Schema.String.annotate({
    description: "The name of an SSM document to associate with the instance.",
  }),
}).annotate({ identifier: "SsmAssociation_1" });

interface BlockDeviceMapping {
  readonly Ebs?: Ebs;
  readonly NoDevice?: {
    readonly [x: string]: never;
  };
  readonly VirtualName?: string;
  readonly DeviceName: string;
}

const BlockDeviceMapping = Schema.Struct({
  Ebs: Schema.optionalKey(Ebs),
  NoDevice: Schema.optionalKey(Schema.Record(Schema.String, Schema.Never)),
  VirtualName: Schema.optionalKey(Schema.String),
  DeviceName: Schema.String.annotate({
    description: "The device name (for example, /dev/sdh or xvdh).",
  }),
}).annotate({ identifier: "BlockDeviceMapping" });

interface EnaSrdSpecification {
  readonly EnaSrdEnabled?: boolean;
  readonly EnaSrdUdpSpecification?: EnaSrdUdpSpecification;
}

const EnaSrdSpecification = Schema.Struct({
  EnaSrdEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether ENA Express is enabled for the network interface when you launch an instance.",
    }),
  ),
  EnaSrdUdpSpecification: Schema.optionalKey(EnaSrdUdpSpecification),
}).annotate({
  description:
    "Specifies the ENA Express settings for the network interface that's attached to the instance.",
  identifier: "EnaSrdSpecification",
});

interface NetworkInterface {
  readonly Description?: string;
  readonly PrivateIpAddress?: string;
  readonly PrivateIpAddresses?: ReadonlyArray<PrivateIpAddressSpecification>;
  readonly SecondaryPrivateIpAddressCount?: number;
  readonly DeviceIndex: string;
  readonly GroupSet?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string
  >;
  readonly Ipv6Addresses?: ReadonlyArray<InstanceIpv6Address>;
  readonly SubnetId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string;
  readonly AssociatePublicIpAddress?: boolean;
  readonly NetworkInterfaceId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "networkinterface";
      }>
    | string;
  readonly AssociateCarrierIpAddress?: boolean;
  readonly EnaSrdSpecification?: EnaSrdSpecification;
  readonly Ipv6AddressCount?: number;
  readonly DeleteOnTermination?: boolean;
}

const NetworkInterface = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the network interface.",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The private IPv4 address of the network interface.",
    }),
  ),
  PrivateIpAddresses: Schema.optionalKey(
    Schema.Array(PrivateIpAddressSpecification).annotate({
      description:
        "One or more private IPv4 addresses to assign to the network interface.",
    }),
  ),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of secondary private IPv4 addresses.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  DeviceIndex: Schema.String.annotate({
    description:
      "The position of the network interface in the attachment order. A primary network interface has a device index of 0.",
  }),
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
      description: "The IDs of the security groups for the network interface.",
    }),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(InstanceIpv6Address).annotate({
      description: "The IPv6 addresses associated with the network interface.",
    }),
  ),
  SubnetId: Schema.optionalKey(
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
      Schema.String.annotate({ description: "The ID of the subnet." }),
    ]),
  ),
  AssociatePublicIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to assign a public IPv4 address to an instance you launch in a VPC.",
    }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("networkinterface"),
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
        description: "The ID of the network interface.",
      }),
    ]),
  ),
  AssociateCarrierIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Not currently supported by AWS CloudFormation.",
    }),
  ),
  EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecification),
  Ipv6AddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A number of IPv6 addresses to assign to the network interface.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, the interface is deleted when the instance is terminated.",
    }),
  ),
}).annotate({ identifier: "NetworkInterface" });

interface NetworkInterface_1 {
  readonly Description?: string;
  readonly PrivateIpAddress?: string;
  readonly PrivateIpAddresses?: ReadonlyArray<PrivateIpAddressSpecification>;
  readonly SecondaryPrivateIpAddressCount?: number;
  readonly DeviceIndex: string;
  readonly GroupSet?: ReadonlyArray<string>;
  readonly Ipv6Addresses?: ReadonlyArray<InstanceIpv6Address>;
  readonly SubnetId?: string;
  readonly AssociatePublicIpAddress?: boolean;
  readonly NetworkInterfaceId?: string;
  readonly AssociateCarrierIpAddress?: boolean;
  readonly EnaSrdSpecification?: EnaSrdSpecification;
  readonly Ipv6AddressCount?: number;
  readonly DeleteOnTermination?: boolean;
}

const NetworkInterface_1 = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the network interface.",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The private IPv4 address of the network interface.",
    }),
  ),
  PrivateIpAddresses: Schema.optionalKey(
    Schema.Array(PrivateIpAddressSpecification).annotate({
      description:
        "One or more private IPv4 addresses to assign to the network interface.",
    }),
  ),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of secondary private IPv4 addresses.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  DeviceIndex: Schema.String.annotate({
    description:
      "The position of the network interface in the attachment order. A primary network interface has a device index of 0.",
  }),
  GroupSet: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The IDs of the security groups for the network interface.",
    }),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(InstanceIpv6Address).annotate({
      description: "The IPv6 addresses associated with the network interface.",
    }),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the subnet." }),
  ),
  AssociatePublicIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to assign a public IPv4 address to an instance you launch in a VPC.",
    }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the network interface." }),
  ),
  AssociateCarrierIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Not currently supported by AWS CloudFormation.",
    }),
  ),
  EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecification),
  Ipv6AddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A number of IPv6 addresses to assign to the network interface.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, the interface is deleted when the instance is terminated.",
    }),
  ),
}).annotate({ identifier: "NetworkInterface_1" });

export interface AWSInstanceProps {
  readonly Volumes?: ReadonlyArray<Volume>;
  readonly EnclaveOptions?: {
    readonly Enabled?: boolean;
  };
  readonly ImageId?: string;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AdditionalInfo?: string;
  readonly HibernationOptions?: {
    readonly Configured?: boolean;
  };
  readonly LicenseSpecifications?: ReadonlyArray<LicenseSpecification>;
  readonly MetadataOptions?: MetadataOptions;
  readonly CpuOptions?: {
    readonly ThreadsPerCore?: number;
    readonly CoreCount?: number;
  };
  readonly AvailabilityZone?: string;
  readonly PrivateDnsNameOptions?: PrivateDnsNameOptions;
  readonly HostId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "host";
      }>
    | string;
  readonly SecurityGroupIds?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string
  >;
  readonly PlacementGroupName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "placementgroup";
      }>
    | string;
  readonly SsmAssociations?: ReadonlyArray<SsmAssociation>;
  readonly Affinity?: "default" | "host";
  readonly Tenancy?: string;
  readonly SecurityGroups?: ReadonlyArray<string>;
  readonly PrivateIpAddress?: string;
  readonly UserData?: string;
  readonly BlockDeviceMappings?: ReadonlyArray<BlockDeviceMapping>;
  readonly IamInstanceProfile?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "instanceprofile";
      }>
    | string;
  readonly Ipv6Addresses?: ReadonlyArray<InstanceIpv6Address>;
  readonly KernelId?: string;
  readonly SubnetId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string;
  readonly EbsOptimized?: boolean;
  readonly PropagateTagsToVolumeOnCreation?: boolean;
  readonly ElasticGpuSpecifications?: ReadonlyArray<ElasticGpuSpecification>;
  readonly ElasticInferenceAccelerators?: ReadonlyArray<ElasticInferenceAccelerator>;
  readonly Ipv6AddressCount?: number;
  readonly LaunchTemplate?: LaunchTemplateSpecification;
  readonly NetworkInterfaces?: ReadonlyArray<NetworkInterface>;
  readonly InstanceType?: string;
  readonly Monitoring?: boolean;
  readonly InstanceInitiatedShutdownBehavior?: string;
  readonly HostResourceGroupArn?: string;
  readonly DisableApiTermination?: boolean;
  readonly KeyName?: string;
  readonly RamdiskId?: string;
  readonly SourceDestCheck?: boolean;
  readonly CreditSpecification?: {
    readonly CPUCredits?: string;
  };
}

export const AWSInstanceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "instance",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AvailabilityZone"],
      ["CpuOptions"],
      ["ElasticGpuSpecifications"],
      ["ElasticInferenceAccelerators"],
      ["EnclaveOptions"],
      ["HibernationOptions"],
      ["HostResourceGroupArn"],
      ["ImageId"],
      ["Ipv6AddressCount"],
      ["Ipv6Addresses"],
      ["KeyName"],
      ["LaunchTemplate"],
      ["LicenseSpecifications"],
      ["NetworkInterfaces"],
      ["PlacementGroupName"],
      ["PrivateIpAddress"],
      ["SecurityGroups"],
      ["SubnetId"],
    ],
  },
  primaryIdentifier: ["/properties/InstanceId"],
});

export const AWSInstancePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Volumes: Schema.optionalKey(
      Schema.Array(Volume).annotate({
        description: "The volumes to attach to the instance.",
      }),
    ),
    EnclaveOptions: Schema.optionalKey(
      Schema.Struct({
        Enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "If this parameter is set to true, the instance is enabled for AWS Nitro Enclaves; otherwise, it is not enabled for AWS Nitro Enclaves.",
          }),
        ),
      }).annotate({
        description:
          "Indicates whether the instance is enabled for AWS Nitro Enclaves.",
      }),
    ),
    ImageId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the AMI. An AMI ID is required to launch an instance and must be specified here or in a launch template.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).annotate({
        description: "The tags to add to the instance.",
      }),
    ),
    AdditionalInfo: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This property is reserved for internal use. If you use it, the stack fails with this error: Bad property set: [Testing this property] (Service: AmazonEC2; Status Code: 400; Error Code: InvalidParameterCombination; Request ID: 0XXXXXX-49c7-4b40-8bcc-76885dcXXXXX).",
      }),
    ),
    HibernationOptions: Schema.optionalKey(
      Schema.Struct({
        Configured: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "If you set this parameter to true, your instance is enabled for hibernation.",
          }),
        ),
      }).annotate({
        description:
          "Indicates whether an instance is enabled for hibernation.",
      }),
    ),
    LicenseSpecifications: Schema.optionalKey(
      Schema.Array(LicenseSpecification).annotate({
        description: "The license configurations.",
      }),
    ),
    MetadataOptions: Schema.optionalKey(MetadataOptions),
    CpuOptions: Schema.optionalKey(
      Schema.Struct({
        ThreadsPerCore: Schema.optionalKey(Schema.Int),
        CoreCount: Schema.optionalKey(Schema.Int),
      }).annotate({ description: "The CPU options for the instance." }),
    ),
    AvailabilityZone: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Availability Zone of the instance.",
      }),
    ),
    PrivateDnsNameOptions: Schema.optionalKey(PrivateDnsNameOptions),
    HostId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("host"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["HostId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "If you specify host for the Affinity property, the ID of a dedicated host that the instance is associated with. If you don't specify an ID, Amazon EC2 launches the instance onto any available, compatible dedicated host in your account.",
        }),
      ]),
    ),
    SecurityGroupIds: Schema.optionalKey(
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
      ).annotate({ description: "The IDs of the security groups." }),
    ),
    PlacementGroupName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("placementgroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["GroupName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of an existing placement group that you want to launch the instance into (cluster | partition | spread).",
        }),
      ]),
    ),
    SsmAssociations: Schema.optionalKey(
      Schema.Array(SsmAssociation).annotate({
        description:
          "The SSM document and parameter values in AWS Systems Manager to associate with this instance.",
      }),
    ),
    Affinity: Schema.optionalKey(
      Schema.Literals(["default", "host"]).annotate({
        description:
          "Indicates whether the instance is associated with a dedicated host. If you want the instance to always restart on the same host on which it was launched, specify host. If you want the instance to restart on any available host, but try to launch onto the last host it ran on (on a best-effort basis), specify default.",
      }),
    ),
    Tenancy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of dedicated runs on single-tenant hardware.",
      }),
    ),
    SecurityGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "the names of the security groups. For a nondefault VPC, you must use security group IDs instead.",
      }),
    ),
    PrivateIpAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "[EC2-VPC] The primary IPv4 address. You must specify a value from the IPv4 address range of the subnet.",
      }),
    ),
    UserData: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user data to make available to the instance.",
      }),
    ),
    BlockDeviceMappings: Schema.optionalKey(
      Schema.Array(BlockDeviceMapping).annotate({
        description:
          "The block device mapping entries that defines the block devices to attach to the instance at launch.",
      }),
    ),
    IamInstanceProfile: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("instanceprofile"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InstanceProfileName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "The IAM instance profile." }),
      ]),
    ),
    Ipv6Addresses: Schema.optionalKey(
      Schema.Array(InstanceIpv6Address).annotate({
        description:
          "[EC2-VPC] The IPv6 addresses from the range of the subnet to associate with the primary network interface.",
      }),
    ),
    KernelId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the kernel." }),
    ),
    SubnetId: Schema.optionalKey(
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
        Schema.String.annotate({
          description:
            "[EC2-VPC] The ID of the subnet to launch the instance into.\n\n",
        }),
      ]),
    ),
    EbsOptimized: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the instance is optimized for Amazon EBS I/O.",
      }),
    ),
    PropagateTagsToVolumeOnCreation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to assign the tags from the instance to all of the volumes attached to the instance at launch. If you specify true and you assign tags to the instance, those tags are automatically assigned to all of the volumes that you attach to the instance at launch. If you specify false, those tags are not assigned to the attached volumes.",
      }),
    ),
    ElasticGpuSpecifications: Schema.optionalKey(
      Schema.Array(ElasticGpuSpecification).annotate({
        description:
          "An elastic GPU to associate with the instance. Amazon Elastic Graphics is no longer available.",
      }),
    ),
    ElasticInferenceAccelerators: Schema.optionalKey(
      Schema.Array(ElasticInferenceAccelerator).annotate({
        description:
          "An elastic inference accelerator to associate with the instance. Amazon Elastic Inference is no longer available.",
      }),
    ),
    Ipv6AddressCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "[EC2-VPC] The number of IPv6 addresses to associate with the primary network interface. Amazon EC2 chooses the IPv6 addresses from the range of your subnet.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    NetworkInterfaces: Schema.optionalKey(
      Schema.Array(NetworkInterface).annotate({
        description: "The network interfaces to associate with the instance.",
      }),
    ),
    InstanceType: Schema.optionalKey(
      Schema.String.annotate({ description: "The instance type." }),
    ),
    Monitoring: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether detailed monitoring is enabled for the instance.",
      }),
    ),
    InstanceInitiatedShutdownBehavior: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).",
      }),
    ),
    HostResourceGroupArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the host resource group in which to launch the instances. If you specify a host resource group ARN, omit the Tenancy parameter or set it to host.",
      }),
    ),
    DisableApiTermination: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If you set this parameter to true, you can't terminate the instance using the Amazon EC2 console, CLI, or API; otherwise, you can.",
      }),
    ),
    KeyName: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the key pair." }),
    ),
    RamdiskId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the RAM disk to select.",
      }),
    ),
    SourceDestCheck: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to enable an instance launched in a VPC to perform NAT.",
      }),
    ),
    CreditSpecification: Schema.optionalKey(
      Schema.Struct({ CPUCredits: Schema.optionalKey(Schema.String) }).annotate(
        {
          description:
            "The credit option for CPU usage of the burstable performance instance. Valid values are standard and unlimited.",
        },
      ),
    ),
  }),
  AWSInstanceResourceSchema,
);

export interface AWSInstanceOutputs {
  readonly InstanceId?: string;
  readonly PrivateIp?: string;
  readonly PublicDnsName?: string;
  readonly PublicIp?: string;
  readonly PrivateDnsName?: string;
  readonly VpcId?: string;
  readonly State?: State;
}

export const AWSInstanceOutputsSchema = Schema.Struct({
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The EC2 Instance ID." }),
  ),
  PrivateIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The private IP address of the specified instance. For example: 10.24.34.0.",
    }),
  ),
  PublicDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The public DNS name of the specified instance. For example: ec2-107-20-50-45.compute-1.amazonaws.com.",
    }),
  ),
  PublicIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The public IP address of the specified instance. For example: 192.0.2.0.",
    }),
  ),
  PrivateDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The private DNS name of the specified instance. For example: ip-10-24-34-0.ec2.internal.",
    }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the VPC that the instance is running in.",
    }),
  ),
  State: Schema.optionalKey(State),
});

export interface AWSInstanceRequest {
  readonly Volumes?: ReadonlyArray<Volume_1>;
  readonly EnclaveOptions?: {
    readonly Enabled?: boolean;
  };
  readonly ImageId?: string;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AdditionalInfo?: string;
  readonly HibernationOptions?: {
    readonly Configured?: boolean;
  };
  readonly LicenseSpecifications?: ReadonlyArray<LicenseSpecification>;
  readonly MetadataOptions?: MetadataOptions;
  readonly CpuOptions?: {
    readonly ThreadsPerCore?: number;
    readonly CoreCount?: number;
  };
  readonly AvailabilityZone?: string;
  readonly PrivateDnsNameOptions?: PrivateDnsNameOptions;
  readonly HostId?: string;
  readonly SecurityGroupIds?: ReadonlyArray<string>;
  readonly PlacementGroupName?: string;
  readonly SsmAssociations?: ReadonlyArray<SsmAssociation_1>;
  readonly Affinity?: "default" | "host";
  readonly Tenancy?: string;
  readonly SecurityGroups?: ReadonlyArray<string>;
  readonly PrivateIpAddress?: string;
  readonly UserData?: string;
  readonly BlockDeviceMappings?: ReadonlyArray<BlockDeviceMapping>;
  readonly IamInstanceProfile?: string;
  readonly Ipv6Addresses?: ReadonlyArray<InstanceIpv6Address>;
  readonly KernelId?: string;
  readonly SubnetId?: string;
  readonly EbsOptimized?: boolean;
  readonly PropagateTagsToVolumeOnCreation?: boolean;
  readonly ElasticGpuSpecifications?: ReadonlyArray<ElasticGpuSpecification>;
  readonly ElasticInferenceAccelerators?: ReadonlyArray<ElasticInferenceAccelerator>;
  readonly Ipv6AddressCount?: number;
  readonly LaunchTemplate?: LaunchTemplateSpecification_1;
  readonly NetworkInterfaces?: ReadonlyArray<NetworkInterface_1>;
  readonly InstanceType?: string;
  readonly Monitoring?: boolean;
  readonly InstanceInitiatedShutdownBehavior?: string;
  readonly HostResourceGroupArn?: string;
  readonly DisableApiTermination?: boolean;
  readonly KeyName?: string;
  readonly RamdiskId?: string;
  readonly SourceDestCheck?: boolean;
  readonly CreditSpecification?: {
    readonly CPUCredits?: string;
  };
}

export const AWSInstanceRequestSchema = Schema.Struct({
  Volumes: Schema.optionalKey(
    Schema.Array(Volume_1).annotate({
      description: "The volumes to attach to the instance.",
    }),
  ),
  EnclaveOptions: Schema.optionalKey(
    Schema.Struct({
      Enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If this parameter is set to true, the instance is enabled for AWS Nitro Enclaves; otherwise, it is not enabled for AWS Nitro Enclaves.",
        }),
      ),
    }).annotate({
      description:
        "Indicates whether the instance is enabled for AWS Nitro Enclaves.",
    }),
  ),
  ImageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the AMI. An AMI ID is required to launch an instance and must be specified here or in a launch template.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags to add to the instance.",
    }),
  ),
  AdditionalInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This property is reserved for internal use. If you use it, the stack fails with this error: Bad property set: [Testing this property] (Service: AmazonEC2; Status Code: 400; Error Code: InvalidParameterCombination; Request ID: 0XXXXXX-49c7-4b40-8bcc-76885dcXXXXX).",
    }),
  ),
  HibernationOptions: Schema.optionalKey(
    Schema.Struct({
      Configured: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If you set this parameter to true, your instance is enabled for hibernation.",
        }),
      ),
    }).annotate({
      description: "Indicates whether an instance is enabled for hibernation.",
    }),
  ),
  LicenseSpecifications: Schema.optionalKey(
    Schema.Array(LicenseSpecification).annotate({
      description: "The license configurations.",
    }),
  ),
  MetadataOptions: Schema.optionalKey(MetadataOptions),
  CpuOptions: Schema.optionalKey(
    Schema.Struct({
      ThreadsPerCore: Schema.optionalKey(Schema.Int),
      CoreCount: Schema.optionalKey(Schema.Int),
    }).annotate({ description: "The CPU options for the instance." }),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Availability Zone of the instance.",
    }),
  ),
  PrivateDnsNameOptions: Schema.optionalKey(PrivateDnsNameOptions),
  HostId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you specify host for the Affinity property, the ID of a dedicated host that the instance is associated with. If you don't specify an ID, Amazon EC2 launches the instance onto any available, compatible dedicated host in your account.",
    }),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The IDs of the security groups.",
    }),
  ),
  PlacementGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an existing placement group that you want to launch the instance into (cluster | partition | spread).",
    }),
  ),
  SsmAssociations: Schema.optionalKey(
    Schema.Array(SsmAssociation_1).annotate({
      description:
        "The SSM document and parameter values in AWS Systems Manager to associate with this instance.",
    }),
  ),
  Affinity: Schema.optionalKey(
    Schema.Literals(["default", "host"]).annotate({
      description:
        "Indicates whether the instance is associated with a dedicated host. If you want the instance to always restart on the same host on which it was launched, specify host. If you want the instance to restart on any available host, but try to launch onto the last host it ran on (on a best-effort basis), specify default.",
    }),
  ),
  Tenancy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of dedicated runs on single-tenant hardware.",
    }),
  ),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "the names of the security groups. For a nondefault VPC, you must use security group IDs instead.",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[EC2-VPC] The primary IPv4 address. You must specify a value from the IPv4 address range of the subnet.",
    }),
  ),
  UserData: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user data to make available to the instance.",
    }),
  ),
  BlockDeviceMappings: Schema.optionalKey(
    Schema.Array(BlockDeviceMapping).annotate({
      description:
        "The block device mapping entries that defines the block devices to attach to the instance at launch.",
    }),
  ),
  IamInstanceProfile: Schema.optionalKey(
    Schema.String.annotate({ description: "The IAM instance profile." }),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(InstanceIpv6Address).annotate({
      description:
        "[EC2-VPC] The IPv6 addresses from the range of the subnet to associate with the primary network interface.",
    }),
  ),
  KernelId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the kernel." }),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[EC2-VPC] The ID of the subnet to launch the instance into.\n\n",
    }),
  ),
  EbsOptimized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the instance is optimized for Amazon EBS I/O.",
    }),
  ),
  PropagateTagsToVolumeOnCreation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to assign the tags from the instance to all of the volumes attached to the instance at launch. If you specify true and you assign tags to the instance, those tags are automatically assigned to all of the volumes that you attach to the instance at launch. If you specify false, those tags are not assigned to the attached volumes.",
    }),
  ),
  ElasticGpuSpecifications: Schema.optionalKey(
    Schema.Array(ElasticGpuSpecification).annotate({
      description:
        "An elastic GPU to associate with the instance. Amazon Elastic Graphics is no longer available.",
    }),
  ),
  ElasticInferenceAccelerators: Schema.optionalKey(
    Schema.Array(ElasticInferenceAccelerator).annotate({
      description:
        "An elastic inference accelerator to associate with the instance. Amazon Elastic Inference is no longer available.",
    }),
  ),
  Ipv6AddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[EC2-VPC] The number of IPv6 addresses to associate with the primary network interface. Amazon EC2 chooses the IPv6 addresses from the range of your subnet.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification_1),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterface_1).annotate({
      description: "The network interfaces to associate with the instance.",
    }),
  ),
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({ description: "The instance type." }),
  ),
  Monitoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether detailed monitoring is enabled for the instance.",
    }),
  ),
  InstanceInitiatedShutdownBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).",
    }),
  ),
  HostResourceGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the host resource group in which to launch the instances. If you specify a host resource group ARN, omit the Tenancy parameter or set it to host.",
    }),
  ),
  DisableApiTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you set this parameter to true, you can't terminate the instance using the Amazon EC2 console, CLI, or API; otherwise, you can.",
    }),
  ),
  KeyName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the key pair." }),
  ),
  RamdiskId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the RAM disk to select.",
    }),
  ),
  SourceDestCheck: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to enable an instance launched in a VPC to perform NAT.",
    }),
  ),
  CreditSpecification: Schema.optionalKey(
    Schema.Struct({ CPUCredits: Schema.optionalKey(Schema.String) }).annotate({
      description:
        "The credit option for CPU usage of the burstable performance instance. Valid values are standard and unlimited.",
    }),
  ),
});

/**
 * The AWSInstanceRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSInstanceRelationshipIssues = [
  {
    propertyPath: ["BlockDeviceMappings", "*", "Ebs", "KmsKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("instance"),
});

/**
 * The AWSInstanceResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSInstanceResource<
  Props = AWSInstanceProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "instance";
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
        resource: "instance",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get InstanceId(): Required<AWSInstanceOutputs>["InstanceId"] {
    const value: Required<AWSInstanceOutputs>["InstanceId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "InstanceId",
        Schema.requiredKey(AWSInstanceOutputsSchema.fields.InstanceId),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PrivateIp(): Required<AWSInstanceOutputs>["PrivateIp"] {
    const value: Required<AWSInstanceOutputs>["PrivateIp"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PrivateIp",
        Schema.requiredKey(AWSInstanceOutputsSchema.fields.PrivateIp),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PublicDnsName(): Required<AWSInstanceOutputs>["PublicDnsName"] {
    const value: Required<AWSInstanceOutputs>["PublicDnsName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PublicDnsName",
        Schema.requiredKey(AWSInstanceOutputsSchema.fields.PublicDnsName),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PublicIp(): Required<AWSInstanceOutputs>["PublicIp"] {
    const value: Required<AWSInstanceOutputs>["PublicIp"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PublicIp",
        Schema.requiredKey(AWSInstanceOutputsSchema.fields.PublicIp),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PrivateDnsName(): Required<AWSInstanceOutputs>["PrivateDnsName"] {
    const value: Required<AWSInstanceOutputs>["PrivateDnsName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PrivateDnsName",
        Schema.requiredKey(AWSInstanceOutputsSchema.fields.PrivateDnsName),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get VpcId(): Required<AWSInstanceOutputs>["VpcId"] {
    const value: Required<AWSInstanceOutputs>["VpcId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "VpcId",
        Schema.requiredKey(AWSInstanceOutputsSchema.fields.VpcId),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get State(): Required<AWSInstanceOutputs>["State"] {
    const value: Required<AWSInstanceOutputs>["State"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "State",
        Schema.requiredKey(AWSInstanceOutputsSchema.fields.State),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSInstanceDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceResource<Props> {
  const resource: AWSInstanceResource<Props> = new AWSInstanceResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSInstance resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSInstance = Effect.fn("AWSInstance")(function* (input: {
  logicalId: string;
  props: AWSInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSInstancePropsSchema)(input.props);

  yield* declaration.registerEntity(AWSInstanceResourceTypeSchema, {
    propsSchema: AWSInstancePropsSchema,
    requestSchema: AWSInstanceRequestSchema,
    outputsSchema: AWSInstanceOutputsSchema,
    props,
  });

  const resource: AWSInstanceResource = createAWSInstanceDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
