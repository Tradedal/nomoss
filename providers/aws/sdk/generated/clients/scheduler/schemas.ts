// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import { Schema } from "effect";

export type ScheduleState = "ENABLED" | "DISABLED" | string;

export const ScheduleState = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("DISABLED"),
  Schema.String,
]).annotate({ identifier: "ScheduleState" });

export type DeadLetterConfig = { readonly Arn?: string };

export const DeadLetterConfig = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z0-9\\-_]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z0-9\\-_]+$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "DeadLetterConfig" });

export type RetryPolicy = {
  readonly MaximumEventAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
};

export const RetryPolicy = Schema.Struct({
  MaximumEventAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(185).annotate({
          expected: "a value less than or equal to 185",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "RetryPolicy" });

export type LaunchType = "EC2" | "FARGATE" | "EXTERNAL" | string;

export const LaunchType = Schema.Union([
  Schema.Literal("EC2"),
  Schema.Literal("FARGATE"),
  Schema.Literal("EXTERNAL"),
  Schema.String,
]).annotate({ identifier: "LaunchType" });

export type AssignPublicIp = "ENABLED" | "DISABLED" | string;

export const AssignPublicIp = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("DISABLED"),
  Schema.String,
]).annotate({ identifier: "AssignPublicIp" });

export type AwsVpcConfiguration = {
  readonly Subnets: globalThis.ReadonlyArray<string>;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly AssignPublicIp?: AssignPublicIp;
};

export const AwsVpcConfiguration = Schema.Struct({
  Subnets: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  )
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
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        ),
      )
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
  ),
  AssignPublicIp: Schema.optionalKey(optionalRestJsonMember(AssignPublicIp)),
}).annotate({ identifier: "AwsVpcConfiguration" });

export type NetworkConfiguration = {
  readonly awsvpcConfiguration?: AwsVpcConfiguration;
};

export const NetworkConfiguration = Schema.Struct({
  awsvpcConfiguration: Schema.optionalKey(
    optionalRestJsonMember(AwsVpcConfiguration),
  ),
}).annotate({ identifier: "NetworkConfiguration" });

export type CapacityProviderStrategyItem = {
  readonly capacityProvider: string;
  readonly weight?: number;
  readonly base?: number;
};

export const CapacityProviderStrategyItem = Schema.Struct({
  capacityProvider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  weight: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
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
  ),
  base: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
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
  ),
}).annotate({ identifier: "CapacityProviderStrategyItem" });

export type PlacementConstraintType = "distinctInstance" | "memberOf" | string;

export const PlacementConstraintType = Schema.Union([
  Schema.Literal("distinctInstance"),
  Schema.Literal("memberOf"),
  Schema.String,
]).annotate({ identifier: "PlacementConstraintType" });

export type PlacementConstraint = {
  readonly type?: PlacementConstraintType;
  readonly expression?: string;
};

export const PlacementConstraint = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(PlacementConstraintType)),
  expression: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PlacementConstraint" });

export type PlacementStrategyType = "random" | "spread" | "binpack" | string;

export const PlacementStrategyType = Schema.Union([
  Schema.Literal("random"),
  Schema.Literal("spread"),
  Schema.Literal("binpack"),
  Schema.String,
]).annotate({ identifier: "PlacementStrategyType" });

export type PlacementStrategy = {
  readonly type?: PlacementStrategyType;
  readonly field?: string;
};

export const PlacementStrategy = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(PlacementStrategyType)),
  field: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PlacementStrategy" });

export type PropagateTags = "TASK_DEFINITION";

export const PropagateTags = Schema.Literal("TASK_DEFINITION").annotate({
  identifier: "PropagateTags",
});

export type TagMap = { readonly [x: string]: string };

export const TagMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TagMap",
  }),
);

export type EcsParameters = {
  readonly TaskDefinitionArn: string;
  readonly TaskCount?: number;
  readonly LaunchType?: LaunchType;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly PlatformVersion?: string;
  readonly Group?: string;
  readonly CapacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: globalThis.ReadonlyArray<PlacementConstraint>;
  readonly PlacementStrategy?: globalThis.ReadonlyArray<PlacementStrategy>;
  readonly PropagateTags?: PropagateTags;
  readonly ReferenceId?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagMap>;
};

