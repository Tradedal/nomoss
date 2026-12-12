// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "DISABLED",
  "ENABLED",
  "ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS",
]).annotate({ description: "The state of the rule." });

const ResourceInputItems = Schema.Array(Schema.String).check(Schema.isUnique());

const HttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  QueryStringParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
}).annotate({ identifier: "HttpParameters" });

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
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "DeadLetterConfig" });

const RunCommandTarget = Schema.Struct({
  Values: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["InstanceId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ).check(Schema.isUnique()),
  Key: Schema.String,
}).annotate({ identifier: "RunCommandTarget" });

const RunCommandParameters = Schema.Struct({
  RunCommandTargets: Schema.Array(RunCommandTarget).check(Schema.isUnique()),
}).annotate({ identifier: "RunCommandParameters" });

const InputTransformer = Schema.Struct({
  InputPathsMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  InputTemplate: Schema.String,
}).annotate({ identifier: "InputTransformer" });

const KinesisParameters = Schema.Struct({
  PartitionKeyPath: Schema.String,
}).annotate({ identifier: "KinesisParameters" });

const RedshiftDataParameters = Schema.Struct({
  StatementName: Schema.optionalKey(Schema.String),
  Sqls: Schema.optionalKey(Schema.Array(Schema.String)),
  Database: Schema.String,
  SecretManagerArn: Schema.optionalKey(Schema.String),
  DbUser: Schema.optionalKey(Schema.String),
  Sql: Schema.optionalKey(Schema.String),
  WithEvent: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RedshiftDataParameters" });

const AppSyncParameters = Schema.Struct({
  GraphQLOperation: Schema.String,
}).annotate({ identifier: "AppSyncParameters" });

const SqsParameters = Schema.Struct({ MessageGroupId: Schema.String }).annotate(
  { identifier: "SqsParameters" },
);

const PlacementConstraint = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PlacementConstraint" });

const ResourceInputItems_1 = Schema.Array(PlacementConstraint).check(
  Schema.isUnique(),
);

const PlacementStrategy = Schema.Struct({
  Field: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PlacementStrategy" });

const ResourceInputItems_2 = Schema.Array(PlacementStrategy).check(
  Schema.isUnique(),
);

const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.String,
  Base: Schema.optionalKey(Schema.Int),
  Weight: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CapacityProviderStrategyItem" });

const ResourceInputItems_3 = Schema.Array(CapacityProviderStrategyItem).check(
  Schema.isUnique(),
);

const Tag = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_4 = Schema.Array(Tag).check(Schema.isUnique());

const AwsVpcConfiguration = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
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
    ).check(Schema.isUnique()),
  ),
  Subnets: Schema.Array(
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
  ),
  AssignPublicIp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AwsVpcConfiguration" });

const NetworkConfiguration = Schema.Struct({
  AwsVpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({ identifier: "NetworkConfiguration" });

const EcsParameters = Schema.Struct({
  PlatformVersion: Schema.optionalKey(Schema.String),
  Group: Schema.optionalKey(Schema.String),
  EnableECSManagedTags: Schema.optionalKey(Schema.Boolean),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
  PlacementConstraints: Schema.optionalKey(ResourceInputItems_1),
  PropagateTags: Schema.optionalKey(Schema.String),
  TaskCount: Schema.optionalKey(Schema.Int),
  PlacementStrategies: Schema.optionalKey(ResourceInputItems_2),
  CapacityProviderStrategy: Schema.optionalKey(ResourceInputItems_3),
  LaunchType: Schema.optionalKey(Schema.String),
  ReferenceId: Schema.optionalKey(Schema.String),
  TagList: Schema.optionalKey(ResourceInputItems_4),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  TaskDefinitionArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("taskdefinition"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TaskDefinitionArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "EcsParameters" });

const BatchArrayProperties = Schema.Struct({
  Size: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BatchArrayProperties" });

const BatchRetryStrategy = Schema.Struct({
  Attempts: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BatchRetryStrategy" });

const BatchParameters = Schema.Struct({
  ArrayProperties: Schema.optionalKey(BatchArrayProperties),
  JobName: Schema.String,
  RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
  JobDefinition: Schema.String,
}).annotate({ identifier: "BatchParameters" });

const SageMakerPipelineParameter = Schema.Struct({
  Value: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "SageMakerPipelineParameter" });

const SageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    Schema.Array(SageMakerPipelineParameter).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "SageMakerPipelineParameters" });

const RetryPolicy = Schema.Struct({
  MaximumRetryAttempts: Schema.optionalKey(Schema.Int),
  MaximumEventAgeInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RetryPolicy" });

const Target = Schema.Struct({
  InputPath: Schema.optionalKey(Schema.String),
  HttpParameters: Schema.optionalKey(HttpParameters),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  RunCommandParameters: Schema.optionalKey(RunCommandParameters),
  InputTransformer: Schema.optionalKey(InputTransformer),
  KinesisParameters: Schema.optionalKey(KinesisParameters),
  RoleArn: Schema.optionalKey(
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
  ),
  RedshiftDataParameters: Schema.optionalKey(RedshiftDataParameters),
  AppSyncParameters: Schema.optionalKey(AppSyncParameters),
  Input: Schema.optionalKey(Schema.String),
  SqsParameters: Schema.optionalKey(SqsParameters),
  EcsParameters: Schema.optionalKey(EcsParameters),
  BatchParameters: Schema.optionalKey(BatchParameters),
  Id: Schema.String,
  Arn: Schema.Union([
    Schema.Union([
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
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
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
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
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
          resource: Schema.Literal("version"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FunctionArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("events"),
          resource: Schema.Literal("eventbus"),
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
          service: Schema.Literal("inspector"),
          resource: Schema.Literal("assessmenttemplate"),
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
          service: Schema.Literal("kinesisfirehose"),
          resource: Schema.Literal("deliverystream"),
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
          service: Schema.Literal("batch"),
          resource: Schema.Literal("jobqueue"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["JobQueueArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesis"),
          resource: Schema.Literal("stream"),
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
  SageMakerPipelineParameters: Schema.optionalKey(SageMakerPipelineParameters),
  RetryPolicy: Schema.optionalKey(RetryPolicy),
}).annotate({ identifier: "Target" });

const ResourceInputItems_5 = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the event rule.",
});

const HttpParameters_1 = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  QueryStringParameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
}).annotate({ identifier: "HttpParameters_1" });

const DeadLetterConfig_1 = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DeadLetterConfig_1" });

const RunCommandTarget_1 = Schema.Struct({
  Values: Schema.Array(Schema.String).check(Schema.isUnique()),
  Key: Schema.String,
}).annotate({ identifier: "RunCommandTarget_1" });

const RunCommandParameters_1 = Schema.Struct({
  RunCommandTargets: Schema.Array(RunCommandTarget_1).check(Schema.isUnique()),
}).annotate({ identifier: "RunCommandParameters_1" });

const InputTransformer_1 = Schema.Struct({
  InputPathsMap: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  InputTemplate: Schema.String,
}).annotate({ identifier: "InputTransformer_1" });

const AwsVpcConfiguration_1 = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  Subnets: Schema.Array(Schema.String),
  AssignPublicIp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AwsVpcConfiguration_1" });

const NetworkConfiguration_1 = Schema.Struct({
  AwsVpcConfiguration: Schema.optionalKey(AwsVpcConfiguration_1),
}).annotate({ identifier: "NetworkConfiguration_1" });

const EcsParameters_1 = Schema.Struct({
  PlatformVersion: Schema.optionalKey(Schema.String),
  Group: Schema.optionalKey(Schema.String),
  EnableECSManagedTags: Schema.optionalKey(Schema.Boolean),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
  PlacementConstraints: Schema.optionalKey(ResourceInputItems_1),
  PropagateTags: Schema.optionalKey(Schema.String),
  TaskCount: Schema.optionalKey(Schema.Int),
  PlacementStrategies: Schema.optionalKey(ResourceInputItems_2),
  CapacityProviderStrategy: Schema.optionalKey(ResourceInputItems_3),
  LaunchType: Schema.optionalKey(Schema.String),
  ReferenceId: Schema.optionalKey(Schema.String),
  TagList: Schema.optionalKey(ResourceInputItems_4),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration_1),
  TaskDefinitionArn: Schema.String,
}).annotate({ identifier: "EcsParameters_1" });

const Target_1 = Schema.Struct({
  InputPath: Schema.optionalKey(Schema.String),
  HttpParameters: Schema.optionalKey(HttpParameters_1),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_1),
  RunCommandParameters: Schema.optionalKey(RunCommandParameters_1),
  InputTransformer: Schema.optionalKey(InputTransformer_1),
  KinesisParameters: Schema.optionalKey(KinesisParameters),
  RoleArn: Schema.optionalKey(Schema.String),
  RedshiftDataParameters: Schema.optionalKey(RedshiftDataParameters),
  AppSyncParameters: Schema.optionalKey(AppSyncParameters),
  Input: Schema.optionalKey(Schema.String),
  SqsParameters: Schema.optionalKey(SqsParameters),
  EcsParameters: Schema.optionalKey(EcsParameters_1),
  BatchParameters: Schema.optionalKey(BatchParameters),
  Id: Schema.String,
  Arn: Schema.String,
  SageMakerPipelineParameters: Schema.optionalKey(SageMakerPipelineParameters),
  RetryPolicy: Schema.optionalKey(RetryPolicy),
}).annotate({ identifier: "Target_1" });

export type AWSRuleProps = typeof AWSRulePropsSchema.Type;

export const AWSRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "events",
  resource: "rule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["EventBusName"]],
  },
  stableOutputsOnUpdate: ["Arn"],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    EventBusName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.",
      }),
    ),
    EventPattern: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Record(Schema.String, ResourceInputJsonSchema),
      ]).annotate({
        description:
          "The event pattern of the rule. For more information, see Events and Event Patterns in the Amazon EventBridge User Guide.",
      }),
    ),
    ScheduleExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more information, see Creating an Amazon EventBridge rule that runs on a schedule.',
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "The description of the rule." }),
    ),
    State: Schema.optionalKey(ResourceInputAlternatives),
    Targets: Schema.optionalKey(
      Schema.Array(Target)
        .annotate({
          description:
            "Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule.\nTargets are the resources that are invoked when a rule is triggered.",
        })
        .check(Schema.isUnique()),
    ),
    RoleArn: Schema.optionalKey(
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
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the role that is used for target invocation.",
        }),
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_5),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the rule." }),
    ),
  }),
  AWSRuleResourceSchema,
);

