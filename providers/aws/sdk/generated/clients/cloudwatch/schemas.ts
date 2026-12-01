// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ResourceMetricSelection = {
  readonly IncludeMetrics: globalThis.ReadonlyArray<string>;
};

export const ResourceMetricSelection = Schema.Struct({
  IncludeMetrics: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(500).annotate({
        expected: "a value with a length of at most 500",
      }),
    ),
}).annotate({ identifier: "ResourceMetricSelection" });

export type ResourceMetricsConfiguration = {
  readonly ResourceArn: string;
  readonly CreatedAt: number;
  readonly UpdatedAt: number;
  readonly MetricSelections?: globalThis.ReadonlyArray<ResourceMetricSelection>;
};

export const ResourceMetricsConfiguration = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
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
          "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
      }),
    ),
  CreatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  UpdatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  MetricSelections: Schema.optionalKey(
    Schema.Array(ResourceMetricSelection)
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
}).annotate({ identifier: "ResourceMetricsConfiguration" });

export type Dimension = { readonly Name: string; readonly Value: string };

export const Dimension = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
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
}).annotate({ identifier: "Dimension" });

export type SingleMetricAnomalyDetector = {
  readonly AccountId?: string;
  readonly Namespace?: string;
  readonly MetricName?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Stat?: string;
};

export const SingleMetricAnomalyDetector = Schema.Struct({
  AccountId: Schema.optionalKey(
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
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Stat: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
        }),
      ),
  ),
}).annotate({ identifier: "SingleMetricAnomalyDetector" });

export type Metric = {
  readonly Namespace?: string;
  readonly MetricName?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
};

export const Metric = Schema.Struct({
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
}).annotate({ identifier: "Metric" });

export type StandardUnit =
  | "Seconds"
  | "Microseconds"
  | "Milliseconds"
  | "Bytes"
  | "Kilobytes"
  | "Megabytes"
  | "Gigabytes"
  | "Terabytes"
  | "Bits"
  | "Kilobits"
  | "Megabits"
  | "Gigabits"
  | "Terabits"
  | "Percent"
  | "Count"
  | "Bytes/Second"
  | "Kilobytes/Second"
  | "Megabytes/Second"
  | "Gigabytes/Second"
  | "Terabytes/Second"
  | "Bits/Second"
  | "Kilobits/Second"
  | "Megabits/Second"
  | "Gigabits/Second"
  | "Terabits/Second"
  | "Count/Second"
  | "None";

export const StandardUnit = Schema.Literals([
  "Seconds",
  "Microseconds",
  "Milliseconds",
  "Bytes",
  "Kilobytes",
  "Megabytes",
  "Gigabytes",
  "Terabytes",
  "Bits",
  "Kilobits",
  "Megabits",
  "Gigabits",
  "Terabits",
  "Percent",
  "Count",
  "Bytes/Second",
  "Kilobytes/Second",
  "Megabytes/Second",
  "Gigabytes/Second",
  "Terabytes/Second",
  "Bits/Second",
  "Kilobits/Second",
  "Megabits/Second",
  "Gigabits/Second",
  "Terabits/Second",
  "Count/Second",
  "None",
]).annotate({ identifier: "StandardUnit" });

export type MetricStat = {
  readonly Metric: Metric;
  readonly Period: number;
  readonly Stat: string;
  readonly Unit?: StandardUnit;
};

export const MetricStat = Schema.Struct({
  Metric: Metric,
  Period: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  Stat: Schema.String,
  Unit: Schema.optionalKey(StandardUnit),
}).annotate({ identifier: "MetricStat" });

export type MetricDataQuery = {
  readonly Id: string;
  readonly MetricStat?: MetricStat;
  readonly Expression?: string;
  readonly Label?: string;
  readonly ReturnData?: boolean;
  readonly Period?: number;
  readonly AccountId?: string;
};

export const MetricDataQuery = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  MetricStat: Schema.optionalKey(MetricStat),
  Expression: Schema.optionalKey(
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
  Label: Schema.optionalKey(Schema.String),
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Period: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  AccountId: Schema.optionalKey(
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
}).annotate({ identifier: "MetricDataQuery" });

export type MetricMathAnomalyDetector = {
  readonly MetricDataQueries?: globalThis.ReadonlyArray<MetricDataQuery>;
};

export const MetricMathAnomalyDetector = Schema.Struct({
  MetricDataQueries: Schema.optionalKey(Schema.Array(MetricDataQuery)),
}).annotate({ identifier: "MetricMathAnomalyDetector" });

export type PartialFailure = {
  readonly FailureResource?: string;
  readonly ExceptionType?: string;
  readonly FailureCode?: string;
  readonly FailureDescription?: string;
};

export const PartialFailure = Schema.Struct({
  FailureResource: Schema.optionalKey(Schema.String),
  ExceptionType: Schema.optionalKey(Schema.String),
  FailureCode: Schema.optionalKey(Schema.String),
  FailureDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PartialFailure" });

export type ContributorAttributes = { readonly [x: string]: string };

export const ContributorAttributes = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(150).annotate({
      expected: "a value with at most 150 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "ContributorAttributes",
    }),
  );

export type AlarmContributor = {
  readonly ContributorId: string;
  readonly ContributorAttributes: ContributorAttributes;
  readonly StateReason: string;
  readonly StateTransitionedTimestamp?: number;
};

export const AlarmContributor = Schema.Struct({
  ContributorId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  ),
  ContributorAttributes: ContributorAttributes,
  StateReason: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1023).annotate({
      expected: "a string with at most 1023 code points",
    }),
  ),
  StateTransitionedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AlarmContributor" });

export type AlarmType = "CompositeAlarm" | "MetricAlarm" | "LogAlarm";

export const AlarmType = Schema.Literals([
  "CompositeAlarm",
  "MetricAlarm",
  "LogAlarm",
]).annotate({ identifier: "AlarmType" });

export type HistoryItemType =
  | "ConfigurationUpdate"
  | "StateUpdate"
  | "Action"
  | "AlarmContributorStateUpdate"
  | "AlarmContributorAction";

export const HistoryItemType = Schema.Literals([
  "ConfigurationUpdate",
  "StateUpdate",
  "Action",
  "AlarmContributorStateUpdate",
  "AlarmContributorAction",
]).annotate({ identifier: "HistoryItemType" });

export type ScanBy = "TimestampDescending" | "TimestampAscending";

export const ScanBy = Schema.Literals([
  "TimestampDescending",
  "TimestampAscending",
]).annotate({ identifier: "ScanBy" });

export type AlarmHistoryItem = {
  readonly AlarmName?: string;
  readonly AlarmContributorId?: string;
  readonly AlarmType?: AlarmType;
  readonly Timestamp?: number;
  readonly HistoryItemType?: HistoryItemType;
  readonly HistorySummary?: string;
  readonly HistoryData?: string;
  readonly AlarmContributorAttributes?: ContributorAttributes;
};

export const AlarmHistoryItem = Schema.Struct({
  AlarmName: Schema.optionalKey(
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
  AlarmContributorId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
  AlarmType: Schema.optionalKey(AlarmType),
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  HistoryItemType: Schema.optionalKey(HistoryItemType),
  HistorySummary: Schema.optionalKey(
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
  HistoryData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(4095).annotate({
        expected: "a string with at most 4095 code points",
      }),
    ),
  ),
  AlarmContributorAttributes: Schema.optionalKey(ContributorAttributes),
}).annotate({ identifier: "AlarmHistoryItem" });

export type StateValue = "OK" | "ALARM" | "INSUFFICIENT_DATA";

export const StateValue = Schema.Literals([
  "OK",
  "ALARM",
  "INSUFFICIENT_DATA",
]).annotate({ identifier: "StateValue" });

export type ActionsSuppressedBy = "WaitPeriod" | "ExtensionPeriod" | "Alarm";

export const ActionsSuppressedBy = Schema.Literals([
  "WaitPeriod",
  "ExtensionPeriod",
  "Alarm",
]).annotate({ identifier: "ActionsSuppressedBy" });

export type AlarmTagsPropagation = {
  readonly Enabled: boolean;
  readonly IncludedTagKeys?: globalThis.ReadonlyArray<string>;
  readonly ExcludedTagKeys?: globalThis.ReadonlyArray<string>;
};