export const EcsParameters = Schema.Struct({
  TaskDefinitionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  TaskCount: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  ),
  LaunchType: Schema.optionalKey(optionalRestJsonMember(LaunchType)),
  NetworkConfiguration: Schema.optionalKey(
    optionalRestJsonMember(NetworkConfiguration),
  ),
  PlatformVersion: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
  ),
  Group: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  CapacityProviderStrategy: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(CapacityProviderStrategyItem).check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
    ),
  ),
  EnableECSManagedTags: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  EnableExecuteCommand: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  PlacementConstraints: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(PlacementConstraint).check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  ),
  PlacementStrategy: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(PlacementStrategy).check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  ),
  PropagateTags: Schema.optionalKey(optionalRestJsonMember(PropagateTags)),
  ReferenceId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  Tags: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(TagMap)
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
  ),
}).annotate({ identifier: "EcsParameters" });

export type EventBridgeParameters = {
  readonly DetailType: string;
  readonly Source: string;
};

export const EventBridgeParameters = Schema.Struct({
  DetailType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Source: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
}).annotate({ identifier: "EventBridgeParameters" });

export type KinesisParameters = { readonly PartitionKey: string };

export const KinesisParameters = Schema.Struct({
  PartitionKey: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "KinesisParameters" });

export type SageMakerPipelineParameter = {
  readonly Name: string;
  readonly Value: string;
};

export const SageMakerPipelineParameter = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_]*$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
}).annotate({ identifier: "SageMakerPipelineParameter" });

export type SageMakerPipelineParameters = {
  readonly PipelineParameterList?: globalThis.ReadonlyArray<SageMakerPipelineParameter>;
};

export const SageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(SageMakerPipelineParameter)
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
  ),
}).annotate({ identifier: "SageMakerPipelineParameters" });

export type SqsParameters = { readonly MessageGroupId?: string };

export const SqsParameters = Schema.Struct({
  MessageGroupId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "SqsParameters" });

export type Target = {
  readonly Arn: string;
  readonly RoleArn: string;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly RetryPolicy?: RetryPolicy;
  readonly Input?: string;
  readonly EcsParameters?: EcsParameters;
  readonly EventBridgeParameters?: EventBridgeParameters;
  readonly KinesisParameters?: KinesisParameters;
  readonly SageMakerPipelineParameters?: SageMakerPipelineParameters;
  readonly SqsParameters?: SqsParameters;
};

export const Target = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  RoleArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)?:iam::\\d{12}:role\\/[\\w+=,.@\\/-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)?:iam::\\d{12}:role\\/[\\w+=,.@\\/-]+$",
      }),
    ),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  RetryPolicy: Schema.optionalKey(optionalRestJsonMember(RetryPolicy)),
  Input: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  EcsParameters: Schema.optionalKey(optionalRestJsonMember(EcsParameters)),
  EventBridgeParameters: Schema.optionalKey(
    optionalRestJsonMember(EventBridgeParameters),
  ),
  KinesisParameters: Schema.optionalKey(
    optionalRestJsonMember(KinesisParameters),
  ),
  SageMakerPipelineParameters: Schema.optionalKey(
    optionalRestJsonMember(SageMakerPipelineParameters),
  ),
  SqsParameters: Schema.optionalKey(optionalRestJsonMember(SqsParameters)),
}).annotate({ identifier: "Target" });

export type FlexibleTimeWindowMode = "OFF" | "FLEXIBLE" | string;

export const FlexibleTimeWindowMode = Schema.Union([
  Schema.Literal("OFF"),
  Schema.Literal("FLEXIBLE"),
  Schema.String,
]).annotate({ identifier: "FlexibleTimeWindowMode" });

export type FlexibleTimeWindow = {
  readonly Mode: FlexibleTimeWindowMode;
  readonly MaximumWindowInMinutes?: number;
};

export const FlexibleTimeWindow = Schema.Struct({
  Mode: FlexibleTimeWindowMode,
  MaximumWindowInMinutes: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "FlexibleTimeWindow" });

export type ActionAfterCompletion = "NONE" | "DELETE" | string;

