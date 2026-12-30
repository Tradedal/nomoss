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
  new globalThis.RegExp("^[a-zA-Z]{1}(?:-?[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
);

const DBClusterRole = Schema.Struct({
  FeatureName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the feature associated with the AWS Identity and Access Management (IAM) role. For the list of supported feature names, see DBEngineVersion in the Amazon Neptune API Reference.",
    }),
  ),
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
        "The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.",
    }),
  ]),
}).annotate({
  description:
    "Describes an AWS Identity and Access Management (IAM) role that is associated with a DB cluster.",
  identifier: "DBClusterRole",
});

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description:
      "Provides the list of EC2 Availability Zones that instances in the DB cluster can be created in.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_1 = Schema.Array(Schema.String)
  .annotate({
    description:
      "Specifies a list of log types that are enabled for export to CloudWatch Logs.",
  })
  .check(Schema.isUnique());

const ServerlessScalingConfiguration = Schema.Struct({
  MinCapacity: Schema.Number.annotate({
    description:
      "The minimum number of Neptune capacity units (NCUs) for a DB instance in an Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value you can use is 1, whereas the largest is 128.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(128),
  ),
  MaxCapacity: Schema.Number.annotate({
    description:
      "The maximum number of Neptune capacity units (NCUs) for a DB instance in an Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on. The smallest value you can use is 2.5, whereas the largest is 128.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(2.5),
    Schema.isLessThanOrEqualTo(128),
  ),
}).annotate({
  description:
    "Contains the scaling configuration of an Neptune Serverless DB cluster.",
  identifier: "ServerlessScalingConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({ description: "The tags assigned to this cluster." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ResourceInputAlternatives = Schema.Literals(["IPV4", "DUAL"]).annotate({
  description: "The network type of the DB cluster.",
});

const DBClusterRole_1 = Schema.Struct({
  FeatureName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the feature associated with the AWS Identity and Access Management (IAM) role. For the list of supported feature names, see DBEngineVersion in the Amazon Neptune API Reference.",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.",
  }),
}).annotate({
  description:
    "Describes an AWS Identity and Access Management (IAM) role that is associated with a DB cluster.",
  identifier: "DBClusterRole_1",
});

export type AWSDBClusterProps = typeof AWSDBClusterPropsSchema.Type;

export const AWSDBClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "neptune",
  resource: "dbcluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AvailabilityZones"],
      ["DBClusterIdentifier"],
      ["DBSubnetGroupName"],
      ["GlobalClusterIdentifier"],
      ["KmsKeyId"],
      ["RestoreToTime"],
      ["RestoreType"],
      ["SnapshotIdentifier"],
      ["SourceDBClusterIdentifier"],
      ["StorageEncrypted"],
      ["UseLatestRestorableTime"],
    ],
  },
  primaryIdentifier: ["/properties/DBClusterIdentifier"],
});

