// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type Tag = { readonly Key: string; readonly Value?: string };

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
  Value: Schema.optionalKey(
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
}).annotate({ identifier: "Tag" });

export type QueryStatus =
  | "QUEUED"
  | "RUNNING"
  | "FINISHED"
  | "FAILED"
  | "CANCELLED"
  | "TIMED_OUT";

export const QueryStatus = Schema.Literals([
  "QUEUED",
  "RUNNING",
  "FINISHED",
  "FAILED",
  "CANCELLED",
  "TIMED_OUT",
]).annotate({ identifier: "QueryStatus" });

export type DestinationType = "EVENT_DATA_STORE" | "AWS_SERVICE";

export const DestinationType = Schema.Literals([
  "EVENT_DATA_STORE",
  "AWS_SERVICE",
]).annotate({ identifier: "DestinationType" });

export type Destination = {
  readonly Type: DestinationType;
  readonly Location: string;
};

export const Destination = Schema.Struct({
  Type: DestinationType,
  Location: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:*]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:*]+$",
      }),
    ),
}).annotate({ identifier: "Destination" });

export type RefreshScheduleFrequencyUnit = "HOURS" | "DAYS";

export const RefreshScheduleFrequencyUnit = Schema.Literals([
  "HOURS",
  "DAYS",
]).annotate({ identifier: "RefreshScheduleFrequencyUnit" });

export type RefreshScheduleFrequency = {
  readonly Unit?: RefreshScheduleFrequencyUnit;
  readonly Value?: number;
};

export const RefreshScheduleFrequency = Schema.Struct({
  Unit: Schema.optionalKey(RefreshScheduleFrequencyUnit),
  Value: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "RefreshScheduleFrequency" });

export type RefreshScheduleStatus = "ENABLED" | "DISABLED";

export const RefreshScheduleStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "RefreshScheduleStatus" });

export type RefreshSchedule = {
  readonly Frequency?: RefreshScheduleFrequency;
  readonly Status?: RefreshScheduleStatus;
  readonly TimeOfDay?: string;
};

export const RefreshSchedule = Schema.Struct({
  Frequency: Schema.optionalKey(RefreshScheduleFrequency),
  Status: Schema.optionalKey(RefreshScheduleStatus),
  TimeOfDay: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9]{2}:[0-9]{2}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9]{2}:[0-9]{2}$",
      }),
    ),
  ),
}).annotate({ identifier: "RefreshSchedule" });

export type ViewPropertiesMap = { readonly [x: string]: string };

export const ViewPropertiesMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._\\- ]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._\\- ]+$",
      }),
    ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ViewPropertiesMap",
  }),
);

export type RequestWidget = {
  readonly QueryStatement: string;
  readonly QueryParameters?: globalThis.ReadonlyArray<string>;
  readonly ViewProperties: ViewPropertiesMap;
};

export const RequestWidget = Schema.Struct({
  QueryStatement: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^", "u")).annotate({
        expected: "a string matching the RegExp ^",
      }),
    ),
  QueryParameters: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  ViewProperties: ViewPropertiesMap,
}).annotate({ identifier: "RequestWidget" });

export type DashboardType = "MANAGED" | "CUSTOM";

export const DashboardType = Schema.Literals(["MANAGED", "CUSTOM"]).annotate({
  identifier: "DashboardType",
});

export type Widget = {
  readonly QueryAlias?: string;
  readonly QueryStatement?: string;
  readonly QueryParameters?: globalThis.ReadonlyArray<string>;
  readonly ViewProperties?: ViewPropertiesMap;
};

export const Widget = Schema.Struct({
  QueryAlias: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9._\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9._\\-]*$",
        }),
      ),
  ),
  QueryStatement: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^", "u")).annotate({
          expected: "a string matching the RegExp ^",
        }),
      ),
  ),
  QueryParameters: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  ViewProperties: Schema.optionalKey(ViewPropertiesMap),
}).annotate({ identifier: "Widget" });

export type AdvancedFieldSelector = {
  readonly Field: string;
  readonly Equals?: globalThis.ReadonlyArray<string>;
  readonly StartsWith?: globalThis.ReadonlyArray<string>;
  readonly EndsWith?: globalThis.ReadonlyArray<string>;
  readonly NotEquals?: globalThis.ReadonlyArray<string>;
  readonly NotStartsWith?: globalThis.ReadonlyArray<string>;
  readonly NotEndsWith?: globalThis.ReadonlyArray<string>;
};

