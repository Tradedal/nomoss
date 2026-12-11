// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9._\\-]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ -~\\n]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9_-]+\\.amazonaws\\.com$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\d\\s_.,\\-:\\[\\]]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._/\\-:$]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._/\\-:*]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{2}:[0-9]{2}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\- ]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w|\\d|\\.|_]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.+$", "u")),
);

export const CreateTrailResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    S3BucketName: Schema.optionalKey(Schema.String),
    S3KeyPrefix: Schema.optionalKey(Schema.String),
    SnsTopicName: Schema.optionalKey(Schema.String),
    SnsTopicARN: Schema.optionalKey(Schema.String),
    IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
    IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
    TrailARN: Schema.optionalKey(Schema.String),
    LogFileValidationEnabled: Schema.optionalKey(Schema.Boolean),
    CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
    CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
    IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
    RecursiveLogging: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateTrailResponse = typeof CreateTrailResponse.Type;

export const DeleteTrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
  }),
);

export type DeleteTrailRequest = typeof DeleteTrailRequest.Type;

export const DescribeTrailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    trailNameList: Schema.optionalKey(Schema.Array(Schema.String)),
    includeShadowTrails: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DescribeTrailsRequest = typeof DescribeTrailsRequest.Type;

export const GetEventConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrailName: Schema.optionalKey(Schema.String),
      EventDataStore: Schema.optionalKey(Schema.String),
    }),
);

export type GetEventConfigurationRequest =
  typeof GetEventConfigurationRequest.Type;

export const GetEventSelectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrailName: Schema.String,
  }),
);

export type GetEventSelectorsRequest = typeof GetEventSelectorsRequest.Type;

export const GetTrailRequest = DeleteTrailRequest;

export type GetTrailRequest = typeof GetTrailRequest.Type;

export const GetTrailStatusRequest = DeleteTrailRequest;

export type GetTrailStatusRequest = typeof GetTrailStatusRequest.Type;

export const GetTrailStatusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IsLogging: Schema.optionalKey(Schema.Boolean),
    LatestDeliveryError: Schema.optionalKey(Schema.String),
    LatestNotificationError: Schema.optionalKey(Schema.String),
    LatestDeliveryTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LatestNotificationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StartLoggingTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StopLoggingTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LatestCloudWatchLogsDeliveryError: Schema.optionalKey(Schema.String),
    LatestCloudWatchLogsDeliveryTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LatestDigestDeliveryTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LatestDigestDeliveryError: Schema.optionalKey(Schema.String),
    LatestDeliveryAttemptTime: Schema.optionalKey(Schema.String),
    LatestNotificationAttemptTime: Schema.optionalKey(Schema.String),
    LatestNotificationAttemptSucceeded: Schema.optionalKey(Schema.String),
    LatestDeliveryAttemptSucceeded: Schema.optionalKey(Schema.String),
    TimeLoggingStarted: Schema.optionalKey(Schema.String),
    TimeLoggingStopped: Schema.optionalKey(Schema.String),
  }),
);

export type GetTrailStatusResponse = typeof GetTrailStatusResponse.Type;

export const ListPublicKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListPublicKeysRequest = typeof ListPublicKeysRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceIdList: Schema.Array(Schema.String),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListTrailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTrailsRequest = typeof ListTrailsRequest.Type;

export const StartLoggingRequest = DeleteTrailRequest;

export type StartLoggingRequest = typeof StartLoggingRequest.Type;

export const StopLoggingRequest = DeleteTrailRequest;

export type StopLoggingRequest = typeof StopLoggingRequest.Type;

export const UpdateTrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    S3BucketName: Schema.optionalKey(Schema.String),
    S3KeyPrefix: Schema.optionalKey(Schema.String),
    SnsTopicName: Schema.optionalKey(Schema.String),
    IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
    IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
    EnableLogFileValidation: Schema.optionalKey(Schema.Boolean),
    CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
    CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
    IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
    RecursiveLogging: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateTrailRequest = typeof UpdateTrailRequest.Type;

export const UpdateTrailResponse = CreateTrailResponse;

export type UpdateTrailResponse = typeof UpdateTrailResponse.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_3.annotate({ identifier: "UUID" }),
  ),
);

export type UUID = typeof UUID.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
    schemaPattern_4.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("QUEUED"),
    Schema.Literal("RUNNING"),
    Schema.Literal("FINISHED"),
    Schema.Literal("FAILED"),
    Schema.Literal("CANCELLED"),
    Schema.Literal("TIMED_OUT"),
  ]).annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = typeof QueryStatus.Type;

export const ChannelName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ChannelName" }),
  ),
);

export type ChannelName = typeof ChannelName.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_2.annotate({ identifier: "Source" }),
  ),
);

export type Source = typeof Source.Type;

export const ChannelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "ChannelArn" }),
  ),
);

export type ChannelArn = typeof ChannelArn.Type;

export const DashboardName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "DashboardName" }),
  ),
);

export type DashboardName = typeof DashboardName.Type;

export const DashboardArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "DashboardArn" })),
);

export type DashboardArn = typeof DashboardArn.Type;

export const DashboardType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("MANAGED"), Schema.Literal("CUSTOM")]).annotate({
    identifier: "DashboardType",
  }),
);

export type DashboardType = typeof DashboardType.Type;

export const EventDataStoreName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "EventDataStoreName" }),
  ),
);

export type EventDataStoreName = typeof EventDataStoreName.Type;

export const EventDataStoreKmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(350).annotate({
      expected: "a string with at most 350 code points",
    }),
    schemaPattern.annotate({ identifier: "EventDataStoreKmsKeyId" }),
  ),
);

export type EventDataStoreKmsKeyId = typeof EventDataStoreKmsKeyId.Type;

export const BillingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EXTENDABLE_RETENTION_PRICING"),
    Schema.Literal("FIXED_RETENTION_PRICING"),
  ]).annotate({ identifier: "BillingMode" }),
);

export type BillingMode = typeof BillingMode.Type;

export const EventDataStoreArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "EventDataStoreArn" }),
  ),
);

export type EventDataStoreArn = typeof EventDataStoreArn.Type;

export const EventDataStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATED"),
    Schema.Literal("ENABLED"),
    Schema.Literal("PENDING_DELETION"),
    Schema.Literal("STARTING_INGESTION"),
    Schema.Literal("STOPPING_INGESTION"),
    Schema.Literal("STOPPED_INGESTION"),
  ]).annotate({ identifier: "EventDataStoreStatus" }),
);

export type EventDataStoreStatus = typeof EventDataStoreStatus.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const QueryAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_7.annotate({ identifier: "QueryAlias" }),
  ),
);

export type QueryAlias = typeof QueryAlias.Type;

export const RefreshId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_4.annotate({ identifier: "RefreshId" }),
  ),
);

export type RefreshId = typeof RefreshId.Type;

export const QueryStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
    schemaPattern_8.annotate({ identifier: "QueryStatement" }),
  ),
);

export type QueryStatement = typeof QueryStatement.Type;

export const QueryStatisticsForDescribeQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventsMatched: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      EventsScanned: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      BytesScanned: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ExecutionTimeInMillis: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "QueryStatisticsForDescribeQuery" }),
);

export type QueryStatisticsForDescribeQuery =
  typeof QueryStatisticsForDescribeQuery.Type;

export const DeliveryS3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_9.annotate({ identifier: "DeliveryS3Uri" }),
  ),
);

export type DeliveryS3Uri = typeof DeliveryS3Uri.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUCCESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("FAILED_SIGNING_FILE"),
    Schema.Literal("PENDING"),
    Schema.Literal("RESOURCE_NOT_FOUND"),
    Schema.Literal("ACCESS_DENIED"),
    Schema.Literal("ACCESS_DENIED_SIGNING_FILE"),
    Schema.Literal("CANCELLED"),
    Schema.Literal("UNKNOWN"),
  ]).annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const Prompt = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
    schemaPattern_10.annotate({ identifier: "Prompt" }),
  ),
);