export const AWSDBClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssociatedRoles: Schema.optionalKey(
      Schema.Array(DBClusterRole)
        .annotate({
          description:
            "Provides a list of the AWS Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other AWS services on your behalf.",
        })
        .check(Schema.isUnique()),
    ),
    AvailabilityZones: Schema.optionalKey(ResourceInputItems),
    BackupRetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Specifies the number of days for which automatic DB snapshots are retained.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
    CopyTagsToSnapshot: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A value that indicates whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default behaviour is not to copy them.",
      }),
    ),
    DBClusterIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The DB cluster identifier. Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster stored as a lowercase string.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(63),
        resourcePattern_1,
      ),
    ),
    DBClusterParameterGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description: "Provides the name of the DB cluster parameter group.",
      }),
    ),
    DBInstanceParameterGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the DB parameter group to apply to all instances of the DB cluster. Used only in case of a major EngineVersion upgrade request.",
      }),
    ),
    DBPort: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The port number on which the DB instances in the DB cluster accept connections.\n\nIf not specified, the default port used is `8182`.\n\nNote: `Port` property will soon be deprecated from this resource. Please update existing templates to rename it with new property `DBPort` having same functionalities.",
      }).check(Schema.isInt()),
    ),
    DBSubnetGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies information on the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.",
      }),
    ),
    DeletionProtection: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether or not the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
      }),
    ),
    EnableCloudwatchLogsExports: Schema.optionalKey(ResourceInputItems_1),
    EngineVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: "Indicates the database engine version.",
      }),
    ),
    GlobalClusterIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the Neptune global database to which this new DB cluster should be added.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
    ),
    IamAuthEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.",
      }),
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the AWS KMS key that is used to encrypt the database instances in the DB cluster, such as arn:aws:kms:us-east-1:012345678910:key/abcd1234-a123-456a-a12b-a123b4cd56ef. If you enable the StorageEncrypted property but don't specify this property, the default KMS key is used. If you specify this property, you must set the StorageEncrypted property to true.",
      }),
    ),
    PreferredBackupWindow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the BackupRetentionPeriod.",
      }),
    ),
    PreferredMaintenanceWindow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).",
      }),
    ),
    RestoreToTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
      }),
    ),
    RestoreType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
      }),
    ),
    ServerlessScalingConfiguration: Schema.optionalKey(
      ServerlessScalingConfiguration,
    ),
    SnapshotIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the identifier for a DB cluster snapshot. Must match the identifier of an existing snapshot.\n\nAfter you restore a DB cluster using a SnapshotIdentifier, you must specify the same SnapshotIdentifier for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed.\n\nHowever, if you don't specify the SnapshotIdentifier, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the snapshot specified by the SnapshotIdentifier, and the original DB cluster is deleted.",
      }),
    ),
    SourceDBClusterIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
      }),
    ),
    StorageEncrypted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the DB cluster is encrypted.\n\nIf you specify the KmsKeyId property, then you must enable encryption and set this property to true.\n\nIf you enable the StorageEncrypted property but don't specify KmsKeyId property, then the default KMS key is used. If you specify KmsKeyId property, then that KMS Key is used to encrypt the database instances in the DB cluster.\n\nIf you specify the SourceDBClusterIdentifier property and don't specify this property or disable it. The value is inherited from the source DB cluster, and if the DB cluster is encrypted, the KmsKeyId property from the source cluster is used.\n\nIf you specify the DBSnapshotIdentifier and don't specify this property or disable it. The value is inherited from the snapshot, and the specified KmsKeyId property from the snapshot is used.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    UseLatestRestorableTime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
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
            "Provides a list of VPC security groups that the DB cluster belongs to.",
        })
        .check(Schema.isUnique()),
    ),
    NetworkType: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSDBClusterResourceSchema,
);

export type AWSDBClusterOutputs = typeof AWSDBClusterOutputsSchema.Type;

export const AWSDBClusterOutputsSchema = Schema.Struct({
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The connection endpoint for the DB cluster. For example: `mystack-mydbcluster-1apw1j4phylrk.cg034hpkmmjt.us-east-2.rds.amazonaws.com`",
    }),
  ),
  ClusterResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resource id for the DB cluster. For example: `cluster-ABCD1234EFGH5678IJKL90MNOP`. The cluster ID uniquely identifies the cluster and is used in things like IAM authentication policies.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The port number on which the DB cluster accepts connections. For example: `8182`.",
    }),
  ),
  ReadEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reader endpoint for the DB cluster. For example: `mystack-mydbcluster-ro-1apw1j4phylrk.cg034hpkmmjt.us-east-2.rds.amazonaws.com`",
    }),
  ),
  DBClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The DB cluster identifier. Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster stored as a lowercase string.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
});

export type AWSDBClusterRequest = typeof AWSDBClusterRequestSchema.Type;

