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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("\\S+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w/!@#+=.-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\w_-]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w]{1,2048}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\w/-]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(upsolver-appflow)\\S*", "u"),
);

const resourcePattern_7 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:iam:.*:[0-9]+:.*", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9][\\w!@#.-]+", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("[\\w!@#\\-.?,\\s]*", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:kms:.*:[0-9]+:.*", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:appflow:.*:[0-9]+:.*", "u"),
);

const TriggerType = Schema.Literals([
  "Scheduled",
  "Event",
  "OnDemand",
]).annotate({ identifier: "TriggerType" });

const ScheduledTriggerProperties = Schema.Struct({
  ScheduleExpression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  DataPullMode: Schema.optionalKey(
    Schema.Literals(["Incremental", "Complete"]),
  ),
  ScheduleStartTime: Schema.optionalKey(Schema.Finite),
  ScheduleEndTime: Schema.optionalKey(Schema.Finite),
  FirstExecutionFrom: Schema.optionalKey(Schema.Finite),
  TimeZone: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  ScheduleOffset: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(36000),
    ),
  ),
  FlowErrorDeactivationThreshold: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({
  description: "Details required for scheduled trigger type",
  identifier: "ScheduledTriggerProperties",
});

const TriggerConfig = Schema.Struct({
  TriggerType: TriggerType,
  TriggerProperties: Schema.optionalKey(ScheduledTriggerProperties),
}).annotate({
  description: "Trigger settings of the flow.",
  identifier: "TriggerConfig",
});

const ResourceInputAlternatives = Schema.Literals([
  "Active",
  "Suspended",
  "Draft",
]).annotate({
  description:
    "Flow activation status for Scheduled- and Event-triggered flows",
});

const ConnectorType = Schema.Literals([
  "SAPOData",
  "Salesforce",
  "Pardot",
  "Singular",
  "Slack",
  "Redshift",
  "S3",
  "Marketo",
  "Googleanalytics",
  "Zendesk",
  "Servicenow",
  "Datadog",
  "Trendmicro",
  "Snowflake",
  "Dynatrace",
  "Infornexus",
  "Amplitude",
  "Veeva",
  "CustomConnector",
  "EventBridge",
  "Upsolver",
  "LookoutMetrics",
]).annotate({ identifier: "ConnectorType" });

const ApiVersion = Schema.String.annotate({
  description: "The API version that the connector will use.",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ApiVersion",
  }),
);

const ConnectorProfileName = Schema.String.annotate({
  description: "Name of connector profile",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp [\\w/!@#+=.-]+",
    identifier: "ConnectorProfileName",
  }),
);

const Object = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "Object",
  }),
);

const AmplitudeSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "AmplitudeSourceProperties",
});

const DatadogSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "DatadogSourceProperties",
});

const DynatraceSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "DynatraceSourceProperties",
});

const GoogleAnalyticsSourceProperties = Schema.Struct({
  Object: Object,
}).annotate({ identifier: "GoogleAnalyticsSourceProperties" });

const InforNexusSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "InforNexusSourceProperties",
});

const MarketoSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "MarketoSourceProperties",
});

const BucketName = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "BucketName",
  }),
);

const BucketPrefix = Schema.String.check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "BucketPrefix",
  }),
);

const ResourceInputAlternatives_1 = Schema.Literals(["CSV", "JSON"]);

const S3InputFormatConfig = Schema.StructWithRest(
  Schema.Struct({
    S3InputFileType: Schema.optionalKey(ResourceInputAlternatives_1),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "S3InputFormatConfig" });

const S3SourceProperties = Schema.Struct({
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
    BucketName,
  ]),
  BucketPrefix: BucketPrefix,
  S3InputFormatConfig: Schema.optionalKey(S3InputFormatConfig),
}).annotate({ identifier: "S3SourceProperties" });

const SAPODataMaxParallelism = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10).annotate({
    expected: "a value less than or equal to 10",
    identifier: "SAPODataMaxParallelism",
  }),
);

const SAPODataParallelismConfig = Schema.Struct({
  maxParallelism: SAPODataMaxParallelism,
}).annotate({
  description: "SAP Source connector parallelism factor",
  identifier: "SAPODataParallelismConfig",
});

const SAPODataMaxPageSize = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10000).annotate({
    expected: "a value less than or equal to 10000",
    identifier: "SAPODataMaxPageSize",
  }),
);

const SAPODataPaginationConfig = Schema.Struct({
  maxPageSize: SAPODataMaxPageSize,
}).annotate({
  description: "SAP Source connector page size",
  identifier: "SAPODataPaginationConfig",
});

const SAPODataSourceProperties = Schema.Struct({
  ObjectPath: Object,
  parallelismConfig: Schema.optionalKey(SAPODataParallelismConfig),
  paginationConfig: Schema.optionalKey(SAPODataPaginationConfig),
}).annotate({ identifier: "SAPODataSourceProperties" });

