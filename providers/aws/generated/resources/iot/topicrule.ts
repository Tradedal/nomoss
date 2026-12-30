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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const CloudwatchAlarmAction = Schema.Struct({
  StateValue: Schema.String,
  AlarmName: Schema.String,
  StateReason: Schema.String,
  RoleArn: Schema.String,
}).annotate({ identifier: "CloudwatchAlarmAction" });

const CloudwatchLogsAction = Schema.Struct({
  LogGroupName: Schema.String,
  RoleArn: Schema.String,
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CloudwatchLogsAction" });

const CloudwatchMetricAction = Schema.Struct({
  MetricName: Schema.String,
  MetricValue: Schema.String,
  MetricNamespace: Schema.String,
  MetricUnit: Schema.String,
  RoleArn: Schema.String,
  MetricTimestamp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CloudwatchMetricAction" });

const DynamoDBAction = Schema.Struct({
  TableName: Schema.String,
  PayloadField: Schema.optionalKey(Schema.String),
  RangeKeyField: Schema.optionalKey(Schema.String),
  HashKeyField: Schema.String,
  RangeKeyValue: Schema.optionalKey(Schema.String),
  RangeKeyType: Schema.optionalKey(Schema.String),
  HashKeyType: Schema.optionalKey(Schema.String),
  HashKeyValue: Schema.String,
  RoleArn: Schema.String,
}).annotate({ identifier: "DynamoDBAction" });

const PutItemInput = Schema.Struct({
  TableName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("dynamodb"),
          resource: Schema.Literal("table"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TableName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "PutItemInput" });

const DynamoDBv2Action = Schema.Struct({
  PutItem: Schema.optionalKey(PutItemInput),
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
}).annotate({ identifier: "DynamoDBv2Action" });

const ElasticsearchAction = Schema.Struct({
  Type: Schema.String,
  Index: Schema.String,
  Id: Schema.String,
  Endpoint: Schema.String,
  RoleArn: Schema.String,
}).annotate({ identifier: "ElasticsearchAction" });

const FirehoseAction = Schema.Struct({
  DeliveryStreamName: Schema.Union([
    Schema.Union([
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
              source: ["DeliveryStreamName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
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
    Schema.String,
  ]),
  Separator: Schema.optionalKey(Schema.String),
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "FirehoseAction" });

const HttpActionHeader = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "HttpActionHeader" });

const SigV4Authorization = Schema.Struct({
  ServiceName: Schema.String,
  SigningRegion: Schema.String,
  RoleArn: Schema.String,
}).annotate({ identifier: "SigV4Authorization" });

const HttpAuthorization = Schema.Struct({
  Sigv4: Schema.optionalKey(SigV4Authorization),
}).annotate({ identifier: "HttpAuthorization" });

const BatchConfig = Schema.Struct({
  MaxBatchOpenMs: Schema.optionalKey(Schema.Int),
  MaxBatchSize: Schema.optionalKey(Schema.Int),
  MaxBatchSizeBytes: Schema.optionalKey(Schema.Int),
  BatchAcrossTopics: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "BatchConfig" });

const HttpAction = Schema.Struct({
  ConfirmationUrl: Schema.optionalKey(Schema.String),
  Headers: Schema.optionalKey(
    Schema.Array(HttpActionHeader).check(Schema.isUnique()),
  ),
  Url: Schema.String,
  Auth: Schema.optionalKey(HttpAuthorization),
  EnableBatching: Schema.optionalKey(Schema.Boolean),
  BatchConfig: Schema.optionalKey(BatchConfig),
}).annotate({ identifier: "HttpAction" });

const IotAnalyticsAction = Schema.Struct({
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
    Schema.String,
  ]),
  ChannelName: Schema.String,
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "IotAnalyticsAction" });

const IotEventsAction = Schema.Struct({
  InputName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iotevents"),
          resource: Schema.Literal("input"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InputName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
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
    Schema.String,
  ]),
  MessageId: Schema.optionalKey(Schema.String),
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "IotEventsAction" });

const AssetPropertyVariant = Schema.Struct({
  StringValue: Schema.optionalKey(Schema.String),
  DoubleValue: Schema.optionalKey(Schema.String),
  BooleanValue: Schema.optionalKey(Schema.String),
  IntegerValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AssetPropertyVariant" });

const AssetPropertyTimestamp = Schema.Struct({
  TimeInSeconds: Schema.String,
  OffsetInNanos: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AssetPropertyTimestamp" });

const AssetPropertyValue = Schema.Struct({
  Value: AssetPropertyVariant,
  Timestamp: AssetPropertyTimestamp,
  Quality: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AssetPropertyValue" });

const PutAssetPropertyValueEntry = Schema.Struct({
  PropertyAlias: Schema.optionalKey(Schema.String),
  PropertyValues: Schema.Array(AssetPropertyValue).check(Schema.isUnique()),
  AssetId: Schema.optionalKey(Schema.String),
  EntryId: Schema.optionalKey(Schema.String),
  PropertyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutAssetPropertyValueEntry" });

const IotSiteWiseAction = Schema.Struct({
  RoleArn: Schema.String,
  PutAssetPropertyValueEntries: Schema.Array(PutAssetPropertyValueEntry).check(
    Schema.isUnique(),
  ),
}).annotate({ identifier: "IotSiteWiseAction" });

const KafkaActionHeader = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "KafkaActionHeader" });

const ResourceInputItems = Schema.Array(KafkaActionHeader).check(
  Schema.isUnique(),
);

const KafkaAction = Schema.Struct({
  DestinationArn: Schema.String,
  Topic: Schema.String,
  Key: Schema.optionalKey(Schema.String),
  Partition: Schema.optionalKey(Schema.String),
  ClientProperties: Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.Union([
      Schema.String,
      ResourceOutputSchema(Schema.String).annotate({
        expected: "ResourceOutput",
      }),
    ]),
  ).check(Schema.isMinProperties(1)),
  Headers: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "KafkaAction" });

const KinesisAction = Schema.Struct({
  PartitionKey: Schema.optionalKey(Schema.String),
  StreamName: Schema.String,
  RoleArn: Schema.String,
}).annotate({ identifier: "KinesisAction" });

const LambdaAction = Schema.Struct({
  FunctionArn: Schema.optionalKey(
    Schema.Union([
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
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "LambdaAction" });

const Timestamp = Schema.Struct({
  Value: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Timestamp" });

const LocationAction = Schema.Struct({
  RoleArn: Schema.String,
  TrackerName: Schema.String,
  DeviceId: Schema.String,
  Latitude: Schema.String,
  Longitude: Schema.String,
  Timestamp: Schema.optionalKey(Timestamp),
}).annotate({ identifier: "LocationAction" });

const OpenSearchAction = Schema.Struct({
  Type: Schema.String,
  Index: Schema.String,
  Id: Schema.String,
  Endpoint: Schema.String,
  RoleArn: Schema.String,
}).annotate({ identifier: "OpenSearchAction" });

const UserProperty = Schema.Struct({
  Key: Schema.String.check(Schema.isMaxCodePoints(1024)),
  Value: Schema.String.check(Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "UserProperty" });

const UserProperties = Schema.Array(UserProperty).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "UserProperties",
  }),
);

const RepublishActionHeaders = Schema.Struct({
  PayloadFormatIndicator: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  ContentType: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  ResponseTopic: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  CorrelationData: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  MessageExpiry: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  UserProperties: Schema.optionalKey(UserProperties),
}).annotate({ identifier: "RepublishActionHeaders" });

const RepublishAction = Schema.Struct({
  Qos: Schema.optionalKey(Schema.Int),
  Topic: Schema.String,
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
    Schema.String,
  ]),
  Headers: Schema.optionalKey(RepublishActionHeaders),
}).annotate({ identifier: "RepublishAction" });

const CannedAccessControlList = Schema.Literals([
  "private",
  "public-read",
  "public-read-write",
  "aws-exec-read",
  "authenticated-read",
  "bucket-owner-read",
  "bucket-owner-full-control",
  "log-delivery-write",
]).annotate({ identifier: "CannedAccessControlList" });

const S3Action = Schema.Struct({
  BucketName: Schema.Union([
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
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Key: Schema.String,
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
    Schema.String,
  ]),
  CannedAcl: Schema.optionalKey(CannedAccessControlList),
}).annotate({ identifier: "S3Action" });

const SnsAction = Schema.Struct({
  TargetArn: Schema.Union([
    Schema.Union([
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
    ]),
    Schema.String,
  ]),
  MessageFormat: Schema.optionalKey(Schema.String),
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
    Schema.String,
  ]),
}).annotate({ identifier: "SnsAction" });

const SqsAction = Schema.Struct({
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
    Schema.String,
  ]),
  UseBase64: Schema.optionalKey(Schema.Boolean),
  QueueUrl: Schema.Union([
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
              source: ["QueueUrl"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "SqsAction" });

const StepFunctionsAction = Schema.Struct({
  ExecutionNamePrefix: Schema.optionalKey(Schema.String),
  StateMachineName: Schema.String,
  RoleArn: Schema.String,
}).annotate({ identifier: "StepFunctionsAction" });

const TimestreamDimension = Schema.Struct({
  Name: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "TimestreamDimension" });

const TimestreamDimensionsList = Schema.Array(TimestreamDimension).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(128).annotate({
    expected: "a value with a length of at most 128",
    identifier: "TimestreamDimensionsList",
  }),
);

const TimestreamTimestamp = Schema.Struct({
  Value: Schema.String,
  Unit: Schema.String,
}).annotate({ identifier: "TimestreamTimestamp" });

const TimestreamAction = Schema.Struct({
  RoleArn: Schema.String,
  DatabaseName: Schema.String,
  TableName: Schema.String,
  Dimensions: TimestreamDimensionsList,
  Timestamp: Schema.optionalKey(TimestreamTimestamp),
}).annotate({ identifier: "TimestreamAction" });

const Action = Schema.Struct({
  CloudwatchAlarm: Schema.optionalKey(CloudwatchAlarmAction),
  CloudwatchLogs: Schema.optionalKey(CloudwatchLogsAction),
  CloudwatchMetric: Schema.optionalKey(CloudwatchMetricAction),
  DynamoDB: Schema.optionalKey(DynamoDBAction),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2Action),
  Elasticsearch: Schema.optionalKey(ElasticsearchAction),
  Firehose: Schema.optionalKey(FirehoseAction),
  Http: Schema.optionalKey(HttpAction),
  IotAnalytics: Schema.optionalKey(IotAnalyticsAction),
  IotEvents: Schema.optionalKey(IotEventsAction),
  IotSiteWise: Schema.optionalKey(IotSiteWiseAction),
  Kafka: Schema.optionalKey(KafkaAction),
  Kinesis: Schema.optionalKey(KinesisAction),
  Lambda: Schema.optionalKey(LambdaAction),
  Location: Schema.optionalKey(LocationAction),
  OpenSearch: Schema.optionalKey(OpenSearchAction),
  Republish: Schema.optionalKey(RepublishAction),
  S3: Schema.optionalKey(S3Action),
  Sns: Schema.optionalKey(SnsAction),
  Sqs: Schema.optionalKey(SqsAction),
  StepFunctions: Schema.optionalKey(StepFunctionsAction),
  Timestream: Schema.optionalKey(TimestreamAction),
}).annotate({ identifier: "Action" });

const PutItemInput_1 = Schema.Struct({
  TableName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("dynamodb"),
          resource: Schema.Literal("table"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TableName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "PutItemInput_1" });

const DynamoDBv2Action_1 = Schema.Struct({
  PutItem: Schema.optionalKey(PutItemInput_1),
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
}).annotate({ identifier: "DynamoDBv2Action_1" });

const FirehoseAction_1 = Schema.Struct({
  DeliveryStreamName: Schema.Union([
    Schema.Union([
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
              source: ["DeliveryStreamName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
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
    Schema.String,
  ]),
  Separator: Schema.optionalKey(Schema.String),
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "FirehoseAction_1" });

const IotAnalyticsAction_1 = Schema.Struct({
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
    Schema.String,
  ]),
  ChannelName: Schema.String,
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "IotAnalyticsAction_1" });

const IotEventsAction_1 = Schema.Struct({
  InputName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iotevents"),
          resource: Schema.Literal("input"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InputName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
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
    Schema.String,
  ]),
  MessageId: Schema.optionalKey(Schema.String),
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "IotEventsAction_1" });

const LambdaAction_1 = Schema.Struct({
  FunctionArn: Schema.optionalKey(
    Schema.Union([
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
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "LambdaAction_1" });

const RepublishAction_1 = Schema.Struct({
  Qos: Schema.optionalKey(Schema.Int),
  Topic: Schema.String,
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
    Schema.String,
  ]),
  Headers: Schema.optionalKey(RepublishActionHeaders),
}).annotate({ identifier: "RepublishAction_1" });

const S3Action_1 = Schema.Struct({
  BucketName: Schema.Union([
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
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Key: Schema.String,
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
    Schema.String,
  ]),
  CannedAcl: Schema.optionalKey(CannedAccessControlList),
}).annotate({ identifier: "S3Action_1" });

const SnsAction_1 = Schema.Struct({
  TargetArn: Schema.Union([
    Schema.Union([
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
    ]),
    Schema.String,
  ]),
  MessageFormat: Schema.optionalKey(Schema.String),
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
    Schema.String,
  ]),
}).annotate({ identifier: "SnsAction_1" });

const SqsAction_1 = Schema.Struct({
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
    Schema.String,
  ]),
  UseBase64: Schema.optionalKey(Schema.Boolean),
  QueueUrl: Schema.Union([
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
              source: ["QueueUrl"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "SqsAction_1" });

const Action_1 = Schema.Struct({
  CloudwatchAlarm: Schema.optionalKey(CloudwatchAlarmAction),
  CloudwatchLogs: Schema.optionalKey(CloudwatchLogsAction),
  CloudwatchMetric: Schema.optionalKey(CloudwatchMetricAction),
  DynamoDB: Schema.optionalKey(DynamoDBAction),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2Action_1),
  Elasticsearch: Schema.optionalKey(ElasticsearchAction),
  Firehose: Schema.optionalKey(FirehoseAction_1),
  Http: Schema.optionalKey(HttpAction),
  IotAnalytics: Schema.optionalKey(IotAnalyticsAction_1),
  IotEvents: Schema.optionalKey(IotEventsAction_1),
  IotSiteWise: Schema.optionalKey(IotSiteWiseAction),
  Kafka: Schema.optionalKey(KafkaAction),
  Kinesis: Schema.optionalKey(KinesisAction),
  Lambda: Schema.optionalKey(LambdaAction_1),
  Location: Schema.optionalKey(LocationAction),
  OpenSearch: Schema.optionalKey(OpenSearchAction),
  Republish: Schema.optionalKey(RepublishAction_1),
  S3: Schema.optionalKey(S3Action_1),
  Sns: Schema.optionalKey(SnsAction_1),
  Sqs: Schema.optionalKey(SqsAction_1),
  StepFunctions: Schema.optionalKey(StepFunctionsAction),
  Timestream: Schema.optionalKey(TimestreamAction),
}).annotate({ identifier: "Action_1" });

const TopicRulePayload = Schema.Struct({
  RuleDisabled: Schema.optionalKey(Schema.Boolean),
  ErrorAction: Schema.optionalKey(Action),
  Description: Schema.optionalKey(Schema.String),
  AwsIotSqlVersion: Schema.optionalKey(Schema.String),
  Actions: Schema.Array(Action_1),
  Sql: Schema.String,
}).annotate({ identifier: "TopicRulePayload" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag);

const PutItemInput_2 = Schema.Struct({ TableName: Schema.String }).annotate({
  identifier: "PutItemInput_2",
});

const DynamoDBv2Action_2 = Schema.Struct({
  PutItem: Schema.optionalKey(PutItemInput_2),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DynamoDBv2Action_2" });

const FirehoseAction_2 = Schema.Struct({
  DeliveryStreamName: Schema.String,
  RoleArn: Schema.String,
  Separator: Schema.optionalKey(Schema.String),
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "FirehoseAction_2" });

const IotAnalyticsAction_2 = Schema.Struct({
  RoleArn: Schema.String,
  ChannelName: Schema.String,
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "IotAnalyticsAction_2" });

const IotEventsAction_2 = Schema.Struct({
  InputName: Schema.String,
  RoleArn: Schema.String,
  MessageId: Schema.optionalKey(Schema.String),
  BatchMode: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "IotEventsAction_2" });

const KafkaAction_1 = Schema.Struct({
  DestinationArn: Schema.String,
  Topic: Schema.String,
  Key: Schema.optionalKey(Schema.String),
  Partition: Schema.optionalKey(Schema.String),
  ClientProperties: Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.String,
  ).check(Schema.isMinProperties(1)),
  Headers: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "KafkaAction_1" });

const LambdaAction_2 = Schema.Struct({
  FunctionArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LambdaAction_2" });

const RepublishAction_2 = Schema.Struct({
  Qos: Schema.optionalKey(Schema.Int),
  Topic: Schema.String,
  RoleArn: Schema.String,
  Headers: Schema.optionalKey(RepublishActionHeaders),
}).annotate({ identifier: "RepublishAction_2" });

const S3Action_2 = Schema.Struct({
  BucketName: Schema.String,
  Key: Schema.String,
  RoleArn: Schema.String,
  CannedAcl: Schema.optionalKey(CannedAccessControlList),
}).annotate({ identifier: "S3Action_2" });

const SnsAction_2 = Schema.Struct({
  TargetArn: Schema.String,
  MessageFormat: Schema.optionalKey(Schema.String),
  RoleArn: Schema.String,
}).annotate({ identifier: "SnsAction_2" });

const SqsAction_2 = Schema.Struct({
  RoleArn: Schema.String,
  UseBase64: Schema.optionalKey(Schema.Boolean),
  QueueUrl: Schema.String,
}).annotate({ identifier: "SqsAction_2" });

const Action_2 = Schema.Struct({
  CloudwatchAlarm: Schema.optionalKey(CloudwatchAlarmAction),
  CloudwatchLogs: Schema.optionalKey(CloudwatchLogsAction),
  CloudwatchMetric: Schema.optionalKey(CloudwatchMetricAction),
  DynamoDB: Schema.optionalKey(DynamoDBAction),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2Action_2),
  Elasticsearch: Schema.optionalKey(ElasticsearchAction),
  Firehose: Schema.optionalKey(FirehoseAction_2),
  Http: Schema.optionalKey(HttpAction),
  IotAnalytics: Schema.optionalKey(IotAnalyticsAction_2),
  IotEvents: Schema.optionalKey(IotEventsAction_2),
  IotSiteWise: Schema.optionalKey(IotSiteWiseAction),
  Kafka: Schema.optionalKey(KafkaAction_1),
  Kinesis: Schema.optionalKey(KinesisAction),
  Lambda: Schema.optionalKey(LambdaAction_2),
  Location: Schema.optionalKey(LocationAction),
  OpenSearch: Schema.optionalKey(OpenSearchAction),
  Republish: Schema.optionalKey(RepublishAction_2),
  S3: Schema.optionalKey(S3Action_2),
  Sns: Schema.optionalKey(SnsAction_2),
  Sqs: Schema.optionalKey(SqsAction_2),
  StepFunctions: Schema.optionalKey(StepFunctionsAction),
  Timestream: Schema.optionalKey(TimestreamAction),
}).annotate({ identifier: "Action_2" });

const TopicRulePayload_1 = Schema.Struct({
  RuleDisabled: Schema.optionalKey(Schema.Boolean),
  ErrorAction: Schema.optionalKey(Action_2),
  Description: Schema.optionalKey(Schema.String),
  AwsIotSqlVersion: Schema.optionalKey(Schema.String),
  Actions: Schema.Array(Action_2),
  Sql: Schema.String,
}).annotate({ identifier: "TopicRulePayload_1" });

export type AWSTopicRuleProps = typeof AWSTopicRulePropsSchema.Type;

export const AWSTopicRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "topicrule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RuleName"]],
  },
  primaryIdentifier: ["/properties/RuleName"],
});

export const AWSTopicRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    RuleName: Schema.optionalKey(Schema.String),
    TopicRulePayload: TopicRulePayload,
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSTopicRuleResourceSchema,
);

export type AWSTopicRuleOutputs = typeof AWSTopicRuleOutputsSchema.Type;

export const AWSTopicRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  RuleName: Schema.optionalKey(Schema.String),
});

export type AWSTopicRuleRequest = typeof AWSTopicRuleRequestSchema.Type;

export const AWSTopicRuleRequestSchema = Schema.Struct({
  RuleName: Schema.optionalKey(Schema.String),
  TopicRulePayload: TopicRulePayload_1,
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSTopicRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTopicRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("topicrule"),
});

/**
 * The AWSTopicRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTopicRuleResource<
  Props = AWSTopicRuleProps,
> extends ResourceDeclaration<
  typeof AWSTopicRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTopicRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The RuleName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleName() {
    return this.readOutput(
      "RuleName",
      Schema.requiredKey(AWSTopicRuleOutputsSchema.fields.RuleName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTopicRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTopicRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTopicRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTopicRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTopicRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTopicRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTopicRuleResource(fields);
}

/**
 * The AWSTopicRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTopicRule = Effect.fn("AWSTopicRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTopicRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTopicRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTopicRuleResourceTypeSchema,
    {
      propsSchema: AWSTopicRulePropsSchema,
      requestSchema: AWSTopicRuleRequestSchema,
      outputsSchema: AWSTopicRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTopicRuleResource = createAWSTopicRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
