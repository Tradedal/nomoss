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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z][-._0-9A-Za-z ]{0,126}[0-9A-Za-z]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]*:application-signals:[^:]*:[^:]*:slo\\/[0-9A-Za-z][-._0-9A-Za-z ]{0,126}[0-9A-Za-z]$",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const KeyAttributes = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.Union([
      Schema.String,
      ResourceOutputSchema(Schema.String).annotate({
        expected: "ResourceOutput",
      }),
    ]),
  ),
  ResourceInputItems,
]).annotate({
  description:
    "This is a string-to-string map that contains information about the type of object that this SLO is related to.",
  identifier: "KeyAttributes",
});

const ResourceInputAlternatives = Schema.Literals([
  "LATENCY",
  "AVAILABILITY",
]).annotate({
  description:
    "If the SLO monitors either the LATENCY or AVAILABILITY metric that Application Signals collects, this field displays which of those metrics is used.",
});

const Dimension = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value of the dimension. Dimension values must contain only ASCII characters and must include at least one non-whitespace character. ASCII control characters are not supported as part of dimension values",
  }),
  Name: Schema.String.annotate({
    description:
      "The name of the dimension. Dimension names must contain only ASCII characters, must include at least one non-whitespace character, and cannot start with a colon (:). ASCII control characters are not supported as part of dimension names.",
  }),
}).annotate({
  description:
    "A dimension is a name/value pair that is part of the identity of a metric. Because dimensions are part of the unique identifier for a metric, whenever you add a unique name/value pair to one of your metrics, you are creating a new variation of that metric. For example, many Amazon EC2 metrics publish `InstanceId` as a dimension name, and the actual instance ID as the value for that dimension. You can assign up to 30 dimensions to a metric.",
  identifier: "Dimension",
});

const Metric = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the metric to use." }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension).annotate({
      description:
        "An array of one or more dimensions to use to define the metric that you want to use.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({ description: "The namespace of the metric." }),
  ),
}).annotate({
  description:
    "This structure defines the metric used for a service level indicator, including the metric name, namespace, and dimensions.",
  identifier: "Metric",
});

const MetricStat = Schema.Struct({
  Period: Schema.Number.annotate({
    description: "The granularity, in seconds, to be used for the metric.",
  }).check(Schema.isInt()),
  Metric: Metric,
  Stat: Schema.String.annotate({
    description:
      "The statistic to use for comparison to the threshold. It can be any CloudWatch statistic or extended statistic.",
  }),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you omit Unit then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.",
    }),
  ),
}).annotate({
  description:
    "A metric to be used directly for the SLO, or to be used in the math expression that will be used for the SLO. Within one MetricDataQuery object, you must specify either Expression or MetricStat but not both.",
  identifier: "MetricStat",
});

const MetricDataQuery = Schema.Struct({
  MetricStat: Schema.optionalKey(MetricStat),
  Id: Schema.String.annotate({
    description:
      "A short name used to tie this object to the results in the response.",
  }),
  ReturnData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This option indicates whether to return the timestamps and raw data values of this metric.",
    }),
  ),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description: "The math expression to be performed on the returned data.",
    }),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the account where the metrics are located, if this is a cross-account alarm.",
    }),
  ),
}).annotate({
  description:
    "Use this structure to define a metric or metric math expression that you want to use as for a service level objective.\nEach `MetricDataQuery` in the `MetricDataQueries` array specifies either a metric to retrieve, or a metric math expression to be performed on retrieved metrics. A single `MetricDataQueries` array can include as many as 20 `MetricDataQuery` structures in the array. The 20 structures can include as many as 10 structures that contain a `MetricStat` parameter to retrieve a metric, and as many as 10 structures that contain the `Expression` parameter to perform a math expression. Of those Expression structures, exactly one must have true as the value for `ReturnData`. The result of this expression used for the SLO.",
  identifier: "MetricDataQuery",
});

const MetricDataQueries = Schema.Array(MetricDataQuery).annotate({
  description:
    "If this SLO monitors a CloudWatch metric or the result of a CloudWatch metric math expression, this structure includes the information about that metric or expression.",
  identifier: "MetricDataQueries",
});

