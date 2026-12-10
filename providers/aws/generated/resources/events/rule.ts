// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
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
type ResourceInputAlternatives =
  | "DISABLED"
  | "ENABLED"
  | "ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS";
const ResourceInputAlternatives = Schema.Literals([
  "DISABLED",
  "ENABLED",
  "ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS",
]).annotate({ description: "The state of the rule." });
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface HttpParameters {
  readonly PathParameterValues?: ResourceInputItems;
  readonly HeaderParameters?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly QueryStringParameters?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
}
const HttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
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
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
}).annotate({ identifier: "HttpParameters" });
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
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "DeadLetterConfig" });
interface RunCommandTarget {
  readonly Values: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "instance";
      }>
    | string
  >;
  readonly Key: string;
}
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
  ).check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  ),
  Key: Schema.String,
}).annotate({ identifier: "RunCommandTarget" });
interface RunCommandParameters {
  readonly RunCommandTargets: globalThis.ReadonlyArray<RunCommandTarget>;
}
const RunCommandParameters = Schema.Struct({
  RunCommandTargets: Schema.Array(RunCommandTarget).check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  ),
}).annotate({ identifier: "RunCommandParameters" });
interface InputTransformer {
  readonly InputPathsMap?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly InputTemplate: string;
}
const InputTransformer = Schema.Struct({
  InputPathsMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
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
interface KinesisParameters {
  readonly PartitionKeyPath: string;
}
const KinesisParameters = Schema.Struct({
  PartitionKeyPath: Schema.String,
}).annotate({ identifier: "KinesisParameters" });
interface RedshiftDataParameters {
  readonly StatementName?: string;
  readonly Sqls?: globalThis.ReadonlyArray<string>;
  readonly Database: string;
  readonly SecretManagerArn?: string;
  readonly DbUser?: string;
  readonly Sql?: string;
  readonly WithEvent?: boolean;
}
const RedshiftDataParameters = Schema.Struct({
  StatementName: Schema.optionalKey(Schema.String),
  Sqls: Schema.optionalKey(Schema.Array(Schema.String)),
  Database: Schema.String,
  SecretManagerArn: Schema.optionalKey(Schema.String),
  DbUser: Schema.optionalKey(Schema.String),
  Sql: Schema.optionalKey(Schema.String),
  WithEvent: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RedshiftDataParameters" });
interface AppSyncParameters {
  readonly GraphQLOperation: string;
}
const AppSyncParameters = Schema.Struct({
  GraphQLOperation: Schema.String,
}).annotate({ identifier: "AppSyncParameters" });
interface SqsParameters {
  readonly MessageGroupId: string;
}
const SqsParameters = Schema.Struct({ MessageGroupId: Schema.String }).annotate(
  { identifier: "SqsParameters" },
);
interface PlacementConstraint {
  readonly Type?: string;
  readonly Expression?: string;
}
const PlacementConstraint = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Expression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PlacementConstraint" });
type ResourceInputItems_1 = globalThis.ReadonlyArray<PlacementConstraint>;
const ResourceInputItems_1 = Schema.Array(PlacementConstraint).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface PlacementStrategy {
  readonly Field?: string;
  readonly Type?: string;
}
const PlacementStrategy = Schema.Struct({
  Field: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PlacementStrategy" });
type ResourceInputItems_2 = globalThis.ReadonlyArray<PlacementStrategy>;
const ResourceInputItems_2 = Schema.Array(PlacementStrategy).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface CapacityProviderStrategyItem {
  readonly CapacityProvider: string;
  readonly Base?: number;
  readonly Weight?: number;
}
const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.String,
  Base: Schema.optionalKey(Schema.Int),
  Weight: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CapacityProviderStrategyItem" });
type ResourceInputItems_3 =
  globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
const ResourceInputItems_3 = Schema.Array(CapacityProviderStrategyItem).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface Tag {
  readonly Value?: string;
  readonly Key?: string;
}
const Tag = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });
type ResourceInputItems_4 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_4 = Schema.Array(Tag).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface AwsVpcConfiguration {
  readonly SecurityGroups?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string
  >;
  readonly Subnets: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string
  >;
  readonly AssignPublicIp?: string;
}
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
    ).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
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
interface NetworkConfiguration {
  readonly AwsVpcConfiguration?: AwsVpcConfiguration;
}
const NetworkConfiguration = Schema.Struct({
  AwsVpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({ identifier: "NetworkConfiguration" });
interface EcsParameters {
  readonly PlatformVersion?: string;
  readonly Group?: string;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: ResourceInputItems_1;
  readonly PropagateTags?: string;
  readonly TaskCount?: number;
  readonly PlacementStrategies?: ResourceInputItems_2;
  readonly CapacityProviderStrategy?: ResourceInputItems_3;
  readonly LaunchType?: string;
  readonly ReferenceId?: string;
  readonly TagList?: ResourceInputItems_4;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly TaskDefinitionArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "taskdefinition";
      }>
    | string;
}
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
interface BatchArrayProperties {
  readonly Size?: number;
}
const BatchArrayProperties = Schema.Struct({
  Size: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BatchArrayProperties" });
interface BatchRetryStrategy {
  readonly Attempts?: number;
}
const BatchRetryStrategy = Schema.Struct({
  Attempts: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BatchRetryStrategy" });
interface BatchParameters {
  readonly ArrayProperties?: BatchArrayProperties;
  readonly JobName: string;
  readonly RetryStrategy?: BatchRetryStrategy;
  readonly JobDefinition: string;
}
const BatchParameters = Schema.Struct({
  ArrayProperties: Schema.optionalKey(BatchArrayProperties),
  JobName: Schema.String,
  RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
  JobDefinition: Schema.String,
}).annotate({ identifier: "BatchParameters" });
interface SageMakerPipelineParameter {
  readonly Value: string;
  readonly Name: string;
}
const SageMakerPipelineParameter = Schema.Struct({
  Value: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "SageMakerPipelineParameter" });
interface SageMakerPipelineParameters {
  readonly PipelineParameterList?: globalThis.ReadonlyArray<SageMakerPipelineParameter>;
}
const SageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    Schema.Array(SageMakerPipelineParameter).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  ),
}).annotate({ identifier: "SageMakerPipelineParameters" });
interface RetryPolicy {
  readonly MaximumRetryAttempts?: number;
  readonly MaximumEventAgeInSeconds?: number;
}
const RetryPolicy = Schema.Struct({
  MaximumRetryAttempts: Schema.optionalKey(Schema.Int),
  MaximumEventAgeInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RetryPolicy" });
interface Target {
  readonly InputPath?: string;
  readonly HttpParameters?: HttpParameters;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly RunCommandParameters?: RunCommandParameters;
  readonly InputTransformer?: InputTransformer;
  readonly KinesisParameters?: KinesisParameters;
  readonly RoleArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly RedshiftDataParameters?: RedshiftDataParameters;
  readonly AppSyncParameters?: AppSyncParameters;
  readonly Input?: string;
  readonly SqsParameters?: SqsParameters;
  readonly EcsParameters?: EcsParameters;
  readonly BatchParameters?: BatchParameters;
  readonly Id: string;
  readonly Arn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "stepfunctions";
        readonly resource: "statemachine";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "inspector";
        readonly resource: "assessmenttemplate";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesisfirehose";
        readonly resource: "deliverystream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "batch";
        readonly resource: "jobqueue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesis";
        readonly resource: "stream";
      }>
    | string;
  readonly SageMakerPipelineParameters?: SageMakerPipelineParameters;
  readonly RetryPolicy?: RetryPolicy;
}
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
type ResourceInputItems_5 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_5 = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the event rule.",
});
interface HttpParameters_1 {
  readonly PathParameterValues?: ResourceInputItems;
  readonly HeaderParameters?: {
    readonly [x: string]: string;
  };
  readonly QueryStringParameters?: {
    readonly [x: string]: string;
  };
}
const HttpParameters_1 = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ),
  ),
  QueryStringParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ),
  ),
}).annotate({ identifier: "HttpParameters_1" });
interface DeadLetterConfig_1 {
  readonly Arn?: string;
}
const DeadLetterConfig_1 = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DeadLetterConfig_1" });
interface RunCommandTarget_1 {
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Key: string;
}
const RunCommandTarget_1 = Schema.Struct({
  Values: Schema.Array(Schema.String).check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  ),
  Key: Schema.String,
}).annotate({ identifier: "RunCommandTarget_1" });
interface RunCommandParameters_1 {
  readonly RunCommandTargets: globalThis.ReadonlyArray<RunCommandTarget_1>;
}
const RunCommandParameters_1 = Schema.Struct({
  RunCommandTargets: Schema.Array(RunCommandTarget_1).check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  ),
}).annotate({ identifier: "RunCommandParameters_1" });
interface InputTransformer_1 {
  readonly InputPathsMap?: {
    readonly [x: string]: string;
  };
  readonly InputTemplate: string;
}
const InputTransformer_1 = Schema.Struct({
  InputPathsMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ),
  ),
  InputTemplate: Schema.String,
}).annotate({ identifier: "InputTransformer_1" });
interface AwsVpcConfiguration_1 {
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly Subnets: globalThis.ReadonlyArray<string>;
  readonly AssignPublicIp?: string;
}
const AwsVpcConfiguration_1 = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  ),
  Subnets: Schema.Array(Schema.String),
  AssignPublicIp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AwsVpcConfiguration_1" });