export const AlarmTagsPropagation = Schema.Struct({
  Enabled: Schema.Boolean,
  IncludedTagKeys: Schema.optionalKey(
    Schema.Array(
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
  ),
  ExcludedTagKeys: Schema.optionalKey(
    Schema.Array(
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
  ),
}).annotate({ identifier: "AlarmTagsPropagation" });

export type ActionConfiguration = {
  readonly AlarmTagsPropagation?: AlarmTagsPropagation;
};

export const ActionConfiguration = Schema.Struct({
  AlarmTagsPropagation: Schema.optionalKey(AlarmTagsPropagation),
}).annotate({ identifier: "ActionConfiguration" });

export type CompositeAlarm = {
  readonly ActionsEnabled?: boolean;
  readonly AlarmActions?: globalThis.ReadonlyArray<string>;
  readonly AlarmArn?: string;
  readonly AlarmConfigurationUpdatedTimestamp?: number;
  readonly AlarmDescription?: string;
  readonly AlarmName?: string;
  readonly AlarmRule?: string;
  readonly InsufficientDataActions?: globalThis.ReadonlyArray<string>;
  readonly OKActions?: globalThis.ReadonlyArray<string>;
  readonly StateReason?: string;
  readonly StateReasonData?: string;
  readonly StateUpdatedTimestamp?: number;
  readonly StateValue?: StateValue;
  readonly StateTransitionedTimestamp?: number;
  readonly ActionsSuppressedBy?: ActionsSuppressedBy;
  readonly ActionsSuppressedReason?: string;
  readonly ActionsSuppressor?: string;
  readonly ActionsSuppressorWaitPeriod?: number;
  readonly ActionsSuppressorExtensionPeriod?: number;
  readonly ActionConfiguration?: ActionConfiguration;
};

export const CompositeAlarm = Schema.Struct({
  ActionsEnabled: Schema.optionalKey(Schema.Boolean),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AlarmArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  AlarmConfigurationUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  AlarmName: Schema.optionalKey(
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
  AlarmRule: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  OKActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1023).annotate({
        expected: "a string with at most 1023 code points",
      }),
    ),
  ),
  StateReasonData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4000).annotate({
        expected: "a string with at most 4000 code points",
      }),
    ),
  ),
  StateUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StateValue: Schema.optionalKey(StateValue),
  StateTransitionedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ActionsSuppressedBy: Schema.optionalKey(ActionsSuppressedBy),
  ActionsSuppressedReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ActionsSuppressor: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ActionsSuppressorWaitPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ActionsSuppressorExtensionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ActionConfiguration: Schema.optionalKey(ActionConfiguration),
}).annotate({ identifier: "CompositeAlarm" });

export type Statistic =
  | "SampleCount"
  | "Average"
  | "Sum"
  | "Minimum"
  | "Maximum";

export const Statistic = Schema.Literals([
  "SampleCount",
  "Average",
  "Sum",
  "Minimum",
  "Maximum",
]).annotate({ identifier: "Statistic" });

export type ComparisonOperator =
  | "GreaterThanOrEqualToThreshold"
  | "GreaterThanThreshold"
  | "LessThanThreshold"
  | "LessThanOrEqualToThreshold"
  | "LessThanLowerOrGreaterThanUpperThreshold"
  | "LessThanLowerThreshold"
  | "GreaterThanUpperThreshold";

export const ComparisonOperator = Schema.Literals([
  "GreaterThanOrEqualToThreshold",
  "GreaterThanThreshold",
  "LessThanThreshold",
  "LessThanOrEqualToThreshold",
  "LessThanLowerOrGreaterThanUpperThreshold",
  "LessThanLowerThreshold",
  "GreaterThanUpperThreshold",
]).annotate({ identifier: "ComparisonOperator" });

export type EvaluationState =
  | "PARTIAL_DATA"
  | "EVALUATION_FAILURE"
  | "EVALUATION_ERROR";

export const EvaluationState = Schema.Literals([
  "PARTIAL_DATA",
  "EVALUATION_FAILURE",
  "EVALUATION_ERROR",
]).annotate({ identifier: "EvaluationState" });

export type WallClockWindow = { readonly Timezone?: string };

export const WallClockWindow = Schema.Struct({
  Timezone: Schema.optionalKey(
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
}).annotate({ identifier: "WallClockWindow" });

export type SlidingWindow = { readonly [x: string]: Schema.Json };

export const SlidingWindow = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "SlidingWindow" });

export type EvaluationWindow =
  | { readonly WallClockWindow: WallClockWindow }
  | { readonly SlidingWindow: SlidingWindow };

export const EvaluationWindow = Schema.Union(
  [
    Schema.Struct({ WallClockWindow: WallClockWindow }).annotate({
      title: "WallClockWindow",
    }),
    Schema.Struct({ SlidingWindow: SlidingWindow }).annotate({
      title: "SlidingWindow",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EvaluationWindow" });

export type WarmUpConfiguration = {
  readonly WarmUpPeriodDurationInMinutes: number;
  readonly OnlyStartEvaluatingAfterWarmUpPeriodEnds?: boolean;
};

export const WarmUpConfiguration = Schema.Struct({
  WarmUpPeriodDurationInMinutes: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2880).annotate({
        expected: "a value less than or equal to 2880",
      }),
    ),
  OnlyStartEvaluatingAfterWarmUpPeriodEnds: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "WarmUpConfiguration" });

export type AlarmPromQLCriteria = {
  readonly Query: string;
  readonly PendingPeriod?: number;
  readonly RecoveryPeriod?: number;
};

export const AlarmPromQLCriteria = Schema.Struct({
  Query: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  PendingPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
  ),
  RecoveryPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
  ),
}).annotate({ identifier: "AlarmPromQLCriteria" });

export type EvaluationCriteria = {
  readonly PromQLCriteria: AlarmPromQLCriteria;
};

export const EvaluationCriteria = Schema.Union(
  [
    Schema.Struct({ PromQLCriteria: AlarmPromQLCriteria }).annotate({
      title: "PromQLCriteria",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EvaluationCriteria" });

export type MetricAlarm = {
  readonly AlarmName?: string;
  readonly AlarmArn?: string;
  readonly AlarmDescription?: string;
  readonly AlarmConfigurationUpdatedTimestamp?: number;
  readonly ActionsEnabled?: boolean;
  readonly OKActions?: globalThis.ReadonlyArray<string>;
  readonly AlarmActions?: globalThis.ReadonlyArray<string>;
  readonly InsufficientDataActions?: globalThis.ReadonlyArray<string>;
  readonly StateValue?: StateValue;
  readonly StateReason?: string;
  readonly StateReasonData?: string;
  readonly StateUpdatedTimestamp?: number;
  readonly MetricName?: string;
  readonly Namespace?: string;
  readonly Statistic?: Statistic;
  readonly ExtendedStatistic?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Period?: number;
  readonly Unit?: StandardUnit;
  readonly EvaluationPeriods?: number;
  readonly DatapointsToAlarm?: number;
  readonly Threshold?: number;
  readonly ComparisonOperator?: ComparisonOperator;
  readonly TreatMissingData?: string;
  readonly EvaluateLowSampleCountPercentile?: string;
  readonly Metrics?: globalThis.ReadonlyArray<MetricDataQuery>;
  readonly ThresholdMetricId?: string;
  readonly EvaluationState?: EvaluationState;
  readonly StateTransitionedTimestamp?: number;
  readonly EvaluationWindow?: EvaluationWindow;
  readonly WarmUpConfiguration?: WarmUpConfiguration;
  readonly EvaluationCriteria?: EvaluationCriteria;
  readonly EvaluationInterval?: number;
  readonly ActionConfiguration?: ActionConfiguration;
};

export const MetricAlarm = Schema.Struct({
  AlarmName: Schema.optionalKey(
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
  AlarmArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  AlarmConfigurationUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ActionsEnabled: Schema.optionalKey(Schema.Boolean),
  OKActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  StateValue: Schema.optionalKey(StateValue),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1023).annotate({
        expected: "a string with at most 1023 code points",
      }),
    ),
  ),
  StateReasonData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4000).annotate({
        expected: "a string with at most 4000 code points",
      }),
    ),
  ),
  StateUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  MetricName: Schema.optionalKey(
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
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  Statistic: Schema.optionalKey(Statistic),
  ExtendedStatistic: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Period: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Unit: Schema.optionalKey(StandardUnit),
  EvaluationPeriods: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  DatapointsToAlarm: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Threshold: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ComparisonOperator: Schema.optionalKey(ComparisonOperator),
  TreatMissingData: Schema.optionalKey(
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
  EvaluateLowSampleCountPercentile: Schema.optionalKey(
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
  Metrics: Schema.optionalKey(Schema.Array(MetricDataQuery)),
  ThresholdMetricId: Schema.optionalKey(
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
  EvaluationState: Schema.optionalKey(EvaluationState),
  StateTransitionedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EvaluationWindow: Schema.optionalKey(EvaluationWindow),
  WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
  EvaluationCriteria: Schema.optionalKey(EvaluationCriteria),
  EvaluationInterval: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
  ),
  ActionConfiguration: Schema.optionalKey(ActionConfiguration),
}).annotate({ identifier: "MetricAlarm" });

export type ScheduleConfiguration = {
  readonly ScheduleExpression: string;
  readonly StartTimeOffset: number;
  readonly EndTimeOffset?: number;
};

export const ScheduleConfiguration = Schema.Struct({
  ScheduleExpression: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  StartTimeOffset: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2592000).annotate({
        expected: "a value less than or equal to 2592000",
      }),
    ),
  EndTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
  ),
}).annotate({ identifier: "ScheduleConfiguration" });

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
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type ScheduledQueryConfiguration = {
  readonly QueryString: string;
  readonly LogGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly QueryARN?: string;
  readonly ScheduledQueryRoleARN: string;
  readonly ScheduleConfiguration: ScheduleConfiguration;
  readonly AggregationExpression: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ScheduledQueryConfiguration = Schema.Struct({
  QueryString: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  LogGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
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
  ),
  QueryARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ScheduledQueryRoleARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ScheduleConfiguration: ScheduleConfiguration,
  AggregationExpression: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "ScheduledQueryConfiguration" });

