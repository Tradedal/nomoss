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
  new globalThis.RegExp("^[^\\x00]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):(s3|s3-outposts):[a-z\\-0-9]*:[0-9]*:.*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9 _\\*\\?,\\|\\^\\-\\/#\\s\\(\\)\\+]*$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface\\/eni-[0-9a-f]+$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]*:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]*:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
    "u",
  ),
);

const FilterRule = Schema.Struct({
  FilterType: Schema.optionalKey(
    Schema.Literal("SIMPLE_PATTERN").annotate({
      description:
        "The type of filter rule to apply. AWS DataSync only supports the SIMPLE_PATTERN rule type.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A single filter string that consists of the patterns to include or exclude. The patterns are delimited by "|".',
    }).check(Schema.isMaxCodePoints(409600), resourcePattern_1),
  ),
}).annotate({
  description:
    "Specifies which files folders and objects to include or exclude when transferring files from source to destination.",
  identifier: "FilterRule",
});

const ResourceInputItems = Schema.Array(FilterRule).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(1),
);

const ResourceInputItems_1 = Schema.Array(FilterRule).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(1),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const Options = Schema.Struct({
  Atime: Schema.optionalKey(
    Schema.Literals(["NONE", "BEST_EFFORT"]).annotate({
      description:
        "A file metadata value that shows the last time a file was accessed (that is, when the file was read or written to).",
    }),
  ),
  BytesPerSecond: Schema.optionalKey(
    Schema.Number.annotate({
      description: "A value that limits the bandwidth used by AWS DataSync.",
      format: "int64",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
  ),
  Gid: Schema.optionalKey(
    Schema.Literals(["NONE", "INT_VALUE", "NAME", "BOTH"]).annotate({
      description: "The group ID (GID) of the file's owners.",
    }),
  ),
  LogLevel: Schema.optionalKey(
    Schema.Literals(["OFF", "BASIC", "TRANSFER"]).annotate({
      description:
        "A value that determines the types of logs that DataSync publishes to a log stream in the Amazon CloudWatch log group that you provide.",
    }),
  ),
  Mtime: Schema.optionalKey(
    Schema.Literals(["NONE", "PRESERVE"]).annotate({
      description:
        "A value that indicates the last time that a file was modified (that is, a file was written to) before the PREPARING phase.",
    }),
  ),
  OverwriteMode: Schema.optionalKey(
    Schema.Literals(["ALWAYS", "NEVER"]).annotate({
      description:
        "A value that determines whether files at the destination should be overwritten or preserved when copying files.",
    }),
  ),
  PosixPermissions: Schema.optionalKey(
    Schema.Literals(["NONE", "PRESERVE"]).annotate({
      description:
        "A value that determines which users or groups can access a file for a specific purpose such as reading, writing, or execution of the file.",
    }),
  ),
  PreserveDeletedFiles: Schema.optionalKey(
    Schema.Literals(["PRESERVE", "REMOVE"]).annotate({
      description:
        "A value that specifies whether files in the destination that don't exist in the source file system should be preserved.",
    }),
  ),
  PreserveDevices: Schema.optionalKey(
    Schema.Literals(["NONE", "PRESERVE"]).annotate({
      description:
        "A value that determines whether AWS DataSync should preserve the metadata of block and character devices in the source file system, and recreate the files with that device name and metadata on the destination.",
    }),
  ),
  SecurityDescriptorCopyFlags: Schema.optionalKey(
    Schema.Literals(["NONE", "OWNER_DACL", "OWNER_DACL_SACL"]).annotate({
      description:
        "A value that determines which components of the SMB security descriptor are copied during transfer.",
    }),
  ),
  TaskQueueing: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "A value that determines whether tasks should be queued before executing the tasks.",
    }),
  ),
  TransferMode: Schema.optionalKey(
    Schema.Literals(["CHANGED", "ALL"]).annotate({
      description:
        "A value that determines whether DataSync transfers only the data and metadata that differ between the source and the destination location, or whether DataSync transfers all the content from the source, without comparing to the destination location.",
    }),
  ),
  Uid: Schema.optionalKey(
    Schema.Literals(["NONE", "INT_VALUE", "NAME", "BOTH"]).annotate({
      description: "The user ID (UID) of the file's owner.",
    }),
  ),
  VerifyMode: Schema.optionalKey(
    Schema.Literals([
      "POINT_IN_TIME_CONSISTENT",
      "ONLY_FILES_TRANSFERRED",
      "NONE",
    ]).annotate({
      description:
        "A value that determines whether a data integrity verification should be performed at the end of a task execution after all data and metadata have been transferred.",
    }),
  ),
  ObjectTags: Schema.optionalKey(
    Schema.Literals(["PRESERVE", "NONE"]).annotate({
      description:
        "A value that determines whether object tags should be read from the source object store and written to the destination object store.",
    }),
  ),
}).annotate({
  description:
    "Represents the options that are available to control the behavior of a StartTaskExecution operation.",
  identifier: "Options",
});