export const AdvancedFieldSelector = Schema.Struct({
  Field: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w|\\d|\\.|_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w|\\d|\\.|_]+$",
      }),
    ),
  Equals: Schema.optionalKey(
    Schema.Array(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  StartsWith: Schema.optionalKey(
    Schema.Array(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  EndsWith: Schema.optionalKey(
    Schema.Array(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NotEquals: Schema.optionalKey(
    Schema.Array(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NotStartsWith: Schema.optionalKey(
    Schema.Array(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NotEndsWith: Schema.optionalKey(
    Schema.Array(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "AdvancedFieldSelector" });

export type AdvancedEventSelector = {
  readonly Name?: string;
  readonly FieldSelectors: globalThis.ReadonlyArray<AdvancedFieldSelector>;
};

export const AdvancedEventSelector = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  FieldSelectors: Schema.Array(AdvancedFieldSelector).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "AdvancedEventSelector" });

export type BillingMode =
  | "EXTENDABLE_RETENTION_PRICING"
  | "FIXED_RETENTION_PRICING";

export const BillingMode = Schema.Literals([
  "EXTENDABLE_RETENTION_PRICING",
  "FIXED_RETENTION_PRICING",
]).annotate({ identifier: "BillingMode" });

export type EventDataStoreStatus =
  | "CREATED"
  | "ENABLED"
  | "PENDING_DELETION"
  | "STARTING_INGESTION"
  | "STOPPING_INGESTION"
  | "STOPPED_INGESTION";

export const EventDataStoreStatus = Schema.Literals([
  "CREATED",
  "ENABLED",
  "PENDING_DELETION",
  "STARTING_INGESTION",
  "STOPPING_INGESTION",
  "STOPPED_INGESTION",
]).annotate({ identifier: "EventDataStoreStatus" });

export type QueryStatisticsForDescribeQuery = {
  readonly EventsMatched?: number;
  readonly EventsScanned?: number;
  readonly BytesScanned?: number;
  readonly ExecutionTimeInMillis?: number;
  readonly CreationTime?: number;
};

export const QueryStatisticsForDescribeQuery = Schema.Struct({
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
}).annotate({ identifier: "QueryStatisticsForDescribeQuery" });

export type DeliveryStatus =
  | "SUCCESS"
  | "FAILED"
  | "FAILED_SIGNING_FILE"
  | "PENDING"
  | "RESOURCE_NOT_FOUND"
  | "ACCESS_DENIED"
  | "ACCESS_DENIED_SIGNING_FILE"
  | "CANCELLED"
  | "UNKNOWN";

export const DeliveryStatus = Schema.Literals([
  "SUCCESS",
  "FAILED",
  "FAILED_SIGNING_FILE",
  "PENDING",
  "RESOURCE_NOT_FOUND",
  "ACCESS_DENIED",
  "ACCESS_DENIED_SIGNING_FILE",
  "CANCELLED",
  "UNKNOWN",
]).annotate({ identifier: "DeliveryStatus" });

export type Trail = {
  readonly Name?: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly SnsTopicARN?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly HomeRegion?: string;
  readonly TrailARN?: string;
  readonly LogFileValidationEnabled?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly HasCustomEventSelectors?: boolean;
  readonly HasInsightSelectors?: boolean;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const Trail = Schema.Struct({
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
}).annotate({ identifier: "Trail" });

export type FederationStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED";

export const FederationStatus = Schema.Literals([
  "ENABLING",
  "ENABLED",
  "DISABLING",
  "DISABLED",
]).annotate({ identifier: "FederationStatus" });

export type SourceConfig = {
  readonly ApplyToAllRegions?: boolean;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const SourceConfig = Schema.Struct({
  ApplyToAllRegions: Schema.optionalKey(Schema.Boolean),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
}).annotate({ identifier: "SourceConfig" });

export type IngestionStatus = {
  readonly LatestIngestionSuccessTime?: number;
  readonly LatestIngestionSuccessEventID?: string;
  readonly LatestIngestionErrorCode?: string;
  readonly LatestIngestionAttemptTime?: number;
  readonly LatestIngestionAttemptEventID?: string;
};

export const IngestionStatus = Schema.Struct({
  LatestIngestionSuccessTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestIngestionSuccessEventID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  LatestIngestionErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  LatestIngestionAttemptTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestIngestionAttemptEventID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
}).annotate({ identifier: "IngestionStatus" });

export type DashboardStatus =
  | "CREATING"
  | "CREATED"
  | "UPDATING"
  | "UPDATED"
  | "DELETING";

export const DashboardStatus = Schema.Literals([
  "CREATING",
  "CREATED",
  "UPDATING",
  "UPDATED",
  "DELETING",
]).annotate({ identifier: "DashboardStatus" });

export type MaxEventSize = "Standard" | "Large";

export const MaxEventSize = Schema.Literals(["Standard", "Large"]).annotate({
  identifier: "MaxEventSize",
});

export type Type = "TagContext" | "RequestContext";

export const Type = Schema.Literals(["TagContext", "RequestContext"]).annotate({
  identifier: "Type",
});

export type ContextKeySelector = {
  readonly Type: Type;
  readonly Equals: globalThis.ReadonlyArray<string>;
};

export const ContextKeySelector = Schema.Struct({
  Type: Type,
  Equals: Schema.Array(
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
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
}).annotate({ identifier: "ContextKeySelector" });

export type Template = "API_ACTIVITY" | "RESOURCE_ACCESS" | "USER_ACTIONS";

export const Template = Schema.Literals([
  "API_ACTIVITY",
  "RESOURCE_ACCESS",
  "USER_ACTIONS",
]).annotate({ identifier: "Template" });

export type EventCategoryAggregation = "Data";

export const EventCategoryAggregation = Schema.Literal("Data").annotate({
  identifier: "EventCategoryAggregation",
});

export type AggregationConfiguration = {
  readonly Templates: globalThis.ReadonlyArray<Template>;
  readonly EventCategory: EventCategoryAggregation;
};

export const AggregationConfiguration = Schema.Struct({
  Templates: Schema.Array(Template)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  EventCategory: EventCategoryAggregation,
}).annotate({ identifier: "AggregationConfiguration" });

export type PartitionKey = { readonly Name: string; readonly Type: string };

export const PartitionKey = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      }),
    ),
  Type: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      }),
    ),
}).annotate({ identifier: "PartitionKey" });

export type ReadWriteType = "ReadOnly" | "WriteOnly" | "All";

export const ReadWriteType = Schema.Literals([
  "ReadOnly",
  "WriteOnly",
  "All",
]).annotate({ identifier: "ReadWriteType" });

export type DataResource = {
  readonly Type?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const DataResource = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DataResource" });

export type EventSelector = {
  readonly ReadWriteType?: ReadWriteType;
  readonly IncludeManagementEvents?: boolean;
  readonly DataResources?: globalThis.ReadonlyArray<DataResource>;
  readonly ExcludeManagementEventSources?: globalThis.ReadonlyArray<string>;
};

export const EventSelector = Schema.Struct({
  ReadWriteType: Schema.optionalKey(ReadWriteType),
  IncludeManagementEvents: Schema.optionalKey(Schema.Boolean),
  DataResources: Schema.optionalKey(Schema.Array(DataResource)),
  ExcludeManagementEventSources: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
}).annotate({ identifier: "EventSelector" });

export type S3ImportSource = {
  readonly S3LocationUri: string;
  readonly S3BucketRegion: string;
  readonly S3BucketAccessRoleArn: string;
};

export const S3ImportSource = Schema.Struct({
  S3LocationUri: Schema.String,
  S3BucketRegion: Schema.String,
  S3BucketAccessRoleArn: Schema.String,
}).annotate({ identifier: "S3ImportSource" });

export type ImportSource = { readonly S3: S3ImportSource };

export const ImportSource = Schema.Struct({ S3: S3ImportSource }).annotate({
  identifier: "ImportSource",
});

export type ImportStatus =
  | "INITIALIZING"
  | "IN_PROGRESS"
  | "FAILED"
  | "STOPPED"
  | "COMPLETED";

export const ImportStatus = Schema.Literals([
  "INITIALIZING",
  "IN_PROGRESS",
  "FAILED",
  "STOPPED",
  "COMPLETED",
]).annotate({ identifier: "ImportStatus" });

export type ImportStatistics = {
  readonly PrefixesFound?: number;
  readonly PrefixesCompleted?: number;
  readonly FilesCompleted?: number;
  readonly EventsCompleted?: number;
  readonly FailedEntries?: number;
};

export const ImportStatistics = Schema.Struct({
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
}).annotate({ identifier: "ImportStatistics" });

export type InsightType = "ApiCallRateInsight" | "ApiErrorRateInsight";

export const InsightType = Schema.Literals([
  "ApiCallRateInsight",
  "ApiErrorRateInsight",
]).annotate({ identifier: "InsightType" });

export type SourceEventCategory = "Management" | "Data";

export const SourceEventCategory = Schema.Literals([
  "Management",
  "Data",
]).annotate({ identifier: "SourceEventCategory" });

export type InsightSelector = {
  readonly InsightType?: InsightType;
  readonly EventCategories?: globalThis.ReadonlyArray<SourceEventCategory>;
};

export const InsightSelector = Schema.Struct({
  InsightType: Schema.optionalKey(InsightType),
  EventCategories: Schema.optionalKey(Schema.Array(SourceEventCategory)),
}).annotate({ identifier: "InsightSelector" });

export type QueryStatistics = {
  readonly ResultsCount?: number;
  readonly TotalResultsCount?: number;
  readonly BytesScanned?: number;
};

export const QueryStatistics = Schema.Struct({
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
}).annotate({ identifier: "QueryStatistics" });

export type QueryResultColumn = { readonly [x: string]: string };

export const QueryResultColumn = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "QueryResultColumn",
  }),
);

export type Channel = { readonly ChannelArn?: string; readonly Name?: string };

export const Channel = Schema.Struct({
  ChannelArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "Channel" });

export type DashboardDetail = {
  readonly DashboardArn?: string;
  readonly Type?: DashboardType;
};

export const DashboardDetail = Schema.Struct({
  DashboardArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  ),
  Type: Schema.optionalKey(DashboardType),
}).annotate({ identifier: "DashboardDetail" });