const EnableDynamicFieldUpdate = Schema.Boolean.annotate({
  identifier: "EnableDynamicFieldUpdate",
});

const IncludeDeletedRecords = Schema.Boolean.annotate({
  identifier: "IncludeDeletedRecords",
});

const DataTransferApi = Schema.Literals([
  "AUTOMATIC",
  "BULKV2",
  "REST_SYNC",
]).annotate({ identifier: "DataTransferApi" });

const SalesforceSourceProperties = Schema.Struct({
  Object: Object,
  EnableDynamicFieldUpdate: Schema.optionalKey(EnableDynamicFieldUpdate),
  IncludeDeletedRecords: Schema.optionalKey(IncludeDeletedRecords),
  DataTransferApi: Schema.optionalKey(DataTransferApi),
}).annotate({ identifier: "SalesforceSourceProperties" });

const PardotSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "PardotSourceProperties",
});

const ServiceNowSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "ServiceNowSourceProperties",
});

const SingularSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "SingularSourceProperties",
});

const SlackSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "SlackSourceProperties",
});

const TrendmicroSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "TrendmicroSourceProperties",
});

const DocumentType = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp [\\s\\w_-]+",
    identifier: "DocumentType",
  }),
);

const IncludeSourceFiles = Schema.Boolean.annotate({
  identifier: "IncludeSourceFiles",
});

const IncludeRenditions = Schema.Boolean.annotate({
  identifier: "IncludeRenditions",
});

const IncludeAllVersions = Schema.Boolean.annotate({
  identifier: "IncludeAllVersions",
});

const VeevaSourceProperties = Schema.Struct({
  Object: Object,
  DocumentType: Schema.optionalKey(DocumentType),
  IncludeSourceFiles: Schema.optionalKey(IncludeSourceFiles),
  IncludeRenditions: Schema.optionalKey(IncludeRenditions),
  IncludeAllVersions: Schema.optionalKey(IncludeAllVersions),
}).annotate({ identifier: "VeevaSourceProperties" });

const ZendeskSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "ZendeskSourceProperties",
});

const EntityName = Schema.String.check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "EntityName",
  }),
);

const CustomProperties = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.annotate({
      description: "A string containing the value for the property",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "A string containing the value for the property",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map for properties for custom connector.",
  identifier: "CustomProperties",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(Schema.isMaxCodePoints(64), resourcePattern_5),
  Type: Schema.Literals(["SYNC", "ASYNC", "AUTOMATIC"]),
});

const CustomConnectorSourceProperties = Schema.Struct({
  EntityName: EntityName,
  CustomProperties: Schema.optionalKey(CustomProperties),
  DataTransferApi: Schema.optionalKey(ResourceInputProperties),
}).annotate({ identifier: "CustomConnectorSourceProperties" });

const SourceConnectorProperties = Schema.StructWithRest(
  Schema.Struct({
    Amplitude: Schema.optionalKey(AmplitudeSourceProperties),
    Datadog: Schema.optionalKey(DatadogSourceProperties),
    Dynatrace: Schema.optionalKey(DynatraceSourceProperties),
    GoogleAnalytics: Schema.optionalKey(GoogleAnalyticsSourceProperties),
    InforNexus: Schema.optionalKey(InforNexusSourceProperties),
    Marketo: Schema.optionalKey(MarketoSourceProperties),
    S3: Schema.optionalKey(S3SourceProperties),
    SAPOData: Schema.optionalKey(SAPODataSourceProperties),
    Salesforce: Schema.optionalKey(SalesforceSourceProperties),
    Pardot: Schema.optionalKey(PardotSourceProperties),
    ServiceNow: Schema.optionalKey(ServiceNowSourceProperties),
    Singular: Schema.optionalKey(SingularSourceProperties),
    Slack: Schema.optionalKey(SlackSourceProperties),
    Trendmicro: Schema.optionalKey(TrendmicroSourceProperties),
    Veeva: Schema.optionalKey(VeevaSourceProperties),
    Zendesk: Schema.optionalKey(ZendeskSourceProperties),
    CustomConnector: Schema.optionalKey(CustomConnectorSourceProperties),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Union([ResourceInputJsonSchema, S3SourceProperties]),
    ),
  ],
).annotate({
  description: "Source connector details required to query a connector",
  identifier: "SourceConnectorProperties",
});

const DatetimeTypeFieldName = Schema.String.annotate({
  description:
    "Name of the datetime/timestamp data type field to be used for importing incremental records from the source",
}).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "DatetimeTypeFieldName",
  }),
);

