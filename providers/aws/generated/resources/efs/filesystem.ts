// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
    "u",
  ),
);

const ElasticFileSystemTag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The tag key (String). The key can't start with ``aws:``.",
  }),
  Value: Schema.String.annotate({ description: "The value of the tag key." }),
}).annotate({
  description:
    "A tag is a key-value pair attached to a file system. Allowed characters in the ``Key`` and ``Value`` properties are letters, white space, and numbers that can be represented in UTF-8, and the following characters:``+ - = . _ : /``",
  identifier: "ElasticFileSystemTag",
});

const ResourceInputItems = Schema.Array(ElasticFileSystemTag)
  .annotate({
    description:
      'Use to create one or more tags associated with the file system. Each tag is a user-defined key-value pair. Name your file system on creation by including a ``"Key":"Name","Value":"{value}"`` key-value pair. Each key must be unique. For more information, see [Tagging resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *General Reference Guide*.',
  })
  .check(Schema.isUnique());

const LifecyclePolicy = Schema.Struct({
  TransitionToIA: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of days after files were last accessed in primary storage (the Standard storage class) at which to move them to Infrequent Access (IA) storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
    }),
  ),
  TransitionToPrimaryStorageClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether to move files back to primary (Standard) storage after they are accessed in IA or Archive storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
    }),
  ),
  TransitionToArchive: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of days after files were last accessed in primary storage (the Standard storage class) at which to move them to Archive storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
    }),
  ),
}).annotate({
  description:
    "Describes a policy used by Lifecycle management that specifies when to transition files into and out of the EFS storage classes. For more information, see [Managing file system storage](https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html).\n   +  Each ``LifecyclePolicy`` object can have only a single transition. This means that in a request body, ``LifecyclePolicies`` must be structured as an array of ``LifecyclePolicy`` objects, one object for each transition, ``TransitionToIA``, ``TransitionToArchive``, ``TransitionToPrimaryStorageClass``.\n  +  See the AWS::EFS::FileSystem examples for the correct ``LifecyclePolicy`` structure. Do not use the syntax shown on this page.",
  identifier: "LifecyclePolicy",
});

const ResourceInputItems_1 = Schema.Array(LifecyclePolicy)
  .annotate({
    description:
      "An array of ``LifecyclePolicy`` objects that define the file system's ``LifecycleConfiguration`` object. A ``LifecycleConfiguration`` object informs Lifecycle management of the following:\n  +  When to move files in the file system from primary storage to IA storage.\n  +  When to move files in the file system from primary storage or IA storage to Archive storage.\n  +  When to move files that are in IA or Archive storage to primary storage.\n\n  EFS requires that each ``LifecyclePolicy`` object have only a single transition. This means that in a request body, ``LifecyclePolicies`` needs to be structured as an array of ``LifecyclePolicy`` objects, one object for each transition, ``TransitionToIA``, ``TransitionToArchive````TransitionToPrimaryStorageClass``. See the example requests in the following section for more information.",
  })
  .check(Schema.isUnique());

const FileSystemProtection = Schema.Struct({
  ReplicationOverwriteProtection: Schema.optionalKey(
    Schema.Literals(["DISABLED", "ENABLED"]).annotate({
      description:
        "The status of the file system's replication overwrite protection.\n  +  ``ENABLED`` – The file system cannot be used as the destination file system in a replication configuration. The file system is writeable. Replication overwrite protection is ``ENABLED`` by default.\n  +  ``DISABLED`` – The file system can be used as the destination file system in a replication configuration. The file system is read-only and can only be modified by EFS replication.\n  +  ``REPLICATING`` – The file system is being used as the destination file system in a replication configuration. The file system is read-only and is modified only by EFS replication.\n\n If the replication configuration is deleted, the file system's replication overwrite protection is re-enabled, the file system becomes writeable.",
    }),
  ),
}).annotate({
  description: "Describes the protection on the file system.",
  identifier: "FileSystemProtection",
});