export type EventDataStore = {
  readonly EventDataStoreArn?: string;
  readonly Name?: string;
  readonly TerminationProtectionEnabled?: boolean;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const EventDataStore = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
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
}).annotate({ identifier: "EventDataStore" });

export type ImportFailureStatus = "FAILED" | "RETRY" | "SUCCEEDED";

export const ImportFailureStatus = Schema.Literals([
  "FAILED",
  "RETRY",
  "SUCCEEDED",
]).annotate({ identifier: "ImportFailureStatus" });

export type ImportFailureListItem = {
  readonly Location?: string;
  readonly Status?: ImportFailureStatus;
  readonly ErrorType?: string;
  readonly ErrorMessage?: string;
  readonly LastUpdatedTime?: number;
};

export const ImportFailureListItem = Schema.Struct({
  Location: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ImportFailureStatus),
  ErrorType: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  LastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ImportFailureListItem" });

export type ImportsListItem = {
  readonly ImportId?: string;
  readonly ImportStatus?: ImportStatus;
  readonly Destinations?: globalThis.ReadonlyArray<string>;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const ImportsListItem = Schema.Struct({
  ImportId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  ImportStatus: Schema.optionalKey(ImportStatus),
  Destinations: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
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
}).annotate({ identifier: "ImportsListItem" });

export type ListInsightsDataType = "InsightsEvents";

export const ListInsightsDataType = Schema.Literal("InsightsEvents").annotate({
  identifier: "ListInsightsDataType",
});

export type ListInsightsDataDimensions = { readonly [x: string]: string };

export const ListInsightsDataDimensions = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.Literals(["EventId", "EventName", "EventSource"]),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "ListInsightsDataDimensions",
    }),
  );

export type Resource = {
  readonly ResourceType?: string;
  readonly ResourceName?: string;
};

export const Resource = Schema.Struct({
  ResourceType: Schema.optionalKey(Schema.String),
  ResourceName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Resource" });

export type Event = {
  readonly EventId?: string;
  readonly EventName?: string;
  readonly ReadOnly?: string;
  readonly AccessKeyId?: string;
  readonly EventTime?: number;
  readonly EventSource?: string;
  readonly Username?: string;
  readonly Resources?: globalThis.ReadonlyArray<Resource>;
  readonly CloudTrailEvent?: string;
};

export const Event = Schema.Struct({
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
}).annotate({ identifier: "Event" });

export type InsightsMetricDataType = "FillWithZeros" | "NonZeroData";

export const InsightsMetricDataType = Schema.Literals([
  "FillWithZeros",
  "NonZeroData",
]).annotate({ identifier: "InsightsMetricDataType" });

export type PublicKey = {
  readonly Value?: string;
  readonly ValidityStartTime?: number;
  readonly ValidityEndTime?: number;
  readonly Fingerprint?: string;
};

export const PublicKey = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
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
}).annotate({ identifier: "PublicKey" });

export type Query = {
  readonly QueryId?: string;
  readonly QueryStatus?: QueryStatus;
  readonly CreationTime?: number;
};

export const Query = Schema.Struct({
  QueryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  QueryStatus: Schema.optionalKey(QueryStatus),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Query" });

export type ResourceTag = {
  readonly ResourceId?: string;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
};

export const ResourceTag = Schema.Struct({
  ResourceId: Schema.optionalKey(Schema.String),
  TagsList: Schema.optionalKey(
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
}).annotate({ identifier: "ResourceTag" });

export type TrailInfo = {
  readonly TrailARN?: string;
  readonly Name?: string;
  readonly HomeRegion?: string;
};

export const TrailInfo = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  HomeRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TrailInfo" });

export type LookupAttributeKey =
  | "EventId"
  | "EventName"
  | "ReadOnly"
  | "Username"
  | "ResourceType"
  | "ResourceName"
  | "EventSource"
  | "AccessKeyId";

export const LookupAttributeKey = Schema.Literals([
  "EventId",
  "EventName",
  "ReadOnly",
  "Username",
  "ResourceType",
  "ResourceName",
  "EventSource",
  "AccessKeyId",
]).annotate({ identifier: "LookupAttributeKey" });

export type LookupAttribute = {
  readonly AttributeKey: LookupAttributeKey;
  readonly AttributeValue: string;
};

export const LookupAttribute = Schema.Struct({
  AttributeKey: LookupAttributeKey,
  AttributeValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
}).annotate({ identifier: "LookupAttribute" });

export type EventCategory = "insight";

export const EventCategory = Schema.Literal("insight").annotate({
  identifier: "EventCategory",
});

export type SearchSampleQueriesSearchResult = {
  readonly Name?: string;
  readonly Description?: string;
  readonly SQL?: string;
  readonly Relevance?: number;
};

export const SearchSampleQueriesSearchResult = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  SQL: Schema.optionalKey(Schema.String),
  Relevance: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "float" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "SearchSampleQueriesSearchResult" });

export type QueryParameterValues = { readonly [x: string]: string };

export const QueryParameterValues = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:$]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:$]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "QueryParameterValues",
  }),
);

export type AddTagsRequest = {
  readonly ResourceId: string;
  readonly TagsList: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsRequest = Schema.Struct({
  ResourceId: Schema.String,
  TagsList: Schema.Array(Tag)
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

export type ChannelARNInvalidException = { readonly Message?: string };

export const ChannelARNInvalidException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CloudTrailARNInvalidException = { readonly Message?: string };

export const CloudTrailARNInvalidException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EventDataStoreARNInvalidException = { readonly Message?: string };

export const EventDataStoreARNInvalidException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InactiveEventDataStoreException = { readonly Message?: string };

export const InactiveEventDataStoreException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidTagParameterException = { readonly Message?: string };

export const InvalidTagParameterException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidTrailNameException = { readonly Message?: string };

export const InvalidTrailNameException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type NotOrganizationMasterAccountException = {
  readonly Message?: string;
};

export const NotOrganizationMasterAccountException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type OperationNotPermittedException = { readonly Message?: string };

export const OperationNotPermittedException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ResourceNotFoundException = { readonly Message?: string };

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ResourceTypeNotSupportedException = { readonly Message?: string };

export const ResourceTypeNotSupportedException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type TagsLimitExceededException = { readonly Message?: string };

export const TagsLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type UnsupportedOperationException = { readonly Message?: string };

export const UnsupportedOperationException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type NoManagementAccountSLRExistsException = {
  readonly Message?: string;
};

export const NoManagementAccountSLRExistsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ChannelNotFoundException = { readonly Message?: string };

export const ChannelNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EventDataStoreNotFoundException = { readonly Message?: string };

export const EventDataStoreNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ConflictException = { readonly Message?: string };

export const ConflictException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CancelQueryRequest = {
  readonly EventDataStore?: string;
  readonly QueryId: string;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const CancelQueryRequest = Schema.Struct({
  EventDataStore: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  QueryId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9\\-]+$",
      }),
    ),
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type CancelQueryResponse = {
  readonly QueryId: string;
  readonly QueryStatus: QueryStatus;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const CancelQueryResponse = Schema.Struct({
  QueryId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9\\-]+$",
      }),
    ),
  QueryStatus: QueryStatus,
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type InactiveQueryException = { readonly Message?: string };

export const InactiveQueryException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidParameterException = { readonly Message?: string };

export const InvalidParameterException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type QueryIdNotFoundException = { readonly Message?: string };

export const QueryIdNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CreateChannelRequest = {
  readonly Name: string;
  readonly Source: string;
  readonly Destinations: globalThis.ReadonlyArray<Destination>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateChannelRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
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
      Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
        expected: "a string matching the RegExp .*",
      }),
    ),
  Destinations: Schema.Array(Destination)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  Tags: Schema.optionalKey(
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
});

