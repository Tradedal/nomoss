// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("1\\.\\d\\d", "u"),
);

const Provider = Schema.Struct({
  KeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric, created in the same region as the cluster, and if the KMS key was created in a different account, the user must have access to the KMS key.",
    }),
  ),
}).annotate({ identifier: "Provider" });

const EncryptionConfig = Schema.Struct({
  Provider: Schema.optionalKey(Provider),
  Resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the resources to be encrypted. The only supported value is "secrets".',
    }),
  ),
}).annotate({
  description: "The encryption configuration for the cluster",
  identifier: "EncryptionConfig",
});

const ResourceInputItems = Schema.Array(EncryptionConfig);

const ElasticLoadBalancing = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Todo: add description" }),
  ),
}).annotate({
  description: "Todo: add description",
  identifier: "ElasticLoadBalancing",
});

const KubernetesNetworkConfig = Schema.Struct({
  ServiceIpv4Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the 10.100.0.0/16 or 172.20.0.0/16 CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. ",
    }),
  ),
  ServiceIpv6Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CIDR block to assign Kubernetes service IP addresses from.",
    }),
  ),
  IpFamily: Schema.optionalKey(
    Schema.Literals(["ipv4", "ipv6"]).annotate({
      description:
        "Ipv4 or Ipv6. You can only specify ipv6 for 1.21 and later clusters that use version 1.10.1 or later of the Amazon VPC CNI add-on",
    }),
  ),
  ElasticLoadBalancing: Schema.optionalKey(ElasticLoadBalancing),
}).annotate({
  description: "The Kubernetes network configuration for the cluster.",
  identifier: "KubernetesNetworkConfig",
});

const LoggingTypeConfig = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals([
      "api",
      "audit",
      "authenticator",
      "controllerManager",
      "scheduler",
    ]).annotate({ description: "name of the log type" }),
  ),
}).annotate({
  description: "Enabled Logging Type",
  identifier: "LoggingTypeConfig",
});

const EnabledTypes = Schema.Array(LoggingTypeConfig).annotate({
  description:
    "Enable control plane logs for your cluster, all log types will be disabled if the array is empty",
  identifier: "EnabledTypes",
});

const ClusterLogging = Schema.Struct({
  EnabledTypes: Schema.optionalKey(EnabledTypes),
}).annotate({
  description:
    "The cluster control plane logging configuration for your cluster. ",
  identifier: "ClusterLogging",
});

const Logging = Schema.Struct({
  ClusterLogging: Schema.optionalKey(ClusterLogging),
}).annotate({
  description:
    "Enable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs based on log types. By default, cluster control plane logs aren't exported to CloudWatch Logs.",
  identifier: "Logging",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "The CIDR blocks that are allowed access to your cluster's public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is 0.0.0.0/0. If you've disabled private endpoint access and you have nodes or AWS Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks.",
});

const ResourcesVpcConfig = Schema.Struct({
  EndpointPrivateAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to true to enable private access for your cluster's Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster's VPC use the private VPC endpoint. The default value for this parameter is false, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or AWS Fargate pods in the cluster, then ensure that publicAccessCidrs includes the necessary CIDR blocks for communication with the nodes or Fargate pods.",
    }),
  ),
  EndpointPublicAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to false to disable public access to your cluster's Kubernetes API server endpoint. If you disable public access, your cluster's Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is true, which enables public access for your Kubernetes API server.",
    }),
  ),
  PublicAccessCidrs: Schema.optionalKey(ResourceInputItems_1),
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
        "Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use to allow communication between your worker nodes and the Kubernetes control plane. If you don't specify a security group, the default security group for your VPC is used.",
    }),
  ),
  SubnetIds: Schema.Array(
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
      Schema.String,
    ]),
  ).annotate({
    description:
      "Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.",
  }),
  ControlPlaneEgressMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify the egress mode for the cluster control plane. If you set this to CUSTOMER_ROUTED, the control plane routes traffic through your VPC subnets instead of using AWS managed networking.",
    }),
  ),
}).annotate({
  description:
    "An object representing the VPC configuration to use for an Amazon EKS cluster.",
  identifier: "ResourcesVpcConfig",
});