export type LogAlarm = {
  readonly AlarmName?: string;
  readonly AlarmArn?: string;
  readonly AlarmDescription?: string;
  readonly AlarmConfigurationUpdatedTimestamp?: number;
  readonly ActionsEnabled?: boolean;
  readonly OKActions?: globalThis.ReadonlyArray<string>;
  readonly AlarmActions?: globalThis.ReadonlyArray<string>;
  readonly InsufficientDataActions?: globalThis.ReadonlyArray<string>;
  readonly StateValue?: StateValue;
  readonly StateReason?: string;
  readonly StateReasonData?: string;
  readonly StateUpdatedTimestamp?: number;
  readonly ScheduledQueryConfiguration?: ScheduledQueryConfiguration;
  readonly QueryResultsToEvaluate?: number;
  readonly QueryResultsToAlarm?: number;
  readonly Threshold?: number;
  readonly ComparisonOperator?: ComparisonOperator;
  readonly TreatMissingData?: string;
  readonly StateTransitionedTimestamp?: number;
  readonly EvaluationState?: EvaluationState;
  readonly ActionLogLineCount?: number;
  readonly ActionLogLineRoleArn?: string;
  readonly WarmUpConfiguration?: WarmUpConfiguration;
  readonly ActionConfiguration?: ActionConfiguration;
};

export const LogAlarm = Schema.Struct({
  AlarmName: Schema.optionalKey(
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
  AlarmArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  AlarmConfigurationUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ActionsEnabled: Schema.optionalKey(Schema.Boolean),
  OKActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  StateValue: Schema.optionalKey(StateValue),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1023).annotate({
        expected: "a string with at most 1023 code points",
      }),
    ),
  ),
  StateReasonData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4000).annotate({
        expected: "a string with at most 4000 code points",
      }),
    ),
  ),
  StateUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ScheduledQueryConfiguration: Schema.optionalKey(ScheduledQueryConfiguration),
  QueryResultsToEvaluate: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  QueryResultsToAlarm: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Threshold: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ComparisonOperator: Schema.optionalKey(ComparisonOperator),
  TreatMissingData: Schema.optionalKey(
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
  StateTransitionedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EvaluationState: Schema.optionalKey(EvaluationState),
  ActionLogLineCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ActionLogLineRoleArn: Schema.optionalKey(Schema.String),
  WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
  ActionConfiguration: Schema.optionalKey(ActionConfiguration),
}).annotate({ identifier: "LogAlarm" });

export type AnomalyDetectorType = "SINGLE_METRIC" | "METRIC_MATH";

export const AnomalyDetectorType = Schema.Literals([
  "SINGLE_METRIC",
  "METRIC_MATH",
]).annotate({ identifier: "AnomalyDetectorType" });

export type Range = { readonly StartTime: number; readonly EndTime: number };

export const Range = Schema.Struct({
  StartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "Range" });

export type AnomalyDetectorAdaptationSpeed = "FAST" | "NORMAL" | "SLOW";

export const AnomalyDetectorAdaptationSpeed = Schema.Literals([
  "FAST",
  "NORMAL",
  "SLOW",
]).annotate({ identifier: "AnomalyDetectorAdaptationSpeed" });

export type AnomalyDetectorOutlierFilteringStrength =
  | "MINIMAL"
  | "MODERATE"
  | "STRICT";

export const AnomalyDetectorOutlierFilteringStrength = Schema.Literals([
  "MINIMAL",
  "MODERATE",
  "STRICT",
]).annotate({ identifier: "AnomalyDetectorOutlierFilteringStrength" });

export type AnomalyDetectorConfiguration = {
  readonly ExcludedTimeRanges?: globalThis.ReadonlyArray<Range>;
  readonly MetricTimezone?: string;
  readonly AdaptationSpeed?: AnomalyDetectorAdaptationSpeed;
  readonly OutlierFilteringStrength?: AnomalyDetectorOutlierFilteringStrength;
};

export const AnomalyDetectorConfiguration = Schema.Struct({
  ExcludedTimeRanges: Schema.optionalKey(Schema.Array(Range)),
  MetricTimezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  AdaptationSpeed: Schema.optionalKey(AnomalyDetectorAdaptationSpeed),
  OutlierFilteringStrength: Schema.optionalKey(
    AnomalyDetectorOutlierFilteringStrength,
  ),
}).annotate({ identifier: "AnomalyDetectorConfiguration" });

export type AnomalyDetectorStateValue =
  | "PENDING_TRAINING"
  | "TRAINED_INSUFFICIENT_DATA"
  | "TRAINED";

export const AnomalyDetectorStateValue = Schema.Literals([
  "PENDING_TRAINING",
  "TRAINED_INSUFFICIENT_DATA",
  "TRAINED",
]).annotate({ identifier: "AnomalyDetectorStateValue" });

export type MetricCharacteristics = { readonly PeriodicSpikes?: boolean };

export const MetricCharacteristics = Schema.Struct({
  PeriodicSpikes: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MetricCharacteristics" });

export type AnomalyDetector = {
  readonly AnomalyDetectorId?: string;
  readonly Namespace?: string;
  readonly MetricName?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Stat?: string;
  readonly Configuration?: AnomalyDetectorConfiguration;
  readonly StateValue?: AnomalyDetectorStateValue;
  readonly MetricCharacteristics?: MetricCharacteristics;
  readonly SingleMetricAnomalyDetector?: SingleMetricAnomalyDetector;
  readonly MetricMathAnomalyDetector?: MetricMathAnomalyDetector;
};

export const AnomalyDetector = Schema.Struct({
  AnomalyDetectorId: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9_./:%()+-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9_./:%()+-]+$",
        }),
      ),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Stat: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
        }),
      ),
  ),
  Configuration: Schema.optionalKey(AnomalyDetectorConfiguration),
  StateValue: Schema.optionalKey(AnomalyDetectorStateValue),
  MetricCharacteristics: Schema.optionalKey(MetricCharacteristics),
  SingleMetricAnomalyDetector: Schema.optionalKey(SingleMetricAnomalyDetector),
  MetricMathAnomalyDetector: Schema.optionalKey(MetricMathAnomalyDetector),
}).annotate({ identifier: "AnomalyDetector" });

export type InsightRule = {
  readonly Name: string;
  readonly State: string;
  readonly Schema: string;
  readonly Definition: string;
  readonly ManagedRule?: boolean;
  readonly ApplyOnTransformedLogs?: boolean;
};

export const InsightRule = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x20-\\x7E]+$" },
      ),
    ),
  State: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x20-\\x7E]+$" },
      ),
    ),
  Schema: Schema.String,
  Definition: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\x00-\\x7F]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x00-\\x7F]+$" },
      ),
    ),
  ManagedRule: Schema.optionalKey(Schema.Boolean),
  ApplyOnTransformedLogs: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "InsightRule" });

export type Schedule = {
  readonly Expression: string;
  readonly Duration: string;
  readonly Timezone?: string;
};

export const Schedule = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  Duration: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  Timezone: Schema.optionalKey(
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
}).annotate({ identifier: "Schedule" });

export type Rule = { readonly Schedule: Schedule };

export const Rule = Schema.Struct({ Schedule: Schedule }).annotate({
  identifier: "Rule",
});

export type MuteTargets = {
  readonly AlarmNames: globalThis.ReadonlyArray<string>;
};

export const MuteTargets = Schema.Struct({
  AlarmNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
}).annotate({ identifier: "MuteTargets" });

export type AlarmMuteRuleStatus = "SCHEDULED" | "ACTIVE" | "EXPIRED";

export const AlarmMuteRuleStatus = Schema.Literals([
  "SCHEDULED",
  "ACTIVE",
  "EXPIRED",
]).annotate({ identifier: "AlarmMuteRuleStatus" });

export type InsightRuleContributorDatapoint = {
  readonly Timestamp: number;
  readonly ApproximateValue: number;
};

export const InsightRuleContributorDatapoint = Schema.Struct({
  Timestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ApproximateValue: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "InsightRuleContributorDatapoint" });

export type InsightRuleContributor = {
  readonly Keys: globalThis.ReadonlyArray<string>;
  readonly ApproximateAggregateValue: number;
  readonly Datapoints: globalThis.ReadonlyArray<InsightRuleContributorDatapoint>;
};

export const InsightRuleContributor = Schema.Struct({
  Keys: Schema.Array(Schema.String),
  ApproximateAggregateValue: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Datapoints: Schema.Array(InsightRuleContributorDatapoint),
}).annotate({ identifier: "InsightRuleContributor" });

export type InsightRuleMetricDatapoint = {
  readonly Timestamp: number;
  readonly UniqueContributors?: number;
  readonly MaxContributorValue?: number;
  readonly SampleCount?: number;
  readonly Average?: number;
  readonly Sum?: number;
  readonly Minimum?: number;
  readonly Maximum?: number;
};

export const InsightRuleMetricDatapoint = Schema.Struct({
  Timestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  UniqueContributors: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  MaxContributorValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  SampleCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Average: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Sum: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Minimum: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Maximum: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "InsightRuleMetricDatapoint" });

export type LabelOptions = { readonly Timezone?: string };

