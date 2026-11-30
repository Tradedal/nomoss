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

interface Tag {
  readonly Value: string;
  readonly Key: string;
}

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

interface NetworkPerformanceOptions {
  readonly BandwidthWeighting?: string;
}

const NetworkPerformanceOptions = Schema.Struct({
  BandwidthWeighting: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify the bandwidth weighting option to boost the associated type of baseline bandwidth, as follows:\n  + default This option uses the standard bandwidth configuration for your instance type. + vpc-1 This option boosts your networking baseline bandwidth and reduces your EBS baseline bandwidth. + ebs-1 This option boosts your EBS baseline bandwidth and reduces your networking baseline bandwidth.",
    }),
  ),
}).annotate({
  description:
    "Contains settings for the network performance options for the instance.",
  identifier: "NetworkPerformanceOptions",
});

interface Ebs {
  readonly SnapshotId?: string;
  readonly VolumeType?: string;
  readonly KmsKeyId?: string;
  readonly Encrypted?: boolean;
  readonly EbsCardIndex?: number;
  readonly Throughput?: number;
  readonly Iops?: number;
  readonly VolumeInitializationRate?: number;
  readonly VolumeSize?: number;
  readonly DeleteOnTermination?: boolean;
}

const Ebs = Schema.Struct({
  SnapshotId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the snapshot." }),
  ),
  VolumeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The volume type. For more information, see [Amazon EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html) in the *Amazon EBS User Guide*.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to use for EBS encryption.",
    }),
  ),
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the EBS volume is encrypted. Encrypted volumes can only be attached to instances that support Amazon EBS encryption. If you are creating a volume from a snapshot, you can't specify an encryption value.",
    }),
  ),
  EbsCardIndex: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Throughput: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The throughput to provision for a ``gp3`` volume, with a maximum of 2,000 MiB/s.\n Valid Range: Minimum value of 125. Maximum value of 2,000.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of I/O operations per second (IOPS). For ``gp3``, ``io1``, and ``io2`` volumes, this represents the number of IOPS that are provisioned for the volume. For ``gp2`` volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.\n The following are the supported values for each volume type:\n  +  ``gp3``: 3,000 - 80,000 IOPS\n  +  ``io1``: 100 - 64,000 IOPS\n  +  ``io2``: 100 - 256,000 IOPS\n  \n For ``io2`` volumes, you can achieve up to 256,000 IOPS on [instances built on the Nitro System](https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html). On other instances, you can achieve performance up to 32,000 IOPS.\n This parameter is supported for ``io1``, ``io2``, and ``gp3`` volumes only.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  VolumeInitializationRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate), in MiB/s, at which to download the snapshot blocks from Amazon S3 to the volume. This is also known as *volume initialization*. Specifying a volume initialization rate ensures that the volume is initialized at a predictable and consistent rate after creation.\n This parameter is supported only for volumes created from snapshots. Omit this parameter if:\n  +  You want to create the volume using fast snapshot restore. You must specify a snapshot that is enabled for fast snapshot restore. In this case, the volume is fully initialized at creation.\n  If you specify a snapshot that is enabled for fast snapshot restore and a volume initialization rate, the volume will be initialized at the specified rate instead of fast snapshot restore.\n   +  You want to create a volume that is initialized at the default rate.\n  \n For more information, see [Initialize Amazon EBS volumes](https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html) in the *Amazon EC2 User Guide*.\n Valid range: 100 - 300 MiB/s",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  VolumeSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. The following are the supported volumes sizes for each volume type:\n  +  ``gp2``: 1 - 16,384 GiB\n  +  ``gp3``: 1 - 65,536 GiB\n  +  ``io1``: 4 - 16,384 GiB\n  +  ``io2``: 4 - 65,536 GiB\n  +  ``st1`` and ``sc1``: 125 - 16,384 GiB\n  +  ``standard``: 1 - 1024 GiB",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the EBS volume is deleted on instance termination.",
    }),
  ),
}).annotate({
  description:
    "Parameters for a block device for an EBS volume in an Amazon EC2 launch template.\n ``Ebs`` is a property of [AWS::EC2::LaunchTemplate BlockDeviceMapping](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-blockdevicemapping.html).",
  identifier: "Ebs",
});

interface MaintenanceOptions {
  readonly AutoRecovery?: string;
}

const MaintenanceOptions = Schema.Struct({
  AutoRecovery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Disables the automatic recovery behavior of your instance or sets it to default.",
    }),
  ),
}).annotate({
  description: "The maintenance options of your instance.",
  identifier: "MaintenanceOptions",
});

interface IamInstanceProfile {
  readonly Arn?: string;
  readonly Name?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "instanceprofile";
      }>
    | string;
}

const IamInstanceProfile = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the instance profile.",
    }),
  ),
  Name: Schema.optionalKey(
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
      Schema.String.annotate({
        description: "The name of the instance profile.",
      }),
    ]),
  ),
}).annotate({
  description:
    "Specifies an IAM instance profile, which is a container for an IAM role for your instance. You can use an IAM role to distribute your AWS credentials to your instances.\n If you are creating the launch template for use with an ASlong group, you can specify either the name or the ARN of the instance profile, but not both.\n ``IamInstanceProfile`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "IamInstanceProfile",
});

interface Placement {
  readonly GroupName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "placementgroup";
      }>
    | string;
  readonly Tenancy?: string;
  readonly SpreadDomain?: string;
  readonly PartitionNumber?: number;
  readonly AvailabilityZone?: string;
  readonly Affinity?: string;
  readonly HostId?: string;
  readonly HostResourceGroupArn?: string;
  readonly GroupId?: string;
}

const Placement = Schema.Struct({
  GroupName: Schema.optionalKey(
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
        description: "The name of the placement group for the instance.",
      }),
    ]),
  ),
  Tenancy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant hardware.",
    }),
  ),
  SpreadDomain: Schema.optionalKey(
    Schema.String.annotate({ description: "Reserved for future use." }),
  ),
  PartitionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of the partition the instance should launch in. Valid only if the placement group strategy is set to ``partition``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone for the instance.\n Either ``AvailabilityZone`` or ``AvailabilityZoneId`` can be specified, but not both",
    }),
  ),
  Affinity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The affinity setting for an instance on a Dedicated Host.",
    }),
  ),
  HostId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Dedicated Host for the instance.",
    }),
  ),
  HostResourceGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the host resource group in which to launch the instances. If you specify a host resource group ARN, omit the *Tenancy* parameter or set it to ``host``.",
    }),
  ),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Group Id of a placement group. You must specify the Placement Group *Group Id* to launch an instance in a shared placement group.",
    }),
  ),
}).annotate({
  description:
    "Specifies the placement of an instance.\n ``Placement`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "Placement",
});

interface PrivateIpAdd {
  readonly PrivateIpAddress?: string;
  readonly Primary?: boolean;
}

const PrivateIpAdd = Schema.Struct({
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "The private IPv4 address." }),
  ),
  Primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary.",
    }),
  ),
}).annotate({
  description:
    "Specifies a secondary private IPv4 address for a network interface.\n ``PrivateIpAdd`` is a property of [AWS::EC2::LaunchTemplate NetworkInterface](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-networkinterface.html).",
  identifier: "PrivateIpAdd",
});

interface Ipv4PrefixSpecification {
  readonly Ipv4Prefix?: string;
}

const Ipv4PrefixSpecification = Schema.Struct({
  Ipv4Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IPv4 prefix. For information, see [Assigning prefixes to network interfaces](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-prefix-eni.html) in the *Amazon EC2 User Guide*.",
    }),
  ),
}).annotate({
  description:
    "Specifies an IPv4 prefix for a network interface.\n ``Ipv4PrefixSpecification`` is a property of [AWS::EC2::LaunchTemplate NetworkInterface](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-networkinterface.html).",
  identifier: "Ipv4PrefixSpecification",
});

interface Ipv6PrefixSpecification {
  readonly Ipv6Prefix?: string;
}

const Ipv6PrefixSpecification = Schema.Struct({
  Ipv6Prefix: Schema.optionalKey(
    Schema.String.annotate({ description: "The IPv6 prefix." }),
  ),
}).annotate({
  description:
    "Specifies an IPv6 prefix for a network interface.\n ``Ipv6PrefixSpecification`` is a property of [AWS::EC2::LaunchTemplate NetworkInterface](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-networkinterface.html).",
  identifier: "Ipv6PrefixSpecification",
});

interface Ipv6Add {
  readonly Ipv6Address?: string;
}

const Ipv6Add = Schema.Struct({
  Ipv6Address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't use this option if you're specifying a number of IPv6 addresses.",
    }),
  ),
}).annotate({
  description:
    "Specifies an IPv6 address in an Amazon EC2 launch template.\n ``Ipv6Add`` is a property of [AWS::EC2::LaunchTemplate NetworkInterface](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-networkinterface.html).",
  identifier: "Ipv6Add",
});