export const AWSDBClusterRequestSchema = Schema.Struct({
  AssociatedRoles: Schema.optionalKey(
    Schema.Array(DBClusterRole_1)
      .annotate({
        description:
          "Provides a list of the AWS Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other AWS services on your behalf.",
      })
      .check(Schema.isUnique()),
  ),
  AvailabilityZones: Schema.optionalKey(ResourceInputItems),
  BackupRetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of days for which automatic DB snapshots are retained.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  CopyTagsToSnapshot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A value that indicates whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default behaviour is not to copy them.",
    }),
  ),
  DBClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The DB cluster identifier. Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster stored as a lowercase string.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
  DBClusterParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides the name of the DB cluster parameter group.",
    }),
  ),
  DBInstanceParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the DB parameter group to apply to all instances of the DB cluster. Used only in case of a major EngineVersion upgrade request.",
    }),
  ),
  DBPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port number on which the DB instances in the DB cluster accept connections.\n\nIf not specified, the default port used is `8182`.\n\nNote: `Port` property will soon be deprecated from this resource. Please update existing templates to rename it with new property `DBPort` having same functionalities.",
    }).check(Schema.isInt()),
  ),
  DBSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies information on the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.",
    }),
  ),
  DeletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether or not the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
    }),
  ),
  EnableCloudwatchLogsExports: Schema.optionalKey(ResourceInputItems_1),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "Indicates the database engine version.",
    }),
  ),
  GlobalClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Neptune global database to which this new DB cluster should be added.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  IamAuthEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the AWS KMS key that is used to encrypt the database instances in the DB cluster, such as arn:aws:kms:us-east-1:012345678910:key/abcd1234-a123-456a-a12b-a123b4cd56ef. If you enable the StorageEncrypted property but don't specify this property, the default KMS key is used. If you specify this property, you must set the StorageEncrypted property to true.",
    }),
  ),
  PreferredBackupWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the BackupRetentionPeriod.",
    }),
  ),
  PreferredMaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).",
    }),
  ),
  RestoreToTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
    }),
  ),
  RestoreType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
    }),
  ),
  ServerlessScalingConfiguration: Schema.optionalKey(
    ServerlessScalingConfiguration,
  ),
  SnapshotIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the identifier for a DB cluster snapshot. Must match the identifier of an existing snapshot.\n\nAfter you restore a DB cluster using a SnapshotIdentifier, you must specify the same SnapshotIdentifier for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed.\n\nHowever, if you don't specify the SnapshotIdentifier, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the snapshot specified by the SnapshotIdentifier, and the original DB cluster is deleted.",
    }),
  ),
  SourceDBClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
    }),
  ),
  StorageEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the DB cluster is encrypted.\n\nIf you specify the KmsKeyId property, then you must enable encryption and set this property to true.\n\nIf you enable the StorageEncrypted property but don't specify KmsKeyId property, then the default KMS key is used. If you specify KmsKeyId property, then that KMS Key is used to encrypt the database instances in the DB cluster.\n\nIf you specify the SourceDBClusterIdentifier property and don't specify this property or disable it. The value is inherited from the source DB cluster, and if the DB cluster is encrypted, the KmsKeyId property from the source cluster is used.\n\nIf you specify the DBSnapshotIdentifier and don't specify this property or disable it. The value is inherited from the snapshot, and the specified KmsKeyId property from the snapshot is used.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  UseLatestRestorableTime: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Creates a new DB cluster from a DB snapshot or DB cluster snapshot.\n\nIf a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.\n\nIf a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.",
    }),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Provides a list of VPC security groups that the DB cluster belongs to.",
      })
      .check(Schema.isUnique()),
  ),
  NetworkType: Schema.optionalKey(ResourceInputAlternatives),
});

/**
 * The AWSDBClusterRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSDBClusterRelationshipIssues = [
  {
    propertyPath: ["KmsKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSDBClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("neptune"),
  resource: Schema.tag("dbcluster"),
});

/**
 * The AWSDBClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBClusterResource<
  Props = AWSDBClusterProps,
> extends ResourceDeclaration<
  typeof AWSDBClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The ClusterResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterResourceId() {
    return this.readOutput(
      "ClusterResourceId",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.ClusterResourceId),
    );
  }
  /**
   * The Port getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Port() {
    return this.readOutput(
      "Port",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.Port),
    );
  }
  /**
   * The ReadEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReadEndpoint() {
    return this.readOutput(
      "ReadEndpoint",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.ReadEndpoint),
    );
  }
  /**
   * The DBClusterIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBClusterIdentifier() {
    return this.readOutput(
      "DBClusterIdentifier",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.DBClusterIdentifier),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBClusterResource(fields);
}

/**
 * The AWSDBCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBCluster = Effect.fn("AWSDBCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDBClusterPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBClusterResourceTypeSchema,
    {
      propsSchema: AWSDBClusterPropsSchema,
      requestSchema: AWSDBClusterRequestSchema,
      outputsSchema: AWSDBClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBClusterResource = createAWSDBClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