const ControlPlanePlacement = Schema.Struct({
  GroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the placement group for the Kubernetes control plane instances. This setting can't be changed after cluster creation.",
    }),
  ),
  SpreadLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional parameter to specify the placement group spread level for control plane instances. If not provided, EKS will deploy control plane instances without a placement group.",
    }),
  ),
}).annotate({
  description:
    "The placement configuration for all the control plane instances of your local Amazon EKS cluster on an AWS Outpost.",
  identifier: "ControlPlanePlacement",
});

const EtcdPlacement = Schema.Struct({
  SpreadLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional parameter to specify the placement group spread level for etcd instances. If not provided, EKS will deploy etcd instances without a placement group.",
    }),
  ),
}).annotate({
  description:
    "The placement configuration for the etcd instances of your local Amazon EKS cluster on an AWS Outpost.",
  identifier: "EtcdPlacement",
});

const OutpostConfig = Schema.Struct({
  OutpostArns: Schema.Array(Schema.String).annotate({
    description:
      "The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.",
  }),
  ControlPlaneInstanceType: Schema.String.annotate({
    description:
      "The EC2 instance type for the Kubernetes control plane instances of your local Amazon EKS cluster on AWS Outposts. This instance type applies to all control plane instances and cannot be changed after cluster creation.",
  }),
  ControlPlanePlacement: Schema.optionalKey(ControlPlanePlacement),
  EtcdInstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The EC2 instance type for etcd instances of your local Amazon EKS cluster on AWS Outposts. This instance type applies to all etcd instances and cannot be changed after cluster creation.",
    }),
  ),
  EtcdPlacement: Schema.optionalKey(EtcdPlacement),
}).annotate({
  description:
    "An object representing the Outpost configuration to use for AWS EKS outpost cluster.",
  identifier: "OutpostConfig",
});

const AccessConfig = Schema.Struct({
  BootstrapClusterCreatorAdminPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to false to avoid creating a default cluster admin Access Entry using the IAM principal used to create the cluster.",
    }),
  ),
  AuthenticationMode: Schema.optionalKey(
    Schema.Literals(["CONFIG_MAP", "API_AND_CONFIG_MAP", "API"]).annotate({
      description:
        "Specify the authentication mode that should be used to create your cluster.",
    }),
  ),
}).annotate({
  description:
    "An object representing the Access Config to use for the cluster.",
  identifier: "AccessConfig",
});

const UpgradePolicy = Schema.Struct({
  SupportType: Schema.optionalKey(
    Schema.Literals(["STANDARD", "EXTENDED"]).annotate({
      description: "Specify the support type for your cluster.",
    }),
  ),
}).annotate({
  description:
    "An object representing the Upgrade Policy to use for the cluster.",
  identifier: "UpgradePolicy",
});

const RemoteNodeNetwork = Schema.Struct({
  Cidrs: Schema.Array(Schema.String).annotate({
    description: "Specifies the list of remote node CIDRs.",
  }),
}).annotate({
  description:
    "Network configuration of nodes run on-premises with EKS Hybrid Nodes.",
  identifier: "RemoteNodeNetwork",
});

const RemoteNodeNetworks = Schema.Array(RemoteNodeNetwork).annotate({
  description:
    "Network configuration of nodes run on-premises with EKS Hybrid Nodes.",
  identifier: "RemoteNodeNetworks",
});

const RemotePodNetwork = Schema.Struct({
  Cidrs: Schema.Array(Schema.String).annotate({
    description: "Specifies the list of remote pod CIDRs.",
  }),
}).annotate({
  description:
    "Network configuration of pods run on-premises with EKS Hybrid Nodes.",
  identifier: "RemotePodNetwork",
});

const RemotePodNetworks = Schema.Array(RemotePodNetwork).annotate({
  description:
    "Network configuration of pods run on-premises with EKS Hybrid Nodes.",
  identifier: "RemotePodNetworks",
});

const RemoteNetworkConfig = Schema.Struct({
  RemoteNodeNetworks: Schema.optionalKey(RemoteNodeNetworks),
  RemotePodNetworks: Schema.optionalKey(RemotePodNetworks),
}).annotate({
  description:
    "Configuration fields for specifying on-premises node and pod CIDRs that are external to the VPC passed during cluster creation.",
  identifier: "RemoteNetworkConfig",
});