export type Prompt = typeof Prompt.Type;

export const Trail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    S3BucketName: Schema.optionalKey(Schema.String),
    S3KeyPrefix: Schema.optionalKey(Schema.String),
    SnsTopicName: Schema.optionalKey(Schema.String),
    SnsTopicARN: Schema.optionalKey(Schema.String),
    IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
    IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
    HomeRegion: Schema.optionalKey(Schema.String),
    TrailARN: Schema.optionalKey(Schema.String),
    LogFileValidationEnabled: Schema.optionalKey(Schema.Boolean),
    CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
    CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
    HasCustomEventSelectors: Schema.optionalKey(Schema.Boolean),
    HasInsightSelectors: Schema.optionalKey(Schema.Boolean),
    IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
    RecursiveLogging: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "Trail" }),
);

export type Trail = typeof Trail.Type;

export const FederationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLING"),
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLING"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "FederationStatus" }),
);

export type FederationStatus = typeof FederationStatus.Type;

export const FederationRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(125).annotate({
      expected: "a string with at most 125 code points",
    }),
    schemaPattern_11.annotate({ identifier: "FederationRoleArn" }),
  ),
);

export type FederationRoleArn = typeof FederationRoleArn.Type;

export const DashboardStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("CREATED"),
    Schema.Literal("UPDATING"),
    Schema.Literal("UPDATED"),
    Schema.Literal("DELETING"),
  ]).annotate({ identifier: "DashboardStatus" }),
);

export type DashboardStatus = typeof DashboardStatus.Type;

export const MaxEventSize = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Standard"), Schema.Literal("Large")]).annotate({
    identifier: "MaxEventSize",
  }),
);

export type MaxEventSize = typeof MaxEventSize.Type;

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INITIALIZING"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("STOPPED"),
    Schema.Literal("COMPLETED"),
  ]).annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus = typeof ImportStatus.Type;

export const ImportStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PrefixesFound: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    PrefixesCompleted: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FilesCompleted: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    EventsCompleted: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailedEntries: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "ImportStatistics" }),
);

export type ImportStatistics = typeof ImportStatistics.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_2.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const QueryStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResultsCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TotalResultsCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    BytesScanned: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "QueryStatistics" }),
);

export type QueryStatistics = typeof QueryStatistics.Type;

export const QueryResultColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "QueryResultColumn",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryResultColumn = typeof QueryResultColumn.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "ResourcePolicy",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const ListInsightsDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("InsightsEvents").annotate({
    identifier: "ListInsightsDataType",
  }),
);

export type ListInsightsDataType = typeof ListInsightsDataType.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_12.annotate({ identifier: "EventSource" }),
  ),
);

export type EventSource = typeof EventSource.Type;

export const EventName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_13.annotate({ identifier: "EventName" }),
  ),
);

export type EventName = typeof EventName.Type;

export const InsightType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ApiCallRateInsight"),
    Schema.Literal("ApiErrorRateInsight"),
  ]).annotate({ identifier: "InsightType" }),
);

export type InsightType = typeof InsightType.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_14.annotate({ identifier: "ErrorCode" }),
  ),
);

export type ErrorCode = typeof ErrorCode.Type;

export const InsightsMetricDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FillWithZeros"),
    Schema.Literal("NonZeroData"),
  ]).annotate({ identifier: "InsightsMetricDataType" }),
);

export type InsightsMetricDataType = typeof InsightsMetricDataType.Type;

export const InsightsMetricNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5000).annotate({
      identifier: "InsightsMetricNextToken",
      expected: "a string with at most 5000 code points",
    }),
  ),
);

export type InsightsMetricNextToken = typeof InsightsMetricNextToken.Type;

export const PublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(Schema.String),
    ValidityStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ValidityEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Fingerprint: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PublicKey" }),
);

export type PublicKey = typeof PublicKey.Type;

export const TrailInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrailARN: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    HomeRegion: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TrailInfo" }),
);

export type TrailInfo = typeof TrailInfo.Type;

export const EventCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("insight").annotate({ identifier: "EventCategory" }),
);

export type EventCategory = typeof EventCategory.Type;

export const SearchSampleQueriesSearchPhrase = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
      schemaPattern_10.annotate({
        identifier: "SearchSampleQueriesSearchPhrase",
      }),
    ),
);

export type SearchSampleQueriesSearchPhrase =
  typeof SearchSampleQueriesSearchPhrase.Type;

export const SearchSampleQueriesSearchResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      SQL: Schema.optionalKey(Schema.String),
      Relevance: Schema.optionalKey(
        Schema.Number.annotate({ format: "float", default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "SearchSampleQueriesSearchResult" }),
);

export type SearchSampleQueriesSearchResult =
  typeof SearchSampleQueriesSearchResult.Type;

export const QueryParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_2.annotate({ identifier: "QueryParameter" }),
  ),
);

export type QueryParameter = typeof QueryParameter.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EVENT_DATA_STORE"),
    Schema.Literal("AWS_SERVICE"),
  ]).annotate({ identifier: "DestinationType" }),
);

export type DestinationType = typeof DestinationType.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_16.annotate({ identifier: "Location" }),
  ),
);

export type Location = typeof Location.Type;

export const RefreshScheduleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "RefreshScheduleStatus" }),
);

export type RefreshScheduleStatus = typeof RefreshScheduleStatus.Type;

export const TimeOfDay = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_17.annotate({ identifier: "TimeOfDay" })),
);

export type TimeOfDay = typeof TimeOfDay.Type;

export const SelectorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_2.annotate({ identifier: "SelectorName" }),
  ),
);

export type SelectorName = typeof SelectorName.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TagContext"),
    Schema.Literal("RequestContext"),
  ]).annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const OperatorTargetListMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "OperatorTargetListMember",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type OperatorTargetListMember = typeof OperatorTargetListMember.Type;

export const Template = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("API_ACTIVITY"),
    Schema.Literal("RESOURCE_ACCESS"),
    Schema.Literal("USER_ACTIONS"),
  ]).annotate({ identifier: "Template" }),
);

export type Template = typeof Template.Type;

export const EventCategoryAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Data").annotate({ identifier: "EventCategoryAggregation" }),
);

export type EventCategoryAggregation = typeof EventCategoryAggregation.Type;

export const PartitionKeyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_18.annotate({ identifier: "PartitionKeyName" }),
  ),
);

export type PartitionKeyName = typeof PartitionKeyName.Type;

export const PartitionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_18.annotate({ identifier: "PartitionKeyType" }),
  ),
);

export type PartitionKeyType = typeof PartitionKeyType.Type;

export const ReadWriteType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ReadOnly"),
    Schema.Literal("WriteOnly"),
    Schema.Literal("All"),
  ]).annotate({ identifier: "ReadWriteType" }),
);

export type ReadWriteType = typeof ReadWriteType.Type;

export const DataResource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(Schema.String),
    Values: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "DataResource" }),
);

export type DataResource = typeof DataResource.Type;

export const S3ImportSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3LocationUri: Schema.String,
    S3BucketRegion: Schema.String,
    S3BucketAccessRoleArn: Schema.String,
  }).annotate({ identifier: "S3ImportSource" }),
);

export type S3ImportSource = typeof S3ImportSource.Type;

export const SourceEventCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Management"), Schema.Literal("Data")]).annotate(
    { identifier: "SourceEventCategory" },
  ),
);

export type SourceEventCategory = typeof SourceEventCategory.Type;

export const ImportFailureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FAILED"),
    Schema.Literal("RETRY"),
    Schema.Literal("SUCCEEDED"),
  ]).annotate({ identifier: "ImportFailureStatus" }),
);

export type ImportFailureStatus = typeof ImportFailureStatus.Type;

export const ListInsightsDataDimensionValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2000).annotate({
        identifier: "ListInsightsDataDimensionValue",
        expected: "a string with at most 2000 code points",
      }),
    ),
);