interface EnaSrdUdpSpecification {
  readonly EnaSrdUdpEnabled?: boolean;
}

const EnaSrdUdpSpecification = Schema.Struct({
  EnaSrdUdpEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether UDP traffic to and from the instance uses ENA Express. To specify this setting, you must first enable ENA Express.",
    }),
  ),
}).annotate({
  description:
    "ENA Express is compatible with both TCP and UDP transport protocols. When it's enabled, TCP traffic automatically uses it. However, some UDP-based applications are designed to handle network packets that are out of order, without a need for retransmission, such as live video broadcasting or other near-real-time applications. For UDP traffic, you can specify whether to use ENA Express, based on your application environment needs.",
  identifier: "EnaSrdUdpSpecification",
});

interface ConnectionTrackingSpecification {
  readonly UdpTimeout?: number;
  readonly TcpEstablishedTimeout?: number;
  readonly UdpStreamTimeout?: number;
}

const ConnectionTrackingSpecification = Schema.Struct({
  UdpTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Timeout (in seconds) for idle UDP flows that have seen traffic only in a single direction or a single request-response transaction. Min: 30 seconds. Max: 60 seconds. Default: 30 seconds.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  TcpEstablishedTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Timeout (in seconds) for idle TCP connections in an established state. Min: 60 seconds. Max: 432000 seconds (5 days). Default: 350 seconds for Nitro v6 instance types (excluding P6e-GB200); 432000 seconds for all other instance types (including P6e-GB200). Recommended: Less than 432000 seconds.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  UdpStreamTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Timeout (in seconds) for idle UDP flows classified as streams which have seen more than one request-response transaction. Min: 60 seconds. Max: 180 seconds (3 minutes). Default: 180 seconds.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "A security group connection tracking specification that enables you to set the idle timeout for connection tracking on an Elastic network interface. For more information, see [Connection tracking timeouts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts) in the *Amazon EC2 User Guide*.",
  identifier: "ConnectionTrackingSpecification",
});

interface EnclaveOptions {
  readonly Enabled?: boolean;
}

const EnclaveOptions = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If this parameter is set to ``true``, the instance is enabled for AWS Nitro Enclaves; otherwise, it is not enabled for AWS Nitro Enclaves.",
    }),
  ),
}).annotate({
  description:
    "Indicates whether the instance is enabled for AWS Nitro Enclaves.",
  identifier: "EnclaveOptions",
});

interface Monitoring {
  readonly Enabled?: boolean;
}

const Monitoring = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specify ``true`` to enable detailed monitoring. Otherwise, basic monitoring is enabled.",
    }),
  ),
}).annotate({
  description:
    "Specifies whether detailed monitoring is enabled for an instance. For more information about detailed monitoring, see [Enable or turn off detailed monitoring for your instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-cloudwatch-new.html) in the *User Guide*.\n ``Monitoring`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "Monitoring",
});

interface HibernationOptions {
  readonly Configured?: boolean;
}

const HibernationOptions = Schema.Struct({
  Configured: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you set this parameter to ``true``, the instance is enabled for hibernation.\n Default: ``false``",
    }),
  ),
}).annotate({
  description:
    "Specifies whether your instance is configured for hibernation. This parameter is valid only if the instance meets the [hibernation prerequisites](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#hibernating-prerequisites). For more information, see [Hibernate Your Instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html) in the *Amazon EC2 User Guide*.\n ``HibernationOptions`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "HibernationOptions",
});

interface MetadataOptions {
  readonly HttpPutResponseHopLimit?: number;
  readonly HttpTokens?: string;
  readonly HttpProtocolIpv6?: string;
  readonly InstanceMetadataTags?: string;
  readonly HttpEndpoint?: string;
}

const MetadataOptions = Schema.Struct({
  HttpPutResponseHopLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.\n Default: ``1``\n Possible values: Integers from 1 to 64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  HttpTokens: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether IMDSv2 is required.\n  +  ``optional`` - IMDSv2 is optional. You can choose whether to send a session token in your instance metadata retrieval requests. If you retrieve IAM role credentials without a session token, you receive the IMDSv1 role credentials. If you retrieve IAM role credentials using a valid session token, you receive the IMDSv2 role credentials.\n  +  ``required`` - IMDSv2 is required. You must send a session token in your instance metadata retrieval requests. With this option, retrieving the IAM role credentials always returns IMDSv2 credentials; IMDSv1 credentials are not available.\n  \n Default: If the value of ``ImdsSupport`` for the Amazon Machine Image (AMI) for your instance is ``v2.0``, the default is ``required``.",
    }),
  ),
  HttpProtocolIpv6: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Enables or disables the IPv6 endpoint for the instance metadata service.\n Default: ``disabled``",
    }),
  ),
  InstanceMetadataTags: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Set to ``enabled`` to allow access to instance tags from the instance metadata. Set to ``disabled`` to turn off access to instance tags from the instance metadata. For more information, see [View tags for your EC2 instances using instance metadata](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-tags-in-IMDS.html).\n Default: ``disabled``",
    }),
  ),
  HttpEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is ``enabled``.\n  If you specify a value of ``disabled``, you will not be able to access your instance metadata.",
    }),
  ),
}).annotate({
  description:
    "The metadata options for the instance. For more information, see [Instance metadata and user data](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html) in the *Amazon EC2 User Guide*.\n ``MetadataOptions`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "MetadataOptions",
});

interface LicenseSpecification {
  readonly LicenseConfigurationArn?: string;
}

const LicenseSpecification = Schema.Struct({
  LicenseConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the license configuration.",
    }),
  ),
}).annotate({
  description:
    "Specifies a license configuration for an instance.\n ``LicenseSpecification`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "LicenseSpecification",
});

interface CpuOptions {
  readonly ThreadsPerCore?: number;
  readonly AmdSevSnp?: "enabled" | "disabled";
  readonly NestedVirtualization?: "enabled" | "disabled";
  readonly CoreCount?: number;
}

const CpuOptions = Schema.Struct({
  ThreadsPerCore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of threads per CPU core. To disable multithreading for the instance, specify a value of ``1``. Otherwise, specify the default value of ``2``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AmdSevSnp: Schema.optionalKey(
    Schema.Literals(["enabled", "disabled"]).annotate({
      description:
        "Indicates whether to enable the instance for AMD SEV-SNP. AMD SEV-SNP is supported with M6a, R6a, and C6a instance types only. For more information, see [AMD SEV-SNP for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html).",
    }),
  ),
  NestedVirtualization: Schema.optionalKey(
    Schema.Literals(["enabled", "disabled"]).annotate({
      description:
        "Indicates whether the instance is enabled for nested virtualization.",
    }),
  ),
  CoreCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of CPU cores for the instance.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "Specifies the CPU options for an instance. For more information, see [Optimize CPU options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html) in the *User Guide*.\n ``CpuOptions`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "CpuOptions",
});

interface PrivateDnsNameOptions {
  readonly EnableResourceNameDnsARecord?: boolean;
  readonly HostnameType?: string;
  readonly EnableResourceNameDnsAAAARecord?: boolean;
}

const PrivateDnsNameOptions = Schema.Struct({
  EnableResourceNameDnsARecord: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to respond to DNS queries for instance hostnames with DNS A records.",
    }),
  ),
  HostnameType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For IPv6 only subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance IPv4 address or the instance ID. For more information, see [Amazon EC2 instance hostname types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *User Guide*.",
    }),
  ),
  EnableResourceNameDnsAAAARecord: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.",
    }),
  ),
}).annotate({
  description:
    "The hostname type for EC2 instances launched into this subnet and how DNS A and AAAA record queries should be handled. For more information, see [Amazon EC2 instance hostname types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *User Guide*.",
  identifier: "PrivateDnsNameOptions",
});

interface SpotOptions {
  readonly SpotInstanceType?: string;
  readonly InstanceInterruptionBehavior?: string;
  readonly MaxPrice?: string;
  readonly BlockDurationMinutes?: number;
  readonly ValidUntil?: string;
}

const SpotOptions = Schema.Struct({
  SpotInstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Spot Instance request type.\n If you are using Spot Instances with an Auto Scaling group, use ``one-time`` requests, as the ASlong service handles requesting new Spot Instances whenever the group is below its desired capacity.",
    }),
  ),
  InstanceInterruptionBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The behavior when a Spot Instance is interrupted. The default is ``terminate``.",
    }),
  ),
  MaxPrice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum hourly price you're willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price. If you do specify this parameter, it must be more than USD $0.001. Specifying a value below USD $0.001 will result in an ``InvalidParameterValue`` error message when the launch template is used to launch an instance.\n  If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.",
    }),
  ),
  BlockDurationMinutes: Schema.optionalKey(
    Schema.Number.annotate({ description: "Deprecated." }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ValidUntil: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The end date of the request, in UTC format (*YYYY-MM-DD*T*HH:MM:SS*Z). Supported only for persistent requests.\n  +  For a persistent request, the request remains active until the ``ValidUntil`` date and time is reached. Otherwise, the request remains active until you cancel it.\n  +  For a one-time request, ``ValidUntil`` is not supported. The request remains active until all instances launch or you cancel the request.\n  \n Default: 7 days from the current date",
    }),
  ),
}).annotate({
  description:
    "Specifies options for Spot Instances.\n ``SpotOptions`` is a property of [AWS::EC2::LaunchTemplate InstanceMarketOptions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata-instancemarketoptions.html).",
  identifier: "SpotOptions",
});