const BackupPolicy = Schema.Struct({
  Status: Schema.Literals(["DISABLED", "ENABLED"]).annotate({
    description:
      "Set the backup policy status for the file system.\n  +  *ENABLED* - Turns automatic backups on for the file system.\n  +  *DISABLED* - Turns automatic backups off for the file system.",
  }),
}).annotate({
  description:
    "The backup policy turns automatic backups for the file system on or off.",
  identifier: "BackupPolicy",
});

const ReplicationDestination = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Describes the status of the replication configuration. For more information about replication status, see [Viewing replication details](https://docs.aws.amazon.com//efs/latest/ug/awsbackup.html#restoring-backup-efsmonitoring-replication-status.html) in the *Amazon EFS User Guide*.",
    }),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Message that provides details about the ``PAUSED`` or ``ERRROR`` state of the replication destination configuration. For more information about replication status messages, see [Viewing replication details](https://docs.aws.amazon.com//efs/latest/ug/awsbackup.html#restoring-backup-efsmonitoring-replication-status.html) in the *Amazon EFS User Guide*.",
    }),
  ),
  FileSystemId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the destination Amazon EFS file system.",
    }).check(resourcePattern_1),
  ),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS-Region in which the destination file system is located.\n  For One Zone file systems, the replication configuration must specify the AWS-Region in which the destination file system is located.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the current source file system in the replication configuration.",
    }),
  ),
  AvailabilityZoneName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For One Zone file systems, the replication configuration must specify the Availability Zone in which the destination file system is located.\n Use the format ``us-east-1a`` to specify the Availability Zone. For more information about One Zone file systems, see [EFS file system types](https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html) in the *Amazon EFS User Guide*.\n  One Zone file system type is not available in all Availability Zones in AWS-Regions where Amazon EFS is available.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an kms-key-long used to protect the encrypted file system.",
    }),
  ),
}).annotate({
  description:
    "Describes the destination file system in the replication configuration.",
  identifier: "ReplicationDestination",
});

const ReplicationConfiguration = Schema.Struct({
  Destinations: Schema.optionalKey(
    Schema.Array(ReplicationDestination)
      .annotate({
        description:
          "An array of destination objects. Only one destination object is supported.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1), Schema.isUnique()),
  ),
}).annotate({
  description:
    "Describes the replication configuration for a specific file system.",
  identifier: "ReplicationConfiguration",
});

const Arn = Schema.String.annotate({ identifier: "Arn" });

export type AWSFileSystemProps = typeof AWSFileSystemPropsSchema.Type;

export const AWSFileSystemResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "efs",
  resource: "filesystem",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AvailabilityZoneName"],
      ["Encrypted"],
      ["KmsKeyId"],
      ["PerformanceMode"],
    ],
  },
  primaryIdentifier: ["/properties/FileSystemId"],
});