export type CreateChannelResponse = {
  readonly ChannelArn?: string;
  readonly Name?: string;
  readonly Source?: string;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateChannelResponse = Schema.Struct({
  ChannelArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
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
});

export type ChannelAlreadyExistsException = { readonly Message?: string };

export const ChannelAlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ChannelMaxLimitExceededException = { readonly Message?: string };

export const ChannelMaxLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidEventDataStoreCategoryException = {
  readonly Message?: string;
};

export const InvalidEventDataStoreCategoryException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidSourceException = { readonly Message?: string };

export const InvalidSourceException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CreateDashboardRequest = {
  readonly Name: string;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly TerminationProtectionEnabled?: boolean;
  readonly Widgets?: globalThis.ReadonlyArray<RequestWidget>;
};

export const CreateDashboardRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
      }),
    ),
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  TagsList: Schema.optionalKey(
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
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  Widgets: Schema.optionalKey(Schema.Array(RequestWidget)),
});

export type CreateDashboardResponse = {
  readonly DashboardArn?: string;
  readonly Name?: string;
  readonly Type?: DashboardType;
  readonly Widgets?: globalThis.ReadonlyArray<Widget>;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TerminationProtectionEnabled?: boolean;
};

export const CreateDashboardResponse = Schema.Struct({
  DashboardArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
  Type: Schema.optionalKey(DashboardType),
  Widgets: Schema.optionalKey(Schema.Array(Widget)),
  TagsList: Schema.optionalKey(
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
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type InsufficientEncryptionPolicyException = {
  readonly Message?: string;
};

export const InsufficientEncryptionPolicyException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidQueryStatementException = { readonly Message?: string };

export const InvalidQueryStatementException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ServiceQuotaExceededException = { readonly Message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CreateEventDataStoreRequest = {
  readonly Name: string;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly KmsKeyId?: string;
  readonly StartIngestion?: boolean;
  readonly BillingMode?: BillingMode;
};

export const CreateEventDataStoreRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
      }),
    ),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  TagsList: Schema.optionalKey(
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
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  StartIngestion: Schema.optionalKey(Schema.Boolean),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type CreateEventDataStoreResponse = {
  readonly EventDataStoreArn?: string;
  readonly Name?: string;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: string;
  readonly BillingMode?: BillingMode;
};

export const CreateEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  TagsList: Schema.optionalKey(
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
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type CloudTrailAccessNotEnabledException = { readonly Message?: string };

export const CloudTrailAccessNotEnabledException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EventDataStoreAlreadyExistsException = {
  readonly Message?: string;
};

export const EventDataStoreAlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EventDataStoreMaxLimitExceededException = {
  readonly Message?: string;
};

export const EventDataStoreMaxLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InsufficientDependencyServiceAccessPermissionException = {
  readonly Message?: string;
};

export const InsufficientDependencyServiceAccessPermissionException =
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    ),
  });

export type InvalidEventSelectorsException = { readonly Message?: string };

export const InvalidEventSelectorsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidKmsKeyIdException = { readonly Message?: string };

export const InvalidKmsKeyIdException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type KmsException = { readonly Message?: string };

export const KmsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type KmsKeyNotFoundException = { readonly Message?: string };

export const KmsKeyNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type OrganizationNotInAllFeaturesModeException = {
  readonly Message?: string;
};

export const OrganizationNotInAllFeaturesModeException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type OrganizationsNotInUseException = { readonly Message?: string };

export const OrganizationsNotInUseException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ThrottlingException = { readonly Message?: string };

export const ThrottlingException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CreateTrailRequest = {
  readonly Name: string;
  readonly S3BucketName: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly EnableLogFileValidation?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly RecursiveLogging?: boolean;
};

export const CreateTrailRequest = Schema.Struct({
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
  RecursiveLogging: Schema.optionalKey(Schema.Boolean),
});

export type CreateTrailResponse = {
  readonly Name?: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly SnsTopicARN?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly TrailARN?: string;
  readonly LogFileValidationEnabled?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const CreateTrailResponse = Schema.Struct({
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
});

export type CloudTrailInvalidClientTokenIdException = {
  readonly Message?: string;
};

export const CloudTrailInvalidClientTokenIdException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CloudWatchLogsDeliveryUnavailableException = {
  readonly Message?: string;
};

export const CloudWatchLogsDeliveryUnavailableException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidCloudWatchLogsLogGroupArnException = {
  readonly Message?: string;
};

export const InvalidCloudWatchLogsLogGroupArnException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidCloudWatchLogsRoleArnException = {
  readonly Message?: string;
};

export const InvalidCloudWatchLogsRoleArnException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidParameterCombinationException = {
  readonly Message?: string;
};

export const InvalidParameterCombinationException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidS3BucketNameException = { readonly Message?: string };

export const InvalidS3BucketNameException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidS3PrefixException = { readonly Message?: string };

export const InvalidS3PrefixException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidSnsTopicNameException = { readonly Message?: string };

export const InvalidSnsTopicNameException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type KmsKeyDisabledException = { readonly Message?: string };

export const KmsKeyDisabledException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type TrailAlreadyExistsException = { readonly Message?: string };

export const TrailAlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InsufficientS3BucketPolicyException = { readonly Message?: string };

export const InsufficientS3BucketPolicyException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InsufficientSnsTopicPolicyException = { readonly Message?: string };

export const InsufficientSnsTopicPolicyException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type MaximumNumberOfTrailsExceededException = {
  readonly Message?: string;
};

export const MaximumNumberOfTrailsExceededException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type S3BucketDoesNotExistException = { readonly Message?: string };

export const S3BucketDoesNotExistException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type TrailNotProvidedException = { readonly Message?: string };

export const TrailNotProvidedException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type DeleteChannelRequest = { readonly Channel: string };

export const DeleteChannelRequest = Schema.Struct({
  Channel: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type DeleteDashboardRequest = { readonly DashboardId: string };

export const DeleteDashboardRequest = Schema.Struct({
  DashboardId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
    }),
  ),
});

export type DeleteEventDataStoreRequest = { readonly EventDataStore: string };

export const DeleteEventDataStoreRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type ChannelExistsForEDSException = { readonly Message?: string };

export const ChannelExistsForEDSException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EventDataStoreFederationEnabledException = {
  readonly Message?: string;
};

export const EventDataStoreFederationEnabledException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EventDataStoreHasOngoingImportException = {
  readonly Message?: string;
};

export const EventDataStoreHasOngoingImportException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EventDataStoreTerminationProtectedException = {
  readonly Message?: string;
};

export const EventDataStoreTerminationProtectedException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type DeleteResourcePolicyRequest = { readonly ResourceArn: string };

export const DeleteResourcePolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type ResourceARNNotValidException = { readonly Message?: string };

export const ResourceARNNotValidException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ResourcePolicyNotFoundException = { readonly Message?: string };

export const ResourcePolicyNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type DeleteTrailRequest = { readonly Name: string };

export const DeleteTrailRequest = Schema.Struct({ Name: Schema.String });

export type InvalidHomeRegionException = { readonly Message?: string };

export const InvalidHomeRegionException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type TrailNotFoundException = { readonly Message?: string };