const TaskReportConfigDestinationS3 = Schema.Struct({
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies a bucket prefix for your report.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_4),
  ),
  BucketAccessRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the Amazon Resource Name (ARN) of the IAM policy that allows Datasync to upload a task report to your S3 bucket.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_5),
  ),
  S3BucketArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN of the S3 bucket where Datasync uploads your report.",
    }).check(Schema.isMaxCodePoints(156), resourcePattern_6),
  ),
}).annotate({
  description:
    "Specifies the Amazon S3 bucket where DataSync uploads your task report.",
  identifier: "TaskReportConfigDestinationS3",
});

const TaskReportConfig = Schema.Struct({
  Destination: Schema.Struct({
    S3: Schema.optionalKey(TaskReportConfigDestinationS3),
  }).annotate({
    description: "Specifies where DataSync uploads your task report.",
  }),
  OutputType: Schema.Literals(["SUMMARY_ONLY", "STANDARD"]).annotate({
    description: "Specifies the type of task report that you want.",
  }),
  ReportLevel: Schema.optionalKey(
    Schema.Literals(["ERRORS_ONLY", "SUCCESSES_AND_ERRORS"]).annotate({
      description:
        "Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.",
    }),
  ),
  ObjectVersionIds: Schema.optionalKey(
    Schema.Literals(["INCLUDE", "NONE"]).annotate({
      description:
        "Specifies whether your task report includes the new version of each object transferred into an S3 bucket, this only applies if you enable versioning on your bucket.",
    }),
  ),
  Overrides: Schema.optionalKey(
    Schema.Struct({
      Transferred: Schema.optionalKey(
        Schema.Struct({
          ReportLevel: Schema.optionalKey(
            Schema.Literals(["ERRORS_ONLY", "SUCCESSES_AND_ERRORS"]).annotate({
              description:
                "Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.",
            }),
          ),
        }).annotate({
          description:
            "Specifies the level of reporting for the files, objects, and directories that Datasync attempted to transfer.",
        }),
      ),
      Verified: Schema.optionalKey(
        Schema.Struct({
          ReportLevel: Schema.optionalKey(
            Schema.Literals(["ERRORS_ONLY", "SUCCESSES_AND_ERRORS"]).annotate({
              description:
                "Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.",
            }),
          ),
        }).annotate({
          description:
            "Specifies the level of reporting for the files, objects, and directories that Datasync attempted to verify at the end of your transfer. This only applies if you configure your task to verify data during and after the transfer (which Datasync does by default)",
        }),
      ),
      Deleted: Schema.optionalKey(
        Schema.Struct({
          ReportLevel: Schema.optionalKey(
            Schema.Literals(["ERRORS_ONLY", "SUCCESSES_AND_ERRORS"]).annotate({
              description:
                "Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.",
            }),
          ),
        }).annotate({
          description:
            "Specifies the level of reporting for the files, objects, and directories that Datasync attempted to delete in your destination location. This only applies if you configure your task to delete data in the destination that isn't in the source.",
        }),
      ),
      Skipped: Schema.optionalKey(
        Schema.Struct({
          ReportLevel: Schema.optionalKey(
            Schema.Literals(["ERRORS_ONLY", "SUCCESSES_AND_ERRORS"]).annotate({
              description:
                "Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.",
            }),
          ),
        }).annotate({
          description:
            "Specifies the level of reporting for the files, objects, and directories that Datasync attempted to skip during your transfer.",
        }),
      ),
    }).annotate({
      description:
        "Customizes the reporting level for aspects of your task report. For example, your report might generally only include errors, but you could specify that you want a list of successes and errors just for the files that Datasync attempted to delete in your destination location.",
    }),
  ),
}).annotate({
  description:
    "Specifies how you want to configure a task report, which provides detailed information about for your Datasync transfer.",
  identifier: "TaskReportConfig",
});