const IncrementalPullConfig = Schema.StructWithRest(
  Schema.Struct({
    DatetimeTypeFieldName: Schema.optionalKey(DatetimeTypeFieldName),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Configuration for scheduled incremental data pull",
  identifier: "IncrementalPullConfig",
});

const SourceFlowConfig = Schema.Struct({
  ConnectorType: ConnectorType,
  ApiVersion: Schema.optionalKey(ApiVersion),
  ConnectorProfileName: Schema.optionalKey(ConnectorProfileName),
  SourceConnectorProperties: SourceConnectorProperties,
  IncrementalPullConfig: Schema.optionalKey(IncrementalPullConfig),
}).annotate({
  description: "Configurations of Source connector of the flow.",
  identifier: "SourceFlowConfig",
});

const ErrorHandlingConfig = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig" });

const RedshiftDestinationProperties = Schema.Struct({
  Object: Object,
  IntermediateBucketName: Schema.Union([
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
    BucketName,
  ]),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig),
}).annotate({ identifier: "RedshiftDestinationProperties" });

const FileType = Schema.Literals(["CSV", "JSON", "PARQUET"]).annotate({
  identifier: "FileType",
});

const PrefixType = Schema.Literals([
  "FILENAME",
  "PATH",
  "PATH_AND_FILENAME",
]).annotate({ identifier: "PrefixType" });

const PrefixFormat = Schema.Literals([
  "YEAR",
  "MONTH",
  "DAY",
  "HOUR",
  "MINUTE",
]).annotate({ identifier: "PrefixFormat" });

const PathPrefix = Schema.Literals(["EXECUTION_ID", "SCHEMA_VERSION"]).annotate(
  { identifier: "PathPrefix" },
);

const PathPrefixHierarchy = Schema.Array(PathPrefix).annotate({
  identifier: "PathPrefixHierarchy",
});

const PrefixConfig = Schema.Struct({
  PrefixType: Schema.optionalKey(PrefixType),
  PrefixFormat: Schema.optionalKey(PrefixFormat),
  PathPrefixHierarchy: Schema.optionalKey(PathPrefixHierarchy),
}).annotate({ identifier: "PrefixConfig" });

const AggregationType = Schema.Literals(["None", "SingleFile"]).annotate({
  identifier: "AggregationType",
});

const TargetFileSize = Schema.Number.check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "TargetFileSize",
  }),
);

const AggregationConfig = Schema.StructWithRest(
  Schema.Struct({
    AggregationType: Schema.optionalKey(AggregationType),
    TargetFileSize: Schema.optionalKey(TargetFileSize),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "AggregationConfig" });

const PreserveSourceDataTyping = Schema.Boolean.annotate({
  identifier: "PreserveSourceDataTyping",
});

const S3OutputFormatConfig = Schema.Struct({
  FileType: Schema.optionalKey(FileType),
  PrefixConfig: Schema.optionalKey(PrefixConfig),
  AggregationConfig: Schema.optionalKey(AggregationConfig),
  PreserveSourceDataTyping: Schema.optionalKey(PreserveSourceDataTyping),
}).annotate({ identifier: "S3OutputFormatConfig" });

const S3DestinationProperties = Schema.Struct({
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
    BucketName,
  ]),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  S3OutputFormatConfig: Schema.optionalKey(S3OutputFormatConfig),
}).annotate({ identifier: "S3DestinationProperties" });

const ErrorHandlingConfig_1 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig_1" });

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "List of fields used as ID when performing a write operation.",
});

const WriteOperationType = Schema.Literals([
  "INSERT",
  "UPSERT",
  "UPDATE",
  "DELETE",
]).annotate({ identifier: "WriteOperationType" });

const SalesforceDestinationProperties = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_1),
  IdFieldNames: Schema.optionalKey(ResourceInputItems),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
  DataTransferApi: Schema.optionalKey(DataTransferApi),
}).annotate({ identifier: "SalesforceDestinationProperties" });

const ErrorHandlingConfig_2 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig_2" });

const SnowflakeDestinationProperties = Schema.Struct({
  Object: Object,
  IntermediateBucketName: Schema.Union([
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
    BucketName,
  ]),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_2),
}).annotate({ identifier: "SnowflakeDestinationProperties" });

const ErrorHandlingConfig_3 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig_3" });

const EventBridgeDestinationProperties = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_3),
}).annotate({ identifier: "EventBridgeDestinationProperties" });

const UpsolverBucketName = Schema.String.check(
  Schema.isMinCodePoints(16),
  Schema.isMaxCodePoints(63),
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^(upsolver-appflow)\\S*",
    identifier: "UpsolverBucketName",
  }),
);

const UpsolverS3OutputFormatConfig = Schema.Struct({
  FileType: Schema.optionalKey(FileType),
  PrefixConfig: PrefixConfig,
  AggregationConfig: Schema.optionalKey(AggregationConfig),
}).annotate({ identifier: "UpsolverS3OutputFormatConfig" });

const UpsolverDestinationProperties = Schema.Struct({
  BucketName: UpsolverBucketName,
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  S3OutputFormatConfig: UpsolverS3OutputFormatConfig,
}).annotate({ identifier: "UpsolverDestinationProperties" });