export type ListInsightsDataDimensionValue =
  typeof ListInsightsDataDimensionValue.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(Schema.String),
    ResourceName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const LookupAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EventId"),
    Schema.Literal("EventName"),
    Schema.Literal("ReadOnly"),
    Schema.Literal("Username"),
    Schema.Literal("ResourceType"),
    Schema.Literal("ResourceName"),
    Schema.Literal("EventSource"),
    Schema.Literal("AccessKeyId"),
  ]).annotate({ identifier: "LookupAttributeKey" }),
);

export type LookupAttributeKey = typeof LookupAttributeKey.Type;

export const LookupAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2000).annotate({
      identifier: "LookupAttributeValue",
      expected: "a string with at most 2000 code points",
    }),
  ),
);

export type LookupAttributeValue = typeof LookupAttributeValue.Type;

export const QueryParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "QueryParameterValue" }),
  ),
);

export type QueryParameterValue = typeof QueryParameterValue.Type;

export const RefreshScheduleFrequencyUnit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("HOURS"), Schema.Literal("DAYS")]).annotate({
      identifier: "RefreshScheduleFrequencyUnit",
    }),
);

export type RefreshScheduleFrequencyUnit =
  typeof RefreshScheduleFrequencyUnit.Type;

export const ViewPropertiesValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_19.annotate({ identifier: "ViewPropertiesValue" }),
  ),
);

export type ViewPropertiesValue = typeof ViewPropertiesValue.Type;

export const SelectorField = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_20.annotate({ identifier: "SelectorField" }),
  ),
);

export type SelectorField = typeof SelectorField.Type;

export const OperatorValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_21.annotate({ identifier: "OperatorValue" }),
  ),
);

export type OperatorValue = typeof OperatorValue.Type;

export const ChannelARNInvalidException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type ChannelARNInvalidException = typeof ChannelARNInvalidException.Type;

export const CloudTrailARNInvalidException = ChannelARNInvalidException;

export type CloudTrailARNInvalidException =
  typeof CloudTrailARNInvalidException.Type;

export const EventDataStoreARNInvalidException = ChannelARNInvalidException;

export type EventDataStoreARNInvalidException =
  typeof EventDataStoreARNInvalidException.Type;

export const InactiveEventDataStoreException = ChannelARNInvalidException;

export type InactiveEventDataStoreException =
  typeof InactiveEventDataStoreException.Type;

export const InvalidTagParameterException = ChannelARNInvalidException;

export type InvalidTagParameterException =
  typeof InvalidTagParameterException.Type;

export const InvalidTrailNameException = ChannelARNInvalidException;

export type InvalidTrailNameException = typeof InvalidTrailNameException.Type;

export const NotOrganizationMasterAccountException = ChannelARNInvalidException;

export type NotOrganizationMasterAccountException =
  typeof NotOrganizationMasterAccountException.Type;

export const OperationNotPermittedException = ChannelARNInvalidException;

export type OperationNotPermittedException =
  typeof OperationNotPermittedException.Type;

export const ResourceNotFoundException = ChannelARNInvalidException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ResourceTypeNotSupportedException = ChannelARNInvalidException;

export type ResourceTypeNotSupportedException =
  typeof ResourceTypeNotSupportedException.Type;

export const TagsLimitExceededException = ChannelARNInvalidException;

export type TagsLimitExceededException = typeof TagsLimitExceededException.Type;

export const UnsupportedOperationException = ChannelARNInvalidException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const NoManagementAccountSLRExistsException = ChannelARNInvalidException;

export type NoManagementAccountSLRExistsException =
  typeof NoManagementAccountSLRExistsException.Type;

export const ChannelNotFoundException = ChannelARNInvalidException;

export type ChannelNotFoundException = typeof ChannelNotFoundException.Type;

export const EventDataStoreNotFoundException = ChannelARNInvalidException;

export type EventDataStoreNotFoundException =
  typeof EventDataStoreNotFoundException.Type;

export const ConflictException = ChannelARNInvalidException;

export type ConflictException = typeof ConflictException.Type;

export const InactiveQueryException = ChannelARNInvalidException;

export type InactiveQueryException = typeof InactiveQueryException.Type;

export const InvalidParameterException = ChannelARNInvalidException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const QueryIdNotFoundException = ChannelARNInvalidException;

export type QueryIdNotFoundException = typeof QueryIdNotFoundException.Type;

export const ChannelAlreadyExistsException = ChannelARNInvalidException;

export type ChannelAlreadyExistsException =
  typeof ChannelAlreadyExistsException.Type;

export const ChannelMaxLimitExceededException = ChannelARNInvalidException;

export type ChannelMaxLimitExceededException =
  typeof ChannelMaxLimitExceededException.Type;

export const InvalidEventDataStoreCategoryException =
  ChannelARNInvalidException;

export type InvalidEventDataStoreCategoryException =
  typeof InvalidEventDataStoreCategoryException.Type;

export const InvalidSourceException = ChannelARNInvalidException;

export type InvalidSourceException = typeof InvalidSourceException.Type;

export const InsufficientEncryptionPolicyException = ChannelARNInvalidException;

export type InsufficientEncryptionPolicyException =
  typeof InsufficientEncryptionPolicyException.Type;

export const InvalidQueryStatementException = ChannelARNInvalidException;

export type InvalidQueryStatementException =
  typeof InvalidQueryStatementException.Type;

export const ServiceQuotaExceededException = ChannelARNInvalidException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CloudTrailAccessNotEnabledException = ChannelARNInvalidException;

export type CloudTrailAccessNotEnabledException =
  typeof CloudTrailAccessNotEnabledException.Type;

export const EventDataStoreAlreadyExistsException = ChannelARNInvalidException;

export type EventDataStoreAlreadyExistsException =
  typeof EventDataStoreAlreadyExistsException.Type;

export const EventDataStoreMaxLimitExceededException =
  ChannelARNInvalidException;

export type EventDataStoreMaxLimitExceededException =
  typeof EventDataStoreMaxLimitExceededException.Type;

export const InsufficientDependencyServiceAccessPermissionException =
  ChannelARNInvalidException;

export type InsufficientDependencyServiceAccessPermissionException =
  typeof InsufficientDependencyServiceAccessPermissionException.Type;

export const InvalidEventSelectorsException = ChannelARNInvalidException;

export type InvalidEventSelectorsException =
  typeof InvalidEventSelectorsException.Type;

export const InvalidKmsKeyIdException = ChannelARNInvalidException;

export type InvalidKmsKeyIdException = typeof InvalidKmsKeyIdException.Type;

export const KmsException = ChannelARNInvalidException;

export type KmsException = typeof KmsException.Type;

export const KmsKeyNotFoundException = ChannelARNInvalidException;

export type KmsKeyNotFoundException = typeof KmsKeyNotFoundException.Type;

export const OrganizationNotInAllFeaturesModeException =
  ChannelARNInvalidException;

export type OrganizationNotInAllFeaturesModeException =
  typeof OrganizationNotInAllFeaturesModeException.Type;

export const OrganizationsNotInUseException = ChannelARNInvalidException;

export type OrganizationsNotInUseException =
  typeof OrganizationsNotInUseException.Type;

export const ThrottlingException = ChannelARNInvalidException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CloudTrailInvalidClientTokenIdException =
  ChannelARNInvalidException;

export type CloudTrailInvalidClientTokenIdException =
  typeof CloudTrailInvalidClientTokenIdException.Type;

export const CloudWatchLogsDeliveryUnavailableException =
  ChannelARNInvalidException;

export type CloudWatchLogsDeliveryUnavailableException =
  typeof CloudWatchLogsDeliveryUnavailableException.Type;

export const InvalidCloudWatchLogsLogGroupArnException =
  ChannelARNInvalidException;

export type InvalidCloudWatchLogsLogGroupArnException =
  typeof InvalidCloudWatchLogsLogGroupArnException.Type;

export const InvalidCloudWatchLogsRoleArnException = ChannelARNInvalidException;