interface MemoryGiBPerVCpu {
  readonly Min?: number;
  readonly Max?: number;
}

const MemoryGiBPerVCpu = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of memory per vCPU, in GiB. To specify no minimum limit, omit this parameter.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of memory per vCPU, in GiB. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
}).annotate({
  description: "The minimum and maximum amount of memory per vCPU, in GiB.",
  identifier: "MemoryGiBPerVCpu",
});

interface VCpuCount {
  readonly Min?: number;
  readonly Max?: number;
}

const VCpuCount = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of vCPUs. To specify no minimum limit, specify ``0``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of vCPUs. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description: "The minimum and maximum number of vCPUs.",
  identifier: "VCpuCount",
});

interface MemoryMiB {
  readonly Min?: number;
  readonly Max?: number;
}

const MemoryMiB = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of memory, in MiB. To specify no minimum limit, specify ``0``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of memory, in MiB. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description: "The minimum and maximum amount of memory, in MiB.",
  identifier: "MemoryMiB",
});

interface NetworkInterfaceCount {
  readonly Min?: number;
  readonly Max?: number;
}

const NetworkInterfaceCount = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of network interfaces. To specify no minimum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of network interfaces. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description: "The minimum and maximum number of network interfaces.",
  identifier: "NetworkInterfaceCount",
});

interface AcceleratorCount {
  readonly Min?: number;
  readonly Max?: number;
}

const AcceleratorCount = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of accelerators. To specify no minimum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of accelerators. To specify no maximum limit, omit this parameter. To exclude accelerator-enabled instance types, set ``Max`` to ``0``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "The minimum and maximum number of accelerators (GPUs, FPGAs, or AWS Inferentia chips) on an instance.",
  identifier: "AcceleratorCount",
});

interface NetworkBandwidthGbps {
  readonly Min?: number;
  readonly Max?: number;
}

const NetworkBandwidthGbps = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of network bandwidth, in Gbps. If this parameter is not specified, there is no minimum limit.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of network bandwidth, in Gbps. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
}).annotate({
  description:
    "The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).\n  Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see [Available instance bandwidth](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth) in the *Amazon EC2 User Guide*.",
  identifier: "NetworkBandwidthGbps",
});

interface Reference {
  readonly InstanceFamily?: string;
}

const Reference = Schema.Struct({
  InstanceFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The instance family to use as a baseline reference.\n  Ensure that you specify the correct value for the instance family. The instance family is everything before the period (``.``) in the instance type name. For example, in the instance type ``c6i.large``, the instance family is ``c6i``, not ``c6``. For more information, see [Amazon EC2 instance type naming conventions](https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html) in *Amazon EC2 Instance Types*.\n  The following instance families are *not supported* for performance protection:\n  +   ``c1`` \n  +  ``g3`` | ``g3s``\n  +   ``hpc7g`` \n  +  ``m1`` | ``m2``\n  +  ``mac1`` | ``mac2`` | ``mac2-m1ultra`` | ``mac2-m2`` | ``mac2-m2pro``\n  +  ``p3dn`` | ``p4d`` | ``p5``\n  +   ``t1`` \n  +  ``u-12tb1`` | ``u-18tb1`` | ``u-24tb1`` | ``u-3tb1`` | ``u-6tb1`` | ``u-9tb1`` | ``u7i-12tb`` | ``u7in-16tb`` | ``u7in-24tb`` | ``u7in-32tb``\n  \n If you enable performance protection by specifying a supported instance family, the returned instance types will exclude the above unsupported instance families.",
    }),
  ),
}).annotate({
  description:
    "Specifies an instance family to use as the baseline reference for CPU performance.",
  identifier: "Reference",
});

interface BaselineEbsBandwidthMbps {
  readonly Min?: number;
  readonly Max?: number;
}

const BaselineEbsBandwidthMbps = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum baseline bandwidth, in Mbps. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see [Amazon EBS–optimized instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html) in the *Amazon EC2 User Guide*.",
  identifier: "BaselineEbsBandwidthMbps",
});

interface AcceleratorTotalMemoryMiB {
  readonly Min?: number;
  readonly Max?: number;
}

const AcceleratorTotalMemoryMiB = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of accelerator memory, in MiB. To specify no minimum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of accelerator memory, in MiB. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "The minimum and maximum amount of total accelerator memory, in MiB.",
  identifier: "AcceleratorTotalMemoryMiB",
});

interface TotalLocalStorageGB {
  readonly Min?: number;
  readonly Max?: number;
}

const TotalLocalStorageGB = Schema.Struct({
  Min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of total local storage, in GB. To specify no minimum limit, omit this parameter.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  Max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of total local storage, in GB. To specify no maximum limit, omit this parameter.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
}).annotate({
  description: "The minimum and maximum amount of total local storage, in GB.",
  identifier: "TotalLocalStorageGB",
});

interface CapacityReservationTarget {
  readonly CapacityReservationResourceGroupArn?: string;
  readonly CapacityReservationId?: string;
}

const CapacityReservationTarget = Schema.Struct({
  CapacityReservationResourceGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the Capacity Reservation resource group in which to run the instance.",
    }),
  ),
  CapacityReservationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Capacity Reservation in which to run the instance.",
    }),
  ),
}).annotate({
  description:
    "Specifies a target Capacity Reservation.\n ``CapacityReservationTarget`` is a property of the [Amazon EC2 LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html) property type.",
  identifier: "CapacityReservationTarget",
});

interface CreditSpecification {
  readonly CpuCredits?: string;
}

const CreditSpecification = Schema.Struct({
  CpuCredits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The credit option for CPU usage of a T instance.\n Valid values: ``standard`` | ``unlimited``",
    }),
  ),
}).annotate({
  description:
    "Specifies the credit option for CPU usage of a T2, T3, or T3a instance.\n ``CreditSpecification`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "CreditSpecification",
});

interface IamInstanceProfile_1 {
  readonly Arn?: string;
  readonly Name?: string;
}

const IamInstanceProfile_1 = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the instance profile.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the instance profile.",
    }),
  ),
}).annotate({
  description:
    "Specifies an IAM instance profile, which is a container for an IAM role for your instance. You can use an IAM role to distribute your AWS credentials to your instances.\n If you are creating the launch template for use with an ASlong group, you can specify either the name or the ARN of the instance profile, but not both.\n ``IamInstanceProfile`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "IamInstanceProfile_1",
});

interface Placement_1 {
  readonly GroupName?: string;
  readonly Tenancy?: string;
  readonly SpreadDomain?: string;
  readonly PartitionNumber?: number;
  readonly AvailabilityZone?: string;
  readonly Affinity?: string;
  readonly HostId?: string;
  readonly HostResourceGroupArn?: string;
  readonly GroupId?: string;
}

const Placement_1 = Schema.Struct({
  GroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the placement group for the instance.",
    }),
  ),
  Tenancy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant hardware.",
    }),
  ),
  SpreadDomain: Schema.optionalKey(
    Schema.String.annotate({ description: "Reserved for future use." }),
  ),
  PartitionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of the partition the instance should launch in. Valid only if the placement group strategy is set to ``partition``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone for the instance.\n Either ``AvailabilityZone`` or ``AvailabilityZoneId`` can be specified, but not both",
    }),
  ),
  Affinity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The affinity setting for an instance on a Dedicated Host.",
    }),
  ),
  HostId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Dedicated Host for the instance.",
    }),
  ),
  HostResourceGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the host resource group in which to launch the instances. If you specify a host resource group ARN, omit the *Tenancy* parameter or set it to ``host``.",
    }),
  ),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Group Id of a placement group. You must specify the Placement Group *Group Id* to launch an instance in a shared placement group.",
    }),
  ),
}).annotate({
  description:
    "Specifies the placement of an instance.\n ``Placement`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "Placement_1",
});

interface TagSpecification {
  readonly ResourceType?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

const TagSpecification = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of resource to tag. You can specify tags for the following resource types only: ``instance`` | ``volume`` | ``network-interface`` | ``spot-instances-request``. If the instance does not include the resource type that you specify, the instance launch fails. For example, not all instance types include a volume.\n To tag a resource after it has been created, see [CreateTags](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html).",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags to apply to the resource.",
    }),
  ),
}).annotate({
  description:
    "Specifies the tags to apply to resources that are created during instance launch.\n ``TagSpecification`` is a property type of [TagSpecifications](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html#cfn-ec2-launchtemplate-launchtemplatedata-tagspecifications). [TagSpecifications](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html#cfn-ec2-launchtemplate-launchtemplatedata-tagspecifications) is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "TagSpecification",
});