export const AWSFileSystemPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Encrypted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying a KmsKeyId for an existing kms-key-long. If you don't specify a kms-key, then the default kms-key for EFS, ``/aws/elasticfilesystem``, is used to protect the encrypted file system.",
      }),
    ),
    FileSystemTags: Schema.optionalKey(ResourceInputItems),
    KmsKeyId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kms"),
              resource: Schema.Literal("key"),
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
            "The ID of the kms-key-long to be used to protect the encrypted file system. This parameter is only required if you want to use a nondefault kms-key. If this parameter is not specified, the default kms-key for EFS is used. This ID can be in one of the following formats:\n  +  Key ID - A unique identifier of the key, for example ``1234abcd-12ab-34cd-56ef-1234567890ab``.\n  +  ARN - An Amazon Resource Name (ARN) for the key, for example ``arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab``.\n  +  Key alias - A previously created display name for a key, for example ``alias/projectKey1``.\n  +  Key alias ARN - An ARN for a key alias, for example ``arn:aws:kms:us-west-2:444455556666:alias/projectKey1``.\n\n If ``KmsKeyId`` is specified, the ``Encrypted`` parameter must be set to true.",
        }),
      ]),
    ),
    LifecyclePolicies: Schema.optionalKey(ResourceInputItems_1),
    FileSystemProtection: Schema.optionalKey(FileSystemProtection),
    PerformanceMode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The performance mode of the file system. We recommend ``generalPurpose`` performance mode for all file systems. File systems using the ``maxIO`` performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created. The ``maxIO`` mode is not supported on One Zone file systems.\n  Due to the higher per-operation latencies with Max I/O, we recommend using General Purpose performance mode for all file systems.\n  Default is ``generalPurpose``.",
      }),
    ),
    ProvisionedThroughputInMibps: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The throughput, measured in mebibytes per second (MiBps), that you want to provision for a file system that you're creating. Required if ``ThroughputMode`` is set to ``provisioned``. Valid values are 1-3414 MiBps, with the upper limit depending on Region. To increase this limit, contact SUP. For more information, see [Amazon EFS quotas that you can increase](https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits) in the *Amazon EFS User Guide*.",
      }).check(Schema.isFinite()),
    ),
    ThroughputMode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the throughput mode for the file system. The mode can be ``bursting``, ``provisioned``, or ``elastic``. If you set ``ThroughputMode`` to ``provisioned``, you must also set a value for ``ProvisionedThroughputInMibps``. After you create the file system, you can decrease your file system's Provisioned throughput or change between the throughput modes, with certain time restrictions. For more information, see [Specifying throughput with provisioned mode](https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput) in the *Amazon EFS User Guide*.\n Default is ``bursting``.",
      }),
    ),
    FileSystemPolicy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The ``FileSystemPolicy`` for the EFS file system. A file system policy is an IAM resource policy used to control NFS access to an EFS file system. For more information, see [Using to control NFS access to Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html) in the *Amazon EFS User Guide*.",
      }),
    ),
    BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "(Optional) A boolean that specifies whether or not to bypass the ``FileSystemPolicy`` lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future ``PutFileSystemPolicy`` requests on this file system. Set ``BypassPolicyLockoutSafetyCheck`` to ``True`` only when you intend to prevent the IAM principal that is making the request from making subsequent ``PutFileSystemPolicy`` requests on this file system. The default value is ``False``.",
      }),
    ),
    BackupPolicy: Schema.optionalKey(BackupPolicy),
    AvailabilityZoneName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For One Zone file systems, specify the AWS Availability Zone in which to create the file system. Use the format ``us-east-1a`` to specify the Availability Zone. For more information about One Zone file systems, see [EFS file system types](https://docs.aws.amazon.com/efs/latest/ug/availability-durability.html#file-system-type) in the *Amazon EFS User Guide*.\n  One Zone file systems are not available in all Availability Zones in AWS-Regions where Amazon EFS is available.",
      }),
    ),
    ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
  }),
  AWSFileSystemResourceSchema,
);

export type AWSFileSystemOutputs = typeof AWSFileSystemOutputsSchema.Type;

export const AWSFileSystemOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  FileSystemId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSFileSystemRequest = typeof AWSFileSystemRequestSchema.Type;

