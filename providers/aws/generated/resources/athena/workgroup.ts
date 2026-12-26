// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9._-]{1,128}", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).annotate({ identifier: "Tags" });

const BytesScannedCutoffPerQuery = Schema.Number.annotate({
  description:
    "The upper data usage limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.",
  format: "int64",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(10000000).annotate({
    expected: "a value greater than or equal to 10000000",
    identifier: "BytesScannedCutoffPerQuery",
  }),
);

const EnforceWorkGroupConfiguration = Schema.Boolean.annotate({
  description:
    'If set to "true", the settings for the workgroup override client-side settings. If set to "false", client-side settings are used',
  identifier: "EnforceWorkGroupConfiguration",
});

const PublishCloudWatchMetricsEnabled = Schema.Boolean.annotate({
  description:
    "Indicates that the Amazon CloudWatch metrics are enabled for the workgroup.",
  identifier: "PublishCloudWatchMetricsEnabled",
});

const RequesterPaysEnabled = Schema.Boolean.annotate({
  description:
    "If set to true, allows members assigned to a workgroup to reference Amazon S3 Requester Pays buckets in queries. If set to false, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. ",
  identifier: "RequesterPaysEnabled",
});

const EncryptionOption = Schema.Literals([
  "SSE_S3",
  "SSE_KMS",
  "CSE_KMS",
]).annotate({
  description:
    "Indicates whether Amazon S3 server-side encryption with Amazon S3-managed keys (SSE-S3), server-side encryption with KMS-managed keys (SSE-KMS), or client-side encryption with KMS-managed keys (CSE-KMS) is used.",
  identifier: "EncryptionOption",
});

const KmsKey = Schema.String.annotate({
  description: "For SSE-KMS and CSE-KMS, this is the KMS key ARN or ID. ",
  identifier: "KmsKey",
});

const EncryptionConfiguration = Schema.Struct({
  EncryptionOption: EncryptionOption,
  KmsKey: Schema.optionalKey(KmsKey),
}).annotate({
  description:
    "If query results are encrypted in Amazon S3, indicates the encryption option used (for example, SSE-KMS or CSE-KMS) and key information.",
  identifier: "EncryptionConfiguration",
});

const OutputLocation = Schema.String.annotate({
  description:
    "The location in Amazon S3 where your query results are stored, such as s3://path/to/query/bucket/. To run the query, you must specify the query results location using one of the ways: either for individual queries using either this setting (client-side), or in the workgroup, using WorkGroupConfiguration",
  identifier: "OutputLocation",
});

const ExpectedBucketOwner = Schema.String.annotate({
  description:
    "The AWS account ID of the owner of S3 bucket where query results are stored",
  identifier: "ExpectedBucketOwner",
});

const S3AclOption = Schema.Literal("BUCKET_OWNER_FULL_CONTROL").annotate({
  description:
    "The Amazon S3 canned ACL that Athena should specify when storing query results. Currently the only supported canned ACL is BUCKET_OWNER_FULL_CONTROL",
  identifier: "S3AclOption",
});

const AclConfiguration = Schema.Struct({ S3AclOption: S3AclOption }).annotate({
  description:
    "Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results",
  identifier: "AclConfiguration",
});

const ResultConfiguration = Schema.Struct({
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  OutputLocation: Schema.optionalKey(OutputLocation),
  ExpectedBucketOwner: Schema.optionalKey(ExpectedBucketOwner),
  AclConfiguration: Schema.optionalKey(AclConfiguration),
}).annotate({
  description:
    'The location in Amazon S3 where query results are stored and the encryption option, if any, used for query results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the workgroup settings.\n',
  identifier: "ResultConfiguration",
});

const SelectedEngineVersion = Schema.String.annotate({
  description:
    "The engine version requested by the user. Possible values are determined by the output of ListEngineVersions, including Auto. The default is Auto.",
  identifier: "SelectedEngineVersion",
});

const EffectiveEngineVersion = Schema.String.annotate({
  description:
    "Read only. The engine version on which the query runs. If the user requests a valid engine version other than Auto, the effective engine version is the same as the engine version that the user requested. If the user requests Auto, the effective engine version is chosen by Athena. When a request to update the engine version is made by a CreateWorkGroup or UpdateWorkGroup operation, the EffectiveEngineVersion field is ignored.",
  identifier: "EffectiveEngineVersion",
});

const EngineVersion = Schema.Struct({
  SelectedEngineVersion: Schema.optionalKey(SelectedEngineVersion),
  EffectiveEngineVersion: Schema.optionalKey(EffectiveEngineVersion),
}).annotate({
  description: "The Athena engine version for running queries.",
  identifier: "EngineVersion",
});

const AdditionalConfiguration = Schema.String.annotate({
  description:
    "Additional Configuration that are passed to Athena Spark Calculations running in this workgroup",
  identifier: "AdditionalConfiguration",
});

const ExecutionRole = Schema.String.annotate({
  description:
    "The ARN of the execution role used to access user resources for Spark sessions and Identity Center enabled workgroups. This property applies only to Spark enabled workgroups and Identity Center enabled workgroups.",
  identifier: "ExecutionRole",
});

const CustomerContentEncryptionConfiguration = Schema.Struct({
  KmsKey: KmsKey,
}).annotate({
  description: "Indicates the KMS key for encrypting notebook content.",
  identifier: "CustomerContentEncryptionConfiguration",
});

const ManagedStorageEncryptionConfiguration = Schema.Struct({
  KmsKey: Schema.optionalKey(KmsKey),
}).annotate({
  description:
    "Indicates the encryption configuration for Athena Managed Storage. If not setting this field, Managed Storage will encrypt the query results with Athena's encryption key",
  identifier: "ManagedStorageEncryptionConfiguration",
});

const ManagedQueryResultsConfiguration = Schema.Struct({
  EncryptionConfiguration: Schema.optionalKey(
    ManagedStorageEncryptionConfiguration,
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "The configuration for the managed query results and encryption option. ResultConfiguration and ManagedQueryResultsConfiguration cannot be set at the same time",
  identifier: "ManagedQueryResultsConfiguration",
});

const Classification = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the configuration classification.",
    }),
  ),
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "A set of properties specified within a configuration classification.",
    }),
  ),
}).annotate({
  description: "A classification refers to a set of specific configurations.",
  identifier: "Classification",
});