export const LabelOptions = Schema.Struct({
  Timezone: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LabelOptions" });

export type StatusCode =
  | "Complete"
  | "InternalError"
  | "PartialData"
  | "Forbidden";

export const StatusCode = Schema.Literals([
  "Complete",
  "InternalError",
  "PartialData",
  "Forbidden",
]).annotate({ identifier: "StatusCode" });

export type MessageData = { readonly Code?: string; readonly Value?: string };

export const MessageData = Schema.Struct({
  Code: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MessageData" });

export type MetricDataResult = {
  readonly Id?: string;
  readonly Label?: string;
  readonly Timestamps?: globalThis.ReadonlyArray<number>;
  readonly Values?: globalThis.ReadonlyArray<number>;
  readonly StatusCode?: StatusCode;
  readonly Messages?: globalThis.ReadonlyArray<MessageData>;
};

export const MetricDataResult = Schema.Struct({
  Id: Schema.optionalKey(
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
  Label: Schema.optionalKey(Schema.String),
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
  StatusCode: Schema.optionalKey(StatusCode),
  Messages: Schema.optionalKey(Schema.Array(MessageData)),
}).annotate({ identifier: "MetricDataResult" });

export type DatapointValueMap = { readonly [x: string]: number };

export const DatapointValueMap = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "DatapointValueMap",
  }),
);

export type Datapoint = {
  readonly Timestamp?: number;
  readonly SampleCount?: number;
  readonly Average?: number;
  readonly Sum?: number;
  readonly Minimum?: number;
  readonly Maximum?: number;
  readonly Unit?: StandardUnit;
  readonly ExtendedStatistics?: DatapointValueMap;
};

export const Datapoint = Schema.Struct({
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  SampleCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Average: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Sum: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Minimum: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Maximum: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Unit: Schema.optionalKey(StandardUnit),
  ExtendedStatistics: Schema.optionalKey(DatapointValueMap),
}).annotate({ identifier: "Datapoint" });

export type MetricStreamFilter = {
  readonly Namespace?: string;
  readonly MetricNames?: globalThis.ReadonlyArray<string>;
};

export const MetricStreamFilter = Schema.Struct({
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricNames: Schema.optionalKey(
    Schema.Array(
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
}).annotate({ identifier: "MetricStreamFilter" });

export type MetricStreamOutputFormat =
  | "json"
  | "opentelemetry0.7"
  | "opentelemetry1.0";

export const MetricStreamOutputFormat = Schema.Literals([
  "json",
  "opentelemetry0.7",
  "opentelemetry1.0",
]).annotate({ identifier: "MetricStreamOutputFormat" });

export type MetricStreamStatisticsMetric = {
  readonly Namespace: string;
  readonly MetricName: string;
};

export const MetricStreamStatisticsMetric = Schema.Struct({
  Namespace: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
        expected: "a string matching the RegExp ^[^:]",
      }),
    ),
  MetricName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
}).annotate({ identifier: "MetricStreamStatisticsMetric" });

export type MetricStreamStatisticsConfiguration = {
  readonly IncludeMetrics: globalThis.ReadonlyArray<MetricStreamStatisticsMetric>;
  readonly AdditionalStatistics: globalThis.ReadonlyArray<string>;
};

export const MetricStreamStatisticsConfiguration = Schema.Struct({
  IncludeMetrics: Schema.Array(MetricStreamStatisticsMetric),
  AdditionalStatistics: Schema.Array(Schema.String),
}).annotate({ identifier: "MetricStreamStatisticsConfiguration" });

export type OTelEnrichmentStatus = "Running" | "Stopped";

export const OTelEnrichmentStatus = Schema.Literals([
  "Running",
  "Stopped",
]).annotate({ identifier: "OTelEnrichmentStatus" });

export type OTelEnrichmentMetricSelector = {
  readonly Namespace: string;
  readonly MetricNames?: globalThis.ReadonlyArray<string>;
};

export const OTelEnrichmentMetricSelector = Schema.Struct({
  Namespace: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
        expected: "a string matching the RegExp ^[^:]",
      }),
    ),
  MetricNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "OTelEnrichmentMetricSelector" });

export type AlarmMuteRuleSummary = {
  readonly AlarmMuteRuleArn?: string;
  readonly ExpireDate?: number;
  readonly Status?: AlarmMuteRuleStatus;
  readonly MuteType?: string;
  readonly LastUpdatedTimestamp?: number;
};

export const AlarmMuteRuleSummary = Schema.Struct({
  AlarmMuteRuleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ExpireDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(AlarmMuteRuleStatus),
  MuteType: Schema.optionalKey(Schema.String),
  LastUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AlarmMuteRuleSummary" });

export type DashboardEntry = {
  readonly DashboardName?: string;
  readonly DashboardArn?: string;
  readonly LastModified?: number;
  readonly Size?: number;
};

export const DashboardEntry = Schema.Struct({
  DashboardName: Schema.optionalKey(Schema.String),
  DashboardArn: Schema.optionalKey(Schema.String),
  LastModified: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Size: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DashboardEntry" });

export type ManagedRuleState = {
  readonly RuleName: string;
  readonly State: string;
};

export const ManagedRuleState = Schema.Struct({
  RuleName: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x20-\\x7E]+$" },
      ),
    ),
  State: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x20-\\x7E]+$" },
      ),
    ),
}).annotate({ identifier: "ManagedRuleState" });

export type ManagedRuleDescription = {
  readonly TemplateName?: string;
  readonly ResourceARN?: string;
  readonly RuleState?: ManagedRuleState;
};

export const ManagedRuleDescription = Schema.Struct({
  TemplateName: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[0-9A-Za-z][-._0-9A-Za-z]{0,126}[0-9A-Za-z]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9A-Za-z][-._0-9A-Za-z]{0,126}[0-9A-Za-z]$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  RuleState: Schema.optionalKey(ManagedRuleState),
}).annotate({ identifier: "ManagedRuleDescription" });

export type MetricStreamEntry = {
  readonly Arn?: string;
  readonly CreationDate?: number;
  readonly LastUpdateDate?: number;
  readonly Name?: string;
  readonly FirehoseArn?: string;
  readonly State?: string;
  readonly OutputFormat?: MetricStreamOutputFormat;
};

export const MetricStreamEntry = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastUpdateDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Name: Schema.optionalKey(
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
  FirehoseArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  State: Schema.optionalKey(Schema.String),
  OutputFormat: Schema.optionalKey(MetricStreamOutputFormat),
}).annotate({ identifier: "MetricStreamEntry" });

export type DimensionFilter = {
  readonly Name: string;
  readonly Value?: string;
};

export const DimensionFilter = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "DimensionFilter" });

export type RecentlyActive = "PT3H";

export const RecentlyActive = Schema.Literal("PT3H").annotate({
  identifier: "RecentlyActive",
});

export type DashboardValidationMessage = {
  readonly DataPath?: string;
  readonly Message?: string;
};

export const DashboardValidationMessage = Schema.Struct({
  DataPath: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DashboardValidationMessage" });

export type ManagedRule = {
  readonly TemplateName: string;
  readonly ResourceARN: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ManagedRule = Schema.Struct({
  TemplateName: Schema.String.check(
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
        new globalThis.RegExp(
          "^[0-9A-Za-z][-._0-9A-Za-z]{0,126}[0-9A-Za-z]$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9A-Za-z][-._0-9A-Za-z]{0,126}[0-9A-Za-z]$",
      }),
    ),
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "ManagedRule" });

export type StatisticSet = {
  readonly SampleCount: number;
  readonly Sum: number;
  readonly Minimum: number;
  readonly Maximum: number;
};

export const StatisticSet = Schema.Struct({
  SampleCount: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Sum: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Minimum: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Maximum: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "StatisticSet" });

export type MetricDatum = {
  readonly MetricName: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Timestamp?: number;
  readonly Value?: number;
  readonly StatisticValues?: StatisticSet;
  readonly Values?: globalThis.ReadonlyArray<number>;
  readonly Counts?: globalThis.ReadonlyArray<number>;
  readonly Unit?: StandardUnit;
  readonly StorageResolution?: number;
};

export const MetricDatum = Schema.Struct({
  MetricName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Value: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StatisticValues: Schema.optionalKey(StatisticSet),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Counts: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Unit: Schema.optionalKey(StandardUnit),
  StorageResolution: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
}).annotate({ identifier: "MetricDatum" });

export type EntityKeyAttributesMap = { readonly [x: string]: string };

export const EntityKeyAttributesMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EntityKeyAttributesMap",
    }),
  );

export type EntityAttributesMap = { readonly [x: string]: string };

export const EntityAttributesMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EntityAttributesMap",
    }),
  );

export type Entity = {
  readonly KeyAttributes?: EntityKeyAttributesMap;
  readonly Attributes?: EntityAttributesMap;
};

export const Entity = Schema.Struct({
  KeyAttributes: Schema.optionalKey(EntityKeyAttributesMap),
  Attributes: Schema.optionalKey(EntityAttributesMap),
}).annotate({ identifier: "Entity" });

export type EntityMetricData = {
  readonly Entity?: Entity;
  readonly MetricData?: globalThis.ReadonlyArray<MetricDatum>;
};

export const EntityMetricData = Schema.Struct({
  Entity: Schema.optionalKey(Entity),
  MetricData: Schema.optionalKey(Schema.Array(MetricDatum)),
}).annotate({ identifier: "EntityMetricData" });

export type AssociateDatasetKmsKeyInput = {
  readonly DatasetIdentifier: string;
  readonly KmsKeyArn: string;
};

export const AssociateDatasetKmsKeyInput = Schema.Struct({
  DatasetIdentifier: Schema.String.check(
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
          "^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
      }),
    ),
  KmsKeyArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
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
          "^arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/[a-f0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/[a-f0-9-]+$",
      }),
    ),
});

export type KmsAccessDeniedException = { readonly Message: string };

export const KmsAccessDeniedException = Schema.Struct({
  Message: Schema.String,
});

