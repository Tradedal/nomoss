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
  new globalThis.RegExp("^[a-zA-Z][0-9a-zA-Z\\-_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(((arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?key\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?alias\\/.+)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z.]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:s3:::[a-z0-9.\\-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[a-zA-Z0-9\\-._]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^sg-[a-zA-Z0-9\\-._]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:logs:[a-z0-9\\-]+:\\d{12}:log-group:\\w+",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:airflow:[a-z0-9\\-]+:\\d{12}:environment\\/\\w+",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/.+$", "u"),
);

const EnvironmentName = Schema.String.annotate({
  description:
    "Customer-defined identifier for the environment, unique per customer region.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(80),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z][0-9a-zA-Z\\-_]*$",
    identifier: "EnvironmentName",
  }),
);

const ExecutionRoleArn = Schema.String.annotate({
  description: "IAM role to be used by tasks.",
}).check(
  Schema.isMaxCodePoints(1224),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    identifier: "ExecutionRoleArn",
  }),
);

const KmsKey = Schema.String.annotate({
  description:
    "The identifier of the AWS Key Management Service (AWS KMS) customer master key (CMK) to use for MWAA data encryption.\n\n    You can specify the CMK using any of the following:\n\n    Key ID. For example, key/1234abcd-12ab-34cd-56ef-1234567890ab.\n\n    Key alias. For example, alias/ExampleAlias.\n\n    Key ARN. For example, arn:aws:kms:us-east-1:012345678910:key/abcd1234-a123-456a-a12b-a123b4cd56ef.\n\n    Alias ARN. For example, arn:aws:kms:us-east-1:012345678910:alias/ExampleAlias.\n\n    AWS authenticates the CMK asynchronously. Therefore, if you specify an ID, alias, or ARN that is not valid, the action can appear to complete, but eventually fails.",
}).check(
  Schema.isMaxCodePoints(1224),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(((arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?key\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?alias\\/.+)$",
    identifier: "KmsKey",
  }),
);

const AirflowVersion = Schema.String.annotate({
  description: "Version of airflow to deploy to the environment.",
}).check(
  Schema.isMaxCodePoints(32),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[0-9a-z.]+$",
    identifier: "AirflowVersion",
  }),
);

const S3BucketArn = Schema.String.annotate({
  description:
    "ARN for the AWS S3 bucket to use as the source of DAGs and plugins for the environment.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1224),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:s3:::[a-z0-9.\\-]+$",
    identifier: "S3BucketArn",
  }),
);

const RelativePath = Schema.String.annotate({
  description: "Represents an S3 prefix relative to the root of an S3 bucket.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp .*",
    identifier: "RelativePath",
  }),
);

const S3ObjectVersion = Schema.String.annotate({
  description: "Represents an version ID for an S3 object.",
}).check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "S3ObjectVersion",
  }),
);

const EnvironmentClass = Schema.String.annotate({
  description:
    "Templated configuration for airflow processes and backing infrastructure.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "EnvironmentClass",
  }),
);

const MaxWorkers = Schema.Number.annotate({
  description: "Maximum worker compute units.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "MaxWorkers",
  }),
);

const MinWorkers = Schema.Number.annotate({
  description: "Minimum worker compute units.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "MinWorkers",
  }),
);

const MaxWebservers = Schema.Number.annotate({
  description: "Maximum webserver compute units.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "MaxWebservers",
  }),
);

const MinWebservers = Schema.Number.annotate({
  description: "Minimum webserver compute units.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "MinWebservers",
  }),
);

const Schedulers = Schema.Number.annotate({
  description: "Scheduler compute units.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "Schedulers",
  }),
);

const SubnetId = Schema.String.annotate({ description: "" }).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^subnet-[a-zA-Z0-9\\-._]+$",
    identifier: "SubnetId",
  }),
);

const SecurityGroupId = Schema.String.annotate({ description: "" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_8.annotate({
    expected: "a string matching the RegExp ^sg-[a-zA-Z0-9\\-._]+$",
    identifier: "SecurityGroupId",
  }),
);

const NetworkConfiguration = Schema.Struct({
  SubnetIds: Schema.optionalKey(
    Schema.Array(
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
        SubnetId,
      ]),
    )
      .annotate({
        description:
          "A list of subnets to use for the environment. These must be private subnets, in the same VPC, in two different availability zones.",
      })
      .check(Schema.isMinLength(2), Schema.isMaxLength(2)),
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
        SecurityGroupId,
      ]),
    )
      .annotate({
        description: "A list of security groups to use for the environment.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
}).annotate({
  description: "Configures the network resources of the environment.",
  identifier: "NetworkConfiguration",
});

const LoggingEnabled = Schema.Boolean.annotate({
  description: "",
  identifier: "LoggingEnabled",
});

const LoggingLevel = Schema.Literals([
  "CRITICAL",
  "ERROR",
  "WARNING",
  "INFO",
  "DEBUG",
]).annotate({ description: "", identifier: "LoggingLevel" });