const ResourceInputItems_1 = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const DependencyKeyAttributes = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.Union([
      Schema.String,
      ResourceOutputSchema(Schema.String).annotate({
        expected: "ResourceOutput",
      }),
    ]),
  ),
  ResourceInputItems_1,
]).annotate({
  description:
    "If this SLO is related to a metric collected by Application Signals, you must use this field to specify which dependency the SLO metric is related to.",
  identifier: "DependencyKeyAttributes",
});

const DependencyConfig = Schema.Struct({
  DependencyKeyAttributes: DependencyKeyAttributes,
  DependencyOperationName: Schema.String.annotate({
    description:
      "When the SLO monitors a specific operation of the dependency, this field specifies the name of that operation in the dependency.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "Configuration for identifying a dependency and its operation",
  identifier: "DependencyConfig",
});

const ResourceInputItems_2 = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const MetricSourceKeyAttributes = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.Union([
      Schema.String,
      ResourceOutputSchema(Schema.String).annotate({
        expected: "ResourceOutput",
      }),
    ]),
  ),
  ResourceInputItems_2,
]).annotate({
  description: "Required attributes that identify the metric source",
  identifier: "MetricSourceKeyAttributes",
});

const ResourceInputItems_3 = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const MetricSourceAttributes = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.Union([
      Schema.String,
      ResourceOutputSchema(Schema.String).annotate({
        expected: "ResourceOutput",
      }),
    ]),
  ),
  ResourceInputItems_3,
]).annotate({
  description: "Optional additional attributes for the metric source",
  identifier: "MetricSourceAttributes",
});

const MetricSource = Schema.Struct({
  MetricSourceKeyAttributes: MetricSourceKeyAttributes,
  MetricSourceAttributes: Schema.optionalKey(MetricSourceAttributes),
}).annotate({
  description:
    "Configuration for identifying the source of metrics for non-Application Signals services",
  identifier: "MetricSource",
});

const MetricName = Schema.String.annotate({
  description: "The name of the metric for non-Application Signals services",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "MetricName",
  }),
);

const SelectionType = Schema.Literals(["EXPLICIT", "PREFIX", "REGEX"]).annotate(
  { identifier: "SelectionType" },
);

const SelectionConfig = Schema.Struct({
  Type: SelectionType,
  Pattern: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "SelectionConfig" });

const CompositeSliComponent = Schema.Struct({
  OperationName: Schema.String,
}).annotate({ identifier: "CompositeSliComponent" });

const CompositeSliComponents = Schema.Array(CompositeSliComponent).check(
  Schema.isMinLength(2),
  Schema.isMaxLength(20).annotate({
    expected: "a value with a length of at most 20",
    identifier: "CompositeSliComponents",
  }),
);

const CompositeSliConfig = Schema.Struct({
  SelectionConfig: SelectionConfig,
  CompositeSliComponents: Schema.optionalKey(CompositeSliComponents),
}).annotate({ identifier: "CompositeSliConfig" });

const SliMetric = Schema.Struct({
  KeyAttributes: Schema.optionalKey(KeyAttributes),
  OperationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the SLO monitors a specific operation of the service, this field displays that operation name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MetricType: Schema.optionalKey(ResourceInputAlternatives),
  Statistic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The statistic to use for comparison to the threshold. It can be any CloudWatch statistic or extended statistic",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(20)),
  ),
  PeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds to use as the period for SLO evaluation. Your application's performance is compared to the SLI during each period. For each period, the application is determined to have either achieved or not achieved the necessary performance.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(900),
    ),
  ),
  MetricDataQueries: Schema.optionalKey(MetricDataQueries),
  DependencyConfig: Schema.optionalKey(DependencyConfig),
  MetricSource: Schema.optionalKey(MetricSource),
  MetricName: Schema.optionalKey(MetricName),
  CompositeSliConfig: Schema.optionalKey(CompositeSliConfig),
}).annotate({
  description:
    "A structure that contains information about the metric that the SLO monitors.",
  identifier: "SliMetric",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "GreaterThanOrEqualTo",
  "LessThanOrEqualTo",
  "LessThan",
  "GreaterThan",
]).annotate({
  description:
    "The arithmetic operation used when comparing the specified metric to the threshold.",
});

