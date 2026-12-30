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
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]*(\\s)?(vCPU|vcpu|VCPU)?$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]*(\\s)?(GB|gb|gB|Gb)?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]*(\\s)?(GB|gb|gB|Gb)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(SHUFFLE_OPTIMIZED|[Ss]huffle_[Oo]ptimized|STANDARD|[Ss]tandard)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]+[-_]*[a-zA-Z]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 /_.:=+@-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 /_.:=+@-]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-z0-9]+[a-z0-9-.]*)\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(?::([a-zA-Z0-9_][a-zA-Z0-9-._]{0,299})|@(sha256:[0-9a-f]{64}))$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):kms:[a-zA-Z0-9\\-]*:(\\d{12})?:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[^:*]*$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/aps-workspaces.([a-z]{2}-[a-z-]{1,20}-[1-9]).amazonaws(.[0-9A-Za-z]{2,4})+\\/workspaces\\/[-_.0-9A-Za-z]{1,100}\\/api\\/v1\\/remote_write$",
    "u",
  ),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]+[-a-zA-Z0-9_.]*$", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^[-0-9a-zA-Z]+", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9._\\/#-]+$", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9._/-]+$", "u"),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):emr-serverless:.+:(\\d{12}):\\/applications\\/[0-9a-zA-Z]+$",
    "u",
  ),
);

const Architecture = Schema.Literals(["ARM64", "X86_64"]).annotate({
  description: "The cpu architecture of an application.",
  identifier: "Architecture",
});

const CpuSize = Schema.String.annotate({
  description:
    "Per worker CPU resource. vCPU is the only supported unit and specifying vCPU is optional.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(15),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[1-9][0-9]*(\\s)?(vCPU|vcpu|VCPU)?$",
    identifier: "CpuSize",
  }),
);

const MemorySize = Schema.String.annotate({
  description:
    "Per worker memory resource. GB is the only supported unit and specifying GB is optional.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(15),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[1-9][0-9]*(\\s)?(GB|gb|gB|Gb)?$",
    identifier: "MemorySize",
  }),
);

const DiskSize = Schema.String.annotate({
  description:
    "Per worker Disk resource. GB is the only supported unit and specifying GB is optional",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(15),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[1-9][0-9]*(\\s)?(GB|gb|gB|Gb)$",
    identifier: "DiskSize",
  }),
);

const DiskType = Schema.String.annotate({
  description:
    "Per worker DiskType resource. Shuffle optimized and Standard are only supported types and specifying diskType is optional",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^(SHUFFLE_OPTIMIZED|[Ss]huffle_[Oo]ptimized|STANDARD|[Ss]tandard)$",
    identifier: "DiskType",
  }),
);

const WorkerConfiguration = Schema.Struct({
  Cpu: CpuSize,
  Memory: MemorySize,
  Disk: Schema.optionalKey(DiskSize),
  DiskType: Schema.optionalKey(DiskType),
}).annotate({ identifier: "WorkerConfiguration" });

const InitialCapacityConfig = Schema.Struct({
  WorkerCount: Schema.Number.annotate({
    description:
      "Initial count of workers to be initialized when an Application is started. This count will be continued to be maintained until the Application is stopped",
    format: "int64",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000000),
  ),
  WorkerConfiguration: WorkerConfiguration,
}).annotate({ identifier: "InitialCapacityConfig" });

const InitialCapacityConfigKeyValuePair = Schema.Struct({
  Key: Schema.String.annotate({
    description: "Worker type for an analytics framework.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_5,
  ),
  Value: InitialCapacityConfig,
}).annotate({ identifier: "InitialCapacityConfigKeyValuePair" });

const InitialCapacityConfigMap = Schema.Array(
  InitialCapacityConfigKeyValuePair,
).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "InitialCapacityConfigMap",
  }),
);

const MaximumAllowedResources = Schema.Struct({
  Cpu: CpuSize,
  Memory: MemorySize,
  Disk: Schema.optionalKey(DiskSize),
}).annotate({ identifier: "MaximumAllowedResources" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 128 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_7),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "Tag map with key and value" })
  .check(Schema.isUnique());

const AutoStartConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, the Application will automatically start. Defaults to true.",
    }),
  ),
}).annotate({
  description: "Configuration for Auto Start of Application",
  identifier: "AutoStartConfiguration",
});

const AutoStopConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, the Application will automatically stop after being idle. Defaults to true.",
    }),
  ),
  IdleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time [in minutes] to wait before auto stopping the Application when idle. Defaults to 15 minutes.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Configuration for Auto Stop of Application",
  identifier: "AutoStopConfiguration",
});

const ImageConfigurationInput = Schema.Struct({
  ImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URI of an image in the Amazon ECR registry. This field is required when you create a new application. If you leave this field blank in an update, Amazon EMR will remove the image configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_8,
    ),
  ),
}).annotate({
  description: "The image configuration.",
  identifier: "ImageConfigurationInput",
});

const UriString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(10280),
  resourcePattern_9.annotate({
    expected:
      "a string matching the RegExp [\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*",
    identifier: "UriString",
  }),
);

const EncryptionKeyArn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_10.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):kms:[a-zA-Z0-9\\-]*:(\\d{12})?:key\\/[a-zA-Z0-9-]+$",
    identifier: "EncryptionKeyArn",
  }),
);

const S3MonitoringConfiguration = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({
    LogUri: Schema.optionalKey(UriString),
    EncryptionKeyArn: Schema.optionalKey(EncryptionKeyArn),
  }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "S3MonitoringConfiguration" });

const ManagedPersistenceMonitoringConfiguration = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If set to false, managed logging will be turned off. Defaults to true.",
      }),
    ),
    EncryptionKeyArn: Schema.optionalKey(EncryptionKeyArn),
  }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "ManagedPersistenceMonitoringConfiguration" });

const LogGroupName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512),
  resourcePattern_11.annotate({
    expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
    identifier: "LogGroupName",
  }),
);

const LogStreamNamePrefix = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp ^[^:*]*$",
    identifier: "LogStreamNamePrefix",
  }),
);

const WorkerTypeString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z]+[-_]*[a-zA-Z]+$",
    identifier: "WorkerTypeString",
  }),
);

const LogTypeString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z]+[-_]*[a-zA-Z]+$",
    identifier: "LogTypeString",
  }),
);

const LogTypeList = Schema.Array(LogTypeString)
  .annotate({
    description:
      "List of Applicable values: [STDOUT, STDERR, HIVE_LOG, TEZ_AM, SYSTEM_LOGS]",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(5),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "LogTypeList",
    }),
  );

const LogTypeMapKeyValuePair = Schema.Struct({
  Key: WorkerTypeString,
  Value: LogTypeList,
}).annotate({ identifier: "LogTypeMapKeyValuePair" });

const CloudWatchLoggingConfiguration = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If set to false, CloudWatch logging will be turned off. Defaults to false.",
      }),
    ),
    LogGroupName: Schema.optionalKey(LogGroupName),
    LogStreamNamePrefix: Schema.optionalKey(LogStreamNamePrefix),
    EncryptionKeyArn: Schema.optionalKey(EncryptionKeyArn),
    LogTypeMap: Schema.optionalKey(
      Schema.Array(LogTypeMapKeyValuePair)
        .annotate({
          description:
            "The specific log-streams which need to be uploaded to CloudWatch.",
        })
        .check(Schema.isUnique()),
    ),
  }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "CloudWatchLoggingConfiguration" });

const RemoteWriteUrl = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(10280),
  resourcePattern_13.annotate({
    expected:
      "a string matching the RegExp ^https:\\/\\/aps-workspaces.([a-z]{2}-[a-z-]{1,20}-[1-9]).amazonaws(.[0-9A-Za-z]{2,4})+\\/workspaces\\/[-_.0-9A-Za-z]{1,100}\\/api\\/v1\\/remote_write$",
    identifier: "RemoteWriteUrl",
  }),
);

const PrometheusMonitoringConfiguration = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({ RemoteWriteUrl: Schema.optionalKey(RemoteWriteUrl) }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "PrometheusMonitoringConfiguration" });