export type KmsKeyDisabledException = { readonly Message: string };

export const KmsKeyDisabledException = Schema.Struct({
  Message: Schema.String,
});

export type KmsKeyNotFoundException = { readonly Message: string };

export const KmsKeyNotFoundException = Schema.Struct({
  Message: Schema.String,
});

export type ResourceNotFoundException = {
  readonly ResourceType?: string;
  readonly ResourceId?: string;
  readonly Message?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  ResourceType: Schema.optionalKey(Schema.String),
  ResourceId: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
});

export type ConflictException = { readonly Message?: string };

export const ConflictException = Schema.Struct({
  Message: Schema.optionalKey(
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
});

export type CreateResourceMetricsConfigurationInput = {
  readonly ResourceArn: string;
  readonly MetricSelections?: globalThis.ReadonlyArray<ResourceMetricSelection>;
};

export const CreateResourceMetricsConfigurationInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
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
          "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
      }),
    ),
  MetricSelections: Schema.optionalKey(
    Schema.Array(ResourceMetricSelection)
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
});

export type CreateResourceMetricsConfigurationOutput = {
  readonly ResourceMetricsConfiguration: ResourceMetricsConfiguration;
};

export const CreateResourceMetricsConfigurationOutput = Schema.Struct({
  ResourceMetricsConfiguration: ResourceMetricsConfiguration,
});

export type DeleteAlarmMuteRuleInput = { readonly AlarmMuteRuleName: string };

export const DeleteAlarmMuteRuleInput = Schema.Struct({
  AlarmMuteRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteAlarmsInput = {
  readonly AlarmNames: globalThis.ReadonlyArray<string>;
};

export const DeleteAlarmsInput = Schema.Struct({
  AlarmNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type ResourceNotFound = { readonly message?: string };

export const ResourceNotFound = Schema.Struct({
  message: Schema.optionalKey(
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
});

export type ResourceConflict = { readonly message?: string };

export const ResourceConflict = Schema.Struct({
  message: Schema.optionalKey(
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
});

export type DeleteAnomalyDetectorInput = {
  readonly AnomalyDetectorId?: string;
  readonly Namespace?: string;
  readonly MetricName?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Stat?: string;
  readonly SingleMetricAnomalyDetector?: SingleMetricAnomalyDetector;
  readonly MetricMathAnomalyDetector?: MetricMathAnomalyDetector;
};

export const DeleteAnomalyDetectorInput = Schema.Struct({
  AnomalyDetectorId: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9_./:%()+-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9_./:%()+-]+$",
        }),
      ),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Stat: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
        }),
      ),
  ),
  SingleMetricAnomalyDetector: Schema.optionalKey(SingleMetricAnomalyDetector),
  MetricMathAnomalyDetector: Schema.optionalKey(MetricMathAnomalyDetector),
});

export type InvalidParameterCombinationException = {
  readonly message?: string;
};

export const InvalidParameterCombinationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidParameterValueException = { readonly message?: string };

export const InvalidParameterValueException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MissingRequiredParameterException = { readonly message?: string };

export const MissingRequiredParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InternalServiceFault = { readonly Message?: string };

export const InternalServiceFault = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteDashboardsInput = {
  readonly DashboardNames: globalThis.ReadonlyArray<string>;
};

export const DeleteDashboardsInput = Schema.Struct({
  DashboardNames: Schema.Array(Schema.String),
});

export type DeleteInsightRulesInput = {
  readonly RuleNames: globalThis.ReadonlyArray<string>;
};

export const DeleteInsightRulesInput = Schema.Struct({
  RuleNames: Schema.Array(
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
          new globalThis.RegExp("^[\\x20-\\x7E]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\x20-\\x7E]+$",
        }),
      ),
  ),
});

export type DeleteInsightRulesOutput = {
  readonly Failures?: globalThis.ReadonlyArray<PartialFailure>;
};

export const DeleteInsightRulesOutput = Schema.Struct({
  Failures: Schema.optionalKey(Schema.Array(PartialFailure)),
});

export type DeleteMetricStreamInput = { readonly Name: string };

export const DeleteMetricStreamInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteResourceMetricsConfigurationInput = {
  readonly ResourceArn: string;
};

export const DeleteResourceMetricsConfigurationInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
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
          "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
      }),
    ),
});

export type DescribeAlarmContributorsInput = {
  readonly AlarmName: string;
  readonly NextToken?: string;
};