export const TrailNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type DeregisterOrganizationDelegatedAdminRequest = {
  readonly DelegatedAdminAccountId: string;
};

export const DeregisterOrganizationDelegatedAdminRequest = Schema.Struct({
  DelegatedAdminAccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d+$",
      }),
    ),
});

export type AccountNotRegisteredException = { readonly Message?: string };

export const AccountNotRegisteredException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type NotOrganizationManagementAccountException = {
  readonly Message?: string;
};

export const NotOrganizationManagementAccountException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type AccountNotFoundException = { readonly Message?: string };

export const AccountNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type DescribeQueryRequest = {
  readonly EventDataStore?: string;
  readonly QueryId?: string;
  readonly QueryAlias?: string;
  readonly RefreshId?: string;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const DescribeQueryRequest = Schema.Struct({
  EventDataStore: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  QueryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  QueryAlias: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9._\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9._\\-]*$",
        }),
      ),
  ),
  RefreshId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type DescribeQueryResponse = {
  readonly QueryId?: string;
  readonly QueryString?: string;
  readonly QueryStatus?: QueryStatus;
  readonly QueryStatistics?: QueryStatisticsForDescribeQuery;
  readonly ErrorMessage?: string;
  readonly DeliveryS3Uri?: string;
  readonly DeliveryStatus?: DeliveryStatus;
  readonly Prompt?: string;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const DescribeQueryResponse = Schema.Struct({
  QueryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  QueryString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^", "u")).annotate({
          expected: "a string matching the RegExp ^",
        }),
      ),
  ),
  QueryStatus: Schema.optionalKey(QueryStatus),
  QueryStatistics: Schema.optionalKey(QueryStatisticsForDescribeQuery),
  ErrorMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  DeliveryS3Uri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
        }),
      ),
  ),
  DeliveryStatus: Schema.optionalKey(DeliveryStatus),
  Prompt: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[ -~\\n]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[ -~\\n]*$",
        }),
      ),
  ),
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type DescribeTrailsRequest = {
  readonly trailNameList?: globalThis.ReadonlyArray<string>;
  readonly includeShadowTrails?: boolean;
};

export const DescribeTrailsRequest = Schema.Struct({
  trailNameList: Schema.optionalKey(Schema.Array(Schema.String)),
  includeShadowTrails: Schema.optionalKey(Schema.Boolean),
});

export type DescribeTrailsResponse = {
  readonly trailList?: globalThis.ReadonlyArray<Trail>;
};

export const DescribeTrailsResponse = Schema.Struct({
  trailList: Schema.optionalKey(Schema.Array(Trail)),
});

export type DisableFederationRequest = { readonly EventDataStore: string };

export const DisableFederationRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type DisableFederationResponse = {
  readonly EventDataStoreArn?: string;
  readonly FederationStatus?: FederationStatus;
};

export const DisableFederationResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  FederationStatus: Schema.optionalKey(FederationStatus),
});

export type ConcurrentModificationException = { readonly Message?: string };

export const ConcurrentModificationException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type AccessDeniedException = { readonly Message?: string };

export const AccessDeniedException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type EnableFederationRequest = {
  readonly EventDataStore: string;
  readonly FederationRoleArn: string;
};

export const EnableFederationRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  FederationRoleArn: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(125).annotate({
        expected: "a string with at most 125 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$",
      }),
    ),
});

export type EnableFederationResponse = {
  readonly EventDataStoreArn?: string;
  readonly FederationStatus?: FederationStatus;
  readonly FederationRoleArn?: string;
};

export const EnableFederationResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  FederationStatus: Schema.optionalKey(FederationStatus),
  FederationRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(125).annotate({
          expected: "a string with at most 125 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$",
        }),
      ),
  ),
});

export type GenerateQueryRequest = {
  readonly EventDataStores: globalThis.ReadonlyArray<string>;
  readonly Prompt: string;
};

export const GenerateQueryRequest = Schema.Struct({
  EventDataStores: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  Prompt: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~\\n]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~\\n]*$",
      }),
    ),
});

export type GenerateQueryResponse = {
  readonly QueryStatement?: string;
  readonly QueryAlias?: string;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const GenerateQueryResponse = Schema.Struct({
  QueryStatement: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^", "u")).annotate({
          expected: "a string matching the RegExp ^",
        }),
      ),
  ),
  QueryAlias: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9._\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9._\\-]*$",
        }),
      ),
  ),
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type GenerateResponseException = { readonly Message?: string };

export const GenerateResponseException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type GetChannelRequest = { readonly Channel: string };

export const GetChannelRequest = Schema.Struct({
  Channel: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type GetChannelResponse = {
  readonly ChannelArn?: string;
  readonly Name?: string;
  readonly Source?: string;
  readonly SourceConfig?: SourceConfig;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
  readonly IngestionStatus?: IngestionStatus;
};

export const GetChannelResponse = Schema.Struct({
  ChannelArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  SourceConfig: Schema.optionalKey(SourceConfig),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  IngestionStatus: Schema.optionalKey(IngestionStatus),
});

export type GetDashboardRequest = { readonly DashboardId: string };

export const GetDashboardRequest = Schema.Struct({
  DashboardId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
    }),
  ),
});

export type GetDashboardResponse = {
  readonly DashboardArn?: string;
  readonly Type?: DashboardType;
  readonly Status?: DashboardStatus;
  readonly Widgets?: globalThis.ReadonlyArray<Widget>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly LastRefreshId?: string;
  readonly LastRefreshFailureReason?: string;
  readonly TerminationProtectionEnabled?: boolean;
};

export const GetDashboardResponse = Schema.Struct({
  DashboardArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  ),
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
  LastRefreshId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
  LastRefreshFailureReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type GetEventConfigurationRequest = {
  readonly TrailName?: string;
  readonly EventDataStore?: string;
};

export const GetEventConfigurationRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventDataStore: Schema.optionalKey(Schema.String),
});

export type GetEventConfigurationResponse = {
  readonly TrailARN?: string;
  readonly EventDataStoreArn?: string;
  readonly MaxEventSize?: MaxEventSize;
  readonly ContextKeySelectors?: globalThis.ReadonlyArray<ContextKeySelector>;
  readonly AggregationConfigurations?: globalThis.ReadonlyArray<AggregationConfiguration>;
};

export const GetEventConfigurationResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  MaxEventSize: Schema.optionalKey(MaxEventSize),
  ContextKeySelectors: Schema.optionalKey(
    Schema.Array(ContextKeySelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  AggregationConfigurations: Schema.optionalKey(
    Schema.Array(AggregationConfiguration)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
});

export type InvalidEventDataStoreStatusException = {
  readonly Message?: string;
};

export const InvalidEventDataStoreStatusException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type GetEventDataStoreRequest = { readonly EventDataStore: string };

export const GetEventDataStoreRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type GetEventDataStoreResponse = {
  readonly EventDataStoreArn?: string;
  readonly Name?: string;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: string;
  readonly BillingMode?: BillingMode;
  readonly FederationStatus?: FederationStatus;
  readonly FederationRoleArn?: string;
  readonly PartitionKeys?: globalThis.ReadonlyArray<PartitionKey>;
};

export const GetEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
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
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
  FederationStatus: Schema.optionalKey(FederationStatus),
  FederationRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(125).annotate({
          expected: "a string with at most 125 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$",
        }),
      ),
  ),
  PartitionKeys: Schema.optionalKey(
    Schema.Array(PartitionKey)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
});