const MonitoringConfiguration = Schema.Struct({
  S3MonitoringConfiguration: Schema.optionalKey(S3MonitoringConfiguration),
  ManagedPersistenceMonitoringConfiguration: Schema.optionalKey(
    ManagedPersistenceMonitoringConfiguration,
  ),
  CloudWatchLoggingConfiguration: Schema.optionalKey(
    CloudWatchLoggingConfiguration,
  ),
  PrometheusMonitoringConfiguration: Schema.optionalKey(
    PrometheusMonitoringConfiguration,
  ),
}).annotate({
  description: "Monitoring configuration for batch and interactive JobRun.",
  identifier: "MonitoringConfiguration",
});

const Classification = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_14.annotate({
    expected: "a string matching the RegExp .*\\S.*",
    identifier: "Classification",
  }),
);

const SensitivePropertiesMap = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_14.annotate({
    expected: "a string matching the RegExp .*\\S.*",
    identifier: "SensitivePropertiesMap",
  }),
);

const ConfigurationObject = Schema.Struct({
  Classification: Classification,
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_15),
      Schema.Union([
        SensitivePropertiesMap,
        ResourceOutputSchema(SensitivePropertiesMap).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<ConfigurationObject> => ConfigurationObject,
      ),
    ).check(Schema.isUnique()),
  ),
}).annotate({
  description: "Configuration for a JobRun.",
  identifier: "ConfigurationObject",
});

const ConfigurationList = Schema.Array(ConfigurationObject)
  .annotate({
    description: "Runtime configuration for batch and interactive JobRun.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "ConfigurationList",
    }),
  );

const InteractiveConfiguration = Schema.Struct({
  LivyEndpointEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables an Apache Livy endpoint that you can connect to and run interactive jobs",
    }),
  ),
  StudioEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enabled you to connect an Application to Amazon EMR Studio to run interactive workloads in a notebook",
    }),
  ),
  SessionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables interactive sessions on the application",
    }),
  ),
}).annotate({ identifier: "InteractiveConfiguration" });

const SubnetId = Schema.String.annotate({
  description: "Identifier of a subnet",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32),
  resourcePattern_16.annotate({
    expected: "a string matching the RegExp ^[-0-9a-zA-Z]+",
    identifier: "SubnetId",
  }),
);

const SecurityGroupId = Schema.String.annotate({
  description: "Identifier of a security group",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32),
  resourcePattern_16.annotate({
    expected: "a string matching the RegExp ^[-0-9a-zA-Z]+",
    identifier: "SecurityGroupId",
  }),
);

const NetworkConfiguration = Schema.Struct({
  SubnetIds: Schema.optionalKey(
    Schema.Array(SubnetId)
      .annotate({
        description:
          "The ID of the subnets in the VPC to which you want to connect your job or application.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(SecurityGroupId)
      .annotate({
        description:
          "The ID of the security groups in the VPC to which you want to connect your job or application.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
  ),
}).annotate({ identifier: "NetworkConfiguration" });

const WorkerTypeSpecificationInput = Schema.Struct({
  ImageConfiguration: Schema.optionalKey(ImageConfigurationInput),
}).annotate({
  description: "The specifications for a worker type.",
  identifier: "WorkerTypeSpecificationInput",
});

const WorkerTypeSpecificationInputMap = Schema.Record(
  Schema.String.check(resourcePattern_5),
  WorkerTypeSpecificationInput,
).annotate({ identifier: "WorkerTypeSpecificationInputMap" });

const SchedulerConfiguration = Schema.Struct({
  QueueTimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum duration in minutes for the job in QUEUED state. If scheduler configuration is enabled on your application, the default value is 360 minutes (6 hours). The valid range is from 15 to 720.",
    }).check(Schema.isInt()),
  ),
  MaxConcurrentRuns: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum concurrent job runs on this application. If scheduler configuration is enabled on your application, the default value is 15. The valid range is 1 to 1000.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "The scheduler configuration for batch and streaming jobs running on this application. Supported with release labels emr-7.0.0 and above.",
  identifier: "SchedulerConfiguration",
});

const IdentityCenterConfiguration = Schema.Struct({
  IdentityCenterInstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IAM IdentityCenter instance arn",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_17,
    ),
  ),
}).annotate({
  description:
    "The IAM IdentityCenter configuration for trusted-identity-propagation on this application. Supported with release labels emr-7.8.0 and above.",
  identifier: "IdentityCenterConfiguration",
});