interface LaunchTemplateTagSpecification {
  readonly ResourceType?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

const LaunchTemplateTagSpecification = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of resource. To tag a launch template, ``ResourceType`` must be ``launch-template``.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "The tags for the resource." }),
  ),
}).annotate({
  description:
    "Specifies the tags to apply to the launch template during creation.\n To specify the tags for the resources that are created during instance launch, use [AWS::EC2::LaunchTemplate TagSpecification](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-tagspecification.html).\n ``LaunchTemplateTagSpecification`` is a property of [AWS::EC2::LaunchTemplate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-launchtemplate.html).",
  identifier: "LaunchTemplateTagSpecification",
});

interface BlockDeviceMapping {
  readonly Ebs?: Ebs;
  readonly NoDevice?: string;
  readonly VirtualName?: string;
  readonly DeviceName?: string;
}

const BlockDeviceMapping = Schema.Struct({
  Ebs: Schema.optionalKey(Ebs),
  NoDevice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "To omit the device from the block device mapping, specify an empty string.",
    }),
  ),
  VirtualName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for ephemeral0 and ephemeral1. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.",
    }),
  ),
  DeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The device name (for example, /dev/sdh or xvdh).",
    }),
  ),
}).annotate({
  description:
    "Specifies a block device mapping for a launch template. You must specify ``DeviceName`` plus exactly one of the following properties: ``Ebs``, ``NoDevice``, or ``VirtualName``.\n ``BlockDeviceMapping`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "BlockDeviceMapping",
});

interface EnaSrdSpecification {
  readonly EnaSrdEnabled?: boolean;
  readonly EnaSrdUdpSpecification?: EnaSrdUdpSpecification;
}

const EnaSrdSpecification = Schema.Struct({
  EnaSrdEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether ENA Express is enabled for the network interface.",
    }),
  ),
  EnaSrdUdpSpecification: Schema.optionalKey(EnaSrdUdpSpecification),
}).annotate({
  description:
    "ENA Express uses AWS Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.\n To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.",
  identifier: "EnaSrdSpecification",
});

interface InstanceMarketOptions {
  readonly SpotOptions?: SpotOptions;
  readonly MarketType?: string;
}

const InstanceMarketOptions = Schema.Struct({
  SpotOptions: Schema.optionalKey(SpotOptions),
  MarketType: Schema.optionalKey(
    Schema.String.annotate({ description: "The market type." }),
  ),
}).annotate({
  description:
    "Specifies the market (purchasing) option for an instance.\n ``InstanceMarketOptions`` is a property of the [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "InstanceMarketOptions",
});

type References = ReadonlyArray<Reference>;

const References = Schema.Array(Reference)
  .annotate({
    description:
      "A list of references to be used as baseline for the CPU performance. Currently, you can only specify a single reference across different instance type variations such as CPU manufacturers, architectures etc.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "References",
    }),
  );

interface CapacityReservationSpecification {
  readonly CapacityReservationPreference?: string;
  readonly CapacityReservationTarget?: CapacityReservationTarget;
}

const CapacityReservationSpecification = Schema.Struct({
  CapacityReservationPreference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the instance's Capacity Reservation preferences. Possible preferences include:\n  +  ``capacity-reservations-only`` - The instance will only run in a Capacity Reservation or Capacity Reservation group. If capacity isn't available, the instance will fail to launch.\n  +  ``open`` - The instance can run in any ``open`` Capacity Reservation that has matching attributes (instance type, platform, Availability Zone, tenancy).\n  +  ``none`` - The instance avoids running in a Capacity Reservation even if one is available. The instance runs in On-Demand capacity.",
    }),
  ),
  CapacityReservationTarget: Schema.optionalKey(CapacityReservationTarget),
}).annotate({
  description:
    "Specifies an instance's Capacity Reservation targeting option. You can specify only one option at a time.\n ``CapacityReservationSpecification`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "CapacityReservationSpecification",
});

interface NetworkInterface {
  readonly Description?: string;
  readonly PrivateIpAddress?: string;
  readonly PrivateIpAddresses?: ReadonlyArray<PrivateIpAdd>;
  readonly SecondaryPrivateIpAddressCount?: number;
  readonly Ipv6PrefixCount?: number;
  readonly Ipv4Prefixes?: ReadonlyArray<Ipv4PrefixSpecification>;
  readonly DeviceIndex?: number;
  readonly PrimaryIpv6?: boolean;
  readonly Ipv4PrefixCount?: number;
  readonly EnaQueueCount?: number;
  readonly Ipv6Prefixes?: ReadonlyArray<Ipv6PrefixSpecification>;
  readonly SubnetId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string;
  readonly Ipv6Addresses?: ReadonlyArray<Ipv6Add>;
  readonly AssociatePublicIpAddress?: boolean;
  readonly NetworkInterfaceId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "networkinterface";
      }>
    | string;
  readonly NetworkCardIndex?: number;
  readonly InterfaceType?: string;
  readonly AssociateCarrierIpAddress?: boolean;
  readonly EnaSrdSpecification?: EnaSrdSpecification;
  readonly Ipv6AddressCount?: number;
  readonly Groups?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string
  >;
  readonly DeleteOnTermination?: boolean;
  readonly ConnectionTrackingSpecification?: ConnectionTrackingSpecification;
}

const NetworkInterface = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the network interface.",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The primary private IPv4 address of the network interface.",
    }),
  ),
  PrivateIpAddresses: Schema.optionalKey(
    Schema.Array(PrivateIpAdd).annotate({
      description: "One or more private IPv4 addresses.",
    }),
  ),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of secondary private IPv4 addresses to assign to a network interface.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Ipv6PrefixCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv6 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the ``Ipv6Prefix`` option.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Ipv4Prefixes: Schema.optionalKey(
    Schema.Array(Ipv4PrefixSpecification).annotate({
      description:
        "One or more IPv4 prefixes to be assigned to the network interface. You cannot use this option if you use the ``Ipv4PrefixCount`` option.",
    }),
  ),
  DeviceIndex: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The device index for the network interface attachment. The primary network interface has a device index of 0. If the network interface is of type ``interface``, you must specify a device index.\n If you create a launch template that includes secondary network interfaces but no primary network interface, and you specify it using the ``LaunchTemplate`` property of ``AWS::EC2::Instance``, then you must include a primary network interface using the ``NetworkInterfaces`` property of ``AWS::EC2::Instance``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  PrimaryIpv6: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The primary IPv6 address of the network interface. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the instance is terminated or the network interface is detached. For more information about primary IPv6 addresses, see [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html).",
    }),
  ),
  Ipv4PrefixCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv4 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the ``Ipv4Prefix`` option.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  EnaQueueCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of ENA queues to be created with the instance.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Ipv6Prefixes: Schema.optionalKey(
    Schema.Array(Ipv6PrefixSpecification).annotate({
      description:
        "One or more IPv6 prefixes to be assigned to the network interface. You cannot use this option if you use the ``Ipv6PrefixCount`` option.",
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
      Schema.String.annotate({
        description: "The ID of the subnet for the network interface.",
      }),
    ]),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(Ipv6Add).annotate({
      description:
        "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't use this option if you're specifying a number of IPv6 addresses.",
    }),
  ),
  AssociatePublicIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Associates a public IPv4 address with eth0 for a new network interface.\n AWS charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [Amazon VPC pricing page](https://docs.aws.amazon.com/vpc/pricing/).",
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
  NetworkCardIndex: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index 0. The default is network card index 0.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  InterfaceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of network interface. To create an Elastic Fabric Adapter (EFA), specify ``efa`` or ``efa``. For more information, see [Elastic Fabric Adapter for AI/ML and HPC workloads on Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html) in the *Amazon EC2 User Guide*.\n If you are not creating an EFA, specify ``interface`` or omit this parameter.\n If you specify ``efa-only``, do not assign any IP addresses to the network interface. EFA-only network interfaces do not support IP addresses.\n Valid values: ``interface`` | ``efa`` | ``efa-only``",
    }),
  ),
  AssociateCarrierIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Associates a Carrier IP address with eth0 for a new network interface.\n Use this option when you launch an instance in a Wavelength Zone and want to associate a Carrier IP address with the network interface. For more information about Carrier IP addresses, see [Carrier IP addresses](https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip) in the *Developer Guide*.",
    }),
  ),
  EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecification),
  Ipv6AddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. You can't use this option if specifying specific IPv6 addresses.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Groups: Schema.optionalKey(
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
    ).annotate({ description: "The IDs of one or more security groups." }),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the network interface is deleted when the instance is terminated.",
    }),
  ),
  ConnectionTrackingSpecification: Schema.optionalKey(
    ConnectionTrackingSpecification,
  ),
}).annotate({
  description:
    "Specifies the parameters for a network interface.\n ``NetworkInterface`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "NetworkInterface",
});