const LookoutMetricsDestinationProperties = Schema.Struct({
  Object: Schema.optionalKey(Object),
}).annotate({ identifier: "LookoutMetricsDestinationProperties" });

const ErrorHandlingConfig_4 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig_4" });

const MarketoDestinationProperties = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_4),
}).annotate({ identifier: "MarketoDestinationProperties" });

const ErrorHandlingConfig_5 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig_5" });

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description: "List of fields used as ID when performing a write operation.",
});

const ZendeskDestinationProperties = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_5),
  IdFieldNames: Schema.optionalKey(ResourceInputItems_1),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
}).annotate({ identifier: "ZendeskDestinationProperties" });

const ErrorHandlingConfig_6 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig_6" });

const ResourceInputItems_2 = Schema.Array(Schema.String).annotate({
  description: "List of fields used as ID when performing a write operation.",
});

const CustomConnectorDestinationProperties = Schema.Struct({
  EntityName: EntityName,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_6),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
  IdFieldNames: Schema.optionalKey(ResourceInputItems_2),
  CustomProperties: Schema.optionalKey(CustomProperties),
}).annotate({ identifier: "CustomConnectorDestinationProperties" });

const ErrorHandlingConfig_7 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "ErrorHandlingConfig_7" });

const SuccessResponseHandlingConfig = Schema.Struct({
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketName,
    ]),
  ),
}).annotate({ identifier: "SuccessResponseHandlingConfig" });

const ResourceInputItems_3 = Schema.Array(Schema.String).annotate({
  description: "List of fields used as ID when performing a write operation.",
});

const SAPODataDestinationProperties = Schema.Struct({
  ObjectPath: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_7),
  SuccessResponseHandlingConfig: Schema.optionalKey(
    SuccessResponseHandlingConfig,
  ),
  IdFieldNames: Schema.optionalKey(ResourceInputItems_3),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
}).annotate({ identifier: "SAPODataDestinationProperties" });

const DestinationConnectorProperties = Schema.StructWithRest(
  Schema.Struct({
    Redshift: Schema.optionalKey(RedshiftDestinationProperties),
    S3: Schema.optionalKey(S3DestinationProperties),
    Salesforce: Schema.optionalKey(SalesforceDestinationProperties),
    Snowflake: Schema.optionalKey(SnowflakeDestinationProperties),
    EventBridge: Schema.optionalKey(EventBridgeDestinationProperties),
    Upsolver: Schema.optionalKey(UpsolverDestinationProperties),
    LookoutMetrics: Schema.optionalKey(LookoutMetricsDestinationProperties),
    Marketo: Schema.optionalKey(MarketoDestinationProperties),
    Zendesk: Schema.optionalKey(ZendeskDestinationProperties),
    CustomConnector: Schema.optionalKey(CustomConnectorDestinationProperties),
    SAPOData: Schema.optionalKey(SAPODataDestinationProperties),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Union([
        ResourceInputJsonSchema,
        RedshiftDestinationProperties,
        S3DestinationProperties,
        SalesforceDestinationProperties,
        SnowflakeDestinationProperties,
        EventBridgeDestinationProperties,
        MarketoDestinationProperties,
        ZendeskDestinationProperties,
        CustomConnectorDestinationProperties,
        SAPODataDestinationProperties,
      ]),
    ),
  ],
).annotate({
  description: "Destination connector details",
  identifier: "DestinationConnectorProperties",
});

const DestinationFlowConfig = Schema.Struct({
  ConnectorType: ConnectorType,
  ApiVersion: Schema.optionalKey(ApiVersion),
  ConnectorProfileName: Schema.optionalKey(ConnectorProfileName),
  DestinationConnectorProperties: DestinationConnectorProperties,
}).annotate({
  description: "Configurations of destination connector.",
  identifier: "DestinationFlowConfig",
});

const ResourceInputItems_4 = Schema.Array(Schema.String).annotate({
  description: "Source fields on which particular task will be applied",
});

const AmplitudeConnectorOperator = Schema.Literal("BETWEEN").annotate({
  identifier: "AmplitudeConnectorOperator",
});

const DatadogConnectorOperator = Schema.Literals([
  "PROJECTION",
  "BETWEEN",
  "EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "DatadogConnectorOperator" });

const DynatraceConnectorOperator = Schema.Literals([
  "PROJECTION",
  "BETWEEN",
  "EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "DynatraceConnectorOperator" });

const GoogleAnalyticsConnectorOperator = Schema.Literals([
  "PROJECTION",
  "BETWEEN",
]).annotate({ identifier: "GoogleAnalyticsConnectorOperator" });

const InforNexusConnectorOperator = Schema.Literals([
  "PROJECTION",
  "BETWEEN",
  "EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "InforNexusConnectorOperator" });

const MarketoConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "BETWEEN",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "MarketoConnectorOperator" });

const S3ConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "S3ConnectorOperator" });

const SAPODataConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "CONTAINS",
  "GREATER_THAN",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "SAPODataConnectorOperator" });

const SalesforceConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "CONTAINS",
  "GREATER_THAN",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "SalesforceConnectorOperator" });

const PardotConnectorOperator = Schema.Literals([
  "PROJECTION",
  "EQUAL_TO",
  "NO_OP",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
]).annotate({ identifier: "PardotConnectorOperator" });

const ServiceNowConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "CONTAINS",
  "GREATER_THAN",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "ServiceNowConnectorOperator" });

const SingularConnectorOperator = Schema.Literals([
  "PROJECTION",
  "EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "SingularConnectorOperator" });

const SlackConnectorOperator = Schema.Literals([
  "PROJECTION",
  "BETWEEN",
  "EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "SlackConnectorOperator" });

const TrendmicroConnectorOperator = Schema.Literals([
  "PROJECTION",
  "EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "TrendmicroConnectorOperator" });

const VeevaConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "VeevaConnectorOperator" });

const ZendeskConnectorOperator = Schema.Literals([
  "PROJECTION",
  "GREATER_THAN",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "ZendeskConnectorOperator" });

const Operator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "CONTAINS",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "Operator" });

const ConnectorOperator = Schema.StructWithRest(
  Schema.Struct({
    Amplitude: Schema.optionalKey(AmplitudeConnectorOperator),
    Datadog: Schema.optionalKey(DatadogConnectorOperator),
    Dynatrace: Schema.optionalKey(DynatraceConnectorOperator),
    GoogleAnalytics: Schema.optionalKey(GoogleAnalyticsConnectorOperator),
    InforNexus: Schema.optionalKey(InforNexusConnectorOperator),
    Marketo: Schema.optionalKey(MarketoConnectorOperator),
    S3: Schema.optionalKey(S3ConnectorOperator),
    SAPOData: Schema.optionalKey(SAPODataConnectorOperator),
    Salesforce: Schema.optionalKey(SalesforceConnectorOperator),
    Pardot: Schema.optionalKey(PardotConnectorOperator),
    ServiceNow: Schema.optionalKey(ServiceNowConnectorOperator),
    Singular: Schema.optionalKey(SingularConnectorOperator),
    Slack: Schema.optionalKey(SlackConnectorOperator),
    Trendmicro: Schema.optionalKey(TrendmicroConnectorOperator),
    Veeva: Schema.optionalKey(VeevaConnectorOperator),
    Zendesk: Schema.optionalKey(ZendeskConnectorOperator),
    CustomConnector: Schema.optionalKey(Operator),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Operation to be performed on provided source fields",
  identifier: "ConnectorOperator",
});

const TaskType = Schema.Literals([
  "Arithmetic",
  "Filter",
  "Map",
  "Map_all",
  "Mask",
  "Merge",
  "Passthrough",
  "Truncate",
  "Validate",
  "Partition",
]).annotate({ identifier: "TaskType" });

const OperatorPropertiesKeys = Schema.Literals([
  "VALUE",
  "VALUES",
  "DATA_TYPE",
  "UPPER_BOUND",
  "LOWER_BOUND",
  "SOURCE_DATA_TYPE",
  "DESTINATION_DATA_TYPE",
  "VALIDATION_ACTION",
  "MASK_VALUE",
  "MASK_LENGTH",
  "TRUNCATE_LENGTH",
  "MATH_OPERATION_FIELDS_ORDER",
  "CONCAT_FORMAT",
  "SUBFIELD_CATEGORY_MAP",
  "EXCLUDE_SOURCE_FIELDS_LIST",
  "INCLUDE_NEW_FIELDS",
  "ORDERED_PARTITION_KEYS_LIST",
]).annotate({ identifier: "OperatorPropertiesKeys" });

const TaskPropertiesObject = Schema.Struct({
  Key: OperatorPropertiesKeys,
  Value: Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_7),
}).annotate({
  description: "An object used to store task related info",
  identifier: "TaskPropertiesObject",
});

const ResourceInputItems_5 = Schema.Array(TaskPropertiesObject).annotate({
  description: "A Map used to store task related info",
});

const Task = Schema.Struct({
  SourceFields: ResourceInputItems_4,
  ConnectorOperator: Schema.optionalKey(ConnectorOperator),
  DestinationField: Schema.optionalKey(
    Schema.String.annotate({
      description: "A field value on which source field should be validated",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  TaskType: TaskType,
  TaskProperties: Schema.optionalKey(ResourceInputItems_5),
}).annotate({ identifier: "Task" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging AppFlow resources",
  identifier: "Tag",
});

const ResourceInputItems_6 = Schema.Array(Tag).annotate({
  description: "List of Tags.",
});

const GlueDataCatalog = Schema.Struct({
  RoleArn: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_8),
  DatabaseName: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(255), resourcePattern_9),
  TablePrefix: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_9),
}).annotate({
  description: "Trigger settings of the flow.",
  identifier: "GlueDataCatalog",
});

const MetadataCatalogConfig = Schema.Struct({
  GlueDataCatalog: Schema.optionalKey(GlueDataCatalog),
}).annotate({
  description: "Configurations of metadata catalog of the flow.",
  identifier: "MetadataCatalogConfig",
});

const S3InputFormatConfig_1 = Schema.StructWithRest(
  Schema.Struct({
    S3InputFileType: Schema.optionalKey(ResourceInputAlternatives_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "S3InputFormatConfig_1" });

const S3SourceProperties_1 = Schema.Struct({
  BucketName: BucketName,
  BucketPrefix: BucketPrefix,
  S3InputFormatConfig: Schema.optionalKey(S3InputFormatConfig_1),
}).annotate({ identifier: "S3SourceProperties_1" });

const CustomProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String.annotate({
    description: "A string containing the value for the property",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
).annotate({
  description: "A map for properties for custom connector.",
  identifier: "CustomProperties_1",
});

const CustomConnectorSourceProperties_1 = Schema.Struct({
  EntityName: EntityName,
  CustomProperties: Schema.optionalKey(CustomProperties_1),
  DataTransferApi: Schema.optionalKey(ResourceInputProperties),
}).annotate({ identifier: "CustomConnectorSourceProperties_1" });

const SourceConnectorProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    Amplitude: Schema.optionalKey(AmplitudeSourceProperties),
    Datadog: Schema.optionalKey(DatadogSourceProperties),
    Dynatrace: Schema.optionalKey(DynatraceSourceProperties),
    GoogleAnalytics: Schema.optionalKey(GoogleAnalyticsSourceProperties),
    InforNexus: Schema.optionalKey(InforNexusSourceProperties),
    Marketo: Schema.optionalKey(MarketoSourceProperties),
    S3: Schema.optionalKey(S3SourceProperties_1),
    SAPOData: Schema.optionalKey(SAPODataSourceProperties),
    Salesforce: Schema.optionalKey(SalesforceSourceProperties),
    Pardot: Schema.optionalKey(PardotSourceProperties),
    ServiceNow: Schema.optionalKey(ServiceNowSourceProperties),
    Singular: Schema.optionalKey(SingularSourceProperties),
    Slack: Schema.optionalKey(SlackSourceProperties),
    Trendmicro: Schema.optionalKey(TrendmicroSourceProperties),
    Veeva: Schema.optionalKey(VeevaSourceProperties),
    Zendesk: Schema.optionalKey(ZendeskSourceProperties),
    CustomConnector: Schema.optionalKey(CustomConnectorSourceProperties_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Source connector details required to query a connector",
  identifier: "SourceConnectorProperties_1",
});

const IncrementalPullConfig_1 = Schema.StructWithRest(
  Schema.Struct({
    DatetimeTypeFieldName: Schema.optionalKey(DatetimeTypeFieldName),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Configuration for scheduled incremental data pull",
  identifier: "IncrementalPullConfig_1",
});

const SourceFlowConfig_1 = Schema.Struct({
  ConnectorType: ConnectorType,
  ApiVersion: Schema.optionalKey(ApiVersion),
  ConnectorProfileName: Schema.optionalKey(ConnectorProfileName),
  SourceConnectorProperties: SourceConnectorProperties_1,
  IncrementalPullConfig: Schema.optionalKey(IncrementalPullConfig_1),
}).annotate({
  description: "Configurations of Source connector of the flow.",
  identifier: "SourceFlowConfig_1",
});

const ErrorHandlingConfig_8 = Schema.Struct({
  FailOnFirstError: Schema.optionalKey(Schema.Boolean),
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(BucketName),
}).annotate({ identifier: "ErrorHandlingConfig_8" });

const RedshiftDestinationProperties_1 = Schema.Struct({
  Object: Object,
  IntermediateBucketName: BucketName,
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
}).annotate({ identifier: "RedshiftDestinationProperties_1" });

const AggregationConfig_1 = Schema.StructWithRest(
  Schema.Struct({
    AggregationType: Schema.optionalKey(AggregationType),
    TargetFileSize: Schema.optionalKey(TargetFileSize),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AggregationConfig_1" });

const S3OutputFormatConfig_1 = Schema.Struct({
  FileType: Schema.optionalKey(FileType),
  PrefixConfig: Schema.optionalKey(PrefixConfig),
  AggregationConfig: Schema.optionalKey(AggregationConfig_1),
  PreserveSourceDataTyping: Schema.optionalKey(PreserveSourceDataTyping),
}).annotate({ identifier: "S3OutputFormatConfig_1" });

const S3DestinationProperties_1 = Schema.Struct({
  BucketName: BucketName,
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  S3OutputFormatConfig: Schema.optionalKey(S3OutputFormatConfig_1),
}).annotate({ identifier: "S3DestinationProperties_1" });

const SalesforceDestinationProperties_1 = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
  IdFieldNames: Schema.optionalKey(ResourceInputItems),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
  DataTransferApi: Schema.optionalKey(DataTransferApi),
}).annotate({ identifier: "SalesforceDestinationProperties_1" });

const SnowflakeDestinationProperties_1 = Schema.Struct({
  Object: Object,
  IntermediateBucketName: BucketName,
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
}).annotate({ identifier: "SnowflakeDestinationProperties_1" });

const EventBridgeDestinationProperties_1 = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
}).annotate({ identifier: "EventBridgeDestinationProperties_1" });

const UpsolverS3OutputFormatConfig_1 = Schema.Struct({
  FileType: Schema.optionalKey(FileType),
  PrefixConfig: PrefixConfig,
  AggregationConfig: Schema.optionalKey(AggregationConfig_1),
}).annotate({ identifier: "UpsolverS3OutputFormatConfig_1" });

const UpsolverDestinationProperties_1 = Schema.Struct({
  BucketName: UpsolverBucketName,
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  S3OutputFormatConfig: UpsolverS3OutputFormatConfig_1,
}).annotate({ identifier: "UpsolverDestinationProperties_1" });

const MarketoDestinationProperties_1 = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
}).annotate({ identifier: "MarketoDestinationProperties_1" });

const ZendeskDestinationProperties_1 = Schema.Struct({
  Object: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
  IdFieldNames: Schema.optionalKey(ResourceInputItems_1),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
}).annotate({ identifier: "ZendeskDestinationProperties_1" });

const CustomConnectorDestinationProperties_1 = Schema.Struct({
  EntityName: EntityName,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
  IdFieldNames: Schema.optionalKey(ResourceInputItems_2),
  CustomProperties: Schema.optionalKey(CustomProperties_1),
}).annotate({ identifier: "CustomConnectorDestinationProperties_1" });

const SuccessResponseHandlingConfig_1 = Schema.Struct({
  BucketPrefix: Schema.optionalKey(BucketPrefix),
  BucketName: Schema.optionalKey(BucketName),
}).annotate({ identifier: "SuccessResponseHandlingConfig_1" });

const SAPODataDestinationProperties_1 = Schema.Struct({
  ObjectPath: Object,
  ErrorHandlingConfig: Schema.optionalKey(ErrorHandlingConfig_8),
  SuccessResponseHandlingConfig: Schema.optionalKey(
    SuccessResponseHandlingConfig_1,
  ),
  IdFieldNames: Schema.optionalKey(ResourceInputItems_3),
  WriteOperationType: Schema.optionalKey(WriteOperationType),
}).annotate({ identifier: "SAPODataDestinationProperties_1" });

const DestinationConnectorProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    Redshift: Schema.optionalKey(RedshiftDestinationProperties_1),
    S3: Schema.optionalKey(S3DestinationProperties_1),
    Salesforce: Schema.optionalKey(SalesforceDestinationProperties_1),
    Snowflake: Schema.optionalKey(SnowflakeDestinationProperties_1),
    EventBridge: Schema.optionalKey(EventBridgeDestinationProperties_1),
    Upsolver: Schema.optionalKey(UpsolverDestinationProperties_1),
    LookoutMetrics: Schema.optionalKey(LookoutMetricsDestinationProperties),
    Marketo: Schema.optionalKey(MarketoDestinationProperties_1),
    Zendesk: Schema.optionalKey(ZendeskDestinationProperties_1),
    CustomConnector: Schema.optionalKey(CustomConnectorDestinationProperties_1),
    SAPOData: Schema.optionalKey(SAPODataDestinationProperties_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Destination connector details",
  identifier: "DestinationConnectorProperties_1",
});

const DestinationFlowConfig_1 = Schema.Struct({
  ConnectorType: ConnectorType,
  ApiVersion: Schema.optionalKey(ApiVersion),
  ConnectorProfileName: Schema.optionalKey(ConnectorProfileName),
  DestinationConnectorProperties: DestinationConnectorProperties_1,
}).annotate({
  description: "Configurations of destination connector.",
  identifier: "DestinationFlowConfig_1",
});

const ConnectorOperator_1 = Schema.StructWithRest(
  Schema.Struct({
    Amplitude: Schema.optionalKey(AmplitudeConnectorOperator),
    Datadog: Schema.optionalKey(DatadogConnectorOperator),
    Dynatrace: Schema.optionalKey(DynatraceConnectorOperator),
    GoogleAnalytics: Schema.optionalKey(GoogleAnalyticsConnectorOperator),
    InforNexus: Schema.optionalKey(InforNexusConnectorOperator),
    Marketo: Schema.optionalKey(MarketoConnectorOperator),
    S3: Schema.optionalKey(S3ConnectorOperator),
    SAPOData: Schema.optionalKey(SAPODataConnectorOperator),
    Salesforce: Schema.optionalKey(SalesforceConnectorOperator),
    Pardot: Schema.optionalKey(PardotConnectorOperator),
    ServiceNow: Schema.optionalKey(ServiceNowConnectorOperator),
    Singular: Schema.optionalKey(SingularConnectorOperator),
    Slack: Schema.optionalKey(SlackConnectorOperator),
    Trendmicro: Schema.optionalKey(TrendmicroConnectorOperator),
    Veeva: Schema.optionalKey(VeevaConnectorOperator),
    Zendesk: Schema.optionalKey(ZendeskConnectorOperator),
    CustomConnector: Schema.optionalKey(Operator),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Operation to be performed on provided source fields",
  identifier: "ConnectorOperator_1",
});

const Task_1 = Schema.Struct({
  SourceFields: ResourceInputItems_4,
  ConnectorOperator: Schema.optionalKey(ConnectorOperator_1),
  DestinationField: Schema.optionalKey(
    Schema.String.annotate({
      description: "A field value on which source field should be validated",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  TaskType: TaskType,
  TaskProperties: Schema.optionalKey(ResourceInputItems_5),
}).annotate({ identifier: "Task_1" });

export type AWSFlowProps = typeof AWSFlowPropsSchema.Type;

export const AWSFlowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appflow",
  resource: "flow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["FlowName"], ["KMSArn"]],
  },
  primaryIdentifier: ["/properties/FlowName"],
});

export const AWSFlowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FlowName: Schema.String.annotate({
      description: "Name of the flow.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_10,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "Description of the flow." }).check(
        Schema.isMaxCodePoints(2048),
        resourcePattern_11,
      ),
    ),
    KMSArn: Schema.optionalKey(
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
            "The ARN of the AWS Key Management Service (AWS KMS) key that's used to encrypt your function's environment variables. If it's not provided, AWS Lambda uses a default service key.",
        }).check(
          Schema.isMinCodePoints(20),
          Schema.isMaxCodePoints(2048),
          resourcePattern_12,
        ),
      ]),
    ),
    TriggerConfig: TriggerConfig,
    FlowStatus: Schema.optionalKey(ResourceInputAlternatives),
    SourceFlowConfig: SourceFlowConfig,
    DestinationFlowConfigList: Schema.Array(DestinationFlowConfig).annotate({
      description: "List of Destination connectors of the flow.",
    }),
    Tasks: Schema.Array(Task).annotate({
      description: "List of tasks for the flow.",
    }),
    Tags: Schema.optionalKey(ResourceInputItems_6),
    MetadataCatalogConfig: Schema.optionalKey(MetadataCatalogConfig),
  }),
  AWSFlowResourceSchema,
);

