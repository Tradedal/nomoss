// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Endpoint = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Endpoint" });

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "The list of tags for the cluster parameter group.",
  })
  .check(Schema.isMaxLength(50));

const ResourceInputAlternatives = Schema.Union([
  Schema.String.annotate({
    description:
      "The AWS Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.",
  }),
  Schema.String.annotate({
    description:
      "The AWS Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.",
  }),
]);

const ResourceInputAlternatives_1 = Schema.Union([
  Schema.String,
  Schema.String,
]);

const ResourceInputItems_1 = Schema.Array(Schema.String).check(
  Schema.isMaxLength(3),
);

const LoggingProperties = Schema.Struct({
  BucketName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  LogDestinationType: Schema.optionalKey(Schema.String),
  LogExports: Schema.optionalKey(ResourceInputItems_1),
}).annotate({ identifier: "LoggingProperties" });

const ResourceInputAlternatives_2 = Schema.Union([
  Schema.String.annotate({
    description:
      "The ID of the Key Management Service (KMS) key used to encrypt and store the cluster's admin user credentials secret.",
  }),
  Schema.String.annotate({
    description:
      "The ID of the Key Management Service (KMS) key used to encrypt and store the cluster's admin user credentials secret.",
  }),
]);

const LoggingProperties_1 = Schema.Struct({
  BucketName: Schema.optionalKey(Schema.String),
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  LogDestinationType: Schema.optionalKey(Schema.String),
  LogExports: Schema.optionalKey(ResourceInputItems_1),
}).annotate({ identifier: "LoggingProperties_1" });

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "redshift",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ClusterIdentifier"],
      ["OwnerAccount"],
      ["SnapshotIdentifier"],
      ["DBName"],
      ["SnapshotClusterIdentifier"],
      ["ClusterSubnetGroupName"],
      ["MasterUsername"],
    ],
  },
  primaryIdentifier: ["/properties/ClusterIdentifier"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    RevisionTarget: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the database revision. You can retrieve this value from the response to the DescribeClusterDbRevisions request.",
      }),
    ),
    AutomatedSnapshotRetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Default value is 1",
      }).check(Schema.isInt()),
    ),
    Encrypted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If true, the data in the cluster is encrypted at rest.",
      }),
    ),
    Port: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The port number on which the cluster accepts incoming connections. The cluster is accessible only via the JDBC and ODBC connection strings",
      }).check(Schema.isInt()),
    ),
    NumberOfNodes: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of compute nodes in the cluster. This parameter is required when the ClusterType parameter is specified as multi-node.",
      }).check(Schema.isInt()),
    ),
    DestinationRegion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The destination AWS Region that you want to copy snapshots to. Constraints: Must be the name of a valid AWS Region. For more information, see Regions and Endpoints in the Amazon Web Services [https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region] General Reference",
      }),
    ),
    AllowVersionUpgrade: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. Default value is True",
      }),
    ),
    Endpoint: Schema.optionalKey(Endpoint),
    NamespaceResourcePolicy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The namespace resource policy document that will be attached to a Redshift cluster.",
      }),
    ),
    MaintenanceTrackName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the PendingModifiedValues for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.",
      }),
    ),
    OwnerAccount: Schema.optionalKey(Schema.String),
    MultiAZ: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A boolean indicating if the redshift cluster is multi-az or not. If you don't provide this parameter or set the value to false, the redshift cluster will be single-az.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    SnapshotClusterIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the cluster the source snapshot was created from. This parameter is required if your IAM user has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.",
      }),
    ),
    IamRoles: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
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
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "A list of AWS Identity and Access Management (IAM) roles that can be used by the cluster to access other AWS services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. You can supply up to 50 IAM roles in a single request",
        })
        .check(Schema.isMaxLength(50)),
    ),
    KmsKeyId: Schema.optionalKey(ResourceInputAlternatives),
    SnapshotCopyManual: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.",
      }),
    ),
    ManageMasterPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A boolean indicating if the redshift cluster's admin user credentials is managed by Redshift or not. You can't use MasterUserPassword if ManageMasterPassword is true. If ManageMasterPassword is false or not set, Amazon Redshift uses MasterUserPassword for the admin user account's password.",
      }),
    ),
    AvailabilityZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint",
      }),
    ),
    ClusterSecurityGroups: Schema.optionalKey(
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
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("redshift"),
                resource: Schema.Literal("clustersecuritygroup"),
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
          ResourceInputAlternatives_1,
        ]),
      ).annotate({
        description:
          "A list of security groups to be associated with this cluster.",
      }),
    ),
    ClusterIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. All alphabetical characters must be lower case, no hypens at the end, no two consecutive hyphens. Cluster name should be unique for all clusters within an AWS account",
      }).check(Schema.isMaxCodePoints(63)),
    ),
    MasterUserPassword: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The password associated with the master user account for the cluster that is being created. You can't use MasterUserPassword if ManageMasterPassword is true. Password must be between 8 and 64 characters in length, should have at least one uppercase letter.Must contain at least one lowercase letter.Must contain one number.Can be any printable ASCII character.",
      }).check(Schema.isMaxCodePoints(64)),
    ),
    ClusterSubnetGroupName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("redshift"),
              resource: Schema.Literal("clustersubnetgroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ClusterSubnetGroupName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of a cluster subnet group to be associated with this cluster.",
        }),
      ]),
    ),
    LoggingProperties: Schema.optionalKey(LoggingProperties),
    DeferMaintenance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A boolean indicating whether to enable the deferred maintenance window.",
      }),
    ),
    NodeType: Schema.String.annotate({
      description:
        "The node type to be provisioned for the cluster.Valid Values: ds2.xlarge | ds2.8xlarge | dc1.large | dc1.8xlarge | dc2.large | dc2.8xlarge | ra3.large | ra3.4xlarge | ra3.16xlarge",
    }),
    MasterUsername: Schema.String.annotate({
      description:
        "The user name associated with the master user account for the cluster that is being created. The user name can't be PUBLIC and first character must be a letter.",
    }).check(Schema.isMaxCodePoints(128)),
    PubliclyAccessible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If true, the cluster can be accessed from a public network.",
      }),
    ),
    ManualSnapshotRetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days to retain newly copied snapshots in the destination AWS Region after they are copied from the source AWS Region. If the value is -1, the manual snapshot is retained indefinitely.\n\nThe value must be either -1 or an integer between 1 and 3,653.",
      }).check(Schema.isInt()),
    ),
    ResourceAction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Redshift operation to be performed. Resource Action supports pause-cluster, resume-cluster, failover-primary-compute APIs",
      }),
    ),
    HsmClientCertificateIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM",
      }),
    ),
    ElasticIp: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Elastic IP (EIP) address for the cluster.",
      }),
    ),
    AvailabilityZoneRelocationStatus: Schema.optionalKey(
      Schema.String.annotate({
        description: "The availability zone relocation status of the cluster",
      }),
    ),
    AquaConfigurationStatus: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The value represents how the cluster is configured to use AQUA (Advanced Query Accelerator) after the cluster is restored. Possible values include the following.\n\nenabled - Use AQUA if it is available for the current Region and Amazon Redshift node type.\ndisabled - Don't use AQUA.\nauto - Amazon Redshift determines whether to use AQUA.\n",
      }),
    ),
    SnapshotIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive.",
      }),
    ),
    AvailabilityZoneRelocation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.",
      }),
    ),
    SnapshotCopyGrantName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the snapshot copy grant to use when snapshots of an AWS KMS-encrypted cluster are copied to the destination region.",
      }),
    ),
    EnhancedVpcRouting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see Enhanced VPC Routing in the Amazon Redshift Cluster Management Guide.\n\nIf this option is true , enhanced VPC routing is enabled.\n\nDefault: false",
      }),
    ),
    ClusterParameterGroupName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("redshift"),
              resource: Schema.Literal("clusterparametergroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ParameterGroupName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of the parameter group to be associated with this cluster.",
        }).check(Schema.isMaxCodePoints(255)),
      ]),
    ),
    DeferMaintenanceEndTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
      }),
    ),
    RotateEncryptionKey: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A boolean indicating if we want to rotate Encryption Keys.",
      }),
    ),
    VpcSecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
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
          "A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.",
      }),
    ),
    ClusterVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The version of the Amazon Redshift engine software that you want to deploy on the cluster.The version selected runs on all the nodes in the cluster.",
      }),
    ),
    HsmConfigurationIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.",
      }),
    ),
    PreferredMaintenanceWindow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The weekly time range (in UTC) during which automated cluster maintenance can occur.",
      }),
    ),
    DeferMaintenanceStartTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A timestamp indicating the start time for the deferred maintenance window.",
      }),
    ),
    ClusterType: Schema.String.annotate({
      description:
        "The type of the cluster. When cluster type is specified as single-node, the NumberOfNodes parameter is not required and if multi-node, the NumberOfNodes parameter is required",
    }),
    Classic: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to false , the resize type is elastic.",
      }),
    ),
    MasterPasswordSecretKmsKeyId: Schema.optionalKey(
      ResourceInputAlternatives_2,
    ),
    DeferMaintenanceDuration: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 60 days or less.",
      }).check(Schema.isInt()),
    ),
    DBName: Schema.String.annotate({
      description:
        "The name of the first database to be created when the cluster is created. To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database.",
    }),
    SnapshotCopyRetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days to retain automated snapshots in the destination region after they are copied from the source region.\n\n Default is 7.\n\n Constraints: Must be at least 1 and no more than 35.",
      }).check(Schema.isInt()),
    ),
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  DeferMaintenanceIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the deferred maintenance window.",
    }),
  ),
  ClusterNamespaceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the cluster namespace.",
    }),
  ),
  MasterPasswordSecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the cluster's admin user credentials secret.",
    }),
  ),
  ClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. All alphabetical characters must be lower case, no hypens at the end, no two consecutive hyphens. Cluster name should be unique for all clusters within an AWS account",
    }).check(Schema.isMaxCodePoints(63)),
  ),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  RevisionTarget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the database revision. You can retrieve this value from the response to the DescribeClusterDbRevisions request.",
    }),
  ),
  AutomatedSnapshotRetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Default value is 1",
    }).check(Schema.isInt()),
  ),
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, the data in the cluster is encrypted at rest.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port number on which the cluster accepts incoming connections. The cluster is accessible only via the JDBC and ODBC connection strings",
    }).check(Schema.isInt()),
  ),
  NumberOfNodes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of compute nodes in the cluster. This parameter is required when the ClusterType parameter is specified as multi-node.",
    }).check(Schema.isInt()),
  ),
  DestinationRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The destination AWS Region that you want to copy snapshots to. Constraints: Must be the name of a valid AWS Region. For more information, see Regions and Endpoints in the Amazon Web Services [https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region] General Reference",
    }),
  ),
  AllowVersionUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. Default value is True",
    }),
  ),
  Endpoint: Schema.optionalKey(Endpoint),
  NamespaceResourcePolicy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The namespace resource policy document that will be attached to a Redshift cluster.",
    }),
  ),
  MaintenanceTrackName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the PendingModifiedValues for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.",
    }),
  ),
  OwnerAccount: Schema.optionalKey(Schema.String),
  MultiAZ: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean indicating if the redshift cluster is multi-az or not. If you don't provide this parameter or set the value to false, the redshift cluster will be single-az.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  SnapshotClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the cluster the source snapshot was created from. This parameter is required if your IAM user has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.",
    }),
  ),
  IamRoles: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of AWS Identity and Access Management (IAM) roles that can be used by the cluster to access other AWS services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. You can supply up to 50 IAM roles in a single request",
      })
      .check(Schema.isMaxLength(50)),
  ),
  KmsKeyId: Schema.optionalKey(ResourceInputAlternatives),
  SnapshotCopyManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.",
    }),
  ),
  ManageMasterPassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean indicating if the redshift cluster's admin user credentials is managed by Redshift or not. You can't use MasterUserPassword if ManageMasterPassword is true. If ManageMasterPassword is false or not set, Amazon Redshift uses MasterUserPassword for the admin user account's password.",
    }),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint",
    }),
  ),
  ClusterSecurityGroups: Schema.optionalKey(
    Schema.Array(ResourceInputAlternatives_1).annotate({
      description:
        "A list of security groups to be associated with this cluster.",
    }),
  ),
  ClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. All alphabetical characters must be lower case, no hypens at the end, no two consecutive hyphens. Cluster name should be unique for all clusters within an AWS account",
    }).check(Schema.isMaxCodePoints(63)),
  ),
  MasterUserPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The password associated with the master user account for the cluster that is being created. You can't use MasterUserPassword if ManageMasterPassword is true. Password must be between 8 and 64 characters in length, should have at least one uppercase letter.Must contain at least one lowercase letter.Must contain one number.Can be any printable ASCII character.",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  ClusterSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a cluster subnet group to be associated with this cluster.",
    }),
  ),
  LoggingProperties: Schema.optionalKey(LoggingProperties_1),
  DeferMaintenance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean indicating whether to enable the deferred maintenance window.",
    }),
  ),
  NodeType: Schema.String.annotate({
    description:
      "The node type to be provisioned for the cluster.Valid Values: ds2.xlarge | ds2.8xlarge | dc1.large | dc1.8xlarge | dc2.large | dc2.8xlarge | ra3.large | ra3.4xlarge | ra3.16xlarge",
  }),
  MasterUsername: Schema.String.annotate({
    description:
      "The user name associated with the master user account for the cluster that is being created. The user name can't be PUBLIC and first character must be a letter.",
  }).check(Schema.isMaxCodePoints(128)),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the cluster can be accessed from a public network.",
    }),
  ),
  ManualSnapshotRetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days to retain newly copied snapshots in the destination AWS Region after they are copied from the source AWS Region. If the value is -1, the manual snapshot is retained indefinitely.\n\nThe value must be either -1 or an integer between 1 and 3,653.",
    }).check(Schema.isInt()),
  ),
  ResourceAction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Redshift operation to be performed. Resource Action supports pause-cluster, resume-cluster, failover-primary-compute APIs",
    }),
  ),
  HsmClientCertificateIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM",
    }),
  ),
  ElasticIp: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Elastic IP (EIP) address for the cluster.",
    }),
  ),
  AvailabilityZoneRelocationStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "The availability zone relocation status of the cluster",
    }),
  ),
  AquaConfigurationStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value represents how the cluster is configured to use AQUA (Advanced Query Accelerator) after the cluster is restored. Possible values include the following.\n\nenabled - Use AQUA if it is available for the current Region and Amazon Redshift node type.\ndisabled - Don't use AQUA.\nauto - Amazon Redshift determines whether to use AQUA.\n",
    }),
  ),
  SnapshotIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive.",
    }),
  ),
  AvailabilityZoneRelocation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.",
    }),
  ),
  SnapshotCopyGrantName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the snapshot copy grant to use when snapshots of an AWS KMS-encrypted cluster are copied to the destination region.",
    }),
  ),
  EnhancedVpcRouting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see Enhanced VPC Routing in the Amazon Redshift Cluster Management Guide.\n\nIf this option is true , enhanced VPC routing is enabled.\n\nDefault: false",
    }),
  ),
  ClusterParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the parameter group to be associated with this cluster.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  DeferMaintenanceEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
    }),
  ),
  RotateEncryptionKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "A boolean indicating if we want to rotate Encryption Keys.",
    }),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.",
    }),
  ),
  ClusterVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the Amazon Redshift engine software that you want to deploy on the cluster.The version selected runs on all the nodes in the cluster.",
    }),
  ),
  HsmConfigurationIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.",
    }),
  ),
  PreferredMaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The weekly time range (in UTC) during which automated cluster maintenance can occur.",
    }),
  ),
  DeferMaintenanceStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A timestamp indicating the start time for the deferred maintenance window.",
    }),
  ),
  ClusterType: Schema.String.annotate({
    description:
      "The type of the cluster. When cluster type is specified as single-node, the NumberOfNodes parameter is not required and if multi-node, the NumberOfNodes parameter is required",
  }),
  Classic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to false , the resize type is elastic.",
    }),
  ),
  MasterPasswordSecretKmsKeyId: Schema.optionalKey(ResourceInputAlternatives_2),
  DeferMaintenanceDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 60 days or less.",
    }).check(Schema.isInt()),
  ),
  DBName: Schema.String.annotate({
    description:
      "The name of the first database to be created when the cluster is created. To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database.",
  }),
  SnapshotCopyRetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days to retain automated snapshots in the destination region after they are copied from the source region.\n\n Default is 7.\n\n Constraints: Must be at least 1 and no more than 35.",
    }).check(Schema.isInt()),
  ),
});

/**
 * The AWSClusterRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSClusterRelationshipIssues = [
  {
    propertyPath: ["KmsKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["ElasticIp"],
    sourceType: "AWS::EC2::EIP",
    sourceProperties: [["PublicIp"], ["AllocationId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["MasterPasswordSecretKmsKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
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
   * The DeferMaintenanceIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeferMaintenanceIdentifier() {
    return this.readOutput(
      "DeferMaintenanceIdentifier",
      Schema.requiredKey(
        AWSClusterOutputsSchema.fields.DeferMaintenanceIdentifier,
      ),
    );
  }
  /**
   * The ClusterNamespaceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterNamespaceArn() {
    return this.readOutput(
      "ClusterNamespaceArn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterNamespaceArn),
    );
  }
  /**
   * The MasterPasswordSecretArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MasterPasswordSecretArn() {
    return this.readOutput(
      "MasterPasswordSecretArn",
      Schema.requiredKey(
        AWSClusterOutputsSchema.fields.MasterPasswordSecretArn,
      ),
    );
  }
  /**
   * The ClusterIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterIdentifier() {
    return this.readOutput(
      "ClusterIdentifier",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterIdentifier),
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