const Sli = Schema.Struct({
  SliMetric: SliMetric,
  MetricThreshold: Schema.Number.annotate({
    description: "The value that the SLI metric is compared to.",
  }).check(Schema.isFinite()),
  ComparisonOperator: ResourceInputAlternatives_1,
}).annotate({
  description:
    "This structure contains information about the performance metric that an SLO monitors.",
  identifier: "Sli",
});

const ResourceInputAlternatives_2 = Schema.Literals([
  "LATENCY",
  "AVAILABILITY",
]).annotate({
  description:
    "If the SLO monitors either the LATENCY or AVAILABILITY metric that Application Signals collects, this field displays which of those metrics is used.",
});

const MonitoredRequestCountMetric = Schema.Struct({
  GoodCountMetric: Schema.optionalKey(MetricDataQueries),
  BadCountMetric: Schema.optionalKey(MetricDataQueries),
}).annotate({
  description:
    'This structure defines the metric that is used as the "good request" or "bad request" value for a request-based SLO. This value observed for the metric defined in `TotalRequestCountMetric` is divided by the number found for `MonitoredRequestCountMetric` to determine the percentage of successful requests that this SLO tracks.',
  identifier: "MonitoredRequestCountMetric",
});

const RequestBasedSliMetric = Schema.Struct({
  KeyAttributes: Schema.optionalKey(KeyAttributes),
  OperationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the SLO monitors a specific operation of the service, this field displays that operation name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MetricType: Schema.optionalKey(ResourceInputAlternatives_2),
  TotalRequestCountMetric: Schema.optionalKey(MetricDataQueries),
  MonitoredRequestCountMetric: Schema.optionalKey(MonitoredRequestCountMetric),
  DependencyConfig: Schema.optionalKey(DependencyConfig),
  MetricSource: Schema.optionalKey(MetricSource),
  MetricName: Schema.optionalKey(MetricName),
  CompositeSliConfig: Schema.optionalKey(CompositeSliConfig),
}).annotate({
  description:
    "This structure contains the information about the metric that is used for a request-based SLO.",
  identifier: "RequestBasedSliMetric",
});

const ResourceInputAlternatives_3 = Schema.Literals([
  "GreaterThanOrEqualTo",
  "LessThanOrEqualTo",
  "LessThan",
  "GreaterThan",
]).annotate({
  description:
    "The arithmetic operation used when comparing the specified metric to the threshold.",
});

const RequestBasedSli = Schema.Struct({
  RequestBasedSliMetric: RequestBasedSliMetric,
  MetricThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The value that the SLI metric is compared to.",
    }).check(Schema.isFinite()),
  ),
  ComparisonOperator: Schema.optionalKey(ResourceInputAlternatives_3),
}).annotate({
  description:
    "This structure contains information about the performance metric that a request-based SLO monitors.",
  identifier: "RequestBasedSli",
});

const DurationUnit = Schema.Literals([
  "MINUTE",
  "HOUR",
  "DAY",
  "MONTH",
]).annotate({
  description: "Specifies the interval unit.",
  identifier: "DurationUnit",
});

const Duration = Schema.Number.annotate({
  description:
    "Specifies the duration of each interval. For example, if `Duration` is 1 and `DurationUnit` is `MONTH`, each interval is one month, aligned with the calendar.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "Duration",
  }),
);

const RollingInterval = Schema.Struct({
  DurationUnit: DurationUnit,
  Duration: Duration,
}).annotate({
  description:
    "If the interval is a calendar interval, this structure contains the interval specifications.",
  identifier: "RollingInterval",
});

