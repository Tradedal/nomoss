// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z0-9\\-_]+$",
    "u",
  ),
);
const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));
const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-_]*$", "u"),
);
const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@\\/-]+$",
    "u",
  ),
);
const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
);
const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
    "u",
  ),
);
const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
    "u",
  ),
);
type FlexibleTimeWindowMode = "OFF" | "FLEXIBLE";
const FlexibleTimeWindowMode = Schema.Literals(["OFF", "FLEXIBLE"]).annotate({
  description:
    "Determines whether the schedule is executed within a flexible time window.",
  identifier: "FlexibleTimeWindowMode",
});
interface FlexibleTimeWindow {
  readonly Mode: FlexibleTimeWindowMode;
  readonly MaximumWindowInMinutes?: number;
}
const FlexibleTimeWindow = Schema.Struct({
  Mode: FlexibleTimeWindowMode,
  MaximumWindowInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time window during which a schedule can be invoked.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
  ),
}).annotate({
  description:
    "Flexible time window allows configuration of a window within which a schedule can be invoked",
  identifier: "FlexibleTimeWindow",
});
type ScheduleState = "ENABLED" | "DISABLED";
const ScheduleState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "Specifies whether the schedule is enabled or disabled.",
  identifier: "ScheduleState",
});
interface DeadLetterConfig {
  readonly Arn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | string;
}
const DeadLetterConfig = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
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
          "The ARN of the SQS queue specified as the target for the dead-letter queue.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_1.annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-z-]*:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z0-9\\-_]+$",
          }),
        ),
    ]),
  ),
}).annotate({
  description:
    "A DeadLetterConfig object that contains information about a dead-letter queue configuration.",
  identifier: "DeadLetterConfig",
});
interface RetryPolicy {
  readonly MaximumEventAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
}
const RetryPolicy = Schema.Struct({
  MaximumEventAgeInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of time, in seconds, to continue to make retry attempts.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of retry attempts to make before the request fails. Retry attempts with exponential backoff continue until either the maximum number of attempts is made or until the duration of the MaximumEventAgeInSeconds is reached.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(185).annotate({
          expected: "a value less than or equal to 185",
        }),
      ),
  ),
}).annotate({
  description:
    "A RetryPolicy object that includes information about the retry policy settings.",
  identifier: "RetryPolicy",
});
type LaunchType = "EC2" | "FARGATE" | "EXTERNAL";
const LaunchType = Schema.Literals(["EC2", "FARGATE", "EXTERNAL"]).annotate({
  description:
    "Specifies the launch type on which your task is running. The launch type that you specify here must match one of the launch type (compatibilities) of the target task. The FARGATE value is supported only in the Regions where AWS Fargate with Amazon ECS is supported. For more information, see AWS Fargate on Amazon ECS in the Amazon Elastic Container Service Developer Guide.",
  identifier: "LaunchType",
});
type AssignPublicIp = "ENABLED" | "DISABLED";
const AssignPublicIp = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description:
    "Specifies whether the task's elastic network interface receives a public IP address. You can specify ENABLED only when LaunchType in EcsParameters is set to FARGATE.",
  identifier: "AssignPublicIp",
});
interface AwsVpcConfiguration {
  readonly Subnets: globalThis.ReadonlyArray<string>;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly AssignPublicIp?: AssignPublicIp;
}
const AwsVpcConfiguration = Schema.Struct({
  Subnets: Schema.Array(
    Schema.String.annotate({
      description: "Specifies the subnet associated with the task.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
  )
    .annotate({
      description:
        "Specifies the subnets associated with the task. These subnets must all be in the same VPC. You can specify as many as 16 subnets.",
    })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(16).annotate({
        expected: "a value with a length of at most 16",
      }),
    ),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Specifies the security group associated with the task.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        ),
    )
      .annotate({
        description:
          "Specifies the security groups associated with the task. These security groups must all be in the same VPC. You can specify as many as five security groups. If you do not specify a security group, the default security group for the VPC is used.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AssignPublicIp: Schema.optionalKey(AssignPublicIp),
}).annotate({
  description:
    "This structure specifies the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the awsvpc network mode.",
  identifier: "AwsVpcConfiguration",
});
interface NetworkConfiguration {
  readonly AwsvpcConfiguration?: AwsVpcConfiguration;
}
const NetworkConfiguration = Schema.Struct({
  AwsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({
  description:
    "This structure specifies the network configuration for an ECS task.",
  identifier: "NetworkConfiguration",
});
interface CapacityProviderStrategyItem {
  readonly CapacityProvider: string;
  readonly Weight?: number;
  readonly Base?: number;
}
const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.String.annotate({
    description: "The short name of the capacity provider.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The weight value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The weight value is taken into consideration after the base value, if defined, is satisfied.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Base: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The base value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a base defined. If no value is specified, the default value of 0 is used.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
  ),
}).annotate({
  description: "The details of a capacity provider strategy.",
  identifier: "CapacityProviderStrategyItem",
});
type ResourceInputItems =
  globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
const ResourceInputItems = Schema.Array(CapacityProviderStrategyItem)
  .annotate({
    description: "The capacity provider strategy to use for the task.",
  })
  .check(
    Schema.isMaxLength(6).annotate({
      expected: "a value with a length of at most 6",
    }),
  );
type PlacementConstraintType = "distinctInstance" | "memberOf";
const PlacementConstraintType = Schema.Literals([
  "distinctInstance",
  "memberOf",
]).annotate({
  description:
    "The type of constraint. Use distinctInstance to ensure that each task in a particular group is running on a different container instance. Use memberOf to restrict the selection to a group of valid candidates.",
  identifier: "PlacementConstraintType",
});
interface PlacementConstraint {
  readonly Type?: PlacementConstraintType;
  readonly Expression?: string;
}
const PlacementConstraint = Schema.Struct({
  Type: Schema.optionalKey(PlacementConstraintType),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cluster query language expression to apply to the constraint. You cannot specify an expression if the constraint type is distinctInstance. To learn more, see Cluster Query Language in the Amazon Elastic Container Service Developer Guide.",
    }).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
}).annotate({
  description: "An object representing a constraint on task placement.",
  identifier: "PlacementConstraint",
});
type ResourceInputItems_1 = globalThis.ReadonlyArray<PlacementConstraint>;
const ResourceInputItems_1 = Schema.Array(PlacementConstraint)
  .annotate({
    description:
      "An array of placement constraint objects to use for the task. You can specify up to 10 constraints per task (including constraints in the task definition and those specified at runtime).",
  })
  .check(
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
    }),
  );