const CloudWatchLogGroupArn = Schema.String.annotate({ description: "" }).check(
  Schema.isMaxCodePoints(1224),
  resourcePattern_9.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:logs:[a-z0-9\\-]+:\\d{12}:log-group:\\w+",
    identifier: "CloudWatchLogGroupArn",
  }),
);

const ModuleLoggingConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(LoggingEnabled),
  LogLevel: Schema.optionalKey(LoggingLevel),
  CloudWatchLogGroupArn: Schema.optionalKey(CloudWatchLogGroupArn),
}).annotate({
  description: "Logging configuration for a specific airflow component.",
  identifier: "ModuleLoggingConfiguration",
});

const LoggingConfiguration = Schema.Struct({
  DagProcessingLogs: Schema.optionalKey(ModuleLoggingConfiguration),
  SchedulerLogs: Schema.optionalKey(ModuleLoggingConfiguration),
  WebserverLogs: Schema.optionalKey(ModuleLoggingConfiguration),
  WorkerLogs: Schema.optionalKey(ModuleLoggingConfiguration),
  TaskLogs: Schema.optionalKey(ModuleLoggingConfiguration),
}).annotate({
  description: "Logging configuration for the environment.",
  identifier: "LoggingConfiguration",
});

const WeeklyMaintenanceWindowStart = Schema.String.annotate({
  description: "Start time for the weekly maintenance window.",
}).check(
  Schema.isMaxCodePoints(9),
  resourcePattern_10.annotate({
    expected:
      "a string matching the RegExp (MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)",
    identifier: "WeeklyMaintenanceWindowStart",
  }),
);

const WebserverAccessMode = Schema.Literals([
  "PRIVATE_ONLY",
  "PUBLIC_ONLY",
  "PUBLIC_AND_PRIVATE",
]).annotate({
  description:
    "Choice for mode of webserver access including over public internet or via private VPC endpoint.",
  identifier: "WebserverAccessMode",
});

const EndpointManagement = Schema.Literals(["CUSTOMER", "SERVICE"]).annotate({
  description:
    "Defines whether the VPC endpoints configured for the environment are created, and managed, by the customer or by Amazon MWAA.",
  identifier: "EndpointManagement",
});

const WorkerReplacementStrategy = Schema.Literals([
  "FORCED",
  "GRACEFUL",
]).annotate({
  description:
    "The worker replacement strategy to use when updating the environment. Valid values: `FORCED`, `GRACEFUL`. FORCED means Apache Airflow workers will be stopped and replaced without waiting for tasks to complete before an update. GRACEFUL means Apache Airflow workers will be able to complete running tasks for up to 12 hours during an update before being stopped and replaced.",
  identifier: "WorkerReplacementStrategy",
});

const EnvironmentArn = Schema.String.annotate({
  description: "ARN for the MWAA environment.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1224),
  resourcePattern_11.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b)(-[a-z]+)?:airflow:[a-z0-9\\-]+:\\d{12}:environment\\/\\w+",
    identifier: "EnvironmentArn",
  }),
);

const CeleryExecutorQueue = Schema.String.annotate({
  description: "The celery executor queue associated with the environment.",
}).check(
  Schema.isMaxCodePoints(1224).annotate({
    expected: "a string with at most 1224 code points",
    identifier: "CeleryExecutorQueue",
  }),
);

const DatabaseVpcEndpointService = Schema.String.annotate({
  description: "The database VPC endpoint service name.",
}).check(
  Schema.isMaxCodePoints(1224).annotate({
    expected: "a string with at most 1224 code points",
    identifier: "DatabaseVpcEndpointService",
  }),
);

const WebserverVpcEndpointService = Schema.String.annotate({
  description:
    "The webserver VPC endpoint service name, applicable if private webserver access mode selected.",
}).check(
  Schema.isMaxCodePoints(1224).annotate({
    expected: "a string with at most 1224 code points",
    identifier: "WebserverVpcEndpointService",
  }),
);

const WebserverUrl = Schema.String.annotate({
  description: "Url endpoint for the environment's Airflow UI.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp ^https:\\/\\/.+$",
    identifier: "WebserverUrl",
  }),
);