const ManifestConfigSourceS3 = Schema.Struct({
  ManifestObjectPath: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the Amazon S3 object key of your manifest.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_7),
  ),
  BucketAccessRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the AWS Identity and Access Management (IAM) role that allows DataSync to access your manifest.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_5),
  ),
  S3BucketArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the Amazon Resource Name (ARN) of the S3 bucket where you're hosting your manifest.",
    }).check(Schema.isMaxCodePoints(156), resourcePattern_6),
  ),
  ManifestObjectVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the object version ID of the manifest that you want DataSync to use.",
    }).check(Schema.isMaxCodePoints(100), resourcePattern_8),
  ),
}).annotate({
  description:
    "Specifies the S3 bucket where you're hosting the manifest that you want AWS DataSync to use.",
  identifier: "ManifestConfigSourceS3",
});

const ManifestConfig = Schema.Struct({
  Action: Schema.optionalKey(
    Schema.Literal("TRANSFER").annotate({
      description: "Specifies what DataSync uses the manifest for.",
    }),
  ),
  Format: Schema.optionalKey(
    Schema.Literal("CSV").annotate({
      description: "Specifies the file format of your manifest.",
    }),
  ),
  Source: Schema.Struct({
    S3: Schema.optionalKey(ManifestConfigSourceS3),
  }).annotate({
    description:
      "Specifies the manifest that you want DataSync to use and where it's hosted.",
  }),
}).annotate({
  description:
    "Configures a manifest, which is a list of files or objects that you want DataSync to transfer.",
  identifier: "ManifestConfig",
});

const TaskSchedule = Schema.Struct({
  ScheduleExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cron expression that specifies when AWS DataSync initiates a scheduled transfer from a source to a destination location",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description: "Specifies status of a schedule.",
    }),
  ),
}).annotate({
  description:
    "Specifies the schedule you want your task to use for repeated executions.",
  identifier: "TaskSchedule",
});

const ResourceInputAlternatives = Schema.Literals([
  "BASIC",
  "ENHANCED",
]).annotate({ description: "Specifies the task mode for the task." });

const SourceNetworkInterfaceArns = Schema.Array(
  Schema.String.check(resourcePattern_10),
)
  .annotate({
    description:
      "The Amazon Resource Names (ARNs) of the source ENIs (Elastic Network Interfaces) that were created for your subnet.",
  })
  .check(
    Schema.isMaxLength(128).annotate({
      expected: "a value with a length of at most 128",
      identifier: "SourceNetworkInterfaceArns",
    }),
  );

const DestinationNetworkInterfaceArns = Schema.Array(
  Schema.String.check(resourcePattern_10),
)
  .annotate({
    description:
      "The Amazon Resource Names (ARNs) of the destination ENIs (Elastic Network Interfaces) that were created for your subnet.",
  })
  .check(
    Schema.isMaxLength(128).annotate({
      expected: "a value with a length of at most 128",
      identifier: "DestinationNetworkInterfaceArns",
    }),
  );

export type AWSTaskProps = typeof AWSTaskPropsSchema.Type;

export const AWSTaskResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datasync",
  resource: "task",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DestinationLocationArn"],
      ["SourceLocationArn"],
      ["TaskMode"],
    ],
  },
  primaryIdentifier: ["/properties/TaskArn"],
});