export type AWSRuleOutputs = typeof AWSRuleOutputsSchema.Type;

export const AWSRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the rule, such as arn:aws:events:us-east-2:123456789012:rule/example.",
    }),
  ),
});

export type AWSRuleRequest = typeof AWSRuleRequestSchema.Type;

export const AWSRuleRequestSchema = Schema.Struct({
  EventBusName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.",
    }),
  ),
  EventPattern: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]).annotate({
      description:
        "The event pattern of the rule. For more information, see Events and Event Patterns in the Amazon EventBridge User Guide.",
    }),
  ),
  ScheduleExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more information, see Creating an Amazon EventBridge rule that runs on a schedule.',
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the rule." }),
  ),
  State: Schema.optionalKey(ResourceInputAlternatives),
  Targets: Schema.optionalKey(
    Schema.Array(Target_1)
      .annotate({
        description:
          "Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule.\nTargets are the resources that are invoked when a rule is triggered.",
      })
      .check(Schema.isUnique()),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the role that is used for target invocation.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_5),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the rule." }),
  ),
});

/**
 * The AWSRuleRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSRuleRelationshipIssues = [
  {
    propertyPath: ["EventBusName"],
    sourceType: "AWS::Events::EventBus",
    sourceProperties: [["Name"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("rule"),
});

/**
 * The AWSRuleResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRuleResource<Props = AWSRuleProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "rule";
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
        service: "events",
        resource: "rule",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSRuleOutputs>["Arn"] {
    const value: Required<AWSRuleOutputs>["Arn"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Arn",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.Arn),
    );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSRuleOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRuleOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRuleDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRuleDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuleResource<Props> {
  const resource: AWSRuleResource<Props> = new AWSRuleResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSRule = Effect.fn("AWSRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRulePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRuleResourceTypeSchema, {
    propsSchema: AWSRulePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRuleRequestSchema,
    outputsSchema: AWSRuleOutputsSchema,
    props,
  });
  const resource: AWSRuleResource = createAWSRuleDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