const EngineConfiguration = Schema.Struct({
  CoordinatorDpuSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of DPUs to use for the coordinator. A coordinator is a special executor that orchestrates processing work and manages other executors in a notebook session. The default is 1.",
    }).check(Schema.isInt()),
  ),
  MaxConcurrentDpus: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of DPUs that can run concurrently.",
    }).check(Schema.isInt()),
  ),
  DefaultExecutorDpuSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default number of DPUs to use for executors. An executor is the smallest unit of compute that a notebook session can request from Athena. The default is 1.",
    }).check(Schema.isInt()),
  ),
  AdditionalConfigs: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "Contains additional notebook engine MAP<string, string> parameter mappings in the form of key-value pairs. To specify an Athena notebook that the Jupyter server will download and serve, specify a value for the StartSessionRequest$NotebookVersion field, and then add a key named NotebookId to AdditionalConfigs that has the value of the Athena notebook ID.",
    }),
  ),
  SparkProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "Specifies custom jar files and Spark properties for use cases like cluster encryption, table formats, and general Spark tuning.",
    }),
  ),
  Classifications: Schema.optionalKey(
    Schema.Array(Classification).annotate({
      description:
        "The configuration classifications that can be specified for the engine.",
    }),
  ),
}).annotate({
  description: "The engine configuration for running queries.",
  identifier: "EngineConfiguration",
});

const CloudWatchLoggingConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Enables CloudWatch logging." }),
  ),
  LogGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the log group in Amazon CloudWatch Logs where you want to publish your logs.",
    }),
  ),
  LogStreamNamePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "Prefix for the CloudWatch log stream name.",
    }),
  ),
  LogTypes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Array(Schema.String),
    ).annotate({
      description: "The types of logs that you want to publish to CloudWatch.",
    }),
  ),
}).annotate({
  description:
    "Configuration settings for delivering logs to Amazon CloudWatch log groups.",
  identifier: "CloudWatchLoggingConfiguration",
});

const ManagedLoggingConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables managed log persistence.",
    }),
  ),
  KmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The KMS key ARN to encrypt the logs stored in managed log persistence.",
    }),
  ),
}).annotate({
  description: "Configuration settings for managed log persistence.",
  identifier: "ManagedLoggingConfiguration",
});

const S3LoggingConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Enables S3 log delivery." }),
  ),
  LogLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon S3 destination URI for log publishing.",
    }),
  ),
  KmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The KMS key ARN to encrypt the logs published to the given Amazon S3 destination.",
    }),
  ),
}).annotate({
  description:
    "Configuration settings for delivering logs to Amazon S3 buckets.",
  identifier: "S3LoggingConfiguration",
});

const MonitoringConfiguration = Schema.Struct({
  CloudWatchLoggingConfiguration: Schema.optionalKey(
    CloudWatchLoggingConfiguration,
  ),
  ManagedLoggingConfiguration: Schema.optionalKey(ManagedLoggingConfiguration),
  S3LoggingConfiguration: Schema.optionalKey(S3LoggingConfiguration),
}).annotate({
  description:
    "Contains the configuration settings for managed log persistence, delivering logs to Amazon S3 buckets, Amazon CloudWatch log groups etc.",
  identifier: "MonitoringConfiguration",
});

const WorkGroupConfiguration = Schema.Struct({
  BytesScannedCutoffPerQuery: Schema.optionalKey(BytesScannedCutoffPerQuery),
  EnforceWorkGroupConfiguration: Schema.optionalKey(
    EnforceWorkGroupConfiguration,
  ),
  PublishCloudWatchMetricsEnabled: Schema.optionalKey(
    PublishCloudWatchMetricsEnabled,
  ),
  RequesterPaysEnabled: Schema.optionalKey(RequesterPaysEnabled),
  ResultConfiguration: Schema.optionalKey(ResultConfiguration),
  EngineVersion: Schema.optionalKey(EngineVersion),
  AdditionalConfiguration: Schema.optionalKey(AdditionalConfiguration),
  ExecutionRole: Schema.optionalKey(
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
      ExecutionRole,
    ]),
  ),
  CustomerContentEncryptionConfiguration: Schema.optionalKey(
    CustomerContentEncryptionConfiguration,
  ),
  ManagedQueryResultsConfiguration: Schema.optionalKey(
    ManagedQueryResultsConfiguration,
  ),
  EngineConfiguration: Schema.optionalKey(EngineConfiguration),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
}).annotate({ identifier: "WorkGroupConfiguration" });

const RemoveEncryptionConfiguration = Schema.Boolean.annotate({
  identifier: "RemoveEncryptionConfiguration",
});

const RemoveOutputLocation = Schema.Boolean.annotate({
  identifier: "RemoveOutputLocation",
});

const RemoveExpectedBucketOwner = Schema.Boolean.annotate({
  identifier: "RemoveExpectedBucketOwner",
});

const RemoveAclConfiguration = Schema.Boolean.annotate({
  identifier: "RemoveAclConfiguration",
});

const ResultConfigurationUpdates = Schema.Struct({
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  OutputLocation: Schema.optionalKey(OutputLocation),
  ExpectedBucketOwner: Schema.optionalKey(ExpectedBucketOwner),
  AclConfiguration: Schema.optionalKey(AclConfiguration),
  RemoveEncryptionConfiguration: Schema.optionalKey(
    RemoveEncryptionConfiguration,
  ),
  RemoveOutputLocation: Schema.optionalKey(RemoveOutputLocation),
  RemoveExpectedBucketOwner: Schema.optionalKey(RemoveExpectedBucketOwner),
  RemoveAclConfiguration: Schema.optionalKey(RemoveAclConfiguration),
}).annotate({
  description:
    "The result configuration information about the queries in this workgroup that will be updated. Includes the updated results location and an updated option for encrypting query results. ",
  identifier: "ResultConfigurationUpdates",
});