export type InvalidCloudWatchLogsRoleArnException =
  typeof InvalidCloudWatchLogsRoleArnException.Type;

export const InvalidParameterCombinationException = ChannelARNInvalidException;

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const InvalidS3BucketNameException = ChannelARNInvalidException;

export type InvalidS3BucketNameException =
  typeof InvalidS3BucketNameException.Type;

export const InvalidS3PrefixException = ChannelARNInvalidException;

export type InvalidS3PrefixException = typeof InvalidS3PrefixException.Type;

export const InvalidSnsTopicNameException = ChannelARNInvalidException;

export type InvalidSnsTopicNameException =
  typeof InvalidSnsTopicNameException.Type;

export const KmsKeyDisabledException = ChannelARNInvalidException;

export type KmsKeyDisabledException = typeof KmsKeyDisabledException.Type;

export const TrailAlreadyExistsException = ChannelARNInvalidException;

export type TrailAlreadyExistsException =
  typeof TrailAlreadyExistsException.Type;

export const InsufficientS3BucketPolicyException = ChannelARNInvalidException;

export type InsufficientS3BucketPolicyException =
  typeof InsufficientS3BucketPolicyException.Type;

export const InsufficientSnsTopicPolicyException = ChannelARNInvalidException;

export type InsufficientSnsTopicPolicyException =
  typeof InsufficientSnsTopicPolicyException.Type;

export const MaximumNumberOfTrailsExceededException =
  ChannelARNInvalidException;

export type MaximumNumberOfTrailsExceededException =
  typeof MaximumNumberOfTrailsExceededException.Type;

export const S3BucketDoesNotExistException = ChannelARNInvalidException;

export type S3BucketDoesNotExistException =
  typeof S3BucketDoesNotExistException.Type;

export const TrailNotProvidedException = ChannelARNInvalidException;

export type TrailNotProvidedException = typeof TrailNotProvidedException.Type;

export const ChannelExistsForEDSException = ChannelARNInvalidException;

export type ChannelExistsForEDSException =
  typeof ChannelExistsForEDSException.Type;

export const EventDataStoreFederationEnabledException =
  ChannelARNInvalidException;

export type EventDataStoreFederationEnabledException =
  typeof EventDataStoreFederationEnabledException.Type;

export const EventDataStoreHasOngoingImportException =
  ChannelARNInvalidException;

export type EventDataStoreHasOngoingImportException =
  typeof EventDataStoreHasOngoingImportException.Type;

export const EventDataStoreTerminationProtectedException =
  ChannelARNInvalidException;

export type EventDataStoreTerminationProtectedException =
  typeof EventDataStoreTerminationProtectedException.Type;

export const ResourceARNNotValidException = ChannelARNInvalidException;

export type ResourceARNNotValidException =
  typeof ResourceARNNotValidException.Type;

export const ResourcePolicyNotFoundException = ChannelARNInvalidException;

export type ResourcePolicyNotFoundException =
  typeof ResourcePolicyNotFoundException.Type;

export const InvalidHomeRegionException = ChannelARNInvalidException;

export type InvalidHomeRegionException = typeof InvalidHomeRegionException.Type;

export const TrailNotFoundException = ChannelARNInvalidException;

export type TrailNotFoundException = typeof TrailNotFoundException.Type;

export const AccountNotRegisteredException = ChannelARNInvalidException;

export type AccountNotRegisteredException =
  typeof AccountNotRegisteredException.Type;

export const NotOrganizationManagementAccountException =
  ChannelARNInvalidException;

export type NotOrganizationManagementAccountException =
  typeof NotOrganizationManagementAccountException.Type;

export const AccountNotFoundException = ChannelARNInvalidException;

export type AccountNotFoundException = typeof AccountNotFoundException.Type;

export const ConcurrentModificationException = ChannelARNInvalidException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const AccessDeniedException = ChannelARNInvalidException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const GenerateResponseException = ChannelARNInvalidException;

export type GenerateResponseException = typeof GenerateResponseException.Type;

export const InvalidEventDataStoreStatusException = ChannelARNInvalidException;

export type InvalidEventDataStoreStatusException =
  typeof InvalidEventDataStoreStatusException.Type;

export const ImportNotFoundException = ChannelARNInvalidException;

export type ImportNotFoundException = typeof ImportNotFoundException.Type;

export const InsightNotEnabledException = ChannelARNInvalidException;

export type InsightNotEnabledException = typeof InsightNotEnabledException.Type;

export const InvalidMaxResultsException = ChannelARNInvalidException;

export type InvalidMaxResultsException = typeof InvalidMaxResultsException.Type;

export const InvalidNextTokenException = ChannelARNInvalidException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const InvalidTimeRangeException = ChannelARNInvalidException;

export type InvalidTimeRangeException = typeof InvalidTimeRangeException.Type;

export const InvalidTokenException = ChannelARNInvalidException;

export type InvalidTokenException = typeof InvalidTokenException.Type;

export const InvalidDateRangeException = ChannelARNInvalidException;

export type InvalidDateRangeException = typeof InvalidDateRangeException.Type;

export const InvalidQueryStatusException = ChannelARNInvalidException;

export type InvalidQueryStatusException =
  typeof InvalidQueryStatusException.Type;

export const InvalidEventCategoryException = ChannelARNInvalidException;

export type InvalidEventCategoryException =
  typeof InvalidEventCategoryException.Type;

export const InvalidLookupAttributesException = ChannelARNInvalidException;

export type InvalidLookupAttributesException =
  typeof InvalidLookupAttributesException.Type;

export const InsufficientIAMAccessPermissionException =
  ChannelARNInvalidException;

export type InsufficientIAMAccessPermissionException =
  typeof InsufficientIAMAccessPermissionException.Type;

export const InvalidInsightSelectorsException = ChannelARNInvalidException;

export type InvalidInsightSelectorsException =
  typeof InvalidInsightSelectorsException.Type;

export const ResourcePolicyNotValidException = ChannelARNInvalidException;

export type ResourcePolicyNotValidException =
  typeof ResourcePolicyNotValidException.Type;

export const AccountRegisteredException = ChannelARNInvalidException;

export type AccountRegisteredException = typeof AccountRegisteredException.Type;

export const CannotDelegateManagementAccountException =
  ChannelARNInvalidException;

export type CannotDelegateManagementAccountException =
  typeof CannotDelegateManagementAccountException.Type;

export const DelegatedAdminAccountLimitExceededException =
  ChannelARNInvalidException;

export type DelegatedAdminAccountLimitExceededException =
  typeof DelegatedAdminAccountLimitExceededException.Type;

export const AccountHasOngoingImportException = ChannelARNInvalidException;

export type AccountHasOngoingImportException =
  typeof AccountHasOngoingImportException.Type;

export const InvalidImportSourceException = ChannelARNInvalidException;

export type InvalidImportSourceException =
  typeof InvalidImportSourceException.Type;

export const MaxConcurrentQueriesException = ChannelARNInvalidException;

export type MaxConcurrentQueriesException =
  typeof MaxConcurrentQueriesException.Type;

export const GetImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportId: UUID,
  }),
);

export type GetImportRequest = typeof GetImportRequest.Type;

export const StopImportRequest = GetImportRequest;

export type StopImportRequest = typeof StopImportRequest.Type;

export const IngestionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LatestIngestionSuccessTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LatestIngestionSuccessEventID: Schema.optionalKey(UUID),
    LatestIngestionErrorCode: Schema.optionalKey(ErrorMessage),
    LatestIngestionAttemptTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LatestIngestionAttemptEventID: Schema.optionalKey(UUID),
  }).annotate({ identifier: "IngestionStatus" }),
);

export type IngestionStatus = typeof IngestionStatus.Type;

export const CancelQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStore: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
        schemaPattern,
      ),
    ),
    QueryId: UUID,
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type CancelQueryRequest = typeof CancelQueryRequest.Type;

export const DeregisterOrganizationDelegatedAdminRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DelegatedAdminAccountId: AccountId,
    }),
  );