const ComputeConfig = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Todo: add description" }),
  ),
  NodeRoleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Todo: add description" }),
  ),
  NodePools: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Todo: add description",
    }),
  ),
}).annotate({
  description: "Todo: add description",
  identifier: "ComputeConfig",
});

const BlockStorage = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Todo: add description" }),
  ),
}).annotate({
  description: "Todo: add description",
  identifier: "BlockStorage",
});

const StorageConfig = Schema.Struct({
  BlockStorage: Schema.optionalKey(BlockStorage),
}).annotate({
  description: "Todo: add description",
  identifier: "StorageConfig",
});

const RollbackConfig = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The timeout in minutes for the version rollback operation. If not specified, defaults to 720 minutes (12 hours).",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(120),
      Schema.isLessThanOrEqualTo(10080),
    ),
  ),
}).annotate({
  description:
    "The rollback configuration to use for the cluster version rollback.",
  identifier: "RollbackConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const ZonalShiftConfig = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to true to enable zonal shift for the cluster.",
    }),
  ),
}).annotate({
  description: "The current zonal shift configuration to use for the cluster.",
  identifier: "ZonalShiftConfig",
});

const ControlPlaneScalingConfig = Schema.Struct({
  Tier: Schema.optionalKey(
    Schema.Literals([
      "standard",
      "tier-xl",
      "tier-2xl",
      "tier-4xl",
      "tier-8xl",
      "tier-ultra",
    ]).annotate({
      description: "The scaling tier for the provisioned control plane.",
    }),
  ),
}).annotate({
  description: "Configuration for provisioned control plane scaling.",
  identifier: "ControlPlaneScalingConfig",
});