const RemoveBytesScannedCutoffPerQuery = Schema.Boolean.annotate({
  description:
    "Indicates that the data usage control limit per query is removed.",
  identifier: "RemoveBytesScannedCutoffPerQuery",
});

const RemoveCustomerContentEncryptionConfiguration = Schema.Boolean.annotate({
  identifier: "RemoveCustomerContentEncryptionConfiguration",
});

const Classification_1 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the configuration classification.",
    }),
  ),
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "A set of properties specified within a configuration classification.",
    }),
  ),
}).annotate({
  description: "A classification refers to a set of specific configurations.",
  identifier: "Classification_1",
});

const EngineConfiguration_1 = Schema.Struct({
  CoordinatorDpuSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of DPUs to use for the coordinator. A coordinator is a special executor that orchestrates processing work and manages other executors in a notebook session. The default is 1.",
    }).check(Schema.isInt()),
  ),
  MaxConcurrentDpus: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of DPUs that can run concurrently.",
    }).check(Schema.isInt()),
  ),
  DefaultExecutorDpuSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default number of DPUs to use for executors. An executor is the smallest unit of compute that a notebook session can request from Athena. The default is 1.",
    }).check(Schema.isInt()),
  ),
  AdditionalConfigs: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "Contains additional notebook engine MAP<string, string> parameter mappings in the form of key-value pairs. To specify an Athena notebook that the Jupyter server will download and serve, specify a value for the StartSessionRequest$NotebookVersion field, and then add a key named NotebookId to AdditionalConfigs that has the value of the Athena notebook ID.",
    }),
  ),
  SparkProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "Specifies custom jar files and Spark properties for use cases like cluster encryption, table formats, and general Spark tuning.",
    }),
  ),
  Classifications: Schema.optionalKey(
    Schema.Array(Classification_1).annotate({
      description:
        "The configuration classifications that can be specified for the engine.",
    }),
  ),
}).annotate({
  description: "The engine configuration for running queries.",
  identifier: "EngineConfiguration_1",
});

const WorkGroupConfigurationUpdates = Schema.Struct({
  BytesScannedCutoffPerQuery: Schema.optionalKey(BytesScannedCutoffPerQuery),
  EnforceWorkGroupConfiguration: Schema.optionalKey(
    EnforceWorkGroupConfiguration,
  ),
  PublishCloudWatchMetricsEnabled: Schema.optionalKey(
    PublishCloudWatchMetricsEnabled,
  ),
  RequesterPaysEnabled: Schema.optionalKey(RequesterPaysEnabled),
  ResultConfigurationUpdates: Schema.optionalKey(ResultConfigurationUpdates),
  RemoveBytesScannedCutoffPerQuery: Schema.optionalKey(
    RemoveBytesScannedCutoffPerQuery,
  ),
  EngineVersion: Schema.optionalKey(EngineVersion),
  AdditionalConfiguration: Schema.optionalKey(AdditionalConfiguration),
  ExecutionRole: Schema.optionalKey(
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
      ExecutionRole,
    ]),
  ),
  CustomerContentEncryptionConfiguration: Schema.optionalKey(
    CustomerContentEncryptionConfiguration,
  ),
  RemoveCustomerContentEncryptionConfiguration: Schema.optionalKey(
    RemoveCustomerContentEncryptionConfiguration,
  ),
  ManagedQueryResultsConfiguration: Schema.optionalKey(
    ManagedQueryResultsConfiguration,
  ),
  EngineConfiguration: Schema.optionalKey(EngineConfiguration_1),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
}).annotate({
  description:
    "The configuration information that will be updated for this workgroup, which includes the location in Amazon S3 where query results are stored, the encryption option, if any, used for query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, whether the workgroup settings override the client-side settings, and the data usage limit for the amount of bytes scanned per query, if it is specified. ",
  identifier: "WorkGroupConfigurationUpdates",
});