export type DeregisterOrganizationDelegatedAdminRequest =
  typeof DeregisterOrganizationDelegatedAdminRequest.Type;

export const RegisterOrganizationDelegatedAdminRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MemberAccountId: AccountId,
    }),
  );

export type RegisterOrganizationDelegatedAdminRequest =
  typeof RegisterOrganizationDelegatedAdminRequest.Type;

export const StartQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryId: Schema.optionalKey(UUID),
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type StartQueryResponse = typeof StartQueryResponse.Type;

export const CancelQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryId: UUID,
    QueryStatus: QueryStatus,
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type CancelQueryResponse = typeof CancelQueryResponse.Type;

export const Query = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryId: Schema.optionalKey(UUID),
    QueryStatus: Schema.optionalKey(QueryStatus),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Query" }),
);

export type Query = typeof Query.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Channel: ChannelArn,
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const GetChannelRequest = DeleteChannelRequest;

export type GetChannelRequest = typeof GetChannelRequest.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelArn: Schema.optionalKey(ChannelArn),
    Name: Schema.optionalKey(ChannelName),
  }).annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const DeleteDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardId: DashboardArn,
  }),
);

export type DeleteDashboardRequest = typeof DeleteDashboardRequest.Type;

export const GetDashboardRequest = DeleteDashboardRequest;

export type GetDashboardRequest = typeof GetDashboardRequest.Type;

export const DashboardDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardArn: Schema.optionalKey(DashboardArn),
    Type: Schema.optionalKey(DashboardType),
  }).annotate({ identifier: "DashboardDetail" }),
);

export type DashboardDetail = typeof DashboardDetail.Type;

export const DeleteEventDataStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventDataStore: EventDataStoreArn,
    }),
);

export type DeleteEventDataStoreRequest =
  typeof DeleteEventDataStoreRequest.Type;

export const DisableFederationRequest = DeleteEventDataStoreRequest;

export type DisableFederationRequest = typeof DisableFederationRequest.Type;

export const GetEventDataStoreRequest = DeleteEventDataStoreRequest;

export type GetEventDataStoreRequest = typeof GetEventDataStoreRequest.Type;

export const GetInsightSelectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrailName: Schema.optionalKey(Schema.String),
    EventDataStore: Schema.optionalKey(EventDataStoreArn),
  }),
);

export type GetInsightSelectorsRequest = typeof GetInsightSelectorsRequest.Type;

export const RestoreEventDataStoreRequest = DeleteEventDataStoreRequest;

export type RestoreEventDataStoreRequest =
  typeof RestoreEventDataStoreRequest.Type;

export const StartEventDataStoreIngestionRequest = DeleteEventDataStoreRequest;

export type StartEventDataStoreIngestionRequest =
  typeof StartEventDataStoreIngestionRequest.Type;

export const StopEventDataStoreIngestionRequest = DeleteEventDataStoreRequest;

export type StopEventDataStoreIngestionRequest =
  typeof StopEventDataStoreIngestionRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceArn: ResourceArn,
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const DescribeQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStore: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
        schemaPattern,
      ),
    ),
    QueryId: Schema.optionalKey(UUID),
    QueryAlias: Schema.optionalKey(QueryAlias),
    RefreshId: Schema.optionalKey(RefreshId),
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type DescribeQueryRequest = typeof DescribeQueryRequest.Type;

export const StartDashboardRefreshResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RefreshId: Schema.optionalKey(RefreshId),
    }),
);

export type StartDashboardRefreshResponse =
  typeof StartDashboardRefreshResponse.Type;

export const GenerateQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryStatement: Schema.optionalKey(QueryStatement),
    QueryAlias: Schema.optionalKey(QueryAlias),
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type GenerateQueryResponse = typeof GenerateQueryResponse.Type;

export const DescribeQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryId: Schema.optionalKey(UUID),
    QueryString: Schema.optionalKey(QueryStatement),
    QueryStatus: Schema.optionalKey(QueryStatus),
    QueryStatistics: Schema.optionalKey(QueryStatisticsForDescribeQuery),
    ErrorMessage: Schema.optionalKey(ErrorMessage),
    DeliveryS3Uri: Schema.optionalKey(DeliveryS3Uri),
    DeliveryStatus: Schema.optionalKey(DeliveryStatus),
    Prompt: Schema.optionalKey(Prompt),
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type DescribeQueryResponse = typeof DescribeQueryResponse.Type;

export const GenerateQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStores: Schema.Array(EventDataStoreArn).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
    Prompt: Prompt,
  }),
);

export type GenerateQueryRequest = typeof GenerateQueryRequest.Type;

export const DescribeTrailsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    trailList: Schema.optionalKey(Schema.Array(Trail)),
  }),
);

export type DescribeTrailsResponse = typeof DescribeTrailsResponse.Type;

export const GetTrailResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Trail: Schema.optionalKey(Trail),
  }),
);

export type GetTrailResponse = typeof GetTrailResponse.Type;

export const DisableFederationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
    FederationStatus: Schema.optionalKey(FederationStatus),
  }),
);

export type DisableFederationResponse = typeof DisableFederationResponse.Type;

export const EnableFederationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStore: EventDataStoreArn,
    FederationRoleArn: FederationRoleArn,
  }),
);

export type EnableFederationRequest = typeof EnableFederationRequest.Type;

export const EnableFederationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
    FederationStatus: Schema.optionalKey(FederationStatus),
    FederationRoleArn: Schema.optionalKey(FederationRoleArn),
  }),
);

export type EnableFederationResponse = typeof EnableFederationResponse.Type;

export const ImportsListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportId: Schema.optionalKey(UUID),
    ImportStatus: Schema.optionalKey(ImportStatus),
    Destinations: Schema.optionalKey(
      Schema.Array(EventDataStoreArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ImportsListItem" }),
);

export type ImportsListItem = typeof ImportsListItem.Type;

export const GetQueryResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStore: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
        schemaPattern,
      ),
    ),
    QueryId: UUID,
    NextToken: Schema.optionalKey(PaginationToken),
    MaxQueryResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type GetQueryResultsRequest = typeof GetQueryResultsRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListDashboardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(DashboardName),
    Type: Schema.optionalKey(DashboardType),
    NextToken: Schema.optionalKey(PaginationToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListDashboardsRequest = typeof ListDashboardsRequest.Type;

export const ListEventDataStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(PaginationToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListEventDataStoresRequest = typeof ListEventDataStoresRequest.Type;

export const ListImportFailuresRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportId: UUID,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListImportFailuresRequest = typeof ListImportFailuresRequest.Type;

export const ListImportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Destination: Schema.optionalKey(EventDataStoreArn),
    ImportStatus: Schema.optionalKey(ImportStatus),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListImportsRequest = typeof ListImportsRequest.Type;

export const ListQueriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStore: EventDataStoreArn,
    NextToken: Schema.optionalKey(PaginationToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    QueryStatus: Schema.optionalKey(QueryStatus),
  }),
);

export type ListQueriesRequest = typeof ListQueriesRequest.Type;

export const GetQueryResultsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryStatus: Schema.optionalKey(QueryStatus),
    QueryStatistics: Schema.optionalKey(QueryStatistics),
    QueryResultRows: Schema.optionalKey(
      Schema.Array(Schema.Array(QueryResultColumn)),
    ),
    NextToken: Schema.optionalKey(PaginationToken),
    ErrorMessage: Schema.optionalKey(ErrorMessage),
  }),
);

export type GetQueryResultsResponse = typeof GetQueryResultsResponse.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.optionalKey(ResourceArn),
    ResourcePolicy: Schema.optionalKey(ResourcePolicy),
    DelegatedAdminResourcePolicy: Schema.optionalKey(ResourcePolicy),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArn,
    ResourcePolicy: ResourcePolicy,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = GetResourcePolicyResponse;

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const ListInsightsMetricDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrailName: Schema.optionalKey(Schema.String),
      EventSource: EventSource,
      EventName: EventName,
      InsightType: InsightType,
      ErrorCode: Schema.optionalKey(ErrorCode),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Period: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema.isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
      DataType: Schema.optionalKey(InsightsMetricDataType),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(21600).annotate({
            expected: "a value less than or equal to 21600",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(InsightsMetricNextToken),
    }),
);