const CalendarInterval = Schema.Struct({
  StartTime: Schema.Number.annotate({
    description:
      "Epoch time in seconds you want the first interval to start. Be sure to choose a time that configures the intervals the way that you want. For example, if you want weekly intervals starting on Mondays at 6 a.m., be sure to specify a start time that is a Monday at 6 a.m.\nAs soon as one calendar interval ends, another automatically begins.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(946684800)),
  DurationUnit: DurationUnit,
  Duration: Duration,
}).annotate({
  description:
    "If the interval for this service level objective is a calendar interval, this structure contains the interval specifications.",
  identifier: "CalendarInterval",
});

const Interval = Schema.Struct({
  RollingInterval: Schema.optionalKey(RollingInterval),
  CalendarInterval: Schema.optionalKey(CalendarInterval),
}).annotate({
  description:
    "The time period used to evaluate the SLO. It can be either a calendar interval or rolling interval.\nIf you omit this parameter, a rolling interval of 7 days is used.",
  identifier: "Interval",
});

const Goal = Schema.Struct({
  Interval: Schema.optionalKey(Interval),
  AttainmentGoal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The threshold that determines if the goal is being met. An attainment goal is the ratio of good periods that meet the threshold requirements to the total periods within the interval. For example, an attainment goal of 99.9% means that within your interval, you are targeting 99.9% of the periods to be in healthy state.\nIf you omit this parameter, 99 is used to represent 99% as the attainment goal.",
    }).check(Schema.isFinite()),
  ),
  WarningThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of remaining budget over total budget that you want to get warnings for. If you omit this parameter, the default of 50.0 is used.",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description:
    "A structure that contains the attributes that determine the goal of the SLO. This includes the time period for evaluation and the attainment threshold.",
  identifier: "Goal",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag)
  .annotate({
    description:
      "The list of tag keys and values associated with the resource you specified",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(200),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const BurnRateConfiguration = Schema.Struct({
  LookBackWindowMinutes: Schema.Number.annotate({
    description: "The number of minutes to use as the look-back window.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10080),
  ),
}).annotate({
  description:
    "This object defines the length of the look-back window used to calculate one burn rate metric for this SLO. The burn rate measures how fast the service is consuming the error budget, relative to the attainment goal of the SLO. A burn rate of exactly 1 indicates that the SLO goal will be met exactly.\nFor example, if you specify 60 as the number of minutes in the look-back window, the burn rate is calculated as the following:\nburn rate = error rate over the look-back window / (1 - attainment goal percentage)",
  identifier: "BurnRateConfiguration",
});

const BurnRateConfigurations = Schema.Array(BurnRateConfiguration)
  .annotate({
    description:
      "Each object in this array defines the length of the look-back window used to calculate one burn rate metric for this SLO. The burn rate measures how fast the service is consuming the error budget, relative to the attainment goal of the SLO.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(10),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "BurnRateConfigurations",
    }),
  );

const Window = Schema.Struct({
  DurationUnit: DurationUnit,
  Duration: Duration,
}).annotate({
  description:
    "This object defines the length of time an exclusion window should span.",
  identifier: "Window",
});

const RecurrenceRule = Schema.Struct({
  Expression: Schema.String.annotate({
    description:
      "A cron or rate expression denoting how often to repeat this exclusion window.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
}).annotate({
  description:
    "This object defines how often to repeat a time exclusion window.",
  identifier: "RecurrenceRule",
});

const ExclusionWindow = Schema.Struct({
  Window: Window,
  StartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time you want the exclusion window to start at. Note that time exclusion windows can only be scheduled in the future, not the past.",
    }),
  ),
  RecurrenceRule: Schema.optionalKey(RecurrenceRule),
  Reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional reason for scheduling this time exclusion window. Default is 'No reason'.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({
  description:
    "This object defines a time exclusion window for this SLO. The time exclusion window is used to exclude breaching data points from affecting attainment rate, error budget, and burn rate metrics.",
  identifier: "ExclusionWindow",
});

const ExclusionWindows = Schema.Array(ExclusionWindow)
  .annotate({
    description:
      "Each object in this array defines a time exclusion window for this SLO. The time exclusion window is used to exclude breaching data points from affecting attainment rate, error budget, and burn rate metrics.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(10),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "ExclusionWindows",
    }),
  );

const KeyAttributes_1 = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ResourceInputItems,
]).annotate({
  description:
    "This is a string-to-string map that contains information about the type of object that this SLO is related to.",
  identifier: "KeyAttributes_1",
});