export type AWSFlowOutputs = typeof AWSFlowOutputsSchema.Type;

export const AWSFlowOutputsSchema = Schema.Struct({
  FlowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN identifier of the flow.",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_13),
  ),
  FlowName: Schema.String.annotate({ description: "Name of the flow." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_10,
  ),
});

export type AWSFlowRequest = typeof AWSFlowRequestSchema.Type;

export const AWSFlowRequestSchema = Schema.Struct({
  FlowName: Schema.String.annotate({ description: "Name of the flow." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_10,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the flow." }).check(
      Schema.isMaxCodePoints(2048),
      resourcePattern_11,
    ),
  ),
  KMSArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the AWS Key Management Service (AWS KMS) key that's used to encrypt your function's environment variables. If it's not provided, AWS Lambda uses a default service key.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_12,
    ),
  ),
  TriggerConfig: TriggerConfig,
  FlowStatus: Schema.optionalKey(ResourceInputAlternatives),
  SourceFlowConfig: SourceFlowConfig_1,
  DestinationFlowConfigList: Schema.Array(DestinationFlowConfig_1).annotate({
    description: "List of Destination connectors of the flow.",
  }),
  Tasks: Schema.Array(Task_1).annotate({
    description: "List of tasks for the flow.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems_6),
  MetadataCatalogConfig: Schema.optionalKey(MetadataCatalogConfig),
});

/**
 * The AWSFlowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appflow"),
  resource: Schema.tag("flow"),
});

/**
 * The AWSFlowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowResource<Props = AWSFlowProps> extends ResourceDeclaration<
  typeof AWSFlowResourceTypeSchema.Type,
  Props
> {
  /**
   * The FlowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowArn() {
    return this.readOutput(
      "FlowArn",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.FlowArn),
    );
  }
  /**
   * The FlowName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowName() {
    return this.readOutput("FlowName", AWSFlowOutputsSchema.fields.FlowName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFlowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFlowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowResource(fields);
}

/**
 * The AWSFlow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlow = Effect.fn("AWSFlow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFlowResourceTypeSchema, {
    propsSchema: AWSFlowPropsSchema,
    requestSchema: AWSFlowRequestSchema,
    outputsSchema: AWSFlowOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFlowResource = createAWSFlowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