export type ListInsightsMetricDataRequest =
  typeof ListInsightsMetricDataRequest.Type;

export const ListInsightsMetricDataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrailARN: Schema.optionalKey(Schema.String),
      EventSource: Schema.optionalKey(EventSource),
      EventName: Schema.optionalKey(EventName),
      InsightType: Schema.optionalKey(InsightType),
      ErrorCode: Schema.optionalKey(ErrorCode),
      Timestamps: Schema.optionalKey(
        Schema.Array(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      Values: Schema.optionalKey(
        Schema.Array(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(InsightsMetricNextToken),
    }),
);

export type ListInsightsMetricDataResponse =
  typeof ListInsightsMetricDataResponse.Type;

export const ListPublicKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PublicKeyList: Schema.optionalKey(Schema.Array(PublicKey)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListPublicKeysResponse = typeof ListPublicKeysResponse.Type;

export const ListTrailsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Trails: Schema.optionalKey(Schema.Array(TrailInfo)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTrailsResponse = typeof ListTrailsResponse.Type;

export const SearchSampleQueriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SearchPhrase: SearchSampleQueriesSearchPhrase,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type SearchSampleQueriesRequest = typeof SearchSampleQueriesRequest.Type;

export const SearchSampleQueriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SearchResults: Schema.optionalKey(
        Schema.Array(SearchSampleQueriesSearchResult),
      ),
      NextToken: Schema.optionalKey(PaginationToken),
    }),
);

export type SearchSampleQueriesResponse =
  typeof SearchSampleQueriesResponse.Type;

export const StartQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryStatement: Schema.optionalKey(QueryStatement),
    DeliveryS3Uri: Schema.optionalKey(DeliveryS3Uri),
    QueryAlias: Schema.optionalKey(QueryAlias),
    QueryParameters: Schema.optionalKey(
      Schema.Array(QueryParameter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    EventDataStoreOwnerAccountId: Schema.optionalKey(AccountId),
  }),
);

export type StartQueryRequest = typeof StartQueryRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: DestinationType,
    Location: Location,
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const ContextKeySelector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Type,
    Equals: Schema.Array(OperatorTargetListMember).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }).annotate({ identifier: "ContextKeySelector" }),
);

export type ContextKeySelector = typeof ContextKeySelector.Type;

export const AggregationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Templates: Schema.Array(Template).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
    EventCategory: EventCategoryAggregation,
  }).annotate({ identifier: "AggregationConfiguration" }),
);

export type AggregationConfiguration = typeof AggregationConfiguration.Type;

export const PartitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: PartitionKeyName,
    Type: PartitionKeyType,
  }).annotate({ identifier: "PartitionKey" }),
);

export type PartitionKey = typeof PartitionKey.Type;

export const EventSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReadWriteType: Schema.optionalKey(ReadWriteType),
    IncludeManagementEvents: Schema.optionalKey(Schema.Boolean),
    DataResources: Schema.optionalKey(Schema.Array(DataResource)),
    ExcludeManagementEventSources: Schema.optionalKey(
      Schema.Array(Schema.String),
    ),
  }).annotate({ identifier: "EventSelector" }),
);

export type EventSelector = typeof EventSelector.Type;

export const ImportSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3: S3ImportSource,
  }).annotate({ identifier: "ImportSource" }),
);

export type ImportSource = typeof ImportSource.Type;

export const InsightSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InsightType: Schema.optionalKey(InsightType),
    EventCategories: Schema.optionalKey(Schema.Array(SourceEventCategory)),
  }).annotate({ identifier: "InsightSelector" }),
);

export type InsightSelector = typeof InsightSelector.Type;

export const ImportFailureListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Location: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(ImportFailureStatus),
    ErrorType: Schema.optionalKey(Schema.String),
    ErrorMessage: Schema.optionalKey(Schema.String),
    LastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ImportFailureListItem" }),
);

export type ImportFailureListItem = typeof ImportFailureListItem.Type;

export const ListInsightsDataDimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ListInsightsDataDimensionValue).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("EventId"),
        Schema.Literal("EventName"),
        Schema.Literal("EventSource"),
      ]),
    ).annotate({
      identifier: "ListInsightsDataDimensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ListInsightsDataDimensions = typeof ListInsightsDataDimensions.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventId: Schema.optionalKey(Schema.String),
    EventName: Schema.optionalKey(Schema.String),
    ReadOnly: Schema.optionalKey(Schema.String),
    AccessKeyId: Schema.optionalKey(Schema.String),
    EventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EventSource: Schema.optionalKey(Schema.String),
    Username: Schema.optionalKey(Schema.String),
    Resources: Schema.optionalKey(Schema.Array(Resource)),
    CloudTrailEvent: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const LookupAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeKey: LookupAttributeKey,
    AttributeValue: LookupAttributeValue,
  }).annotate({ identifier: "LookupAttribute" }),
);

export type LookupAttribute = typeof LookupAttribute.Type;

export const QueryParameterValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, QueryParameterValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_15,
      ),
    ).annotate({
      identifier: "QueryParameterValues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryParameterValues = typeof QueryParameterValues.Type;

export const RefreshScheduleFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Unit: Schema.optionalKey(RefreshScheduleFrequencyUnit),
    Value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "RefreshScheduleFrequency" }),
);

export type RefreshScheduleFrequency = typeof RefreshScheduleFrequency.Type;

export const ViewPropertiesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ViewPropertiesValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ViewPropertiesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ViewPropertiesMap = typeof ViewPropertiesMap.Type;