export const DescribeAlarmContributorsInput = Schema.Struct({
  AlarmName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAlarmContributorsOutput = {
  readonly AlarmContributors: globalThis.ReadonlyArray<AlarmContributor>;
  readonly NextToken?: string;
};

export const DescribeAlarmContributorsOutput = Schema.Struct({
  AlarmContributors: Schema.Array(AlarmContributor),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidNextToken = { readonly message?: string };

export const InvalidNextToken = Schema.Struct({
  message: Schema.optionalKey(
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
});

export type DescribeAlarmHistoryInput = {
  readonly AlarmName?: string;
  readonly AlarmContributorId?: string;
  readonly AlarmTypes?: globalThis.ReadonlyArray<AlarmType>;
  readonly HistoryItemType?: HistoryItemType;
  readonly StartDate?: number;
  readonly EndDate?: number;
  readonly MaxRecords?: number;
  readonly NextToken?: string;
  readonly ScanBy?: ScanBy;
};

export const DescribeAlarmHistoryInput = Schema.Struct({
  AlarmName: Schema.optionalKey(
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
  AlarmContributorId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
  AlarmTypes: Schema.optionalKey(Schema.Array(AlarmType)),
  HistoryItemType: Schema.optionalKey(HistoryItemType),
  StartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  MaxRecords: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  ScanBy: Schema.optionalKey(ScanBy),
});

export type DescribeAlarmHistoryOutput = {
  readonly AlarmHistoryItems?: globalThis.ReadonlyArray<AlarmHistoryItem>;
  readonly NextToken?: string;
};

export const DescribeAlarmHistoryOutput = Schema.Struct({
  AlarmHistoryItems: Schema.optionalKey(Schema.Array(AlarmHistoryItem)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAlarmsInput = {
  readonly AlarmNames?: globalThis.ReadonlyArray<string>;
  readonly AlarmNamePrefix?: string;
  readonly AlarmTypes?: globalThis.ReadonlyArray<AlarmType>;
  readonly ChildrenOfAlarmName?: string;
  readonly ParentsOfAlarmName?: string;
  readonly StateValue?: StateValue;
  readonly ActionPrefix?: string;
  readonly MaxRecords?: number;
  readonly NextToken?: string;
};

export const DescribeAlarmsInput = Schema.Struct({
  AlarmNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  AlarmNamePrefix: Schema.optionalKey(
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
  AlarmTypes: Schema.optionalKey(Schema.Array(AlarmType)),
  ChildrenOfAlarmName: Schema.optionalKey(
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
  ParentsOfAlarmName: Schema.optionalKey(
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
  StateValue: Schema.optionalKey(StateValue),
  ActionPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxRecords: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAlarmsOutput = {
  readonly CompositeAlarms?: globalThis.ReadonlyArray<CompositeAlarm>;
  readonly MetricAlarms?: globalThis.ReadonlyArray<MetricAlarm>;
  readonly LogAlarms?: globalThis.ReadonlyArray<LogAlarm>;
  readonly NextToken?: string;
};

export const DescribeAlarmsOutput = Schema.Struct({
  CompositeAlarms: Schema.optionalKey(Schema.Array(CompositeAlarm)),
  MetricAlarms: Schema.optionalKey(Schema.Array(MetricAlarm)),
  LogAlarms: Schema.optionalKey(Schema.Array(LogAlarm)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAlarmsForMetricInput = {
  readonly MetricName: string;
  readonly Namespace: string;
  readonly Statistic?: Statistic;
  readonly ExtendedStatistic?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Period?: number;
  readonly Unit?: StandardUnit;
};

export const DescribeAlarmsForMetricInput = Schema.Struct({
  MetricName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Namespace: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
        expected: "a string matching the RegExp ^[^:]",
      }),
    ),
  Statistic: Schema.optionalKey(Statistic),
  ExtendedStatistic: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Period: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Unit: Schema.optionalKey(StandardUnit),
});

export type DescribeAlarmsForMetricOutput = {
  readonly MetricAlarms?: globalThis.ReadonlyArray<MetricAlarm>;
};

export const DescribeAlarmsForMetricOutput = Schema.Struct({
  MetricAlarms: Schema.optionalKey(Schema.Array(MetricAlarm)),
});

export type DescribeAnomalyDetectorsInput = {
  readonly AnomalyDetectorIds?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly Namespace?: string;
  readonly MetricName?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly AnomalyDetectorTypes?: globalThis.ReadonlyArray<AnomalyDetectorType>;
};

export const DescribeAnomalyDetectorsInput = Schema.Struct({
  AnomalyDetectorIds: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^[A-Za-z0-9_./:%()+-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9_./:%()+-]+$",
          }),
        ),
    )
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
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  AnomalyDetectorTypes: Schema.optionalKey(
    Schema.Array(AnomalyDetectorType)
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

export type DescribeAnomalyDetectorsOutput = {
  readonly AnomalyDetectors?: globalThis.ReadonlyArray<AnomalyDetector>;
  readonly NextToken?: string;
};

export const DescribeAnomalyDetectorsOutput = Schema.Struct({
  AnomalyDetectors: Schema.optionalKey(Schema.Array(AnomalyDetector)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInsightRulesInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInsightRulesInput = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
  ),
});

export type DescribeInsightRulesOutput = {
  readonly NextToken?: string;
  readonly InsightRules?: globalThis.ReadonlyArray<InsightRule>;
};

export const DescribeInsightRulesOutput = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  InsightRules: Schema.optionalKey(Schema.Array(InsightRule)),
});

export type DisableAlarmActionsInput = {
  readonly AlarmNames: globalThis.ReadonlyArray<string>;
};

export const DisableAlarmActionsInput = Schema.Struct({
  AlarmNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type DisableInsightRulesInput = {
  readonly RuleNames: globalThis.ReadonlyArray<string>;
};

export const DisableInsightRulesInput = Schema.Struct({
  RuleNames: Schema.Array(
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
          new globalThis.RegExp("^[\\x20-\\x7E]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\x20-\\x7E]+$",
        }),
      ),
  ),
});

export type DisableInsightRulesOutput = {
  readonly Failures?: globalThis.ReadonlyArray<PartialFailure>;
};

export const DisableInsightRulesOutput = Schema.Struct({
  Failures: Schema.optionalKey(Schema.Array(PartialFailure)),
});

export type DisassociateDatasetKmsKeyInput = {
  readonly DatasetIdentifier: string;
};

export const DisassociateDatasetKmsKeyInput = Schema.Struct({
  DatasetIdentifier: Schema.String.check(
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
          "^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
      }),
    ),
});

export type EnableAlarmActionsInput = {
  readonly AlarmNames: globalThis.ReadonlyArray<string>;
};

export const EnableAlarmActionsInput = Schema.Struct({
  AlarmNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type EnableInsightRulesInput = {
  readonly RuleNames: globalThis.ReadonlyArray<string>;
};

export const EnableInsightRulesInput = Schema.Struct({
  RuleNames: Schema.Array(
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
          new globalThis.RegExp("^[\\x20-\\x7E]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\x20-\\x7E]+$",
        }),
      ),
  ),
});

export type EnableInsightRulesOutput = {
  readonly Failures?: globalThis.ReadonlyArray<PartialFailure>;
};

export const EnableInsightRulesOutput = Schema.Struct({
  Failures: Schema.optionalKey(Schema.Array(PartialFailure)),
});

export type LimitExceededException = { readonly Message?: string };

export const LimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetAlarmMuteRuleInput = { readonly AlarmMuteRuleName: string };

export const GetAlarmMuteRuleInput = Schema.Struct({
  AlarmMuteRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetAlarmMuteRuleOutput = {
  readonly Name?: string;
  readonly AlarmMuteRuleArn?: string;
  readonly Description?: string;
  readonly Rule?: Rule;
  readonly MuteTargets?: MuteTargets;
  readonly StartDate?: number;
  readonly ExpireDate?: number;
  readonly Status?: AlarmMuteRuleStatus;
  readonly LastUpdatedTimestamp?: number;
  readonly MuteType?: string;
};

export const GetAlarmMuteRuleOutput = Schema.Struct({
  Name: Schema.optionalKey(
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
  AlarmMuteRuleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Rule: Schema.optionalKey(Rule),
  MuteTargets: Schema.optionalKey(MuteTargets),
  StartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExpireDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(AlarmMuteRuleStatus),
  LastUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  MuteType: Schema.optionalKey(Schema.String),
});

export type GetDashboardInput = { readonly DashboardName: string };

export const GetDashboardInput = Schema.Struct({
  DashboardName: Schema.String,
});

export type GetDashboardOutput = {
  readonly DashboardArn?: string;
  readonly DashboardBody?: string;
  readonly DashboardName?: string;
};

export const GetDashboardOutput = Schema.Struct({
  DashboardArn: Schema.optionalKey(Schema.String),
  DashboardBody: Schema.optionalKey(Schema.String),
  DashboardName: Schema.optionalKey(Schema.String),
});

export type DashboardNotFoundError = { readonly message?: string };

export const DashboardNotFoundError = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetDatasetInput = { readonly DatasetIdentifier: string };

export const GetDatasetInput = Schema.Struct({
  DatasetIdentifier: Schema.String.check(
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
          "^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
      }),
    ),
});

export type GetDatasetOutput = {
  readonly DatasetId: string;
  readonly Arn: string;
  readonly KmsKeyArn?: string;
};

export const GetDatasetOutput = Schema.Struct({
  DatasetId: Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(7).annotate({
        expected: "a string with at most 7 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^default$", "u")).annotate({
        expected: "a string matching the RegExp ^default$",
      }),
    ),
  Arn: Schema.String.check(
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
          "^arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default$",
      }),
    ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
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
            "^arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/[a-f0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/[a-f0-9-]+$",
        }),
      ),
  ),
});

export type GetInsightRuleReportInput = {
  readonly RuleName: string;
  readonly StartTime: number;
  readonly EndTime: number;
  readonly Period: number;
  readonly MaxContributorCount?: number;
  readonly Metrics?: globalThis.ReadonlyArray<string>;
  readonly OrderBy?: string;
};

export const GetInsightRuleReportInput = Schema.Struct({
  RuleName: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x20-\\x7E]+$" },
      ),
    ),
  StartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Period: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  MaxContributorCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Metrics: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\x20-\\x7E]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\x20-\\x7E]+$",
          }),
        ),
    ),
  ),
  OrderBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\x20-\\x7E]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\x20-\\x7E]+$",
        }),
      ),
  ),
});

export type GetInsightRuleReportOutput = {
  readonly KeyLabels?: globalThis.ReadonlyArray<string>;
  readonly AggregationStatistic?: string;
  readonly AggregateValue?: number;
  readonly ApproximateUniqueCount?: number;
  readonly Contributors?: globalThis.ReadonlyArray<InsightRuleContributor>;
  readonly MetricDatapoints?: globalThis.ReadonlyArray<InsightRuleMetricDatapoint>;
};

export const GetInsightRuleReportOutput = Schema.Struct({
  KeyLabels: Schema.optionalKey(Schema.Array(Schema.String)),
  AggregationStatistic: Schema.optionalKey(Schema.String),
  AggregateValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ApproximateUniqueCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Contributors: Schema.optionalKey(Schema.Array(InsightRuleContributor)),
  MetricDatapoints: Schema.optionalKey(
    Schema.Array(InsightRuleMetricDatapoint),
  ),
});

export type GetMetricDataInput = {
  readonly MetricDataQueries: globalThis.ReadonlyArray<MetricDataQuery>;
  readonly StartTime: number;
  readonly EndTime: number;
  readonly NextToken?: string;
  readonly ScanBy?: ScanBy;
  readonly MaxDatapoints?: number;
  readonly LabelOptions?: LabelOptions;
};

export const GetMetricDataInput = Schema.Struct({
  MetricDataQueries: Schema.Array(MetricDataQuery),
  StartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  ScanBy: Schema.optionalKey(ScanBy),
  MaxDatapoints: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LabelOptions: Schema.optionalKey(LabelOptions),
});

export type GetMetricDataOutput = {
  readonly MetricDataResults?: globalThis.ReadonlyArray<MetricDataResult>;
  readonly NextToken?: string;
  readonly Messages?: globalThis.ReadonlyArray<MessageData>;
};

export const GetMetricDataOutput = Schema.Struct({
  MetricDataResults: Schema.optionalKey(Schema.Array(MetricDataResult)),
  NextToken: Schema.optionalKey(Schema.String),
  Messages: Schema.optionalKey(Schema.Array(MessageData)),
});

export type GetMetricStatisticsInput = {
  readonly Namespace: string;
  readonly MetricName: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly StartTime: number;
  readonly EndTime: number;
  readonly Period: number;
  readonly Statistics?: globalThis.ReadonlyArray<Statistic>;
  readonly ExtendedStatistics?: globalThis.ReadonlyArray<string>;
  readonly Unit?: StandardUnit;
};

export const GetMetricStatisticsInput = Schema.Struct({
  Namespace: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
        expected: "a string matching the RegExp ^[^:]",
      }),
    ),
  MetricName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  StartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Period: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  Statistics: Schema.optionalKey(
    Schema.Array(Statistic)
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
  ExtendedStatistics: Schema.optionalKey(
    Schema.Array(Schema.String)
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
  Unit: Schema.optionalKey(StandardUnit),
});

export type GetMetricStatisticsOutput = {
  readonly Label?: string;
  readonly Datapoints?: globalThis.ReadonlyArray<Datapoint>;
};

export const GetMetricStatisticsOutput = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  Datapoints: Schema.optionalKey(Schema.Array(Datapoint)),
});

export type GetMetricStreamInput = { readonly Name: string };

export const GetMetricStreamInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetMetricStreamOutput = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly IncludeFilters?: globalThis.ReadonlyArray<MetricStreamFilter>;
  readonly ExcludeFilters?: globalThis.ReadonlyArray<MetricStreamFilter>;
  readonly FirehoseArn?: string;
  readonly RoleArn?: string;
  readonly State?: string;
  readonly CreationDate?: number;
  readonly LastUpdateDate?: number;
  readonly OutputFormat?: MetricStreamOutputFormat;
  readonly StatisticsConfigurations?: globalThis.ReadonlyArray<MetricStreamStatisticsConfiguration>;
  readonly IncludeLinkedAccountsMetrics?: boolean;
};