interface NetworkInterface_1 {
  readonly Description?: string;
  readonly PrivateIpAddress?: string;
  readonly PrivateIpAddresses?: ReadonlyArray<PrivateIpAdd>;
  readonly SecondaryPrivateIpAddressCount?: number;
  readonly Ipv6PrefixCount?: number;
  readonly Ipv4Prefixes?: ReadonlyArray<Ipv4PrefixSpecification>;
  readonly DeviceIndex?: number;
  readonly PrimaryIpv6?: boolean;
  readonly Ipv4PrefixCount?: number;
  readonly EnaQueueCount?: number;
  readonly Ipv6Prefixes?: ReadonlyArray<Ipv6PrefixSpecification>;
  readonly SubnetId?: string;
  readonly Ipv6Addresses?: ReadonlyArray<Ipv6Add>;
  readonly AssociatePublicIpAddress?: boolean;
  readonly NetworkInterfaceId?: string;
  readonly NetworkCardIndex?: number;
  readonly InterfaceType?: string;
  readonly AssociateCarrierIpAddress?: boolean;
  readonly EnaSrdSpecification?: EnaSrdSpecification;
  readonly Ipv6AddressCount?: number;
  readonly Groups?: ReadonlyArray<string>;
  readonly DeleteOnTermination?: boolean;
  readonly ConnectionTrackingSpecification?: ConnectionTrackingSpecification;
}

const NetworkInterface_1 = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the network interface.",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The primary private IPv4 address of the network interface.",
    }),
  ),
  PrivateIpAddresses: Schema.optionalKey(
    Schema.Array(PrivateIpAdd).annotate({
      description: "One or more private IPv4 addresses.",
    }),
  ),
  SecondaryPrivateIpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of secondary private IPv4 addresses to assign to a network interface.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Ipv6PrefixCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv6 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the ``Ipv6Prefix`` option.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Ipv4Prefixes: Schema.optionalKey(
    Schema.Array(Ipv4PrefixSpecification).annotate({
      description:
        "One or more IPv4 prefixes to be assigned to the network interface. You cannot use this option if you use the ``Ipv4PrefixCount`` option.",
    }),
  ),
  DeviceIndex: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The device index for the network interface attachment. The primary network interface has a device index of 0. If the network interface is of type ``interface``, you must specify a device index.\n If you create a launch template that includes secondary network interfaces but no primary network interface, and you specify it using the ``LaunchTemplate`` property of ``AWS::EC2::Instance``, then you must include a primary network interface using the ``NetworkInterfaces`` property of ``AWS::EC2::Instance``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  PrimaryIpv6: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The primary IPv6 address of the network interface. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the instance is terminated or the network interface is detached. For more information about primary IPv6 addresses, see [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html).",
    }),
  ),
  Ipv4PrefixCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv4 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the ``Ipv4Prefix`` option.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  EnaQueueCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of ENA queues to be created with the instance.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Ipv6Prefixes: Schema.optionalKey(
    Schema.Array(Ipv6PrefixSpecification).annotate({
      description:
        "One or more IPv6 prefixes to be assigned to the network interface. You cannot use this option if you use the ``Ipv6PrefixCount`` option.",
    }),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the subnet for the network interface.",
    }),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(Ipv6Add).annotate({
      description:
        "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't use this option if you're specifying a number of IPv6 addresses.",
    }),
  ),
  AssociatePublicIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Associates a public IPv4 address with eth0 for a new network interface.\n AWS charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [Amazon VPC pricing page](https://docs.aws.amazon.com/vpc/pricing/).",
    }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the network interface." }),
  ),
  NetworkCardIndex: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index 0. The default is network card index 0.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  InterfaceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of network interface. To create an Elastic Fabric Adapter (EFA), specify ``efa`` or ``efa``. For more information, see [Elastic Fabric Adapter for AI/ML and HPC workloads on Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html) in the *Amazon EC2 User Guide*.\n If you are not creating an EFA, specify ``interface`` or omit this parameter.\n If you specify ``efa-only``, do not assign any IP addresses to the network interface. EFA-only network interfaces do not support IP addresses.\n Valid values: ``interface`` | ``efa`` | ``efa-only``",
    }),
  ),
  AssociateCarrierIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Associates a Carrier IP address with eth0 for a new network interface.\n Use this option when you launch an instance in a Wavelength Zone and want to associate a Carrier IP address with the network interface. For more information about Carrier IP addresses, see [Carrier IP addresses](https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip) in the *Developer Guide*.",
    }),
  ),
  EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecification),
  Ipv6AddressCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. You can't use this option if specifying specific IPv6 addresses.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The IDs of one or more security groups.",
    }),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the network interface is deleted when the instance is terminated.",
    }),
  ),
  ConnectionTrackingSpecification: Schema.optionalKey(
    ConnectionTrackingSpecification,
  ),
}).annotate({
  description:
    "Specifies the parameters for a network interface.\n ``NetworkInterface`` is a property of [AWS::EC2::LaunchTemplate LaunchTemplateData](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html).",
  identifier: "NetworkInterface_1",
});

interface Cpu {
  readonly References?: References;
}

const Cpu = Schema.Struct({
  References: Schema.optionalKey(References),
}).annotate({
  description:
    "Specifies the CPU performance to consider when using an instance family as the baseline reference.",
  identifier: "Cpu",
});

interface BaselinePerformanceFactors {
  readonly Cpu?: Cpu;
}

const BaselinePerformanceFactors = Schema.Struct({
  Cpu: Schema.optionalKey(Cpu),
}).annotate({
  description:
    "The baseline performance to consider, using an instance family as a baseline reference. The instance family establishes the lowest acceptable level of performance. Amazon EC2 uses this baseline to guide instance type selection, but there is no guarantee that the selected instance types will always exceed the baseline for every application.\n Currently, this parameter only supports CPU performance as a baseline performance factor. For example, specifying ``c6i`` would use the CPU performance of the ``c6i`` family as the baseline reference.",
  identifier: "BaselinePerformanceFactors",
});

interface InstanceRequirements {
  readonly InstanceGenerations?: ReadonlyArray<string>;
  readonly MemoryGiBPerVCpu?: MemoryGiBPerVCpu;
  readonly AcceleratorTypes?: ReadonlyArray<string>;
  readonly VCpuCount?: VCpuCount;
  readonly AcceleratorManufacturers?: ReadonlyArray<string>;
  readonly LocalStorage?: string;
  readonly CpuManufacturers?: ReadonlyArray<string>;
  readonly BareMetal?: string;
  readonly RequireHibernateSupport?: boolean;
  readonly MaxSpotPriceAsPercentageOfOptimalOnDemandPrice?: number;
  readonly OnDemandMaxPricePercentageOverLowestPrice?: number;
  readonly MemoryMiB?: MemoryMiB;
  readonly LocalStorageTypes?: ReadonlyArray<string>;
  readonly NetworkInterfaceCount?: NetworkInterfaceCount;
  readonly ExcludedInstanceTypes?: ReadonlyArray<string>;
  readonly AllowedInstanceTypes?: ReadonlyArray<string>;
  readonly AcceleratorCount?: AcceleratorCount;
  readonly NetworkBandwidthGbps?: NetworkBandwidthGbps;
  readonly BaselinePerformanceFactors?: BaselinePerformanceFactors;
  readonly SpotMaxPricePercentageOverLowestPrice?: number;
  readonly BaselineEbsBandwidthMbps?: BaselineEbsBandwidthMbps;
  readonly AcceleratorNames?: ReadonlyArray<string>;
  readonly AcceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiB;
  readonly BurstablePerformance?: string;
  readonly TotalLocalStorageGB?: TotalLocalStorageGB;
}