type PlacementStrategyType = "random" | "spread" | "binpack";
const PlacementStrategyType = Schema.Literals([
  "random",
  "spread",
  "binpack",
]).annotate({
  description:
    "The type of placement strategy. The random placement strategy randomly places tasks on available candidates. The spread placement strategy spreads placement across available candidates evenly based on the field parameter. The binpack strategy places tasks on available candidates that have the least available amount of the resource that is specified with the field parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory (but still enough to run the task).",
  identifier: "PlacementStrategyType",
});
interface PlacementStrategy {
  readonly Type?: PlacementStrategyType;
  readonly Field?: string;
}
const PlacementStrategy = Schema.Struct({
  Type: Schema.optionalKey(PlacementStrategyType),
  Field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field to apply the placement strategy against. For the spread placement strategy, valid values are instanceId (or host, which has the same effect), or any platform or custom attribute that is applied to a container instance, such as attribute:ecs.availability-zone. For the binpack placement strategy, valid values are cpu and memory. For the random placement strategy, this field is not used.",
    }).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
}).annotate({
  description: "The task placement strategy for a task or service.",
  identifier: "PlacementStrategy",
});
type ResourceInputItems_2 = globalThis.ReadonlyArray<PlacementStrategy>;
const ResourceInputItems_2 = Schema.Array(PlacementStrategy)
  .annotate({
    description:
      "The placement strategy objects to use for the task. You can specify a maximum of five strategy rules per task.",
  })
  .check(
    Schema.isMaxLength(5).annotate({
      expected: "a value with a length of at most 5",
    }),
  );