const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description: "The state of the workgroup: ENABLED or DISABLED.",
});

const Classification_2 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the configuration classification.",
    }),
  ),
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "A set of properties specified within a configuration classification.",
    }),
  ),
}).annotate({
  description: "A classification refers to a set of specific configurations.",
  identifier: "Classification_2",
});

const EngineConfiguration_2 = Schema.Struct({
  CoordinatorDpuSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of DPUs to use for the coordinator. A coordinator is a special executor that orchestrates processing work and manages other executors in a notebook session. The default is 1.",
    }).check(Schema.isInt()),
  ),
  MaxConcurrentDpus: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of DPUs that can run concurrently.",
    }).check(Schema.isInt()),
  ),
  DefaultExecutorDpuSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default number of DPUs to use for executors. An executor is the smallest unit of compute that a notebook session can request from Athena. The default is 1.",
    }).check(Schema.isInt()),
  ),
  AdditionalConfigs: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "Contains additional notebook engine MAP<string, string> parameter mappings in the form of key-value pairs. To specify an Athena notebook that the Jupyter server will download and serve, specify a value for the StartSessionRequest$NotebookVersion field, and then add a key named NotebookId to AdditionalConfigs that has the value of the Athena notebook ID.",
    }),
  ),
  SparkProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "Specifies custom jar files and Spark properties for use cases like cluster encryption, table formats, and general Spark tuning.",
    }),
  ),
  Classifications: Schema.optionalKey(
    Schema.Array(Classification_2).annotate({
      description:
        "The configuration classifications that can be specified for the engine.",
    }),
  ),
}).annotate({
  description: "The engine configuration for running queries.",
  identifier: "EngineConfiguration_2",
});

const WorkGroupConfiguration_1 = Schema.Struct({
  BytesScannedCutoffPerQuery: Schema.optionalKey(BytesScannedCutoffPerQuery),
  EnforceWorkGroupConfiguration: Schema.optionalKey(
    EnforceWorkGroupConfiguration,
  ),
  PublishCloudWatchMetricsEnabled: Schema.optionalKey(
    PublishCloudWatchMetricsEnabled,
  ),
  RequesterPaysEnabled: Schema.optionalKey(RequesterPaysEnabled),
  ResultConfiguration: Schema.optionalKey(ResultConfiguration),
  EngineVersion: Schema.optionalKey(EngineVersion),
  AdditionalConfiguration: Schema.optionalKey(AdditionalConfiguration),
  ExecutionRole: Schema.optionalKey(ExecutionRole),
  CustomerContentEncryptionConfiguration: Schema.optionalKey(
    CustomerContentEncryptionConfiguration,
  ),
  ManagedQueryResultsConfiguration: Schema.optionalKey(
    ManagedQueryResultsConfiguration,
  ),
  EngineConfiguration: Schema.optionalKey(EngineConfiguration_2),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
}).annotate({ identifier: "WorkGroupConfiguration_1" });

const WorkGroupConfigurationUpdates_1 = Schema.Struct({
  BytesScannedCutoffPerQuery: Schema.optionalKey(BytesScannedCutoffPerQuery),
  EnforceWorkGroupConfiguration: Schema.optionalKey(
    EnforceWorkGroupConfiguration,
  ),
  PublishCloudWatchMetricsEnabled: Schema.optionalKey(
    PublishCloudWatchMetricsEnabled,
  ),
  RequesterPaysEnabled: Schema.optionalKey(RequesterPaysEnabled),
  ResultConfigurationUpdates: Schema.optionalKey(ResultConfigurationUpdates),
  RemoveBytesScannedCutoffPerQuery: Schema.optionalKey(
    RemoveBytesScannedCutoffPerQuery,
  ),
  EngineVersion: Schema.optionalKey(EngineVersion),
  AdditionalConfiguration: Schema.optionalKey(AdditionalConfiguration),
  ExecutionRole: Schema.optionalKey(ExecutionRole),
  CustomerContentEncryptionConfiguration: Schema.optionalKey(
    CustomerContentEncryptionConfiguration,
  ),
  RemoveCustomerContentEncryptionConfiguration: Schema.optionalKey(
    RemoveCustomerContentEncryptionConfiguration,
  ),
  ManagedQueryResultsConfiguration: Schema.optionalKey(
    ManagedQueryResultsConfiguration,
  ),
  EngineConfiguration: Schema.optionalKey(EngineConfiguration_2),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
}).annotate({
  description:
    "The configuration information that will be updated for this workgroup, which includes the location in Amazon S3 where query results are stored, the encryption option, if any, used for query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, whether the workgroup settings override the client-side settings, and the data usage limit for the amount of bytes scanned per query, if it is specified. ",
  identifier: "WorkGroupConfigurationUpdates_1",
});