export const AWSFileSystemRequestSchema = Schema.Struct({
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying a KmsKeyId for an existing kms-key-long. If you don't specify a kms-key, then the default kms-key for EFS, ``/aws/elasticfilesystem``, is used to protect the encrypted file system.",
    }),
  ),
  FileSystemTags: Schema.optionalKey(ResourceInputItems),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the kms-key-long to be used to protect the encrypted file system. This parameter is only required if you want to use a nondefault kms-key. If this parameter is not specified, the default kms-key for EFS is used. This ID can be in one of the following formats:\n  +  Key ID - A unique identifier of the key, for example ``1234abcd-12ab-34cd-56ef-1234567890ab``.\n  +  ARN - An Amazon Resource Name (ARN) for the key, for example ``arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab``.\n  +  Key alias - A previously created display name for a key, for example ``alias/projectKey1``.\n  +  Key alias ARN - An ARN for a key alias, for example ``arn:aws:kms:us-west-2:444455556666:alias/projectKey1``.\n\n If ``KmsKeyId`` is specified, the ``Encrypted`` parameter must be set to true.",
    }),
  ),
  LifecyclePolicies: Schema.optionalKey(ResourceInputItems_1),
  FileSystemProtection: Schema.optionalKey(FileSystemProtection),
  PerformanceMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The performance mode of the file system. We recommend ``generalPurpose`` performance mode for all file systems. File systems using the ``maxIO`` performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created. The ``maxIO`` mode is not supported on One Zone file systems.\n  Due to the higher per-operation latencies with Max I/O, we recommend using General Purpose performance mode for all file systems.\n  Default is ``generalPurpose``.",
    }),
  ),
  ProvisionedThroughputInMibps: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The throughput, measured in mebibytes per second (MiBps), that you want to provision for a file system that you're creating. Required if ``ThroughputMode`` is set to ``provisioned``. Valid values are 1-3414 MiBps, with the upper limit depending on Region. To increase this limit, contact SUP. For more information, see [Amazon EFS quotas that you can increase](https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits) in the *Amazon EFS User Guide*.",
    }).check(Schema.isFinite()),
  ),
  ThroughputMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the throughput mode for the file system. The mode can be ``bursting``, ``provisioned``, or ``elastic``. If you set ``ThroughputMode`` to ``provisioned``, you must also set a value for ``ProvisionedThroughputInMibps``. After you create the file system, you can decrease your file system's Provisioned throughput or change between the throughput modes, with certain time restrictions. For more information, see [Specifying throughput with provisioned mode](https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput) in the *Amazon EFS User Guide*.\n Default is ``bursting``.",
    }),
  ),
  FileSystemPolicy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The ``FileSystemPolicy`` for the EFS file system. A file system policy is an IAM resource policy used to control NFS access to an EFS file system. For more information, see [Using to control NFS access to Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html) in the *Amazon EFS User Guide*.",
    }),
  ),
  BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "(Optional) A boolean that specifies whether or not to bypass the ``FileSystemPolicy`` lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future ``PutFileSystemPolicy`` requests on this file system. Set ``BypassPolicyLockoutSafetyCheck`` to ``True`` only when you intend to prevent the IAM principal that is making the request from making subsequent ``PutFileSystemPolicy`` requests on this file system. The default value is ``False``.",
    }),
  ),
  BackupPolicy: Schema.optionalKey(BackupPolicy),
  AvailabilityZoneName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For One Zone file systems, specify the AWS Availability Zone in which to create the file system. Use the format ``us-east-1a`` to specify the Availability Zone. For more information about One Zone file systems, see [EFS file system types](https://docs.aws.amazon.com/efs/latest/ug/availability-durability.html#file-system-type) in the *Amazon EFS User Guide*.\n  One Zone file systems are not available in all Availability Zones in AWS-Regions where Amazon EFS is available.",
    }),
  ),
  ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
});

/**
 * The AWSFileSystemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFileSystemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("efs"),
  resource: Schema.tag("filesystem"),
});

/**
 * The AWSFileSystemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFileSystemResource<
  Props = AWSFileSystemProps,
> extends ResourceDeclaration<
  typeof AWSFileSystemResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.Arn),
    );
  }
  /**
   * The FileSystemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FileSystemId() {
    return this.readOutput(
      "FileSystemId",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.FileSystemId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFileSystemOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFileSystemOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFileSystemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFileSystemDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFileSystemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFileSystemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFileSystemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFileSystemResource(fields);
}

/**
 * The AWSFileSystem function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFileSystem = Effect.fn("AWSFileSystem")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFileSystemProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFileSystemPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFileSystemResourceTypeSchema,
    {
      propsSchema: AWSFileSystemPropsSchema,
      requestSchema: AWSFileSystemRequestSchema,
      outputsSchema: AWSFileSystemOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFileSystemResource = createAWSFileSystemDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