export const ActionAfterCompletion = Schema.Union([
  Schema.Literal("NONE"),
  Schema.Literal("DELETE"),
  Schema.String,
]).annotate({ identifier: "ActionAfterCompletion" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type ScheduleGroupState = "ACTIVE" | "DELETING" | string;

export const ScheduleGroupState = Schema.Union([
  Schema.Literal("ACTIVE"),
  Schema.Literal("DELETING"),
  Schema.String,
]).annotate({ identifier: "ScheduleGroupState" });

export type ScheduleGroupSummary = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly State?: ScheduleGroupState;
  readonly CreationDate?: number;
  readonly LastModificationDate?: number;
};

export const ScheduleGroupSummary = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScheduleGroupState)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  LastModificationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "ScheduleGroupSummary" });

export type TargetSummary = { readonly Arn: string };

export const TargetSummary = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
}).annotate({ identifier: "TargetSummary" });

export type ScheduleSummary = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly GroupName?: string;
  readonly State?: ScheduleState;
  readonly CreationDate?: number;
  readonly LastModificationDate?: number;
  readonly Target?: TargetSummary;
};

export const ScheduleSummary = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  GroupName: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  LastModificationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Target: Schema.optionalKey(optionalRestJsonMember(TargetSummary)),
}).annotate({ identifier: "ScheduleSummary" });

export type CreateScheduleInput = {
  readonly Name: string;
  readonly GroupName?: string;
  readonly ScheduleExpression: string;
  readonly StartDate?: number;
  readonly EndDate?: number;
  readonly Description?: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly State?: ScheduleState;
  readonly KmsKeyArn?: string;
  readonly Target: Target;
  readonly FlexibleTimeWindow: FlexibleTimeWindow;
  readonly ClientToken?: string;
  readonly ActionAfterCompletion?: ActionAfterCompletion;
};

export const CreateScheduleInput = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
      }),
    ),
  GroupName: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  ScheduleExpression: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  StartDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  EndDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
  ),
  ScheduleExpressionTimezone: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
  KmsKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
          }),
        ),
    ),
  ),
  Target: Target,
  FlexibleTimeWindow: FlexibleTimeWindow,
  ClientToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
          }),
        ),
    ),
  ),
  ActionAfterCompletion: Schema.optionalKey(
    optionalRestJsonMember(ActionAfterCompletion),
  ),
});

export type CreateScheduleResponseContent = { readonly ScheduleArn: string };

export const CreateScheduleResponseContent = Schema.Struct({
  ScheduleArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
      }),
    ),
});

export type ConflictException = { readonly Message: string };

export const ConflictException = Schema.Struct({ Message: Schema.String });

export type InternalServerException = { readonly Message: string };

export const InternalServerException = Schema.Struct({
  Message: Schema.String,
});

export type ResourceNotFoundException = { readonly Message: string };

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.String,
});

export type ServiceQuotaExceededException = { readonly Message: string };

export const ServiceQuotaExceededException = Schema.Struct({
  Message: Schema.String,
});

export type ThrottlingException = { readonly Message: string };

export const ThrottlingException = Schema.Struct({ Message: Schema.String });

export type ValidationException = { readonly Message: string };

export const ValidationException = Schema.Struct({ Message: Schema.String });

export type CreateScheduleGroupInput = {
  readonly Name: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ClientToken?: string;
};

export const CreateScheduleGroupInput = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
      }),
    ),
  Tags: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Tag)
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
  ),
  ClientToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
          }),
        ),
    ),
  ),
});

export type CreateScheduleGroupResponseContent = {
  readonly ScheduleGroupArn: string;
};

export const CreateScheduleGroupResponseContent = Schema.Struct({
  ScheduleGroupArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
      }),
    ),
});

export type DeleteScheduleInput = {
  readonly Name: string;
  readonly GroupName?: string;
  readonly ClientToken?: string;
};

export const DeleteScheduleInput = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
      }),
    ),
  GroupName: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  ClientToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
          }),
        ),
    ),
  ),
});

export type DeleteScheduleGroupInput = {
  readonly Name: string;
  readonly ClientToken?: string;
};

export const DeleteScheduleGroupInput = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
      }),
    ),
  ClientToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
          }),
        ),
    ),
  ),
});

export type GetScheduleInput = {
  readonly Name: string;
  readonly GroupName?: string;
};