const InstanceRequirements = Schema.Struct({
  InstanceGenerations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Indicates whether current or previous generation instance types are included. The current generation instance types are recommended for use. Current generation instance types are typically the latest two to three generations in each instance family. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.\n For current generation instance types, specify ``current``.\n For previous generation instance types, specify ``previous``.\n Default: Current and previous generation instance types",
    }),
  ),
  MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpu),
  AcceleratorTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The accelerator types that must be on the instance type.\n  +  For instance types with FPGA accelerators, specify ``fpga``.\n  +  For instance types with GPU accelerators, specify ``gpu``.\n  +  For instance types with Inference accelerators, specify ``inference``.\n  +  For instance types with Media accelerators, specify ``media``.\n  \n Default: Any accelerator type",
    }),
  ),
  VCpuCount: Schema.optionalKey(VCpuCount),
  AcceleratorManufacturers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Indicates whether instance types must have accelerators by specific manufacturers.\n  +  For instance types with AWS devices, specify ``amazon-web-services``.\n  +  For instance types with AMD devices, specify ``amd``.\n  +  For instance types with Habana devices, specify ``habana``.\n  +  For instance types with NVIDIA devices, specify ``nvidia``.\n  +  For instance types with Xilinx devices, specify ``xilinx``.\n  \n Default: Any manufacturer",
    }),
  ),
  LocalStorage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, [Amazon EC2 instance store](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html) in the *Amazon EC2 User Guide*.\n  +  To include instance types with instance store volumes, specify ``included``.\n  +  To require only instance types with instance store volumes, specify ``required``.\n  +  To exclude instance types with instance store volumes, specify ``excluded``.\n  \n Default: ``included``",
    }),
  ),
  CpuManufacturers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The CPU manufacturers to include.\n  +  For instance types with Intel CPUs, specify ``intel``.\n  +  For instance types with AMD CPUs, specify ``amd``.\n  +  For instance types with AWS CPUs, specify ``amazon-web-services``.\n  +  For instance types with Apple CPUs, specify ``apple``.\n  \n  Don't confuse the CPU manufacturer with the CPU architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template.\n  Default: Any manufacturer",
    }),
  ),
  BareMetal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether bare metal instance types must be included, excluded, or required.\n  +  To include bare metal instance types, specify ``included``.\n  +  To require only bare metal instance types, specify ``required``.\n  +  To exclude bare metal instance types, specify ``excluded``.\n  \n Default: ``excluded``",
    }),
  ),
  RequireHibernateSupport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether instance types must support hibernation for On-Demand Instances.\n This parameter is not supported for [GetSpotPlacementScores](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html).\n Default: ``false``",
    }),
  ),
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Price protection] The price protection threshold for Spot Instances, as a percentage of an identified On-Demand price. The identified On-Demand price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified price is from the lowest priced current generation instance types, and failing that, from the lowest priced previous generation instance types that match your attributes. When Amazon EC2 selects instance types with your attributes, it will exclude instance types whose price exceeds your specified threshold.\n The parameter accepts an integer, which Amazon EC2 interprets as a percentage.\n If you set ``TargetCapacityUnitType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is based on the per vCPU or per memory price instead of the per instance price.\n  Only one of ``SpotMaxPricePercentageOverLowestPrice`` or ``MaxSpotPriceAsPercentageOfOptimalOnDemandPrice`` can be specified. If you don't specify either, Amazon EC2 will automatically apply optimal price protection to consistently select from a wide range of instance types. To indicate no price protection threshold for Spot Instances, meaning you want to consider all instance types that match your attributes, include one of these parameters and specify a high value, such as ``999999``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Price protection] The price protection threshold for On-Demand Instances, as a percentage higher than an identified On-Demand price. The identified On-Demand price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it will exclude instance types whose price exceeds your specified threshold.\n The parameter accepts an integer, which Amazon EC2 interprets as a percentage.\n To turn off price protection, specify a high value, such as ``999999``.\n This parameter is not supported for [GetSpotPlacementScores](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html) and [GetInstanceTypesFromInstanceRequirements](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html).\n  If you set ``TargetCapacityUnitType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.\n  Default: ``20``",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  MemoryMiB: Schema.optionalKey(MemoryMiB),
  LocalStorageTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The type of local storage that is required.\n  +  For instance types with hard disk drive (HDD) storage, specify ``hdd``.\n  +  For instance types with solid state drive (SSD) storage, specify ``ssd``.\n  \n Default: ``hdd`` and ``ssd``",
    }),
  ),
  NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCount),
  ExcludedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The user data to make available to the instance.",
      }),
    ).annotate({
      description:
        "The instance types to exclude.\n You can use strings with one or more wild cards, represented by an asterisk (``*``), to exclude an instance type, size, or generation. The following are examples: ``m5.8xlarge``, ``c5*.*``, ``m5a.*``, ``r*``, ``*3*``.\n For example, if you specify ``c5*``,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify ``m5a.*``, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.\n  If you specify ``ExcludedInstanceTypes``, you can't specify ``AllowedInstanceTypes``.\n  Default: No excluded instance types",
    }),
  ),
  AllowedInstanceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.\n You can use strings with one or more wild cards, represented by an asterisk (``*``), to allow an instance type, size, or generation. The following are examples: ``m5.8xlarge``, ``c5*.*``, ``m5a.*``, ``r*``, ``*3*``.\n For example, if you specify ``c5*``,Amazon EC2 will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify ``m5a.*``, Amazon EC2 will allow all the M5a instance types, but not the M5n instance types.\n  If you specify ``AllowedInstanceTypes``, you can't specify ``ExcludedInstanceTypes``.\n  Default: All instance types",
    }),
  ),
  AcceleratorCount: Schema.optionalKey(AcceleratorCount),
  NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbps),
  BaselinePerformanceFactors: Schema.optionalKey(BaselinePerformanceFactors),
  SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Price protection] The price protection threshold for Spot Instances, as a percentage higher than an identified Spot price. The identified Spot price is the Spot price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified Spot price is from the lowest priced current generation instance types, and failing that, from the lowest priced previous generation instance types that match your attributes. When Amazon EC2 selects instance types with your attributes, it will exclude instance types whose Spot price exceeds your specified threshold.\n The parameter accepts an integer, which Amazon EC2 interprets as a percentage.\n If you set ``TargetCapacityUnitType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.\n This parameter is not supported for [GetSpotPlacementScores](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html) and [GetInstanceTypesFromInstanceRequirements](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html).\n  Only one of ``SpotMaxPricePercentageOverLowestPrice`` or ``MaxSpotPriceAsPercentageOfOptimalOnDemandPrice`` can be specified. If you don't specify either, Amazon EC2 will automatically apply optimal price protection to consistently select from a wide range of instance types. To indicate no price protection threshold for Spot Instances, meaning you want to consider all instance types that match your attributes, include one of these parameters and specify a high value, such as ``999999``.\n  Default: ``100``",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbps),
  AcceleratorNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The accelerators that must be on the instance type.\n  +  For instance types with NVIDIA A10G GPUs, specify ``a10g``.\n  +  For instance types with NVIDIA A100 GPUs, specify ``a100``.\n  +  For instance types with NVIDIA H100 GPUs, specify ``h100``.\n  +  For instance types with AWS Inferentia chips, specify ``inferentia``.\n  +  For instance types with AWS Inferentia2 chips, specify ``inferentia2``.\n  +  For instance types with Habana Gaudi HL-205 GPUs, specify ``gaudi-hl-205``.\n  +  For instance types with NVIDIA GRID K520 GPUs, specify ``k520``.\n  +  For instance types with NVIDIA K80 GPUs, specify ``k80``.\n  +  For instance types with NVIDIA L4 GPUs, specify ``l4``.\n  +  For instance types with NVIDIA L40S GPUs, specify ``l40s``.\n  +  For instance types with NVIDIA M60 GPUs, specify ``m60``.\n  +  For instance types with AMD Radeon Pro V520 GPUs, specify ``radeon-pro-v520``.\n  +  For instance types with AWS Trainium chips, specify ``trainium``.\n  +  For instance types with AWS Trainium2 chips, specify ``trainium2``.\n  +  For instance types with NVIDIA T4 GPUs, specify ``t4``.\n  +  For instance types with NVIDIA T4G GPUs, specify ``t4g``.\n  +  For instance types with Xilinx U30 cards, specify ``u30``.\n  +  For instance types with Xilinx VU9P FPGAs, specify ``vu9p``.\n  +  For instance types with NVIDIA V100 GPUs, specify ``v100``.\n  \n Default: Any accelerator",
    }),
  ),
  AcceleratorTotalMemoryMiB: Schema.optionalKey(AcceleratorTotalMemoryMiB),
  BurstablePerformance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether burstable performance T instance types are included, excluded, or required. For more information, see [Burstable performance instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html).\n  +  To include burstable performance instance types, specify ``included``.\n  +  To require only burstable performance instance types, specify ``required``.\n  +  To exclude burstable performance instance types, specify ``excluded``.\n  \n Default: ``excluded``",
    }),
  ),
  TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGB),
}).annotate({
  description:
    "The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.\n You must specify ``VCpuCount`` and ``MemoryMiB``. All other attributes are optional. Any unspecified optional attribute is set to its default.\n When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.\n To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:\n  +  ``AllowedInstanceTypes`` - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.\n  +  ``ExcludedInstanceTypes`` - The instance types to exclude from the list, even if they match your specified attributes.\n  \n  If you specify ``InstanceRequirements``, you can't specify ``InstanceType``.\n Attribute-based instance type selection is only supported when using Auto Scaling groups, EC2 Fleet, and Spot Fleet to launch instances. If you plan to use the launch template in the [launch instance wizard](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html), or with the [RunInstances](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html) API or [AWS::EC2::Instance](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-instance.html)AWS CloudFormation resource, you can't specify ``InstanceRequirements``.\n  For more information, see [Specify attributes for instance type selection for EC2 Fleet or Spot Fleet](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html) and [Spot placement score](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html) in the *Amazon EC2 User Guide*.",
  identifier: "InstanceRequirements",
});