type PropagateTags = "TASK_DEFINITION";
const PropagateTags = Schema.Literal("TASK_DEFINITION").annotate({
  description:
    "Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags are not propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the TagResource API action.",
  identifier: "PropagateTags",
});
interface TagMap {
  readonly [x: string]: string | ResourceOutput<string>;
}
const TagMap = Schema.Record(
  Schema.String.check(
    resourcePattern_2.annotate({ expected: "a string matching the RegExp .+" }),
  ),
  Schema.Union([
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagMap" });
interface EcsParameters {
  readonly TaskDefinitionArn: string;
  readonly TaskCount?: number;
  readonly LaunchType?: LaunchType;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly PlatformVersion?: string;
  readonly Group?: string;
  readonly CapacityProviderStrategy?: ResourceInputItems;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: ResourceInputItems_1;
  readonly PlacementStrategy?: ResourceInputItems_2;
  readonly PropagateTags?: PropagateTags;
  readonly ReferenceId?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagMap>;
}
const EcsParameters = Schema.Struct({
  TaskDefinitionArn: Schema.String.annotate({
    description:
      "The ARN of the task definition to use if the event target is an Amazon ECS task.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  TaskCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of tasks to create based on TaskDefinition. The default is 1.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
  ),
  LaunchType: Schema.optionalKey(LaunchType),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  PlatformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the platform version for the task. Specify only the numeric portion of the platform version, such as 1.1.0.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
  ),
  Group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies an ECS task group for the task. The maximum length is 255 characters.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
  ),
  CapacityProviderStrategy: Schema.optionalKey(ResourceInputItems),
  EnableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to enable Amazon ECS managed tags for the task. For more information, see Tagging Your Amazon ECS Resources in the Amazon Elastic Container Service Developer Guide.",
    }),
  ),
  EnableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to enable the execute command functionality for the containers in this task. If true, this enables execute command functionality on all containers in the task.",
    }),
  ),
  PlacementConstraints: Schema.optionalKey(ResourceInputItems_1),
  PlacementStrategy: Schema.optionalKey(ResourceInputItems_2),
  PropagateTags: Schema.optionalKey(PropagateTags),
  ReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reference ID to use for the task.",
    }).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagMap)
      .annotate({
        description:
          "The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. To learn more, see RunTask in the Amazon ECS API Reference.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({
  description:
    "The custom parameters to be used when the target is an Amazon ECS task.",
  identifier: "EcsParameters",
});
interface EventBridgeParameters {
  readonly DetailType: string;
  readonly Source: string;
}
const EventBridgeParameters = Schema.Struct({
  DetailType: Schema.String.annotate({
    description:
      "Free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Source: Schema.String.annotate({ description: "The source of the event." })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      resourcePattern_3.annotate({
        expected:
          "a string matching the RegExp ^(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
}).annotate({
  description: "EventBridge PutEvent predefined target type.",
  identifier: "EventBridgeParameters",
});
interface KinesisParameters {
  readonly PartitionKey: string;
}
const KinesisParameters = Schema.Struct({
  PartitionKey: Schema.String.annotate({
    description:
      "The custom parameter used as the Kinesis partition key. For more information, see Amazon Kinesis Streams Key Concepts in the Amazon Kinesis Streams Developer Guide.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({
  description:
    "The custom parameter you can use to control the shard to which EventBridge Scheduler sends the event.",
  identifier: "KinesisParameters",
});
interface SageMakerPipelineParameter {
  readonly Name: string;
  readonly Value: string;
}
const SageMakerPipelineParameter = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "Name of parameter to start execution of a SageMaker Model Building Pipeline.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      resourcePattern_4.annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_]*$",
      }),
    ),
  Value: Schema.String.annotate({
    description:
      "Value of parameter to start execution of a SageMaker Model Building Pipeline.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
}).annotate({
  description:
    "Name/Value pair of a parameter to start execution of a SageMaker Model Building Pipeline.",
  identifier: "SageMakerPipelineParameter",
});
interface SageMakerPipelineParameters {
  readonly PipelineParameterList?: globalThis.ReadonlyArray<SageMakerPipelineParameter>;
}
const SageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    Schema.Array(SageMakerPipelineParameter)
      .annotate({
        description:
          "List of Parameter names and values for SageMaker Model Building Pipeline execution.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
}).annotate({
  description:
    "These are custom parameters to use when the target is a SageMaker Model Building Pipeline that starts based on AWS EventBridge Scheduler schedules.",
  identifier: "SageMakerPipelineParameters",
});
interface SqsParameters {
  readonly MessageGroupId?: string;
}
const SqsParameters = Schema.Struct({
  MessageGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The FIFO message group ID to use as the target.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
}).annotate({
  description:
    "Contains the message group ID to use when the target is a FIFO queue. If you specify an SQS FIFO queue as a target, the queue must have content-based deduplication enabled.",
  identifier: "SqsParameters",
});
interface Target {
  readonly Arn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "stepfunctions";
        readonly resource: "statemachine";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | string;
  readonly RoleArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly RetryPolicy?: RetryPolicy;
  readonly Input?: string;
  readonly EcsParameters?: EcsParameters;
  readonly EventBridgeParameters?: EventBridgeParameters;
  readonly KinesisParameters?: KinesisParameters;
  readonly SageMakerPipelineParameters?: SageMakerPipelineParameters;
  readonly SqsParameters?: SqsParameters;
}
const Target = Schema.Struct({
  Arn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("stepfunctions"),
          resource: Schema.Literal("statemachine"),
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("function"),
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("alias"),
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
          service: Schema.Literal("sqs"),
          resource: Schema.Literal("queue"),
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
      description: "The Amazon Resource Name (ARN) of the target.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      ),
  ]),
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
        "The Amazon Resource Name (ARN) of the IAM role to be used for this target when the schedule is triggered.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_5.annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@\\/-]+$",
        }),
      ),
  ]),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  RetryPolicy: Schema.optionalKey(RetryPolicy),
  Input: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text, or well-formed JSON, passed to the target. If you are configuring a templated Lambda, AWS Step Functions, or Amazon EventBridge target, the input must be a well-formed JSON. For all other target types, a JSON is not required. If you do not specify anything for this field, EventBridge Scheduler delivers a default notification to the target.",
    }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  EcsParameters: Schema.optionalKey(EcsParameters),
  EventBridgeParameters: Schema.optionalKey(EventBridgeParameters),
  KinesisParameters: Schema.optionalKey(KinesisParameters),
  SageMakerPipelineParameters: Schema.optionalKey(SageMakerPipelineParameters),
  SqsParameters: Schema.optionalKey(SqsParameters),
}).annotate({ description: "The schedule target.", identifier: "Target" });
interface DeadLetterConfig_1 {
  readonly Arn?: string;
}
const DeadLetterConfig_1 = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the SQS queue specified as the target for the dead-letter queue.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z0-9\\-_]+$",
        }),
      ),
  ),
}).annotate({
  description:
    "A DeadLetterConfig object that contains information about a dead-letter queue configuration.",
  identifier: "DeadLetterConfig_1",
});
interface TagMap_1 {
  readonly [x: string]: string;
}
const TagMap_1 = Schema.Record(
  Schema.String.check(
    resourcePattern_2.annotate({ expected: "a string matching the RegExp .+" }),
  ),
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
).annotate({ identifier: "TagMap_1" });
interface EcsParameters_1 {
  readonly TaskDefinitionArn: string;
  readonly TaskCount?: number;
  readonly LaunchType?: LaunchType;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly PlatformVersion?: string;
  readonly Group?: string;
  readonly CapacityProviderStrategy?: ResourceInputItems;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: ResourceInputItems_1;
  readonly PlacementStrategy?: ResourceInputItems_2;
  readonly PropagateTags?: PropagateTags;
  readonly ReferenceId?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagMap_1>;
}
const EcsParameters_1 = Schema.Struct({
  TaskDefinitionArn: Schema.String.annotate({
    description:
      "The ARN of the task definition to use if the event target is an Amazon ECS task.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  TaskCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of tasks to create based on TaskDefinition. The default is 1.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
  ),
  LaunchType: Schema.optionalKey(LaunchType),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  PlatformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the platform version for the task. Specify only the numeric portion of the platform version, such as 1.1.0.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
  ),
  Group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies an ECS task group for the task. The maximum length is 255 characters.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
  ),
  CapacityProviderStrategy: Schema.optionalKey(ResourceInputItems),
  EnableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to enable Amazon ECS managed tags for the task. For more information, see Tagging Your Amazon ECS Resources in the Amazon Elastic Container Service Developer Guide.",
    }),
  ),
  EnableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to enable the execute command functionality for the containers in this task. If true, this enables execute command functionality on all containers in the task.",
    }),
  ),
  PlacementConstraints: Schema.optionalKey(ResourceInputItems_1),
  PlacementStrategy: Schema.optionalKey(ResourceInputItems_2),
  PropagateTags: Schema.optionalKey(PropagateTags),
  ReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reference ID to use for the task.",
    }).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagMap_1)
      .annotate({
        description:
          "The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. To learn more, see RunTask in the Amazon ECS API Reference.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({
  description:
    "The custom parameters to be used when the target is an Amazon ECS task.",
  identifier: "EcsParameters_1",
});
interface Target_1 {
  readonly Arn: string;
  readonly RoleArn: string;
  readonly DeadLetterConfig?: DeadLetterConfig_1;
  readonly RetryPolicy?: RetryPolicy;
  readonly Input?: string;
  readonly EcsParameters?: EcsParameters_1;
  readonly EventBridgeParameters?: EventBridgeParameters;
  readonly KinesisParameters?: KinesisParameters;
  readonly SageMakerPipelineParameters?: SageMakerPipelineParameters;
  readonly SqsParameters?: SqsParameters;
}
const Target_1 = Schema.Struct({
  Arn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the target.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role to be used for this target when the schedule is triggered.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      resourcePattern_5.annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@\\/-]+$",
      }),
    ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_1),
  RetryPolicy: Schema.optionalKey(RetryPolicy),
  Input: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text, or well-formed JSON, passed to the target. If you are configuring a templated Lambda, AWS Step Functions, or Amazon EventBridge target, the input must be a well-formed JSON. For all other target types, a JSON is not required. If you do not specify anything for this field, EventBridge Scheduler delivers a default notification to the target.",
    }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  EcsParameters: Schema.optionalKey(EcsParameters_1),
  EventBridgeParameters: Schema.optionalKey(EventBridgeParameters),
  KinesisParameters: Schema.optionalKey(KinesisParameters),
  SageMakerPipelineParameters: Schema.optionalKey(SageMakerPipelineParameters),
  SqsParameters: Schema.optionalKey(SqsParameters),
}).annotate({ description: "The schedule target.", identifier: "Target_1" });
export interface AWSScheduleProps {
  readonly Description?: string;
  readonly EndDate?: string;
  readonly FlexibleTimeWindow: FlexibleTimeWindow;
  readonly GroupName?: string;
  readonly KmsKeyArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "key";
      }>
    | string;
  readonly Name?: string;
  readonly ScheduleExpression: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly StartDate?: string;
  readonly State?: ScheduleState;
  readonly Target: Target;
}
export const AWSScheduleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "scheduler",
  resource: "schedule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});