export const GetMetricStreamOutput = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  IncludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
  ExcludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
  FirehoseArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  State: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastUpdateDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  OutputFormat: Schema.optionalKey(MetricStreamOutputFormat),
  StatisticsConfigurations: Schema.optionalKey(
    Schema.Array(MetricStreamStatisticsConfiguration),
  ),
  IncludeLinkedAccountsMetrics: Schema.optionalKey(Schema.Boolean),
});

export type GetMetricWidgetImageInput = {
  readonly MetricWidget: string;
  readonly OutputFormat?: string;
};

export const GetMetricWidgetImageInput = Schema.Struct({
  MetricWidget: Schema.String,
  OutputFormat: Schema.optionalKey(Schema.String),
});

export type GetMetricWidgetImageOutput = {
  readonly MetricWidgetImage?: string;
};

export const GetMetricWidgetImageOutput = Schema.Struct({
  MetricWidgetImage: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
});

export type GetOTelEnrichmentInput = { readonly [x: string]: never };

export const GetOTelEnrichmentInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetOTelEnrichmentOutput = {
  readonly Status: OTelEnrichmentStatus;
  readonly IncludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly ExcludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const GetOTelEnrichmentOutput = Schema.Struct({
  Status: OTelEnrichmentStatus,
  IncludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ExcludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetResourceMetricsConfigurationInput = {
  readonly ResourceArn: string;
};

export const GetResourceMetricsConfigurationInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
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
          "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
      }),
    ),
});

export type GetResourceMetricsConfigurationOutput = {
  readonly ResourceMetricsConfiguration: ResourceMetricsConfiguration;
};

export const GetResourceMetricsConfigurationOutput = Schema.Struct({
  ResourceMetricsConfiguration: ResourceMetricsConfiguration,
});

export type ListAlarmMuteRulesInput = {
  readonly AlarmName?: string;
  readonly Statuses?: globalThis.ReadonlyArray<AlarmMuteRuleStatus>;
  readonly MaxRecords?: number;
  readonly NextToken?: string;
};

export const ListAlarmMuteRulesInput = Schema.Struct({
  AlarmName: Schema.optionalKey(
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
  Statuses: Schema.optionalKey(Schema.Array(AlarmMuteRuleStatus)),
  MaxRecords: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAlarmMuteRulesOutput = {
  readonly AlarmMuteRuleSummaries?: globalThis.ReadonlyArray<AlarmMuteRuleSummary>;
  readonly NextToken?: string;
};

export const ListAlarmMuteRulesOutput = Schema.Struct({
  AlarmMuteRuleSummaries: Schema.optionalKey(
    Schema.Array(AlarmMuteRuleSummary),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDashboardsInput = {
  readonly DashboardNamePrefix?: string;
  readonly NextToken?: string;
};

export const ListDashboardsInput = Schema.Struct({
  DashboardNamePrefix: Schema.optionalKey(Schema.String),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDashboardsOutput = {
  readonly DashboardEntries?: globalThis.ReadonlyArray<DashboardEntry>;
  readonly NextToken?: string;
};

export const ListDashboardsOutput = Schema.Struct({
  DashboardEntries: Schema.optionalKey(Schema.Array(DashboardEntry)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListManagedInsightRulesInput = {
  readonly ResourceARN: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListManagedInsightRulesInput = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
  ),
});

export type ListManagedInsightRulesOutput = {
  readonly ManagedRules?: globalThis.ReadonlyArray<ManagedRuleDescription>;
  readonly NextToken?: string;
};

export const ListManagedInsightRulesOutput = Schema.Struct({
  ManagedRules: Schema.optionalKey(Schema.Array(ManagedRuleDescription)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListMetricStreamsInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListMetricStreamsInput = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
  ),
});

export type ListMetricStreamsOutput = {
  readonly NextToken?: string;
  readonly Entries?: globalThis.ReadonlyArray<MetricStreamEntry>;
};

export const ListMetricStreamsOutput = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  Entries: Schema.optionalKey(Schema.Array(MetricStreamEntry)),
});

export type ListMetricsInput = {
  readonly Namespace?: string;
  readonly MetricName?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<DimensionFilter>;
  readonly NextToken?: string;
  readonly RecentlyActive?: RecentlyActive;
  readonly IncludeLinkedAccounts?: boolean;
  readonly OwningAccount?: string;
};

export const ListMetricsInput = Schema.Struct({
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Dimensions: Schema.optionalKey(
    Schema.Array(DimensionFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  RecentlyActive: Schema.optionalKey(RecentlyActive),
  IncludeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
  OwningAccount: Schema.optionalKey(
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
});

export type ListMetricsOutput = {
  readonly Metrics?: globalThis.ReadonlyArray<Metric>;
  readonly NextToken?: string;
  readonly OwningAccounts?: globalThis.ReadonlyArray<string>;
};

export const ListMetricsOutput = Schema.Struct({
  Metrics: Schema.optionalKey(Schema.Array(Metric)),
  NextToken: Schema.optionalKey(Schema.String),
  OwningAccounts: Schema.optionalKey(
    Schema.Array(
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
});

export type ListTagsForResourceInput = { readonly ResourceARN: string };

export const ListTagsForResourceInput = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type ListTagsForResourceOutput = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceOutput = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type PutAlarmMuteRuleInput = {
  readonly Name: string;
  readonly Description?: string;
  readonly Rule: Rule;
  readonly MuteTargets?: MuteTargets;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StartDate?: number;
  readonly ExpireDate?: number;
};

export const PutAlarmMuteRuleInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Rule: Rule,
  MuteTargets: Schema.optionalKey(MuteTargets),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  StartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExpireDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type LimitExceededFault = { readonly message?: string };

export const LimitExceededFault = Schema.Struct({
  message: Schema.optionalKey(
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
});

export type PutAnomalyDetectorInput = {
  readonly Namespace?: string;
  readonly MetricName?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Stat?: string;
  readonly Configuration?: AnomalyDetectorConfiguration;
  readonly MetricCharacteristics?: MetricCharacteristics;
  readonly SingleMetricAnomalyDetector?: SingleMetricAnomalyDetector;
  readonly MetricMathAnomalyDetector?: MetricMathAnomalyDetector;
};

export const PutAnomalyDetectorInput = Schema.Struct({
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Stat: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
        }),
      ),
  ),
  Configuration: Schema.optionalKey(AnomalyDetectorConfiguration),
  MetricCharacteristics: Schema.optionalKey(MetricCharacteristics),
  SingleMetricAnomalyDetector: Schema.optionalKey(SingleMetricAnomalyDetector),
  MetricMathAnomalyDetector: Schema.optionalKey(MetricMathAnomalyDetector),
});

export type PutAnomalyDetectorOutput = { readonly AnomalyDetectorId?: string };

export const PutAnomalyDetectorOutput = Schema.Struct({
  AnomalyDetectorId: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9_./:%()+-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9_./:%()+-]+$",
        }),
      ),
  ),
});

export type PutCompositeAlarmInput = {
  readonly ActionsEnabled?: boolean;
  readonly AlarmActions?: globalThis.ReadonlyArray<string>;
  readonly AlarmDescription?: string;
  readonly AlarmName: string;
  readonly AlarmRule: string;
  readonly InsufficientDataActions?: globalThis.ReadonlyArray<string>;
  readonly OKActions?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ActionsSuppressor?: string;
  readonly ActionsSuppressorWaitPeriod?: number;
  readonly ActionsSuppressorExtensionPeriod?: number;
  readonly ActionConfiguration?: ActionConfiguration;
};

export const PutCompositeAlarmInput = Schema.Struct({
  ActionsEnabled: Schema.optionalKey(Schema.Boolean),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  AlarmName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  AlarmRule: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(10240).annotate({
      expected: "a string with at most 10240 code points",
    }),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  OKActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  ActionsSuppressor: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ActionsSuppressorWaitPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ActionsSuppressorExtensionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ActionConfiguration: Schema.optionalKey(ActionConfiguration),
});

export type PutDashboardInput = {
  readonly DashboardName: string;
  readonly DashboardBody: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutDashboardInput = Schema.Struct({
  DashboardName: Schema.String,
  DashboardBody: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type PutDashboardOutput = {
  readonly DashboardValidationMessages?: globalThis.ReadonlyArray<DashboardValidationMessage>;
};

export const PutDashboardOutput = Schema.Struct({
  DashboardValidationMessages: Schema.optionalKey(
    Schema.Array(DashboardValidationMessage),
  ),
});

export type DashboardInvalidInputError = {
  readonly message?: string;
  readonly dashboardValidationMessages?: globalThis.ReadonlyArray<DashboardValidationMessage>;
};

export const DashboardInvalidInputError = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  dashboardValidationMessages: Schema.optionalKey(
    Schema.Array(DashboardValidationMessage),
  ),
});

export type PutInsightRuleInput = {
  readonly RuleName: string;
  readonly RuleState?: string;
  readonly RuleDefinition: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ApplyOnTransformedLogs?: boolean;
};

export const PutInsightRuleInput = Schema.Struct({
  RuleName: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x20-\\x7E]+$" },
      ),
    ),
  RuleState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\x20-\\x7E]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\x20-\\x7E]+$",
        }),
      ),
  ),
  RuleDefinition: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\x00-\\x7F]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\x00-\\x7F]+$" },
      ),
    ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  ApplyOnTransformedLogs: Schema.optionalKey(Schema.Boolean),
});