const DependencyKeyAttributes_1 = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ResourceInputItems_1,
]).annotate({
  description:
    "If this SLO is related to a metric collected by Application Signals, you must use this field to specify which dependency the SLO metric is related to.",
  identifier: "DependencyKeyAttributes_1",
});

const DependencyConfig_1 = Schema.Struct({
  DependencyKeyAttributes: DependencyKeyAttributes_1,
  DependencyOperationName: Schema.String.annotate({
    description:
      "When the SLO monitors a specific operation of the dependency, this field specifies the name of that operation in the dependency.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "Configuration for identifying a dependency and its operation",
  identifier: "DependencyConfig_1",
});

const MetricSourceKeyAttributes_1 = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ResourceInputItems_2,
]).annotate({
  description: "Required attributes that identify the metric source",
  identifier: "MetricSourceKeyAttributes_1",
});

const MetricSourceAttributes_1 = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ResourceInputItems_3,
]).annotate({
  description: "Optional additional attributes for the metric source",
  identifier: "MetricSourceAttributes_1",
});

const MetricSource_1 = Schema.Struct({
  MetricSourceKeyAttributes: MetricSourceKeyAttributes_1,
  MetricSourceAttributes: Schema.optionalKey(MetricSourceAttributes_1),
}).annotate({
  description:
    "Configuration for identifying the source of metrics for non-Application Signals services",
  identifier: "MetricSource_1",
});

const SliMetric_1 = Schema.Struct({
  KeyAttributes: Schema.optionalKey(KeyAttributes_1),
  OperationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the SLO monitors a specific operation of the service, this field displays that operation name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MetricType: Schema.optionalKey(ResourceInputAlternatives),
  Statistic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The statistic to use for comparison to the threshold. It can be any CloudWatch statistic or extended statistic",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(20)),
  ),
  PeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds to use as the period for SLO evaluation. Your application's performance is compared to the SLI during each period. For each period, the application is determined to have either achieved or not achieved the necessary performance.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(900),
    ),
  ),
  MetricDataQueries: Schema.optionalKey(MetricDataQueries),
  DependencyConfig: Schema.optionalKey(DependencyConfig_1),
  MetricSource: Schema.optionalKey(MetricSource_1),
  MetricName: Schema.optionalKey(MetricName),
  CompositeSliConfig: Schema.optionalKey(CompositeSliConfig),
}).annotate({
  description:
    "A structure that contains information about the metric that the SLO monitors.",
  identifier: "SliMetric_1",
});

const Sli_1 = Schema.Struct({
  SliMetric: SliMetric_1,
  MetricThreshold: Schema.Number.annotate({
    description: "The value that the SLI metric is compared to.",
  }).check(Schema.isFinite()),
  ComparisonOperator: ResourceInputAlternatives_1,
}).annotate({
  description:
    "This structure contains information about the performance metric that an SLO monitors.",
  identifier: "Sli_1",
});

const RequestBasedSliMetric_1 = Schema.Struct({
  KeyAttributes: Schema.optionalKey(KeyAttributes_1),
  OperationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the SLO monitors a specific operation of the service, this field displays that operation name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MetricType: Schema.optionalKey(ResourceInputAlternatives_2),
  TotalRequestCountMetric: Schema.optionalKey(MetricDataQueries),
  MonitoredRequestCountMetric: Schema.optionalKey(MonitoredRequestCountMetric),
  DependencyConfig: Schema.optionalKey(DependencyConfig_1),
  MetricSource: Schema.optionalKey(MetricSource_1),
  MetricName: Schema.optionalKey(MetricName),
  CompositeSliConfig: Schema.optionalKey(CompositeSliConfig),
}).annotate({
  description:
    "This structure contains the information about the metric that is used for a request-based SLO.",
  identifier: "RequestBasedSliMetric_1",
});