export const AdvancedFieldSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Field: SelectorField,
    Equals: Schema.optionalKey(
      Schema.Array(OperatorValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    StartsWith: Schema.optionalKey(
      Schema.Array(OperatorValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    EndsWith: Schema.optionalKey(
      Schema.Array(OperatorValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    NotEquals: Schema.optionalKey(
      Schema.Array(OperatorValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    NotStartsWith: Schema.optionalKey(
      Schema.Array(OperatorValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    NotEndsWith: Schema.optionalKey(
      Schema.Array(OperatorValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }).annotate({ identifier: "AdvancedFieldSelector" }),
);

export type AdvancedFieldSelector = typeof AdvancedFieldSelector.Type;

export const ListQueriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Queries: Schema.optionalKey(Schema.Array(Query)),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListQueriesResponse = typeof ListQueriesResponse.Type;

export const ListChannelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Channels: Schema.optionalKey(Schema.Array(Channel)),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListChannelsResponse = typeof ListChannelsResponse.Type;

export const ListDashboardsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Dashboards: Schema.optionalKey(Schema.Array(DashboardDetail)),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListDashboardsResponse = typeof ListDashboardsResponse.Type;

export const ListImportsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Imports: Schema.optionalKey(Schema.Array(ImportsListItem)),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListImportsResponse = typeof ListImportsResponse.Type;

export const AddTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: Schema.String,
    TagsList: Schema.Array(Tag).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  }),
);

export type AddTagsRequest = typeof AddTagsRequest.Type;

export const CreateTrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    S3BucketName: Schema.String,
    S3KeyPrefix: Schema.optionalKey(Schema.String),
    SnsTopicName: Schema.optionalKey(Schema.String),
    IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
    IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
    EnableLogFileValidation: Schema.optionalKey(Schema.Boolean),
    CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
    CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
    IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
    TagsList: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
    RecursiveLogging: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateTrailRequest = typeof CreateTrailRequest.Type;

export const RemoveTagsRequest = AddTagsRequest;

export type RemoveTagsRequest = typeof RemoveTagsRequest.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: Schema.optionalKey(Schema.String),
    TagsList: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ChannelName,
    Source: Source,
    Destinations: Schema.Array(Destination).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const CreateChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelArn: Schema.optionalKey(ChannelArn),
    Name: Schema.optionalKey(ChannelName),
    Source: Schema.optionalKey(Source),
    Destinations: Schema.optionalKey(
      Schema.Array(Destination).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
  }),
);

export type CreateChannelResponse = typeof CreateChannelResponse.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Channel: ChannelArn,
    Destinations: Schema.optionalKey(
      Schema.Array(Destination).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
    Name: Schema.optionalKey(ChannelName),
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const UpdateChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelArn: Schema.optionalKey(ChannelArn),
    Name: Schema.optionalKey(ChannelName),
    Source: Schema.optionalKey(Source),
    Destinations: Schema.optionalKey(
      Schema.Array(Destination).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
  }),
);

export type UpdateChannelResponse = typeof UpdateChannelResponse.Type;

export const GetEventConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrailARN: Schema.optionalKey(Schema.String),
      EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
      MaxEventSize: Schema.optionalKey(MaxEventSize),
      ContextKeySelectors: Schema.optionalKey(
        Schema.Array(ContextKeySelector).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
      AggregationConfigurations: Schema.optionalKey(
        Schema.Array(AggregationConfiguration).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }),
);

export type GetEventConfigurationResponse =
  typeof GetEventConfigurationResponse.Type;

export const PutEventConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrailName: Schema.optionalKey(Schema.String),
      EventDataStore: Schema.optionalKey(Schema.String),
      MaxEventSize: Schema.optionalKey(MaxEventSize),
      ContextKeySelectors: Schema.optionalKey(
        Schema.Array(ContextKeySelector).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
      AggregationConfigurations: Schema.optionalKey(
        Schema.Array(AggregationConfiguration).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }),
);

export type PutEventConfigurationRequest =
  typeof PutEventConfigurationRequest.Type;

export const PutEventConfigurationResponse = GetEventConfigurationResponse;

export type PutEventConfigurationResponse =
  typeof PutEventConfigurationResponse.Type;

export const GetImportResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportId: Schema.optionalKey(UUID),
    Destinations: Schema.optionalKey(
      Schema.Array(EventDataStoreArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ImportSource: Schema.optionalKey(ImportSource),
    StartEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ImportStatus: Schema.optionalKey(ImportStatus),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ImportStatistics: Schema.optionalKey(ImportStatistics),
  }),
);

export type GetImportResponse = typeof GetImportResponse.Type;

export const StartImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Destinations: Schema.optionalKey(
      Schema.Array(EventDataStoreArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ImportSource: Schema.optionalKey(ImportSource),
    StartEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ImportId: Schema.optionalKey(UUID),
  }),
);

export type StartImportRequest = typeof StartImportRequest.Type;

export const StartImportResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportId: Schema.optionalKey(UUID),
    Destinations: Schema.optionalKey(
      Schema.Array(EventDataStoreArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ImportSource: Schema.optionalKey(ImportSource),
    StartEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ImportStatus: Schema.optionalKey(ImportStatus),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type StartImportResponse = typeof StartImportResponse.Type;

export const StopImportResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportId: Schema.optionalKey(UUID),
    ImportSource: Schema.optionalKey(ImportSource),
    Destinations: Schema.optionalKey(
      Schema.Array(EventDataStoreArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ImportStatus: Schema.optionalKey(ImportStatus),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StartEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ImportStatistics: Schema.optionalKey(ImportStatistics),
  }),
);

export type StopImportResponse = typeof StopImportResponse.Type;

export const GetInsightSelectorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrailARN: Schema.optionalKey(Schema.String),
      InsightSelectors: Schema.optionalKey(Schema.Array(InsightSelector)),
      EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
      InsightsDestination: Schema.optionalKey(EventDataStoreArn),
    }),
);

export type GetInsightSelectorsResponse =
  typeof GetInsightSelectorsResponse.Type;

export const PutInsightSelectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrailName: Schema.optionalKey(Schema.String),
    InsightSelectors: Schema.Array(InsightSelector),
    EventDataStore: Schema.optionalKey(EventDataStoreArn),
    InsightsDestination: Schema.optionalKey(EventDataStoreArn),
  }),
);

export type PutInsightSelectorsRequest = typeof PutInsightSelectorsRequest.Type;

export const PutInsightSelectorsResponse = GetInsightSelectorsResponse;

export type PutInsightSelectorsResponse =
  typeof PutInsightSelectorsResponse.Type;

export const ListImportFailuresResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Failures: Schema.optionalKey(Schema.Array(ImportFailureListItem)),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListImportFailuresResponse = typeof ListImportFailuresResponse.Type;

export const ListInsightsDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InsightSource: ResourceArn,
    DataType: ListInsightsDataType,
    Dimensions: Schema.optionalKey(ListInsightsDataDimensions),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListInsightsDataRequest = typeof ListInsightsDataRequest.Type;

export const ListInsightsDataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Events: Schema.optionalKey(Schema.Array(Event)),
    NextToken: Schema.optionalKey(PaginationToken),
  }),
);

export type ListInsightsDataResponse = typeof ListInsightsDataResponse.Type;

export const LookupEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Events: Schema.optionalKey(Schema.Array(Event)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type LookupEventsResponse = typeof LookupEventsResponse.Type;

export const LookupEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LookupAttributes: Schema.optionalKey(Schema.Array(LookupAttribute)),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EventCategory: Schema.optionalKey(EventCategory),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type LookupEventsRequest = typeof LookupEventsRequest.Type;

export const StartDashboardRefreshRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DashboardId: DashboardArn,
      QueryParameterValues: Schema.optionalKey(QueryParameterValues),
    }),
);

export type StartDashboardRefreshRequest =
  typeof StartDashboardRefreshRequest.Type;

export const RefreshSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Frequency: Schema.optionalKey(RefreshScheduleFrequency),
    Status: Schema.optionalKey(RefreshScheduleStatus),
    TimeOfDay: Schema.optionalKey(TimeOfDay),
  }).annotate({ identifier: "RefreshSchedule" }),
);

export type RefreshSchedule = typeof RefreshSchedule.Type;

export const RequestWidget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryStatement: QueryStatement,
    QueryParameters: Schema.optionalKey(
      Schema.Array(QueryParameter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    ViewProperties: ViewPropertiesMap,
  }).annotate({ identifier: "RequestWidget" }),
);

export type RequestWidget = typeof RequestWidget.Type;

export const Widget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryAlias: Schema.optionalKey(QueryAlias),
    QueryStatement: Schema.optionalKey(QueryStatement),
    QueryParameters: Schema.optionalKey(
      Schema.Array(QueryParameter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    ViewProperties: Schema.optionalKey(ViewPropertiesMap),
  }).annotate({ identifier: "Widget" }),
);

export type Widget = typeof Widget.Type;

export const AdvancedEventSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(SelectorName),
    FieldSelectors: Schema.Array(AdvancedFieldSelector).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "AdvancedEventSelector" }),
);

export type AdvancedEventSelector = typeof AdvancedEventSelector.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceTagList: Schema.optionalKey(Schema.Array(ResourceTag)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const CreateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DashboardName,
    RefreshSchedule: Schema.optionalKey(RefreshSchedule),
    TagsList: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
    TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    Widgets: Schema.optionalKey(Schema.Array(RequestWidget)),
  }),
);

export type CreateDashboardRequest = typeof CreateDashboardRequest.Type;

export const UpdateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardId: DashboardArn,
    Widgets: Schema.optionalKey(Schema.Array(RequestWidget)),
    RefreshSchedule: Schema.optionalKey(RefreshSchedule),
    TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateDashboardRequest = typeof UpdateDashboardRequest.Type;