export type GetEventSelectorsRequest = { readonly TrailName: string };

export const GetEventSelectorsRequest = Schema.Struct({
  TrailName: Schema.String,
});

export type GetEventSelectorsResponse = {
  readonly TrailARN?: string;
  readonly EventSelectors?: globalThis.ReadonlyArray<EventSelector>;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const GetEventSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
});

export type GetImportRequest = { readonly ImportId: string };

export const GetImportRequest = Schema.Struct({
  ImportId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9\\-]+$",
      }),
    ),
});

export type GetImportResponse = {
  readonly ImportId?: string;
  readonly Destinations?: globalThis.ReadonlyArray<string>;
  readonly ImportSource?: ImportSource;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportStatus?: ImportStatus;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly ImportStatistics?: ImportStatistics;
};

export const GetImportResponse = Schema.Struct({
  ImportId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  Destinations: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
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
});

export type ImportNotFoundException = { readonly Message?: string };

export const ImportNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type GetInsightSelectorsRequest = {
  readonly TrailName?: string;
  readonly EventDataStore?: string;
};

export const GetInsightSelectorsRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventDataStore: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
});

export type GetInsightSelectorsResponse = {
  readonly TrailARN?: string;
  readonly InsightSelectors?: globalThis.ReadonlyArray<InsightSelector>;
  readonly EventDataStoreArn?: string;
  readonly InsightsDestination?: string;
};

export const GetInsightSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  InsightSelectors: Schema.optionalKey(Schema.Array(InsightSelector)),
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  InsightsDestination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
});

export type InsightNotEnabledException = { readonly Message?: string };