const NetworkConfiguration_1 = Schema.Struct({
  SubnetIds: Schema.optionalKey(
    Schema.Array(SubnetId)
      .annotate({
        description:
          "A list of subnets to use for the environment. These must be private subnets, in the same VPC, in two different availability zones.",
      })
      .check(Schema.isMinLength(2), Schema.isMaxLength(2)),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(SecurityGroupId)
      .annotate({
        description: "A list of security groups to use for the environment.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
}).annotate({
  description: "Configures the network resources of the environment.",
  identifier: "NetworkConfiguration_1",
});

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "mwaa",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["KmsKey"],
        ["NetworkConfiguration", "SubnetIds"],
        ["EndpointManagement"],
      ],
    },
    primaryIdentifier: ["/properties/Name"],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: EnvironmentName,
    ExecutionRoleArn: Schema.optionalKey(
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
        ExecutionRoleArn,
      ]),
    ),
    KmsKey: Schema.optionalKey(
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
        KmsKey,
      ]),
    ),
    AirflowVersion: Schema.optionalKey(AirflowVersion),
    SourceBucketArn: Schema.optionalKey(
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
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        S3BucketArn,
      ]),
    ),
    DagS3Path: Schema.optionalKey(RelativePath),
    PluginsS3Path: Schema.optionalKey(RelativePath),
    PluginsS3ObjectVersion: Schema.optionalKey(S3ObjectVersion),
    RequirementsS3Path: Schema.optionalKey(RelativePath),
    RequirementsS3ObjectVersion: Schema.optionalKey(S3ObjectVersion),
    StartupScriptS3Path: Schema.optionalKey(RelativePath),
    StartupScriptS3ObjectVersion: Schema.optionalKey(S3ObjectVersion),
    AirflowConfigurationOptions: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          'Key/value pairs representing Airflow configuration variables.\n    Keys are prefixed by their section:\n\n    [core]\n    dags_folder={AIRFLOW_HOME}/dags\n\n    Would be represented as\n\n    "core.dags_folder": "{AIRFLOW_HOME}/dags"',
      }),
    ),
    EnvironmentClass: Schema.optionalKey(EnvironmentClass),
    MaxWorkers: Schema.optionalKey(MaxWorkers),
    MinWorkers: Schema.optionalKey(MinWorkers),
    MaxWebservers: Schema.optionalKey(MaxWebservers),
    MinWebservers: Schema.optionalKey(MinWebservers),
    Schedulers: Schema.optionalKey(Schedulers),
    NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
    LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
    WeeklyMaintenanceWindowStart: Schema.optionalKey(
      WeeklyMaintenanceWindowStart,
    ),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "A map of tags for the environment.",
      }),
    ),
    WebserverAccessMode: Schema.optionalKey(WebserverAccessMode),
    EndpointManagement: Schema.optionalKey(EndpointManagement),
    WorkerReplacementStrategy: Schema.optionalKey(WorkerReplacementStrategy),
  }),
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(EnvironmentArn),
  CeleryExecutorQueue: Schema.optionalKey(CeleryExecutorQueue),
  DatabaseVpcEndpointService: Schema.optionalKey(DatabaseVpcEndpointService),
  WebserverVpcEndpointService: Schema.optionalKey(WebserverVpcEndpointService),
  WebserverUrl: Schema.optionalKey(WebserverUrl),
  Name: EnvironmentName,
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = Schema.Struct({
  Name: EnvironmentName,
  ExecutionRoleArn: Schema.optionalKey(ExecutionRoleArn),
  KmsKey: Schema.optionalKey(KmsKey),
  AirflowVersion: Schema.optionalKey(AirflowVersion),
  SourceBucketArn: Schema.optionalKey(S3BucketArn),
  DagS3Path: Schema.optionalKey(RelativePath),
  PluginsS3Path: Schema.optionalKey(RelativePath),
  PluginsS3ObjectVersion: Schema.optionalKey(S3ObjectVersion),
  RequirementsS3Path: Schema.optionalKey(RelativePath),
  RequirementsS3ObjectVersion: Schema.optionalKey(S3ObjectVersion),
  StartupScriptS3Path: Schema.optionalKey(RelativePath),
  StartupScriptS3ObjectVersion: Schema.optionalKey(S3ObjectVersion),
  AirflowConfigurationOptions: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        'Key/value pairs representing Airflow configuration variables.\n    Keys are prefixed by their section:\n\n    [core]\n    dags_folder={AIRFLOW_HOME}/dags\n\n    Would be represented as\n\n    "core.dags_folder": "{AIRFLOW_HOME}/dags"',
    }),
  ),
  EnvironmentClass: Schema.optionalKey(EnvironmentClass),
  MaxWorkers: Schema.optionalKey(MaxWorkers),
  MinWorkers: Schema.optionalKey(MinWorkers),
  MaxWebservers: Schema.optionalKey(MaxWebservers),
  MinWebservers: Schema.optionalKey(MinWebservers),
  Schedulers: Schema.optionalKey(Schedulers),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration_1),
  LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  WeeklyMaintenanceWindowStart: Schema.optionalKey(
    WeeklyMaintenanceWindowStart,
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "A map of tags for the environment." }),
  ),
  WebserverAccessMode: Schema.optionalKey(WebserverAccessMode),
  EndpointManagement: Schema.optionalKey(EndpointManagement),
  WorkerReplacementStrategy: Schema.optionalKey(WorkerReplacementStrategy),
});

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mwaa"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CeleryExecutorQueue getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CeleryExecutorQueue() {
    return this.readOutput(
      "CeleryExecutorQueue",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.CeleryExecutorQueue,
      ),
    );
  }
  /**
   * The DatabaseVpcEndpointService getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatabaseVpcEndpointService() {
    return this.readOutput(
      "DatabaseVpcEndpointService",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.DatabaseVpcEndpointService,
      ),
    );
  }
  /**
   * The WebserverVpcEndpointService getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebserverVpcEndpointService() {
    return this.readOutput(
      "WebserverVpcEndpointService",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.WebserverVpcEndpointService,
      ),
    );
  }
  /**
   * The WebserverUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebserverUrl() {
    return this.readOutput(
      "WebserverUrl",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.WebserverUrl),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSEnvironmentOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