export const AWSTaskPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Excludes: Schema.optionalKey(ResourceInputItems),
    Includes: Schema.optionalKey(ResourceInputItems_1),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    CloudWatchLogGroupArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("logs"),
              resource: Schema.Literal("loggroup"),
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
            "The ARN of the Amazon CloudWatch log group that is used to monitor and log events in the task.",
        }).check(Schema.isMaxCodePoints(562), resourcePattern_11),
      ]),
    ),
    DestinationLocationArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("datasync"),
            resource: Schema.Literal("locationefs"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LocationArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("datasync"),
            resource: Schema.Literal("locations3"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LocationArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The ARN of an AWS storage resource's location.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_12),
    ]),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of a task. This value is a text reference that is used to identify the task in the console.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_3,
      ),
    ),
    Options: Schema.optionalKey(Options),
    TaskReportConfig: Schema.optionalKey(TaskReportConfig),
    ManifestConfig: Schema.optionalKey(ManifestConfig),
    Schedule: Schema.optionalKey(TaskSchedule),
    SourceLocationArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("datasync"),
            resource: Schema.Literal("locations3"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LocationArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("datasync"),
            resource: Schema.Literal("locationnfs"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LocationArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The ARN of the source location for the task.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_12),
    ]),
    TaskMode: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSTaskResourceSchema,
);

export type AWSTaskOutputs = typeof AWSTaskOutputsSchema.Type;

export const AWSTaskOutputsSchema = Schema.Struct({
  TaskArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the task." }).check(
      Schema.isMaxCodePoints(128),
      resourcePattern_13,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "AVAILABLE",
      "CREATING",
      "QUEUED",
      "RUNNING",
      "UNAVAILABLE",
    ]).annotate({ description: "The status of the task that was described." }),
  ),
  SourceNetworkInterfaceArns: Schema.optionalKey(SourceNetworkInterfaceArns),
  DestinationNetworkInterfaceArns: Schema.optionalKey(
    DestinationNetworkInterfaceArns,
  ),
});

export type AWSTaskRequest = typeof AWSTaskRequestSchema.Type;

export const AWSTaskRequestSchema = Schema.Struct({
  Excludes: Schema.optionalKey(ResourceInputItems),
  Includes: Schema.optionalKey(ResourceInputItems_1),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  CloudWatchLogGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the Amazon CloudWatch log group that is used to monitor and log events in the task.",
    }).check(Schema.isMaxCodePoints(562), resourcePattern_11),
  ),
  DestinationLocationArn: Schema.String.annotate({
    description: "The ARN of an AWS storage resource's location.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_12),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a task. This value is a text reference that is used to identify the task in the console.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Options: Schema.optionalKey(Options),
  TaskReportConfig: Schema.optionalKey(TaskReportConfig),
  ManifestConfig: Schema.optionalKey(ManifestConfig),
  Schedule: Schema.optionalKey(TaskSchedule),
  SourceLocationArn: Schema.String.annotate({
    description: "The ARN of the source location for the task.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_12),
  TaskMode: Schema.optionalKey(ResourceInputAlternatives),
});

/**
 * The AWSTaskResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTaskResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("task"),
});

/**
 * The AWSTaskResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTaskResource<Props = AWSTaskProps> extends ResourceDeclaration<
  typeof AWSTaskResourceTypeSchema.Type,
  Props
> {
  /**
   * The TaskArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TaskArn() {
    return this.readOutput(
      "TaskArn",
      Schema.requiredKey(AWSTaskOutputsSchema.fields.TaskArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTaskOutputsSchema.fields.Status),
    );
  }
  /**
   * The SourceNetworkInterfaceArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceNetworkInterfaceArns() {
    return this.readOutput(
      "SourceNetworkInterfaceArns",
      Schema.requiredKey(
        AWSTaskOutputsSchema.fields.SourceNetworkInterfaceArns,
      ),
    );
  }
  /**
   * The DestinationNetworkInterfaceArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DestinationNetworkInterfaceArns() {
    return this.readOutput(
      "DestinationNetworkInterfaceArns",
      Schema.requiredKey(
        AWSTaskOutputsSchema.fields.DestinationNetworkInterfaceArns,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTaskOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTaskOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTaskDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTaskDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTaskResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTaskResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTaskResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTaskResource(fields);
}

/**
 * The AWSTask function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTask = Effect.fn("AWSTask")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTaskProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTaskPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTaskResourceTypeSchema, {
    propsSchema: AWSTaskPropsSchema,
    requestSchema: AWSTaskRequestSchema,
    outputsSchema: AWSTaskOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTaskResource = createAWSTaskDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