interface LaunchTemplateData {
  readonly SecurityGroups?: ReadonlyArray<string>;
  readonly TagSpecifications?: ReadonlyArray<TagSpecification>;
  readonly NetworkPerformanceOptions?: NetworkPerformanceOptions;
  readonly UserData?: string;
  readonly BlockDeviceMappings?: ReadonlyArray<BlockDeviceMapping>;
  readonly MaintenanceOptions?: MaintenanceOptions;
  readonly IamInstanceProfile?: IamInstanceProfile;
  readonly KernelId?: string;
  readonly EbsOptimized?: boolean;
  readonly Placement?: Placement;
  readonly NetworkInterfaces?: ReadonlyArray<NetworkInterface>;
  readonly EnclaveOptions?: EnclaveOptions;
  readonly ImageId?: string;
  readonly InstanceType?: string;
  readonly Monitoring?: Monitoring;
  readonly HibernationOptions?: HibernationOptions;
  readonly MetadataOptions?: MetadataOptions;
  readonly LicenseSpecifications?: ReadonlyArray<LicenseSpecification>;
  readonly InstanceInitiatedShutdownBehavior?: string;
  readonly DisableApiStop?: boolean;
  readonly CpuOptions?: CpuOptions;
  readonly PrivateDnsNameOptions?: PrivateDnsNameOptions;
  readonly SecurityGroupIds?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string
  >;
  readonly KeyName?: string;
  readonly DisableApiTermination?: boolean;
  readonly InstanceMarketOptions?: InstanceMarketOptions;
  readonly InstanceRequirements?: InstanceRequirements;
  readonly RamDiskId?: string;
  readonly CapacityReservationSpecification?: CapacityReservationSpecification;
  readonly CreditSpecification?: CreditSpecification;
}

const LaunchTemplateData = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The names of the security groups. For a nondefault VPC, you must use security group IDs instead.\n If you specify a network interface, you must specify any security groups as part of the network interface instead of using this parameter.",
    }),
  ),
  TagSpecifications: Schema.optionalKey(
    Schema.Array(TagSpecification).annotate({
      description:
        "The tags to apply to resources that are created during instance launch.\n To tag the launch template itself, use [TagSpecifications](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-launchtemplate.html#cfn-ec2-launchtemplate-tagspecifications).",
    }),
  ),
  NetworkPerformanceOptions: Schema.optionalKey(NetworkPerformanceOptions),
  UserData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user data to make available to the instance. You must provide base64-encoded text. User data is limited to 16 KB. For more information, see [Run commands when you launch an EC2 instance with user data input](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html) in the *Amazon EC2 User Guide*.\n If you are creating the launch template for use with BATCH, the user data must be provided in the [MIME multi-part archive format](https://docs.aws.amazon.com/https://cloudinit.readthedocs.io/en/latest/topics/format.html#mime-multi-part-archive). For more information, see [Amazon EC2 user data in launch templates](https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html#lt-user-data) in the *User Guide*.",
    }),
  ),
  BlockDeviceMappings: Schema.optionalKey(
    Schema.Array(BlockDeviceMapping).annotate({
      description: "The block device mapping.",
    }),
  ),
  MaintenanceOptions: Schema.optionalKey(MaintenanceOptions),
  IamInstanceProfile: Schema.optionalKey(IamInstanceProfile),
  KernelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the kernel.\n We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see [User Provided Kernels](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html) in the *Amazon EC2 User Guide*.",
    }),
  ),
  EbsOptimized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal Amazon EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.",
    }),
  ),
  Placement: Schema.optionalKey(Placement),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterface).annotate({
      description: "The network interfaces for the instance.",
    }),
  ),
  EnclaveOptions: Schema.optionalKey(EnclaveOptions),
  ImageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the AMI. Alternatively, you can specify a Systems Manager parameter, which will resolve to an AMI ID on launch.\n Valid formats:\n  +   ``ami-0ac394d6a3example`` \n  +   ``resolve:ssm:parameter-name`` \n  +   ``resolve:ssm:parameter-name:version-number`` \n  +   ``resolve:ssm:parameter-name:label`` \n  \n For more information, see [Use a Systems Manager parameter to find an AMI](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html#using-systems-manager-parameter-to-find-AMI) in the *Amazon Elastic Compute Cloud User Guide*.",
    }),
  ),
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The instance type. For more information, see [Amazon EC2 instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.\n If you specify ``InstanceType``, you can't specify ``InstanceRequirements``.",
    }),
  ),
  Monitoring: Schema.optionalKey(Monitoring),
  HibernationOptions: Schema.optionalKey(HibernationOptions),
  MetadataOptions: Schema.optionalKey(MetadataOptions),
  LicenseSpecifications: Schema.optionalKey(
    Schema.Array(LicenseSpecification).annotate({
      description: "The license configurations.",
    }),
  ),
  InstanceInitiatedShutdownBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).\n Default: ``stop``",
    }),
  ),
  DisableApiStop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to enable the instance for stop protection. For more information, see [Enable stop protection for your EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-stop-protection.html) in the *Amazon EC2 User Guide*.",
    }),
  ),
  CpuOptions: Schema.optionalKey(CpuOptions),
  PrivateDnsNameOptions: Schema.optionalKey(PrivateDnsNameOptions),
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
    ).annotate({
      description:
        "The IDs of the security groups. You can specify the IDs of existing security groups and references to resources created by the stack template.\n If you specify a network interface, you must specify any security groups as part of the network interface instead.",
    }),
  ),
  KeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the key pair. You can create a key pair using [CreateKeyPair](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateKeyPair.html) or [ImportKeyPair](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportKeyPair.html).\n  If you do not specify a key pair, you can't connect to the instance unless you choose an AMI that is configured to allow users another way to log in.",
    }),
  ),
  DisableApiTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether termination protection is enabled for the instance. The default is ``false``, which means that you can terminate the instance using the Amazon EC2 console, command line tools, or API. You can enable termination protection when you launch an instance, while the instance is running, or while the instance is stopped.",
    }),
  ),
  InstanceMarketOptions: Schema.optionalKey(InstanceMarketOptions),
  InstanceRequirements: Schema.optionalKey(InstanceRequirements),
  RamDiskId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the RAM disk.\n  We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see [User provided kernels](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html) in the *Amazon EC2 User Guide*.",
    }),
  ),
  CapacityReservationSpecification: Schema.optionalKey(
    CapacityReservationSpecification,
  ),
  CreditSpecification: Schema.optionalKey(CreditSpecification),
}).annotate({
  description:
    "The information to include in the launch template.\n  You must specify at least one parameter for the launch template data.",
  identifier: "LaunchTemplateData",
});

interface LaunchTemplateData_1 {
  readonly SecurityGroups?: ReadonlyArray<string>;
  readonly TagSpecifications?: ReadonlyArray<TagSpecification>;
  readonly NetworkPerformanceOptions?: NetworkPerformanceOptions;
  readonly UserData?: string;
  readonly BlockDeviceMappings?: ReadonlyArray<BlockDeviceMapping>;
  readonly MaintenanceOptions?: MaintenanceOptions;
  readonly IamInstanceProfile?: IamInstanceProfile_1;
  readonly KernelId?: string;
  readonly EbsOptimized?: boolean;
  readonly Placement?: Placement_1;
  readonly NetworkInterfaces?: ReadonlyArray<NetworkInterface_1>;
  readonly EnclaveOptions?: EnclaveOptions;
  readonly ImageId?: string;
  readonly InstanceType?: string;
  readonly Monitoring?: Monitoring;
  readonly HibernationOptions?: HibernationOptions;
  readonly MetadataOptions?: MetadataOptions;
  readonly LicenseSpecifications?: ReadonlyArray<LicenseSpecification>;
  readonly InstanceInitiatedShutdownBehavior?: string;
  readonly DisableApiStop?: boolean;
  readonly CpuOptions?: CpuOptions;
  readonly PrivateDnsNameOptions?: PrivateDnsNameOptions;
  readonly SecurityGroupIds?: ReadonlyArray<string>;
  readonly KeyName?: string;
  readonly DisableApiTermination?: boolean;
  readonly InstanceMarketOptions?: InstanceMarketOptions;
  readonly InstanceRequirements?: InstanceRequirements;
  readonly RamDiskId?: string;
  readonly CapacityReservationSpecification?: CapacityReservationSpecification;
  readonly CreditSpecification?: CreditSpecification;
}