export type PutLogAlarmInput = {
  readonly AlarmName: string;
  readonly AlarmDescription?: string;
  readonly ScheduledQueryConfiguration: ScheduledQueryConfiguration;
  readonly ActionLogLineCount?: number;
  readonly ActionLogLineRoleArn?: string;
  readonly ActionsEnabled?: boolean;
  readonly OKActions?: globalThis.ReadonlyArray<string>;
  readonly AlarmActions?: globalThis.ReadonlyArray<string>;
  readonly InsufficientDataActions?: globalThis.ReadonlyArray<string>;
  readonly QueryResultsToEvaluate: number;
  readonly QueryResultsToAlarm: number;
  readonly Threshold: number;
  readonly ComparisonOperator: ComparisonOperator;
  readonly TreatMissingData?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly WarmUpConfiguration?: WarmUpConfiguration;
  readonly ActionConfiguration?: ActionConfiguration;
};

export const PutLogAlarmInput = Schema.Struct({
  AlarmName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ScheduledQueryConfiguration: ScheduledQueryConfiguration,
  ActionLogLineCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ActionLogLineRoleArn: Schema.optionalKey(Schema.String),
  ActionsEnabled: Schema.optionalKey(Schema.Boolean),
  OKActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  QueryResultsToEvaluate: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  QueryResultsToAlarm: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  Threshold: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ComparisonOperator: ComparisonOperator,
  TreatMissingData: Schema.optionalKey(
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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
  ActionConfiguration: Schema.optionalKey(ActionConfiguration),
});

export type PutManagedInsightRulesInput = {
  readonly ManagedRules: globalThis.ReadonlyArray<ManagedRule>;
};

export const PutManagedInsightRulesInput = Schema.Struct({
  ManagedRules: Schema.Array(ManagedRule),
});

export type PutManagedInsightRulesOutput = {
  readonly Failures?: globalThis.ReadonlyArray<PartialFailure>;
};

export const PutManagedInsightRulesOutput = Schema.Struct({
  Failures: Schema.optionalKey(Schema.Array(PartialFailure)),
});

export type PutMetricAlarmInput = {
  readonly AlarmName: string;
  readonly AlarmDescription?: string;
  readonly ActionsEnabled?: boolean;
  readonly OKActions?: globalThis.ReadonlyArray<string>;
  readonly AlarmActions?: globalThis.ReadonlyArray<string>;
  readonly InsufficientDataActions?: globalThis.ReadonlyArray<string>;
  readonly MetricName?: string;
  readonly Namespace?: string;
  readonly Statistic?: Statistic;
  readonly ExtendedStatistic?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Period?: number;
  readonly Unit?: StandardUnit;
  readonly EvaluationPeriods?: number;
  readonly DatapointsToAlarm?: number;
  readonly Threshold?: number;
  readonly ComparisonOperator?: ComparisonOperator;
  readonly TreatMissingData?: string;
  readonly EvaluateLowSampleCountPercentile?: string;
  readonly Metrics?: globalThis.ReadonlyArray<MetricDataQuery>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ThresholdMetricId?: string;
  readonly EvaluationWindow?: EvaluationWindow;
  readonly WarmUpConfiguration?: WarmUpConfiguration;
  readonly EvaluationCriteria?: EvaluationCriteria;
  readonly EvaluationInterval?: number;
  readonly ActionConfiguration?: ActionConfiguration;
};

export const PutMetricAlarmInput = Schema.Struct({
  AlarmName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ActionsEnabled: Schema.optionalKey(Schema.Boolean),
  OKActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  MetricName: Schema.optionalKey(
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
  Namespace: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
          expected: "a string matching the RegExp ^[^:]",
        }),
      ),
  ),
  Statistic: Schema.optionalKey(Statistic),
  ExtendedStatistic: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
  ),
  Period: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Unit: Schema.optionalKey(StandardUnit),
  EvaluationPeriods: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  DatapointsToAlarm: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Threshold: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ComparisonOperator: Schema.optionalKey(ComparisonOperator),
  TreatMissingData: Schema.optionalKey(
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
  EvaluateLowSampleCountPercentile: Schema.optionalKey(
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
  Metrics: Schema.optionalKey(Schema.Array(MetricDataQuery)),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  ThresholdMetricId: Schema.optionalKey(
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
  EvaluationWindow: Schema.optionalKey(EvaluationWindow),
  WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
  EvaluationCriteria: Schema.optionalKey(EvaluationCriteria),
  EvaluationInterval: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
  ),
  ActionConfiguration: Schema.optionalKey(ActionConfiguration),
});

export type PutMetricDataInput = {
  readonly Namespace: string;
  readonly MetricData?: globalThis.ReadonlyArray<MetricDatum>;
  readonly EntityMetricData?: globalThis.ReadonlyArray<EntityMetricData>;
  readonly StrictEntityValidation?: boolean;
};

export const PutMetricDataInput = Schema.Struct({
  Namespace: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[^:]", "u")).annotate({
        expected: "a string matching the RegExp ^[^:]",
      }),
    ),
  MetricData: Schema.optionalKey(Schema.Array(MetricDatum)),
  EntityMetricData: Schema.optionalKey(Schema.Array(EntityMetricData)),
  StrictEntityValidation: Schema.optionalKey(Schema.Boolean),
});

export type PutMetricStreamInput = {
  readonly Name: string;
  readonly IncludeFilters?: globalThis.ReadonlyArray<MetricStreamFilter>;
  readonly ExcludeFilters?: globalThis.ReadonlyArray<MetricStreamFilter>;
  readonly FirehoseArn: string;
  readonly RoleArn: string;
  readonly OutputFormat: MetricStreamOutputFormat;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StatisticsConfigurations?: globalThis.ReadonlyArray<MetricStreamStatisticsConfiguration>;
  readonly IncludeLinkedAccountsMetrics?: boolean;
};

export const PutMetricStreamInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  IncludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
  ExcludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
  FirehoseArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  OutputFormat: MetricStreamOutputFormat,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  StatisticsConfigurations: Schema.optionalKey(
    Schema.Array(MetricStreamStatisticsConfiguration),
  ),
  IncludeLinkedAccountsMetrics: Schema.optionalKey(Schema.Boolean),
});

export type PutMetricStreamOutput = { readonly Arn?: string };

export const PutMetricStreamOutput = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type ConcurrentModificationException = { readonly Message?: string };

export const ConcurrentModificationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type SetAlarmStateInput = {
  readonly AlarmName: string;
  readonly StateValue: StateValue;
  readonly StateReason: string;
  readonly StateReasonData?: string;
};

export const SetAlarmStateInput = Schema.Struct({
  AlarmName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  StateValue: StateValue,
  StateReason: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1023).annotate({
      expected: "a string with at most 1023 code points",
    }),
  ),
  StateReasonData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4000).annotate({
        expected: "a string with at most 4000 code points",
      }),
    ),
  ),
});

export type InvalidFormatFault = { readonly message?: string };

export const InvalidFormatFault = Schema.Struct({
  message: Schema.optionalKey(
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
});

export type StartMetricStreamsInput = {
  readonly Names: globalThis.ReadonlyArray<string>;
};

export const StartMetricStreamsInput = Schema.Struct({
  Names: Schema.Array(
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
});

export type StartOTelEnrichmentInput = {
  readonly IncludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly ExcludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
};

export const StartOTelEnrichmentInput = Schema.Struct({
  IncludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ExcludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type StartOTelEnrichmentOutput = {
  readonly IncludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly ExcludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const StartOTelEnrichmentOutput = Schema.Struct({
  IncludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ExcludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ValidationException = { readonly message?: string };

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StopMetricStreamsInput = {
  readonly Names: globalThis.ReadonlyArray<string>;
};

export const StopMetricStreamsInput = Schema.Struct({
  Names: Schema.Array(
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
});

export type StopOTelEnrichmentInput = { readonly [x: string]: never };

export const StopOTelEnrichmentInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type TagResourceInput = {
  readonly ResourceARN: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceInput = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Tags: Schema.Array(Tag),
});

export type UntagResourceInput = {
  readonly ResourceARN: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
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
  ),
});

export type UpdateOTelEnrichmentInput = {
  readonly IncludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly ExcludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
};

export const UpdateOTelEnrichmentInput = Schema.Struct({
  IncludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ExcludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type UpdateOTelEnrichmentOutput = {
  readonly IncludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly ExcludeFilters?: globalThis.ReadonlyArray<OTelEnrichmentMetricSelector>;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const UpdateOTelEnrichmentOutput = Schema.Struct({
  IncludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ExcludeFilters: Schema.optionalKey(
    Schema.Array(OTelEnrichmentMetricSelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type UpdateResourceMetricsConfigurationInput = {
  readonly ResourceArn: string;
  readonly MetricSelections?: globalThis.ReadonlyArray<ResourceMetricSelection>;
};

export const UpdateResourceMetricsConfigurationInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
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
          "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
      }),
    ),
  MetricSelections: Schema.optionalKey(
    Schema.Array(ResourceMetricSelection)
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
});

export type UpdateResourceMetricsConfigurationOutput = {
  readonly ResourceMetricsConfiguration: ResourceMetricsConfiguration;
};

export const UpdateResourceMetricsConfigurationOutput = Schema.Struct({
  ResourceMetricsConfiguration: ResourceMetricsConfiguration,
});