export const AWSSchedulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the schedule.",
      })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        ),
    ),
    EndDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date, in UTC, before which the schedule can invoke its target. Depending on the schedule's recurrence expression, invocations might stop on, or before, the EndDate you specify.",
        format: "date-time",
      }),
    ),
    FlexibleTimeWindow: FlexibleTimeWindow,
    GroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the schedule group to associate with this schedule. If you omit this, the default schedule group is used.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          resourcePattern_6.annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
    KmsKeyArn: Schema.optionalKey(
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
            "The ARN for a KMS Key that will be used to encrypt customer data.",
        })
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          )
          .check(
            resourcePattern_7.annotate({
              expected:
                "a string matching the RegExp ^arn:aws[a-z-]*:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
            }),
          ),
      ]),
    ),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          resourcePattern_6.annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
    ScheduleExpression: Schema.String.annotate({
      description: "The scheduling expression.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ScheduleExpressionTimezone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The timezone in which the scheduling expression is evaluated.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
    StartDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date, in UTC, after which the schedule can begin invoking its target. Depending on the schedule's recurrence expression, invocations might occur on, or after, the StartDate you specify.",
        format: "date-time",
      }),
    ),
    State: Schema.optionalKey(ScheduleState),
    Target: Target,
  }),
  AWSScheduleResourceSchema,
);
export interface AWSScheduleOutputs {
  readonly Arn?: string;
  readonly Name?: string;
}
export const AWSScheduleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the schedule.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        resourcePattern_8.annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_6.annotate({
          expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
        }),
      ),
  ),
});
export interface AWSScheduleRequest {
  readonly Description?: string;
  readonly EndDate?: string;
  readonly FlexibleTimeWindow: FlexibleTimeWindow;
  readonly GroupName?: string;
  readonly KmsKeyArn?: string;
  readonly Name?: string;
  readonly ScheduleExpression: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly StartDate?: string;
  readonly State?: ScheduleState;
  readonly Target: Target_1;
}
export const AWSScheduleRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the schedule." })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
  ),
  EndDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date, in UTC, before which the schedule can invoke its target. Depending on the schedule's recurrence expression, invocations might stop on, or before, the EndDate you specify.",
      format: "date-time",
    }),
  ),
  FlexibleTimeWindow: FlexibleTimeWindow,
  GroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the schedule group to associate with this schedule. If you omit this, the default schedule group is used.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_6.annotate({
          expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
        }),
      ),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN for a KMS Key that will be used to encrypt customer data.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        resourcePattern_7.annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_6.annotate({
          expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
        }),
      ),
  ),
  ScheduleExpression: Schema.String.annotate({
    description: "The scheduling expression.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ScheduleExpressionTimezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timezone in which the scheduling expression is evaluated.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
  ),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date, in UTC, after which the schedule can begin invoking its target. Depending on the schedule's recurrence expression, invocations might occur on, or after, the StartDate you specify.",
      format: "date-time",
    }),
  ),
  State: Schema.optionalKey(ScheduleState),
  Target: Target_1,
});
/**
 * The AWSScheduleRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSScheduleRelationshipIssues = [];
export const AWSScheduleResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("scheduler"),
  resource: Schema.Literal("schedule"),
});
/**
 * The AWSScheduleResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSScheduleResource<
  Props = AWSScheduleProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "scheduler";
  readonly resource: "schedule";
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
        service: "scheduler",
        resource: "schedule",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSScheduleOutputs>["Arn"] {
    const value: Required<AWSScheduleOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSScheduleOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSScheduleOutputs>["Name"] {
    const value: Required<AWSScheduleOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSScheduleOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSScheduleOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSScheduleOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSScheduleDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduleResource<Props> {
  const resource: AWSScheduleResource<Props> = new AWSScheduleResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSSchedule resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSchedule = Effect.fn("AWSSchedule")(function* (input: {
  logicalId: string;
  props: AWSScheduleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSSchedulePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSScheduleResourceTypeSchema, {
    propsSchema: AWSSchedulePropsSchema,
    requestSchema: AWSScheduleRequestSchema,
    outputsSchema: AWSScheduleOutputsSchema,
    props,
  });
  const resource: AWSScheduleResource = createAWSScheduleDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