const ResourcesVpcConfig_1 = Schema.Struct({
  EndpointPrivateAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to true to enable private access for your cluster's Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster's VPC use the private VPC endpoint. The default value for this parameter is false, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or AWS Fargate pods in the cluster, then ensure that publicAccessCidrs includes the necessary CIDR blocks for communication with the nodes or Fargate pods.",
    }),
  ),
  EndpointPublicAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to false to disable public access to your cluster's Kubernetes API server endpoint. If you disable public access, your cluster's Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is true, which enables public access for your Kubernetes API server.",
    }),
  ),
  PublicAccessCidrs: Schema.optionalKey(ResourceInputItems_1),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use to allow communication between your worker nodes and the Kubernetes control plane. If you don't specify a security group, the default security group for your VPC is used.",
    }),
  ),
  SubnetIds: Schema.Array(Schema.String).annotate({
    description:
      "Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.",
  }),
  ControlPlaneEgressMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify the egress mode for the cluster control plane. If you set this to CUSTOMER_ROUTED, the control plane routes traffic through your VPC subnets instead of using AWS managed networking.",
    }),
  ),
}).annotate({
  description:
    "An object representing the VPC configuration to use for an Amazon EKS cluster.",
  identifier: "ResourcesVpcConfig_1",
});

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eks",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["OutpostConfig"],
      ["EncryptionConfig"],
      ["KubernetesNetworkConfig", "IpFamily"],
      ["KubernetesNetworkConfig", "ServiceIpv4Cidr"],
      ["AccessConfig", "BootstrapClusterCreatorAdminPermissions"],
      ["Name"],
      ["RoleArn"],
      ["BootstrapSelfManagedAddons"],
    ],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EncryptionConfig: Schema.optionalKey(ResourceInputItems),
    KubernetesNetworkConfig: Schema.optionalKey(KubernetesNetworkConfig),
    Logging: Schema.optionalKey(Logging),
    Name: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ecr"),
              resource: Schema.Literal("repository"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ClusterName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The unique name to give to your cluster.",
        }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(100),
          resourcePattern_1,
        ),
      ]),
    ),
    ResourcesVpcConfig: ResourcesVpcConfig,
    OutpostConfig: Schema.optionalKey(OutpostConfig),
    AccessConfig: Schema.optionalKey(AccessConfig),
    UpgradePolicy: Schema.optionalKey(UpgradePolicy),
    RemoteNetworkConfig: Schema.optionalKey(RemoteNetworkConfig),
    ComputeConfig: Schema.optionalKey(ComputeConfig),
    StorageConfig: Schema.optionalKey(StorageConfig),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to AWS API operations on your behalf.",
      }),
    ]),
    Version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The desired Kubernetes version for your cluster. If you don't specify a value here, the latest version available in Amazon EKS is used.",
      }).check(resourcePattern_2),
    ),
    Force: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "Force cluster version update" }),
    ),
    RollbackConfig: Schema.optionalKey(RollbackConfig),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    BootstrapSelfManagedAddons: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set this value to false to avoid creating the default networking add-ons when the cluster is created.",
      }),
    ),
    DeletionProtection: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set this value to true to enable deletion protection for the cluster.",
      }),
    ),
    ZonalShiftConfig: Schema.optionalKey(ZonalShiftConfig),
    ControlPlaneScalingConfig: Schema.optionalKey(ControlPlaneScalingConfig),
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique ID given to your cluster.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the cluster, such as arn:aws:eks:us-west-2:666666666666:cluster/prod.",
    }),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The endpoint for your Kubernetes API server, such as https://5E1D0CEXAMPLEA591B746AFC5AB30262.yl4.us-west-2.eks.amazonaws.com.",
    }),
  ),
  CertificateAuthorityData: Schema.optionalKey(
    Schema.String.annotate({
      description: "The certificate-authority-data for your cluster.",
    }),
  ),
  ClusterSecurityGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cluster security group that was created by Amazon EKS for the cluster. Managed node groups use this security group for control plane to data plane communication.",
    }),
  ),
  EncryptionConfigKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Amazon Resource Name (ARN) or alias of the customer master key (CMK).",
    }),
  ),
  OpenIdConnectIssuerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The issuer URL for the cluster's OIDC identity provider, such as https://oidc.eks.us-west-2.amazonaws.com/id/EXAMPLED539D4633E53DE1B716D3041E. If you need to remove https:// from this output value, you can include the following code in your template.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique name to give to your cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
  ),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  EncryptionConfig: Schema.optionalKey(ResourceInputItems),
  KubernetesNetworkConfig: Schema.optionalKey(KubernetesNetworkConfig),
  Logging: Schema.optionalKey(Logging),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique name to give to your cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
  ),
  ResourcesVpcConfig: ResourcesVpcConfig_1,
  OutpostConfig: Schema.optionalKey(OutpostConfig),
  AccessConfig: Schema.optionalKey(AccessConfig),
  UpgradePolicy: Schema.optionalKey(UpgradePolicy),
  RemoteNetworkConfig: Schema.optionalKey(RemoteNetworkConfig),
  ComputeConfig: Schema.optionalKey(ComputeConfig),
  StorageConfig: Schema.optionalKey(StorageConfig),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to AWS API operations on your behalf.",
  }),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The desired Kubernetes version for your cluster. If you don't specify a value here, the latest version available in Amazon EKS is used.",
    }).check(resourcePattern_2),
  ),
  Force: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Force cluster version update" }),
  ),
  RollbackConfig: Schema.optionalKey(RollbackConfig),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  BootstrapSelfManagedAddons: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to false to avoid creating the default networking add-ons when the cluster is created.",
    }),
  ),
  DeletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this value to true to enable deletion protection for the cluster.",
    }),
  ),
  ZonalShiftConfig: Schema.optionalKey(ZonalShiftConfig),
  ControlPlaneScalingConfig: Schema.optionalKey(ControlPlaneScalingConfig),
});

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The CertificateAuthorityData getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateAuthorityData() {
    return this.readOutput(
      "CertificateAuthorityData",
      Schema.requiredKey(
        AWSClusterOutputsSchema.fields.CertificateAuthorityData,
      ),
    );
  }
  /**
   * The ClusterSecurityGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterSecurityGroupId() {
    return this.readOutput(
      "ClusterSecurityGroupId",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterSecurityGroupId),
    );
  }
  /**
   * The EncryptionConfigKeyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EncryptionConfigKeyArn() {
    return this.readOutput(
      "EncryptionConfigKeyArn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.EncryptionConfigKeyArn),
    );
  }
  /**
   * The OpenIdConnectIssuerUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OpenIdConnectIssuerUrl() {
    return this.readOutput(
      "OpenIdConnectIssuerUrl",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.OpenIdConnectIssuerUrl),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