const RequestBasedSli_1 = Schema.Struct({
  RequestBasedSliMetric: RequestBasedSliMetric_1,
  MetricThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The value that the SLI metric is compared to.",
    }).check(Schema.isFinite()),
  ),
  ComparisonOperator: Schema.optionalKey(ResourceInputAlternatives_3),
}).annotate({
  description:
    "This structure contains information about the performance metric that a request-based SLO monitors.",
  identifier: "RequestBasedSli_1",
});

export type AWSServiceLevelObjectiveProps =
  typeof AWSServiceLevelObjectivePropsSchema.Type;

export const AWSServiceLevelObjectiveResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "applicationsignals",
    resource: "servicelevelobjective",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSServiceLevelObjectivePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of this SLO.",
    }).check(resourcePattern_3),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An optional description for this SLO. Default is 'No description'",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
    Sli: Schema.optionalKey(Sli),
    RequestBasedSli: Schema.optionalKey(RequestBasedSli),
    Goal: Schema.optionalKey(Goal),
    Tags: Schema.optionalKey(Tags),
    BurnRateConfigurations: Schema.optionalKey(BurnRateConfigurations),
    ExclusionWindows: Schema.optionalKey(ExclusionWindows),
  }),
  AWSServiceLevelObjectiveResourceSchema,
);

export type AWSServiceLevelObjectiveOutputs =
  typeof AWSServiceLevelObjectiveOutputsSchema.Type;

export const AWSServiceLevelObjectiveOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of this SLO." }).check(
      resourcePattern_4,
    ),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Epoch time in seconds of the time that this SLO was created",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(946684800)),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Epoch time in seconds of the time that this SLO was most recently updated",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(946684800)),
  ),
  EvaluationType: Schema.optionalKey(
    Schema.Literals(["PeriodBased", "RequestBased"]).annotate({
      description:
        "Displays whether this is a period-based SLO or a request-based SLO.",
    }),
  ),
});

export type AWSServiceLevelObjectiveRequest =
  typeof AWSServiceLevelObjectiveRequestSchema.Type;

export const AWSServiceLevelObjectiveRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of this SLO." }).check(
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional description for this SLO. Default is 'No description'",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Sli: Schema.optionalKey(Sli_1),
  RequestBasedSli: Schema.optionalKey(RequestBasedSli_1),
  Goal: Schema.optionalKey(Goal),
  Tags: Schema.optionalKey(Tags),
  BurnRateConfigurations: Schema.optionalKey(BurnRateConfigurations),
  ExclusionWindows: Schema.optionalKey(ExclusionWindows),
});

/**
 * The AWSServiceLevelObjectiveResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceLevelObjectiveResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("applicationsignals"),
  resource: Schema.tag("servicelevelobjective"),
});

/**
 * The AWSServiceLevelObjectiveResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceLevelObjectiveResource<
  Props = AWSServiceLevelObjectiveProps,
> extends ResourceDeclaration<
  typeof AWSServiceLevelObjectiveResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServiceLevelObjectiveOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(
        AWSServiceLevelObjectiveOutputsSchema.fields.CreatedTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSServiceLevelObjectiveOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The EvaluationType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EvaluationType() {
    return this.readOutput(
      "EvaluationType",
      Schema.requiredKey(
        AWSServiceLevelObjectiveOutputsSchema.fields.EvaluationType,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSServiceLevelObjectiveOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSServiceLevelObjectiveOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSServiceLevelObjectiveDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceLevelObjectiveDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceLevelObjectiveResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceLevelObjectiveResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceLevelObjectiveResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceLevelObjectiveResource(fields);
}

/**
 * The AWSServiceLevelObjective function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceLevelObjective = Effect.fn("AWSServiceLevelObjective")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServiceLevelObjectiveProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSServiceLevelObjectivePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServiceLevelObjectiveResourceTypeSchema,
      {
        propsSchema: AWSServiceLevelObjectivePropsSchema,
        requestSchema: AWSServiceLevelObjectiveRequestSchema,
        outputsSchema: AWSServiceLevelObjectiveOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServiceLevelObjectiveResource =
      createAWSServiceLevelObjectiveDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