export const CreateDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardArn: Schema.optionalKey(DashboardArn),
    Name: Schema.optionalKey(DashboardName),
    Type: Schema.optionalKey(DashboardType),
    Widgets: Schema.optionalKey(Schema.Array(Widget)),
    TagsList: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
    RefreshSchedule: Schema.optionalKey(RefreshSchedule),
    TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateDashboardResponse = typeof CreateDashboardResponse.Type;

export const GetDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardArn: Schema.optionalKey(DashboardArn),
    Type: Schema.optionalKey(DashboardType),
    Status: Schema.optionalKey(DashboardStatus),
    Widgets: Schema.optionalKey(Schema.Array(Widget)),
    RefreshSchedule: Schema.optionalKey(RefreshSchedule),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastRefreshId: Schema.optionalKey(RefreshId),
    LastRefreshFailureReason: Schema.optionalKey(ErrorMessage),
    TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetDashboardResponse = typeof GetDashboardResponse.Type;

export const UpdateDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardArn: Schema.optionalKey(DashboardArn),
    Name: Schema.optionalKey(DashboardName),
    Type: Schema.optionalKey(DashboardType),
    Widgets: Schema.optionalKey(Schema.Array(Widget)),
    RefreshSchedule: Schema.optionalKey(RefreshSchedule),
    TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type UpdateDashboardResponse = typeof UpdateDashboardResponse.Type;

export const CreateEventDataStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: EventDataStoreName,
      AdvancedEventSelectors: Schema.optionalKey(
        Schema.Array(AdvancedEventSelector),
      ),
      MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
      OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
      RetentionPeriod: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(3653).annotate({
            expected: "a value less than or equal to 3653",
          }),
        ),
      ),
      TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
      TagsList: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
      KmsKeyId: Schema.optionalKey(EventDataStoreKmsKeyId),
      StartIngestion: Schema.optionalKey(Schema.Boolean),
      BillingMode: Schema.optionalKey(BillingMode),
    }),
);

export type CreateEventDataStoreRequest =
  typeof CreateEventDataStoreRequest.Type;

export const CreateEventDataStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
      Name: Schema.optionalKey(EventDataStoreName),
      Status: Schema.optionalKey(EventDataStoreStatus),
      AdvancedEventSelectors: Schema.optionalKey(
        Schema.Array(AdvancedEventSelector),
      ),
      MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
      OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
      RetentionPeriod: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(3653).annotate({
            expected: "a value less than or equal to 3653",
          }),
        ),
      ),
      TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
      TagsList: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
      CreatedTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UpdatedTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KmsKeyId: Schema.optionalKey(EventDataStoreKmsKeyId),
      BillingMode: Schema.optionalKey(BillingMode),
    }),
);

export type CreateEventDataStoreResponse =
  typeof CreateEventDataStoreResponse.Type;

export const GetEventDataStoreResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
    Name: Schema.optionalKey(EventDataStoreName),
    Status: Schema.optionalKey(EventDataStoreStatus),
    AdvancedEventSelectors: Schema.optionalKey(
      Schema.Array(AdvancedEventSelector),
    ),
    MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
    OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
    RetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
    ),
    TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    KmsKeyId: Schema.optionalKey(EventDataStoreKmsKeyId),
    BillingMode: Schema.optionalKey(BillingMode),
    FederationStatus: Schema.optionalKey(FederationStatus),
    FederationRoleArn: Schema.optionalKey(FederationRoleArn),
    PartitionKeys: Schema.optionalKey(
      Schema.Array(PartitionKey).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
  }),
);

export type GetEventDataStoreResponse = typeof GetEventDataStoreResponse.Type;

export const GetEventSelectorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrailARN: Schema.optionalKey(Schema.String),
    EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
    AdvancedEventSelectors: Schema.optionalKey(
      Schema.Array(AdvancedEventSelector),
    ),
  }),
);

export type GetEventSelectorsResponse = typeof GetEventSelectorsResponse.Type;

export const PutEventSelectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrailName: Schema.String,
    EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
    AdvancedEventSelectors: Schema.optionalKey(
      Schema.Array(AdvancedEventSelector),
    ),
  }),
);

export type PutEventSelectorsRequest = typeof PutEventSelectorsRequest.Type;

export const PutEventSelectorsResponse = GetEventSelectorsResponse;

export type PutEventSelectorsResponse = typeof PutEventSelectorsResponse.Type;

export const RestoreEventDataStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
      Name: Schema.optionalKey(EventDataStoreName),
      Status: Schema.optionalKey(EventDataStoreStatus),
      AdvancedEventSelectors: Schema.optionalKey(
        Schema.Array(AdvancedEventSelector),
      ),
      MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
      OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
      RetentionPeriod: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(3653).annotate({
            expected: "a value less than or equal to 3653",
          }),
        ),
      ),
      TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
      CreatedTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UpdatedTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KmsKeyId: Schema.optionalKey(EventDataStoreKmsKeyId),
      BillingMode: Schema.optionalKey(BillingMode),
    }),
);

export type RestoreEventDataStoreResponse =
  typeof RestoreEventDataStoreResponse.Type;

export const UpdateEventDataStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventDataStore: EventDataStoreArn,
      Name: Schema.optionalKey(EventDataStoreName),
      AdvancedEventSelectors: Schema.optionalKey(
        Schema.Array(AdvancedEventSelector),
      ),
      MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
      OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
      RetentionPeriod: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(3653).annotate({
            expected: "a value less than or equal to 3653",
          }),
        ),
      ),
      TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
      KmsKeyId: Schema.optionalKey(EventDataStoreKmsKeyId),
      BillingMode: Schema.optionalKey(BillingMode),
    }),
);

export type UpdateEventDataStoreRequest =
  typeof UpdateEventDataStoreRequest.Type;

export const UpdateEventDataStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
      Name: Schema.optionalKey(EventDataStoreName),
      Status: Schema.optionalKey(EventDataStoreStatus),
      AdvancedEventSelectors: Schema.optionalKey(
        Schema.Array(AdvancedEventSelector),
      ),
      MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
      OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
      RetentionPeriod: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(3653).annotate({
            expected: "a value less than or equal to 3653",
          }),
        ),
      ),
      TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
      CreatedTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UpdatedTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KmsKeyId: Schema.optionalKey(EventDataStoreKmsKeyId),
      BillingMode: Schema.optionalKey(BillingMode),
      FederationStatus: Schema.optionalKey(FederationStatus),
      FederationRoleArn: Schema.optionalKey(FederationRoleArn),
    }),
);

export type UpdateEventDataStoreResponse =
  typeof UpdateEventDataStoreResponse.Type;

export const SourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplyToAllRegions: Schema.optionalKey(Schema.Boolean),
    AdvancedEventSelectors: Schema.optionalKey(
      Schema.Array(AdvancedEventSelector),
    ),
  }).annotate({ identifier: "SourceConfig" }),
);

export type SourceConfig = typeof SourceConfig.Type;

export const EventDataStore = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventDataStoreArn: Schema.optionalKey(EventDataStoreArn),
    Name: Schema.optionalKey(EventDataStoreName),
    TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(EventDataStoreStatus),
    AdvancedEventSelectors: Schema.optionalKey(
      Schema.Array(AdvancedEventSelector),
    ),
    MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
    OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
    RetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
    ),
    CreatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "EventDataStore" }),
);

export type EventDataStore = typeof EventDataStore.Type;

export const GetChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelArn: Schema.optionalKey(ChannelArn),
    Name: Schema.optionalKey(ChannelName),
    Source: Schema.optionalKey(Source),
    SourceConfig: Schema.optionalKey(SourceConfig),
    Destinations: Schema.optionalKey(
      Schema.Array(Destination).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
    IngestionStatus: Schema.optionalKey(IngestionStatus),
  }),
);

export type GetChannelResponse = typeof GetChannelResponse.Type;

export const ListEventDataStoresResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventDataStores: Schema.optionalKey(Schema.Array(EventDataStore)),
      NextToken: Schema.optionalKey(PaginationToken),
    }),
);

export type ListEventDataStoresResponse =
  typeof ListEventDataStoresResponse.Type;