export const InsightNotEnabledException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type GetQueryResultsRequest = {
  readonly EventDataStore?: string;
  readonly QueryId: string;
  readonly NextToken?: string;
  readonly MaxQueryResults?: number;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const GetQueryResultsRequest = Schema.Struct({
  EventDataStore: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  QueryId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9\\-]+$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  MaxQueryResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type GetQueryResultsResponse = {
  readonly QueryStatus?: QueryStatus;
  readonly QueryStatistics?: QueryStatistics;
  readonly QueryResultRows?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<QueryResultColumn>
  >;
  readonly NextToken?: string;
  readonly ErrorMessage?: string;
};

export const GetQueryResultsResponse = Schema.Struct({
  QueryStatus: Schema.optionalKey(QueryStatus),
  QueryStatistics: Schema.optionalKey(QueryStatistics),
  QueryResultRows: Schema.optionalKey(
    Schema.Array(Schema.Array(QueryResultColumn)),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  ErrorMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidMaxResultsException = { readonly Message?: string };

export const InvalidMaxResultsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidNextTokenException = { readonly Message?: string };

export const InvalidNextTokenException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type GetResourcePolicyRequest = { readonly ResourceArn: string };

export const GetResourcePolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type GetResourcePolicyResponse = {
  readonly ResourceArn?: string;
  readonly ResourcePolicy?: string;
  readonly DelegatedAdminResourcePolicy?: string;
};

export const GetResourcePolicyResponse = Schema.Struct({
  ResourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  ResourcePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  DelegatedAdminResourcePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
});

export type GetTrailRequest = { readonly Name: string };

export const GetTrailRequest = Schema.Struct({ Name: Schema.String });

export type GetTrailResponse = { readonly Trail?: Trail };

export const GetTrailResponse = Schema.Struct({
  Trail: Schema.optionalKey(Trail),
});

export type GetTrailStatusRequest = { readonly Name: string };

export const GetTrailStatusRequest = Schema.Struct({ Name: Schema.String });

export type GetTrailStatusResponse = {
  readonly IsLogging?: boolean;
  readonly LatestDeliveryError?: string;
  readonly LatestNotificationError?: string;
  readonly LatestDeliveryTime?: number;
  readonly LatestNotificationTime?: number;
  readonly StartLoggingTime?: number;
  readonly StopLoggingTime?: number;
  readonly LatestCloudWatchLogsDeliveryError?: string;
  readonly LatestCloudWatchLogsDeliveryTime?: number;
  readonly LatestDigestDeliveryTime?: number;
  readonly LatestDigestDeliveryError?: string;
  readonly LatestDeliveryAttemptTime?: string;
  readonly LatestNotificationAttemptTime?: string;
  readonly LatestNotificationAttemptSucceeded?: string;
  readonly LatestDeliveryAttemptSucceeded?: string;
  readonly TimeLoggingStarted?: string;
  readonly TimeLoggingStopped?: string;
};

export const GetTrailStatusResponse = Schema.Struct({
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
});

export type ListChannelsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListChannelsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListChannelsResponse = {
  readonly Channels?: globalThis.ReadonlyArray<Channel>;
  readonly NextToken?: string;
};

export const ListChannelsResponse = Schema.Struct({
  Channels: Schema.optionalKey(Schema.Array(Channel)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListDashboardsRequest = {
  readonly NamePrefix?: string;
  readonly Type?: DashboardType;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListDashboardsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
  Type: Schema.optionalKey(DashboardType),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type ListDashboardsResponse = {
  readonly Dashboards?: globalThis.ReadonlyArray<DashboardDetail>;
  readonly NextToken?: string;
};

export const ListDashboardsResponse = Schema.Struct({
  Dashboards: Schema.optionalKey(Schema.Array(DashboardDetail)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListEventDataStoresRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListEventDataStoresRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type ListEventDataStoresResponse = {
  readonly EventDataStores?: globalThis.ReadonlyArray<EventDataStore>;
  readonly NextToken?: string;
};

export const ListEventDataStoresResponse = Schema.Struct({
  EventDataStores: Schema.optionalKey(Schema.Array(EventDataStore)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListImportFailuresRequest = {
  readonly ImportId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListImportFailuresRequest = Schema.Struct({
  ImportId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9\\-]+$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListImportFailuresResponse = {
  readonly Failures?: globalThis.ReadonlyArray<ImportFailureListItem>;
  readonly NextToken?: string;
};

export const ListImportFailuresResponse = Schema.Struct({
  Failures: Schema.optionalKey(Schema.Array(ImportFailureListItem)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListImportsRequest = {
  readonly MaxResults?: number;
  readonly Destination?: string;
  readonly ImportStatus?: ImportStatus;
  readonly NextToken?: string;
};

export const ListImportsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Destination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  ImportStatus: Schema.optionalKey(ImportStatus),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListImportsResponse = {
  readonly Imports?: globalThis.ReadonlyArray<ImportsListItem>;
  readonly NextToken?: string;
};

export const ListImportsResponse = Schema.Struct({
  Imports: Schema.optionalKey(Schema.Array(ImportsListItem)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListInsightsDataRequest = {
  readonly InsightSource: string;
  readonly DataType: ListInsightsDataType;
  readonly Dimensions?: ListInsightsDataDimensions;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListInsightsDataRequest = Schema.Struct({
  InsightSource: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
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
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListInsightsDataResponse = {
  readonly Events?: globalThis.ReadonlyArray<Event>;
  readonly NextToken?: string;
};

export const ListInsightsDataResponse = Schema.Struct({
  Events: Schema.optionalKey(Schema.Array(Event)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListInsightsMetricDataRequest = {
  readonly TrailName?: string;
  readonly EventSource: string;
  readonly EventName: string;
  readonly InsightType: InsightType;
  readonly ErrorCode?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly Period?: number;
  readonly DataType?: InsightsMetricDataType;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListInsightsMetricDataRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventSource: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9_-]+\\.amazonaws\\.com$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9_-]+\\.amazonaws\\.com$",
      }),
    ),
  EventName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_]+$",
      }),
    ),
  InsightType: InsightType,
  ErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\d\\s_.,\\-:\\[\\]]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\d\\s_.,\\-:\\[\\]]+$",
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
  Period: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
  ),
  DataType: Schema.optionalKey(InsightsMetricDataType),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(21600).annotate({
          expected: "a value less than or equal to 21600",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ListInsightsMetricDataResponse = {
  readonly TrailARN?: string;
  readonly EventSource?: string;
  readonly EventName?: string;
  readonly InsightType?: InsightType;
  readonly ErrorCode?: string;
  readonly Timestamps?: globalThis.ReadonlyArray<number>;
  readonly Values?: globalThis.ReadonlyArray<number>;
  readonly NextToken?: string;
};

export const ListInsightsMetricDataResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventSource: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z0-9_-]+\\.amazonaws\\.com$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9_-]+\\.amazonaws\\.com$",
        }),
      ),
  ),
  EventName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9_]+$",
        }),
      ),
  ),
  InsightType: Schema.optionalKey(InsightType),
  ErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\d\\s_.,\\-:\\[\\]]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\d\\s_.,\\-:\\[\\]]+$",
        }),
      ),
  ),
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ListPublicKeysRequest = {
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly NextToken?: string;
};

export const ListPublicKeysRequest = Schema.Struct({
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
});

export type ListPublicKeysResponse = {
  readonly PublicKeyList?: globalThis.ReadonlyArray<PublicKey>;
  readonly NextToken?: string;
};

export const ListPublicKeysResponse = Schema.Struct({
  PublicKeyList: Schema.optionalKey(Schema.Array(PublicKey)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidTimeRangeException = { readonly Message?: string };

export const InvalidTimeRangeException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidTokenException = { readonly Message?: string };

export const InvalidTokenException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListQueriesRequest = {
  readonly EventDataStore: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly QueryStatus?: QueryStatus;
};

export const ListQueriesRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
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
});

export type ListQueriesResponse = {
  readonly Queries?: globalThis.ReadonlyArray<Query>;
  readonly NextToken?: string;
};

export const ListQueriesResponse = Schema.Struct({
  Queries: Schema.optionalKey(Schema.Array(Query)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidDateRangeException = { readonly Message?: string };

export const InvalidDateRangeException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidQueryStatusException = { readonly Message?: string };

export const InvalidQueryStatusException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ListTagsRequest = {
  readonly ResourceIdList: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListTagsRequest = Schema.Struct({
  ResourceIdList: Schema.Array(Schema.String),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsResponse = {
  readonly ResourceTagList?: globalThis.ReadonlyArray<ResourceTag>;
  readonly NextToken?: string;
};

export const ListTagsResponse = Schema.Struct({
  ResourceTagList: Schema.optionalKey(Schema.Array(ResourceTag)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTrailsRequest = { readonly NextToken?: string };

export const ListTrailsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTrailsResponse = {
  readonly Trails?: globalThis.ReadonlyArray<TrailInfo>;
  readonly NextToken?: string;
};

export const ListTrailsResponse = Schema.Struct({
  Trails: Schema.optionalKey(Schema.Array(TrailInfo)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type LookupEventsRequest = {
  readonly LookupAttributes?: globalThis.ReadonlyArray<LookupAttribute>;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly EventCategory?: EventCategory;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const LookupEventsRequest = Schema.Struct({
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
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type LookupEventsResponse = {
  readonly Events?: globalThis.ReadonlyArray<Event>;
  readonly NextToken?: string;
};

export const LookupEventsResponse = Schema.Struct({
  Events: Schema.optionalKey(Schema.Array(Event)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidEventCategoryException = { readonly Message?: string };

export const InvalidEventCategoryException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidLookupAttributesException = { readonly Message?: string };

export const InvalidLookupAttributesException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type PutEventConfigurationRequest = {
  readonly TrailName?: string;
  readonly EventDataStore?: string;
  readonly MaxEventSize?: MaxEventSize;
  readonly ContextKeySelectors?: globalThis.ReadonlyArray<ContextKeySelector>;
  readonly AggregationConfigurations?: globalThis.ReadonlyArray<AggregationConfiguration>;
};

export const PutEventConfigurationRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventDataStore: Schema.optionalKey(Schema.String),
  MaxEventSize: Schema.optionalKey(MaxEventSize),
  ContextKeySelectors: Schema.optionalKey(
    Schema.Array(ContextKeySelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  AggregationConfigurations: Schema.optionalKey(
    Schema.Array(AggregationConfiguration)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
});

export type PutEventConfigurationResponse = {
  readonly TrailARN?: string;
  readonly EventDataStoreArn?: string;
  readonly MaxEventSize?: MaxEventSize;
  readonly ContextKeySelectors?: globalThis.ReadonlyArray<ContextKeySelector>;
  readonly AggregationConfigurations?: globalThis.ReadonlyArray<AggregationConfiguration>;
};

export const PutEventConfigurationResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  MaxEventSize: Schema.optionalKey(MaxEventSize),
  ContextKeySelectors: Schema.optionalKey(
    Schema.Array(ContextKeySelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  AggregationConfigurations: Schema.optionalKey(
    Schema.Array(AggregationConfiguration)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
});

export type InsufficientIAMAccessPermissionException = {
  readonly Message?: string;
};

export const InsufficientIAMAccessPermissionException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type PutEventSelectorsRequest = {
  readonly TrailName: string;
  readonly EventSelectors?: globalThis.ReadonlyArray<EventSelector>;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const PutEventSelectorsRequest = Schema.Struct({
  TrailName: Schema.String,
  EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
});

export type PutEventSelectorsResponse = {
  readonly TrailARN?: string;
  readonly EventSelectors?: globalThis.ReadonlyArray<EventSelector>;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const PutEventSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
});

export type PutInsightSelectorsRequest = {
  readonly TrailName?: string;
  readonly InsightSelectors: globalThis.ReadonlyArray<InsightSelector>;
  readonly EventDataStore?: string;
  readonly InsightsDestination?: string;
};

export const PutInsightSelectorsRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  InsightSelectors: Schema.Array(InsightSelector),
  EventDataStore: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  InsightsDestination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
});

export type PutInsightSelectorsResponse = {
  readonly TrailARN?: string;
  readonly InsightSelectors?: globalThis.ReadonlyArray<InsightSelector>;
  readonly EventDataStoreArn?: string;
  readonly InsightsDestination?: string;
};

export const PutInsightSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  InsightSelectors: Schema.optionalKey(Schema.Array(InsightSelector)),
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  InsightsDestination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
});

export type InvalidInsightSelectorsException = { readonly Message?: string };

export const InvalidInsightSelectorsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type PutResourcePolicyRequest = {
  readonly ResourceArn: string;
  readonly ResourcePolicy: string;
};

export const PutResourcePolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  ResourcePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
  ),
});

export type PutResourcePolicyResponse = {
  readonly ResourceArn?: string;
  readonly ResourcePolicy?: string;
  readonly DelegatedAdminResourcePolicy?: string;
};

export const PutResourcePolicyResponse = Schema.Struct({
  ResourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  ResourcePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  DelegatedAdminResourcePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
});

export type ResourcePolicyNotValidException = { readonly Message?: string };

export const ResourcePolicyNotValidException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type RegisterOrganizationDelegatedAdminRequest = {
  readonly MemberAccountId: string;
};

export const RegisterOrganizationDelegatedAdminRequest = Schema.Struct({
  MemberAccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d+$",
      }),
    ),
});

export type AccountRegisteredException = { readonly Message?: string };

export const AccountRegisteredException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type CannotDelegateManagementAccountException = {
  readonly Message?: string;
};

export const CannotDelegateManagementAccountException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type DelegatedAdminAccountLimitExceededException = {
  readonly Message?: string;
};

export const DelegatedAdminAccountLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type RemoveTagsRequest = {
  readonly ResourceId: string;
  readonly TagsList: globalThis.ReadonlyArray<Tag>;
};

export const RemoveTagsRequest = Schema.Struct({
  ResourceId: Schema.String,
  TagsList: Schema.Array(Tag)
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

export type RestoreEventDataStoreRequest = { readonly EventDataStore: string };

export const RestoreEventDataStoreRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type RestoreEventDataStoreResponse = {
  readonly EventDataStoreArn?: string;
  readonly Name?: string;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: string;
  readonly BillingMode?: BillingMode;
};

export const RestoreEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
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
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type SearchSampleQueriesRequest = {
  readonly SearchPhrase: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const SearchSampleQueriesRequest = Schema.Struct({
  SearchPhrase: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~\\n]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~\\n]*$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type SearchSampleQueriesResponse = {
  readonly SearchResults?: globalThis.ReadonlyArray<SearchSampleQueriesSearchResult>;
  readonly NextToken?: string;
};

export const SearchSampleQueriesResponse = Schema.Struct({
  SearchResults: Schema.optionalKey(
    Schema.Array(SearchSampleQueriesSearchResult),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type StartDashboardRefreshRequest = {
  readonly DashboardId: string;
  readonly QueryParameterValues?: QueryParameterValues;
};

export const StartDashboardRefreshRequest = Schema.Struct({
  DashboardId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
    }),
  ),
  QueryParameterValues: Schema.optionalKey(QueryParameterValues),
});

export type StartDashboardRefreshResponse = { readonly RefreshId?: string };

export const StartDashboardRefreshResponse = Schema.Struct({
  RefreshId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type StartEventDataStoreIngestionRequest = {
  readonly EventDataStore: string;
};

export const StartEventDataStoreIngestionRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type StartImportRequest = {
  readonly Destinations?: globalThis.ReadonlyArray<string>;
  readonly ImportSource?: ImportSource;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportId?: string;
};

export const StartImportRequest = Schema.Struct({
  Destinations: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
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
  ImportId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
});

export type StartImportResponse = {
  readonly ImportId?: string;
  readonly Destinations?: globalThis.ReadonlyArray<string>;
  readonly ImportSource?: ImportSource;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportStatus?: ImportStatus;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const StartImportResponse = Schema.Struct({
  ImportId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  Destinations: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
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
});

export type AccountHasOngoingImportException = { readonly Message?: string };

export const AccountHasOngoingImportException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type InvalidImportSourceException = { readonly Message?: string };

export const InvalidImportSourceException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type StartLoggingRequest = { readonly Name: string };

export const StartLoggingRequest = Schema.Struct({ Name: Schema.String });

export type StartQueryRequest = {
  readonly QueryStatement?: string;
  readonly DeliveryS3Uri?: string;
  readonly QueryAlias?: string;
  readonly QueryParameters?: globalThis.ReadonlyArray<string>;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const StartQueryRequest = Schema.Struct({
  QueryStatement: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^", "u")).annotate({
          expected: "a string matching the RegExp ^",
        }),
      ),
  ),
  DeliveryS3Uri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
        }),
      ),
  ),
  QueryAlias: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9._\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9._\\-]*$",
        }),
      ),
  ),
  QueryParameters: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type StartQueryResponse = {
  readonly QueryId?: string;
  readonly EventDataStoreOwnerAccountId?: string;
};

export const StartQueryResponse = Schema.Struct({
  QueryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  EventDataStoreOwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
});

export type MaxConcurrentQueriesException = { readonly Message?: string };

export const MaxConcurrentQueriesException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type StopEventDataStoreIngestionRequest = {
  readonly EventDataStore: string;
};

export const StopEventDataStoreIngestionRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
});

export type StopImportRequest = { readonly ImportId: string };

export const StopImportRequest = Schema.Struct({
  ImportId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9\\-]+$",
      }),
    ),
});

export type StopImportResponse = {
  readonly ImportId?: string;
  readonly ImportSource?: ImportSource;
  readonly Destinations?: globalThis.ReadonlyArray<string>;
  readonly ImportStatus?: ImportStatus;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportStatistics?: ImportStatistics;
};

export const StopImportResponse = Schema.Struct({
  ImportId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[a-f0-9\\-]+$" },
        ),
      ),
  ),
  ImportSource: Schema.optionalKey(ImportSource),
  Destinations: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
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
});

export type StopLoggingRequest = { readonly Name: string };

export const StopLoggingRequest = Schema.Struct({ Name: Schema.String });

export type UpdateChannelRequest = {
  readonly Channel: string;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
  readonly Name?: string;
};

export const UpdateChannelRequest = Schema.Struct({
  Channel: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
});

export type UpdateChannelResponse = {
  readonly ChannelArn?: string;
  readonly Name?: string;
  readonly Source?: string;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
};

export const UpdateChannelResponse = Schema.Struct({
  ChannelArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type UpdateDashboardRequest = {
  readonly DashboardId: string;
  readonly Widgets?: globalThis.ReadonlyArray<RequestWidget>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TerminationProtectionEnabled?: boolean;
};

export const UpdateDashboardRequest = Schema.Struct({
  DashboardId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
    }),
  ),
  Widgets: Schema.optionalKey(Schema.Array(RequestWidget)),
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type UpdateDashboardResponse = {
  readonly DashboardArn?: string;
  readonly Name?: string;
  readonly Type?: DashboardType;
  readonly Widgets?: globalThis.ReadonlyArray<Widget>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const UpdateDashboardResponse = Schema.Struct({
  DashboardArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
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
});

export type UpdateEventDataStoreRequest = {
  readonly EventDataStore: string;
  readonly Name?: string;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly KmsKeyId?: string;
  readonly BillingMode?: BillingMode;
};

export const UpdateEventDataStoreRequest = Schema.Struct({
  EventDataStore: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      }),
    ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type UpdateEventDataStoreResponse = {
  readonly EventDataStoreArn?: string;
  readonly Name?: string;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: string;
  readonly BillingMode?: BillingMode;
  readonly FederationStatus?: FederationStatus;
  readonly FederationRoleArn?: string;
};

export const UpdateEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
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
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
        }),
      ),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
  FederationStatus: Schema.optionalKey(FederationStatus),
  FederationRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(125).annotate({
          expected: "a string with at most 125 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$",
        }),
      ),
  ),
});

export type UpdateTrailRequest = {
  readonly Name: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly EnableLogFileValidation?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const UpdateTrailRequest = Schema.Struct({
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
});

export type UpdateTrailResponse = {
  readonly Name?: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly SnsTopicARN?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly TrailARN?: string;
  readonly LogFileValidationEnabled?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const UpdateTrailResponse = Schema.Struct({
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
});