const LaunchTemplateData_1 = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The names of the security groups. For a nondefault VPC, you must use security group IDs instead.\n If you specify a network interface, you must specify any security groups as part of the network interface instead of using this parameter.",
    }),
  ),
  TagSpecifications: Schema.optionalKey(
    Schema.Array(TagSpecification).annotate({
      description:
        "The tags to apply to resources that are created during instance launch.\n To tag the launch template itself, use [TagSpecifications](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-launchtemplate.html#cfn-ec2-launchtemplate-tagspecifications).",
    }),
  ),
  NetworkPerformanceOptions: Schema.optionalKey(NetworkPerformanceOptions),
  UserData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user data to make available to the instance. You must provide base64-encoded text. User data is limited to 16 KB. For more information, see [Run commands when you launch an EC2 instance with user data input](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html) in the *Amazon EC2 User Guide*.\n If you are creating the launch template for use with BATCH, the user data must be provided in the [MIME multi-part archive format](https://docs.aws.amazon.com/https://cloudinit.readthedocs.io/en/latest/topics/format.html#mime-multi-part-archive). For more information, see [Amazon EC2 user data in launch templates](https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html#lt-user-data) in the *User Guide*.",
    }),
  ),
  BlockDeviceMappings: Schema.optionalKey(
    Schema.Array(BlockDeviceMapping).annotate({
      description: "The block device mapping.",
    }),
  ),
  MaintenanceOptions: Schema.optionalKey(MaintenanceOptions),
  IamInstanceProfile: Schema.optionalKey(IamInstanceProfile_1),
  KernelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the kernel.\n We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see [User Provided Kernels](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html) in the *Amazon EC2 User Guide*.",
    }),
  ),
  EbsOptimized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal Amazon EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.",
    }),
  ),
  Placement: Schema.optionalKey(Placement_1),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterface_1).annotate({
      description: "The network interfaces for the instance.",
    }),
  ),
  EnclaveOptions: Schema.optionalKey(EnclaveOptions),
  ImageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the AMI. Alternatively, you can specify a Systems Manager parameter, which will resolve to an AMI ID on launch.\n Valid formats:\n  +   ``ami-0ac394d6a3example`` \n  +   ``resolve:ssm:parameter-name`` \n  +   ``resolve:ssm:parameter-name:version-number`` \n  +   ``resolve:ssm:parameter-name:label`` \n  \n For more information, see [Use a Systems Manager parameter to find an AMI](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html#using-systems-manager-parameter-to-find-AMI) in the *Amazon Elastic Compute Cloud User Guide*.",
    }),
  ),
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The instance type. For more information, see [Amazon EC2 instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.\n If you specify ``InstanceType``, you can't specify ``InstanceRequirements``.",
    }),
  ),
  Monitoring: Schema.optionalKey(Monitoring),
  HibernationOptions: Schema.optionalKey(HibernationOptions),
  MetadataOptions: Schema.optionalKey(MetadataOptions),
  LicenseSpecifications: Schema.optionalKey(
    Schema.Array(LicenseSpecification).annotate({
      description: "The license configurations.",
    }),
  ),
  InstanceInitiatedShutdownBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).\n Default: ``stop``",
    }),
  ),
  DisableApiStop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to enable the instance for stop protection. For more information, see [Enable stop protection for your EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-stop-protection.html) in the *Amazon EC2 User Guide*.",
    }),
  ),
  CpuOptions: Schema.optionalKey(CpuOptions),
  PrivateDnsNameOptions: Schema.optionalKey(PrivateDnsNameOptions),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IDs of the security groups. You can specify the IDs of existing security groups and references to resources created by the stack template.\n If you specify a network interface, you must specify any security groups as part of the network interface instead.",
    }),
  ),
  KeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the key pair. You can create a key pair using [CreateKeyPair](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateKeyPair.html) or [ImportKeyPair](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportKeyPair.html).\n  If you do not specify a key pair, you can't connect to the instance unless you choose an AMI that is configured to allow users another way to log in.",
    }),
  ),
  DisableApiTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether termination protection is enabled for the instance. The default is ``false``, which means that you can terminate the instance using the Amazon EC2 console, command line tools, or API. You can enable termination protection when you launch an instance, while the instance is running, or while the instance is stopped.",
    }),
  ),
  InstanceMarketOptions: Schema.optionalKey(InstanceMarketOptions),
  InstanceRequirements: Schema.optionalKey(InstanceRequirements),
  RamDiskId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the RAM disk.\n  We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see [User provided kernels](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html) in the *Amazon EC2 User Guide*.",
    }),
  ),
  CapacityReservationSpecification: Schema.optionalKey(
    CapacityReservationSpecification,
  ),
  CreditSpecification: Schema.optionalKey(CreditSpecification),
}).annotate({
  description:
    "The information to include in the launch template.\n  You must specify at least one parameter for the launch template data.",
  identifier: "LaunchTemplateData_1",
});

export interface AWSLaunchTemplateProps {
  readonly LaunchTemplateName?: string;
  readonly LaunchTemplateData: LaunchTemplateData;
  readonly VersionDescription?: string;
  readonly TagSpecifications?: ReadonlyArray<LaunchTemplateTagSpecification>;
}

export const AWSLaunchTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "launchtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LaunchTemplateName"]],
    },
    primaryIdentifier: ["/properties/LaunchTemplateId"],
  });

export const AWSLaunchTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    LaunchTemplateName: Schema.optionalKey(
      Schema.String.annotate({
        description: "A name for the launch template.",
      }),
    ),
    LaunchTemplateData: LaunchTemplateData,
    VersionDescription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A description for the first version of the launch template.",
      }),
    ),
    TagSpecifications: Schema.optionalKey(
      Schema.Array(LaunchTemplateTagSpecification).annotate({
        description:
          "The tags to apply to the launch template on creation. To tag the launch template, the resource type must be ``launch-template``.\n To specify the tags for resources that are created during instance launch, use [TagSpecifications](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html#cfn-ec2-launchtemplate-launchtemplatedata-tagspecifications).",
      }),
    ),
  }),
  AWSLaunchTemplateResourceSchema,
);

export interface AWSLaunchTemplateOutputs {
  readonly DefaultVersionNumber?: string;
  readonly LaunchTemplateId?: string;
  readonly LatestVersionNumber?: string;
}

export const AWSLaunchTemplateOutputsSchema = Schema.Struct({
  DefaultVersionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  LaunchTemplateId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  LatestVersionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export interface AWSLaunchTemplateRequest {
  readonly LaunchTemplateName?: string;
  readonly LaunchTemplateData: LaunchTemplateData_1;
  readonly VersionDescription?: string;
  readonly TagSpecifications?: ReadonlyArray<LaunchTemplateTagSpecification>;
}

export const AWSLaunchTemplateRequestSchema = Schema.Struct({
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.annotate({ description: "A name for the launch template." }),
  ),
  LaunchTemplateData: LaunchTemplateData_1,
  VersionDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description for the first version of the launch template.",
    }),
  ),
  TagSpecifications: Schema.optionalKey(
    Schema.Array(LaunchTemplateTagSpecification).annotate({
      description:
        "The tags to apply to the launch template on creation. To tag the launch template, the resource type must be ``launch-template``.\n To specify the tags for resources that are created during instance launch, use [TagSpecifications](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-ec2-launchtemplate-launchtemplatedata.html#cfn-ec2-launchtemplate-launchtemplatedata-tagspecifications).",
    }),
  ),
});

/**
 * The AWSLaunchTemplateRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSLaunchTemplateRelationshipIssues = [
  {
    propertyPath: [
      "LaunchTemplateData",
      "BlockDeviceMappings",
      "*",
      "Ebs",
      "KmsKeyId",
    ],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSLaunchTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("launchtemplate"),
});

/**
 * The AWSLaunchTemplateResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSLaunchTemplateResource<
  Props = AWSLaunchTemplateProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "launchtemplate";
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
        resource: "launchtemplate",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DefaultVersionNumber(): Required<AWSLaunchTemplateOutputs>["DefaultVersionNumber"] {
    const value: Required<AWSLaunchTemplateOutputs>["DefaultVersionNumber"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DefaultVersionNumber",
        Schema.requiredKey(
          AWSLaunchTemplateOutputsSchema.fields.DefaultVersionNumber,
        ),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LaunchTemplateId(): Required<AWSLaunchTemplateOutputs>["LaunchTemplateId"] {
    const value: Required<AWSLaunchTemplateOutputs>["LaunchTemplateId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LaunchTemplateId",
        Schema.requiredKey(
          AWSLaunchTemplateOutputsSchema.fields.LaunchTemplateId,
        ),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LatestVersionNumber(): Required<AWSLaunchTemplateOutputs>["LatestVersionNumber"] {
    const value: Required<AWSLaunchTemplateOutputs>["LatestVersionNumber"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LatestVersionNumber",
        Schema.requiredKey(
          AWSLaunchTemplateOutputsSchema.fields.LatestVersionNumber,
        ),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSLaunchTemplateDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLaunchTemplateResource<Props> {
  const resource: AWSLaunchTemplateResource<Props> =
    new AWSLaunchTemplateResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSLaunchTemplate resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSLaunchTemplate = Effect.fn("AWSLaunchTemplate")(
  function* (input: { logicalId: string; props: AWSLaunchTemplateProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSLaunchTemplatePropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSLaunchTemplateResourceTypeSchema, {
      propsSchema: AWSLaunchTemplatePropsSchema,
      requestSchema: AWSLaunchTemplateRequestSchema,
      outputsSchema: AWSLaunchTemplateOutputsSchema,
      props,
    });

    const resource: AWSLaunchTemplateResource =
      createAWSLaunchTemplateDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