const ConfigurationObject_1 = Schema.Struct({
  Classification: Classification,
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_15),
      SensitivePropertiesMap,
    ),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<ConfigurationObject_1> => ConfigurationObject_1,
      ),
    ).check(Schema.isUnique()),
  ),
}).annotate({
  description: "Configuration for a JobRun.",
  identifier: "ConfigurationObject_1",
});

const ConfigurationList_1 = Schema.Array(ConfigurationObject_1)
  .annotate({
    description: "Runtime configuration for batch and interactive JobRun.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "ConfigurationList_1",
    }),
  );

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "emrserverless",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Type"]],
    },
    primaryIdentifier: ["/properties/ApplicationId"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Architecture: Schema.optionalKey(Architecture),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "User friendly Application name.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_18,
      ),
    ),
    ReleaseLabel: Schema.String.annotate({
      description: "EMR release label.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_19,
    ),
    Type: Schema.String.annotate({
      description: "The type of the application",
    }),
    InitialCapacity: Schema.optionalKey(InitialCapacityConfigMap),
    MaximumCapacity: Schema.optionalKey(MaximumAllowedResources),
    Tags: Schema.optionalKey(ResourceInputItems),
    AutoStartConfiguration: Schema.optionalKey(AutoStartConfiguration),
    AutoStopConfiguration: Schema.optionalKey(AutoStopConfiguration),
    ImageConfiguration: Schema.optionalKey(ImageConfigurationInput),
    MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
    RuntimeConfiguration: Schema.optionalKey(ConfigurationList),
    InteractiveConfiguration: Schema.optionalKey(InteractiveConfiguration),
    NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
    WorkerTypeSpecifications: Schema.optionalKey(
      WorkerTypeSpecificationInputMap,
    ),
    SchedulerConfiguration: Schema.optionalKey(SchedulerConfiguration),
    IdentityCenterConfiguration: Schema.optionalKey(
      IdentityCenterConfiguration,
    ),
  }),
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the EMR Serverless Application.",
    }).check(resourcePattern_20),
  ),
  ApplicationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the EMR Serverless Application.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = Schema.Struct({
  Architecture: Schema.optionalKey(Architecture),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "User friendly Application name.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_18,
    ),
  ),
  ReleaseLabel: Schema.String.annotate({
    description: "EMR release label.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_19,
  ),
  Type: Schema.String.annotate({ description: "The type of the application" }),
  InitialCapacity: Schema.optionalKey(InitialCapacityConfigMap),
  MaximumCapacity: Schema.optionalKey(MaximumAllowedResources),
  Tags: Schema.optionalKey(ResourceInputItems),
  AutoStartConfiguration: Schema.optionalKey(AutoStartConfiguration),
  AutoStopConfiguration: Schema.optionalKey(AutoStopConfiguration),
  ImageConfiguration: Schema.optionalKey(ImageConfigurationInput),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
  RuntimeConfiguration: Schema.optionalKey(ConfigurationList_1),
  InteractiveConfiguration: Schema.optionalKey(InteractiveConfiguration),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  WorkerTypeSpecifications: Schema.optionalKey(WorkerTypeSpecificationInputMap),
  SchedulerConfiguration: Schema.optionalKey(SchedulerConfiguration),
  IdentityCenterConfiguration: Schema.optionalKey(IdentityCenterConfiguration),
});

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emrserverless"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type Architecture = "ARM64" | "X86_64";

type CpuSize = string;

type MemorySize = string;

type DiskSize = string;

type DiskType = string;

type WorkerConfiguration = {
  readonly Cpu: CpuSize;
  readonly Memory: MemorySize;
  readonly Disk?: DiskSize;
  readonly DiskType?: DiskType;
};

type InitialCapacityConfig = {
  readonly WorkerCount: number;
  readonly WorkerConfiguration: WorkerConfiguration;
};

type InitialCapacityConfigKeyValuePair = {
  readonly Key: string;
  readonly Value: InitialCapacityConfig;
};

type InitialCapacityConfigMap =
  globalThis.ReadonlyArray<InitialCapacityConfigKeyValuePair>;

type MaximumAllowedResources = {
  readonly Cpu: CpuSize;
  readonly Memory: MemorySize;
  readonly Disk?: DiskSize;
};

type Tag = {
  readonly Key: string;
  readonly Value: string;
};