export type AWSWorkGroupProps = typeof AWSWorkGroupPropsSchema.Type;

export const AWSWorkGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "athena",
  resource: "workgroup",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  stableOutputsOnUpdate: ["Name"],
  primaryIdentifier: ["/properties/Name"],
});

export const AWSWorkGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "The workGroup name." }).check(
      resourcePattern_2,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The workgroup description.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    Tags: Schema.optionalKey(Tags),
    WorkGroupConfiguration: Schema.optionalKey(WorkGroupConfiguration),
    WorkGroupConfigurationUpdates: Schema.optionalKey(
      WorkGroupConfigurationUpdates,
    ),
    State: Schema.optionalKey(ResourceInputAlternatives),
    RecursiveDeleteOption: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "The option to delete the workgroup and its contents even if the workgroup contains any named queries.",
      }),
    ),
  }),
  AWSWorkGroupResourceSchema,
);

export type AWSWorkGroupOutputs = typeof AWSWorkGroupOutputsSchema.Type;

export const AWSWorkGroupOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time the workgroup was created.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The workGroup name." }).check(
    resourcePattern_2,
  ),
});

export type AWSWorkGroupRequest = typeof AWSWorkGroupRequestSchema.Type;

export const AWSWorkGroupRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The workGroup name." }).check(
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The workgroup description." }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  Tags: Schema.optionalKey(Tags),
  WorkGroupConfiguration: Schema.optionalKey(WorkGroupConfiguration_1),
  WorkGroupConfigurationUpdates: Schema.optionalKey(
    WorkGroupConfigurationUpdates_1,
  ),
  State: Schema.optionalKey(ResourceInputAlternatives),
  RecursiveDeleteOption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The option to delete the workgroup and its contents even if the workgroup contains any named queries.",
    }),
  ),
});

/**
 * The AWSWorkGroupRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSWorkGroupRelationshipIssues = [
  {
    propertyPath: [
      "WorkGroupConfiguration",
      "ResultConfiguration",
      "EncryptionConfiguration",
      "KmsKey",
    ],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "WorkGroupConfiguration",
      "CustomerContentEncryptionConfiguration",
      "KmsKey",
    ],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "WorkGroupConfigurationUpdates",
      "ResultConfigurationUpdates",
      "EncryptionConfiguration",
      "KmsKey",
    ],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "WorkGroupConfigurationUpdates",
      "CustomerContentEncryptionConfiguration",
      "KmsKey",
    ],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSWorkGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("athena"),
  resource: Schema.tag("workgroup"),
});

/**
 * The AWSWorkGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkGroupResource<
  Props = AWSWorkGroupProps,
> extends ResourceDeclaration<
  typeof AWSWorkGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSWorkGroupOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSWorkGroupOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkGroupResource(fields);
}

/**
 * The AWSWorkGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkGroup = Effect.fn("AWSWorkGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSWorkGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkGroupResourceTypeSchema,
    {
      propsSchema: AWSWorkGroupPropsSchema,
      requestSchema: AWSWorkGroupRequestSchema,
      outputsSchema: AWSWorkGroupOutputsSchema,
      props,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkGroupResource = createAWSWorkGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