export const GetScheduleInput = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
      }),
    ),
  GroupName: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
});

export type GetScheduleResponseContent = {
  readonly Arn?: string;
  readonly GroupName?: string;
  readonly Name?: string;
  readonly ScheduleExpression?: string;
  readonly StartDate?: number;
  readonly EndDate?: number;
  readonly Description?: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly State?: ScheduleState;
  readonly CreationDate?: number;
  readonly LastModificationDate?: number;
  readonly KmsKeyArn?: string;
  readonly Target?: Target;
  readonly FlexibleTimeWindow?: FlexibleTimeWindow;
  readonly ActionAfterCompletion?: ActionAfterCompletion;
};

export const GetScheduleResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  GroupName: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  ScheduleExpression: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  StartDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  EndDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
  ),
  ScheduleExpressionTimezone: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  LastModificationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  KmsKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
          }),
        ),
    ),
  ),
  Target: Schema.optionalKey(optionalRestJsonMember(Target)),
  FlexibleTimeWindow: Schema.optionalKey(
    optionalRestJsonMember(FlexibleTimeWindow),
  ),
  ActionAfterCompletion: Schema.optionalKey(
    optionalRestJsonMember(ActionAfterCompletion),
  ),
});

export type GetScheduleGroupInput = { readonly Name: string };

export const GetScheduleGroupInput = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
      }),
    ),
});

export type GetScheduleGroupResponseContent = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly State?: ScheduleGroupState;
  readonly CreationDate?: number;
  readonly LastModificationDate?: number;
};

export const GetScheduleGroupResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScheduleGroupState)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  LastModificationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type ListScheduleGroupsInput = {
  readonly NamePrefix?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListScheduleGroupsInput = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
});

export type ListScheduleGroupsResponseContent = {
  readonly NextToken?: string;
  readonly ScheduleGroups: globalThis.ReadonlyArray<ScheduleGroupSummary>;
};

export const ListScheduleGroupsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  ScheduleGroups: Schema.Array(ScheduleGroupSummary),
});

export type ListSchedulesInput = {
  readonly GroupName?: string;
  readonly NamePrefix?: string;
  readonly State?: ScheduleState;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListSchedulesInput = Schema.Struct({
  GroupName: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  NamePrefix: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
});

export type ListSchedulesResponseContent = {
  readonly NextToken?: string;
  readonly Schedules: globalThis.ReadonlyArray<ScheduleSummary>;
};

export const ListSchedulesResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  Schedules: Schema.Array(ScheduleSummary),
});

export type ListTagsForResourceInput = { readonly ResourceArn: string };

export const ListTagsForResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
      }),
    ),
});

export type ListTagsForResourceResponseContent = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponseContent = Schema.Struct({
  Tags: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Tag)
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
  ),
});

export type TagResourceInput = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
      }),
    ),
  Tags: Schema.Array(Tag)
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
});

export type UntagResourceInput = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
      }),
    ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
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
});

export type UpdateScheduleInput = {
  readonly Name: string;
  readonly GroupName?: string;
  readonly ScheduleExpression: string;
  readonly StartDate?: number;
  readonly EndDate?: number;
  readonly Description?: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly State?: ScheduleState;
  readonly KmsKeyArn?: string;
  readonly Target: Target;
  readonly FlexibleTimeWindow: FlexibleTimeWindow;
  readonly ClientToken?: string;
  readonly ActionAfterCompletion?: ActionAfterCompletion;
};

export const UpdateScheduleInput = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
      }),
    ),
  GroupName: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
  ),
  ScheduleExpression: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  StartDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  EndDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
  ),
  ScheduleExpressionTimezone: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
  KmsKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)?:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)?:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
          }),
        ),
    ),
  ),
  Target: Target,
  FlexibleTimeWindow: FlexibleTimeWindow,
  ClientToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
          }),
        ),
    ),
  ),
  ActionAfterCompletion: Schema.optionalKey(
    optionalRestJsonMember(ActionAfterCompletion),
  ),
});

export type UpdateScheduleResponseContent = { readonly ScheduleArn: string };

export const UpdateScheduleResponseContent = Schema.Struct({
  ScheduleArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
      }),
    ),
});