type ResourceInputItems = globalThis.ReadonlyArray<Tag>;

type AutoStartConfiguration = {
  readonly Enabled?: boolean;
};

type AutoStopConfiguration = {
  readonly Enabled?: boolean;
  readonly IdleTimeoutMinutes?: number;
};

type ImageConfigurationInput = {
  readonly ImageUri?: string;
};

type UriString = string;

type EncryptionKeyArn = string;

type S3MonitoringConfiguration =
  | null
  | string
  | number
  | boolean
  | {
      readonly LogUri?: UriString;
      readonly EncryptionKeyArn?: EncryptionKeyArn;
    }
  | globalThis.ReadonlyArray<Schema.Json>;

type ManagedPersistenceMonitoringConfiguration =
  | null
  | string
  | number
  | boolean
  | {
      readonly Enabled?: boolean;
      readonly EncryptionKeyArn?: EncryptionKeyArn;
    }
  | globalThis.ReadonlyArray<Schema.Json>;

type LogGroupName = string;

type LogStreamNamePrefix = string;

type WorkerTypeString = string;

type LogTypeString = string;

type LogTypeList = globalThis.ReadonlyArray<LogTypeString>;

type LogTypeMapKeyValuePair = {
  readonly Key: WorkerTypeString;
  readonly Value: LogTypeList;
};

type CloudWatchLoggingConfiguration =
  | null
  | string
  | number
  | boolean
  | {
      readonly Enabled?: boolean;
      readonly LogGroupName?: LogGroupName;
      readonly LogStreamNamePrefix?: LogStreamNamePrefix;
      readonly EncryptionKeyArn?: EncryptionKeyArn;
      readonly LogTypeMap?: globalThis.ReadonlyArray<LogTypeMapKeyValuePair>;
    }
  | globalThis.ReadonlyArray<Schema.Json>;

type RemoteWriteUrl = string;

type PrometheusMonitoringConfiguration =
  | null
  | string
  | number
  | boolean
  | {
      readonly RemoteWriteUrl?: RemoteWriteUrl;
    }
  | globalThis.ReadonlyArray<Schema.Json>;

type MonitoringConfiguration = {
  readonly S3MonitoringConfiguration?: S3MonitoringConfiguration;
  readonly ManagedPersistenceMonitoringConfiguration?: ManagedPersistenceMonitoringConfiguration;
  readonly CloudWatchLoggingConfiguration?: CloudWatchLoggingConfiguration;
  readonly PrometheusMonitoringConfiguration?: PrometheusMonitoringConfiguration;
};

type Classification = string;

type SensitivePropertiesMap = string;

type ConfigurationObject = {
  readonly Classification: Classification;
  readonly Properties?: {
    readonly [x: string]:
      | SensitivePropertiesMap
      | ResourceOutput<SensitivePropertiesMap>;
  };
  readonly Configurations?: globalThis.ReadonlyArray<ConfigurationObject>;
};

type ConfigurationList = globalThis.ReadonlyArray<ConfigurationObject>;

type InteractiveConfiguration = {
  readonly LivyEndpointEnabled?: boolean;
  readonly StudioEnabled?: boolean;
  readonly SessionEnabled?: boolean;
};

type SubnetId = string;

type SecurityGroupId = string;

type NetworkConfiguration = {
  readonly SubnetIds?: globalThis.ReadonlyArray<SubnetId>;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<SecurityGroupId>;
};

type WorkerTypeSpecificationInput = {
  readonly ImageConfiguration?: ImageConfigurationInput;
};

type WorkerTypeSpecificationInputMap = {
  readonly [x: string]: WorkerTypeSpecificationInput;
};

type SchedulerConfiguration = {
  readonly QueueTimeoutMinutes?: number;
  readonly MaxConcurrentRuns?: number;
};

type IdentityCenterConfiguration = {
  readonly IdentityCenterInstanceArn?: string;
};

type ConfigurationObject_1 = {
  readonly Classification: Classification;
  readonly Properties?: {
    readonly [x: string]: SensitivePropertiesMap;
  };
  readonly Configurations?: globalThis.ReadonlyArray<ConfigurationObject_1>;
};

type ConfigurationList_1 = globalThis.ReadonlyArray<ConfigurationObject_1>;