interface NetworkConfiguration_1 {
  readonly AwsVpcConfiguration?: AwsVpcConfiguration_1;
}
const NetworkConfiguration_1 = Schema.Struct({
  AwsVpcConfiguration: Schema.optionalKey(AwsVpcConfiguration_1),
}).annotate({ identifier: "NetworkConfiguration_1" });
interface EcsParameters_1 {
  readonly PlatformVersion?: string;
  readonly Group?: string;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: ResourceInputItems_1;
  readonly PropagateTags?: string;
  readonly TaskCount?: number;
  readonly PlacementStrategies?: ResourceInputItems_2;
  readonly CapacityProviderStrategy?: ResourceInputItems_3;
  readonly LaunchType?: string;
  readonly ReferenceId?: string;
  readonly TagList?: ResourceInputItems_4;
  readonly NetworkConfiguration?: NetworkConfiguration_1;
  readonly TaskDefinitionArn: string;
}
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
interface Target_1 {
  readonly InputPath?: string;
  readonly HttpParameters?: HttpParameters_1;
  readonly DeadLetterConfig?: DeadLetterConfig_1;
  readonly RunCommandParameters?: RunCommandParameters_1;
  readonly InputTransformer?: InputTransformer_1;
  readonly KinesisParameters?: KinesisParameters;
  readonly RoleArn?: string;
  readonly RedshiftDataParameters?: RedshiftDataParameters;
  readonly AppSyncParameters?: AppSyncParameters;
  readonly Input?: string;
  readonly SqsParameters?: SqsParameters;
  readonly EcsParameters?: EcsParameters_1;
  readonly BatchParameters?: BatchParameters;
  readonly Id: string;
  readonly Arn: string;
  readonly SageMakerPipelineParameters?: SageMakerPipelineParameters;
  readonly RetryPolicy?: RetryPolicy;
}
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
export interface AWSRuleProps {
  readonly EventBusName?: string;
  readonly EventPattern?:
    | string
    | {
        readonly [x: string]: ResourceInputJson;
      };
  readonly ScheduleExpression?: string;
  readonly Description?: string;
  readonly State?: ResourceInputAlternatives;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly RoleArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly Tags?: ResourceInputItems_5;
  readonly Name?: string;
}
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
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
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
export interface AWSRuleOutputs {
  readonly Arn?: string;
}
export const AWSRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the rule, such as arn:aws:events:us-east-2:123456789012:rule/example.",
    }),
  ),
});
export interface AWSRuleRequest {
  readonly EventBusName?: string;
  readonly EventPattern?:
    | string
    | {
        readonly [x: string]: Schema.Json;
      };
  readonly ScheduleExpression?: string;
  readonly Description?: string;
  readonly State?: ResourceInputAlternatives;
  readonly Targets?: globalThis.ReadonlyArray<Target_1>;
  readonly RoleArn?: string;
  readonly Tags?: ResourceInputItems_5;
  readonly Name?: string;
}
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
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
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
 * The AWSRuleRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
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
 * The AWSRuleResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRule resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRule = Effect.fn("AWSRule")(function* (input: {
  logicalId: string;
  props: AWSRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRulePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRuleResourceTypeSchema, {
    propsSchema: AWSRulePropsSchema,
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
