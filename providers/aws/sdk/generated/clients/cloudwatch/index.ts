// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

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

export const cloudWatchService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudwatch#GraniteServiceVersion20100801",
  version: "2010-08-01",
  protocol: "awsJson1_0",
  signingName: "monitoring",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://monitoring.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://monitoring-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://monitoring.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://monitoring.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://monitoring-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://monitoring.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
  awsQueryCompatible: true,
};

const cloudWatchErrors = {
  KmsAccessDeniedException: {
    name: "KmsAccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsAccessDeniedException,
  },
  KmsKeyDisabledException: {
    name: "KmsKeyDisabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsKeyDisabledException,
  },
  KmsKeyNotFoundException: {
    name: "KmsKeyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsKeyNotFoundException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  ResourceNotFound: {
    name: "ResourceNotFound",
    code: "ResourceNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFound,
  },
  ResourceConflict: {
    name: "ResourceConflict",
    code: "ResourceConflict",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceConflict,
  },
  InvalidParameterCombinationException: {
    name: "InvalidParameterCombinationException",
    code: "InvalidParameterCombination",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterCombinationException,
  },
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    code: "InvalidParameterValue",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterValueException,
  },
  MissingRequiredParameterException: {
    name: "MissingRequiredParameterException",
    code: "MissingParameter",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingRequiredParameterException,
  },
  InternalServiceFault: {
    name: "InternalServiceFault",
    code: "InternalServiceError",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServiceFault,
  },
  InvalidNextToken: {
    name: "InvalidNextToken",
    code: "InvalidNextToken",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNextToken,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    code: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  DashboardNotFoundError: {
    name: "DashboardNotFoundError",
    code: "ResourceNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DashboardNotFoundError,
  },
  LimitExceededFault: {
    name: "LimitExceededFault",
    code: "LimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededFault,
  },
  DashboardInvalidInputError: {
    name: "DashboardInvalidInputError",
    code: "InvalidParameterInput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DashboardInvalidInputError,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    code: "ConcurrentModificationException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  InvalidFormatFault: {
    name: "InvalidFormatFault",
    code: "InvalidFormat",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidFormatFault,
  },
  ValidationException: {
    name: "ValidationException",
    code: "ValidationError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
};

const associateDatasetKmsKeyOperation = {
  name: "AssociateDatasetKmsKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.AssociateDatasetKmsKey",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateDatasetKmsKeyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: AssociateDatasetKmsKeyInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.KmsAccessDeniedException,
    cloudWatchErrors.KmsKeyDisabledException,
    cloudWatchErrors.KmsKeyNotFoundException,
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.ConflictException,
  ],
} as const;

const createResourceMetricsConfigurationOperation = {
  name: "CreateResourceMetricsConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "GraniteServiceVersion20100801.CreateResourceMetricsConfiguration",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateResourceMetricsConfigurationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateResourceMetricsConfigurationInput,
  output: CreateResourceMetricsConfigurationOutput,
  errors: [
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.ConflictException,
  ],
} as const;

const deleteAlarmMuteRuleOperation = {
  name: "DeleteAlarmMuteRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DeleteAlarmMuteRule",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAlarmMuteRuleInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteAlarmMuteRuleInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [],
} as const;

const deleteAlarmsOperation = {
  name: "DeleteAlarms",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DeleteAlarms",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAlarmsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteAlarmsInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.ResourceNotFound,
    cloudWatchErrors.ResourceConflict,
  ],
} as const;

const deleteAnomalyDetectorOperation = {
  name: "DeleteAnomalyDetector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DeleteAnomalyDetector",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAnomalyDetectorInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteAnomalyDetectorInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterCombinationException,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const deleteDashboardsOperation = {
  name: "DeleteDashboards",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DeleteDashboards",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDashboardsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteDashboardsInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.ConflictException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const deleteInsightRulesOperation = {
  name: "DeleteInsightRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DeleteInsightRules",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteInsightRulesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteInsightRulesInput,
  output: DeleteInsightRulesOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
  ],
} as const;

const deleteMetricStreamOperation = {
  name: "DeleteMetricStream",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DeleteMetricStream",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteMetricStreamInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteMetricStreamInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const deleteResourceMetricsConfigurationOperation = {
  name: "DeleteResourceMetricsConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "GraniteServiceVersion20100801.DeleteResourceMetricsConfiguration",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourceMetricsConfigurationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteResourceMetricsConfigurationInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [cloudWatchErrors.ResourceNotFoundException],
} as const;

const describeAlarmContributorsOperation = {
  name: "DescribeAlarmContributors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarmContributors",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeAlarmContributorsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeAlarmContributorsInput,
  output: DescribeAlarmContributorsOutput,
  errors: [
    cloudWatchErrors.InvalidNextToken,
    cloudWatchErrors.ResourceNotFoundException,
  ],
} as const;

const describeAlarmHistoryOperation = {
  name: "DescribeAlarmHistory",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarmHistory",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AlarmHistoryItems",
    pageSize: "MaxRecords",
  },
  requestFields: {
    payload: DescribeAlarmHistoryInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeAlarmHistoryInput,
  output: DescribeAlarmHistoryOutput,
  errors: [cloudWatchErrors.InvalidNextToken],
} as const;

const describeAlarmsOperation = {
  name: "DescribeAlarms",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarms",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxRecords",
  },
  requestFields: {
    payload: DescribeAlarmsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeAlarmsInput,
  output: DescribeAlarmsOutput,
  errors: [cloudWatchErrors.InvalidNextToken],
} as const;

const describeAlarmsForMetricOperation = {
  name: "DescribeAlarmsForMetric",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarmsForMetric",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeAlarmsForMetricInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeAlarmsForMetricInput,
  output: DescribeAlarmsForMetricOutput,
  errors: [],
} as const;

const describeAnomalyDetectorsOperation = {
  name: "DescribeAnomalyDetectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DescribeAnomalyDetectors",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AnomalyDetectors",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeAnomalyDetectorsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeAnomalyDetectorsInput,
  output: DescribeAnomalyDetectorsOutput,
  errors: [
    cloudWatchErrors.InvalidNextToken,
    cloudWatchErrors.InvalidParameterCombinationException,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const describeInsightRulesOperation = {
  name: "DescribeInsightRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DescribeInsightRules",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeInsightRulesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeInsightRulesInput,
  output: DescribeInsightRulesOutput,
  errors: [cloudWatchErrors.InvalidNextToken],
} as const;

const disableAlarmActionsOperation = {
  name: "DisableAlarmActions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DisableAlarmActions",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableAlarmActionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DisableAlarmActionsInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [],
} as const;

const disableInsightRulesOperation = {
  name: "DisableInsightRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DisableInsightRules",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableInsightRulesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DisableInsightRulesInput,
  output: DisableInsightRulesOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
  ],
} as const;

const disassociateDatasetKmsKeyOperation = {
  name: "DisassociateDatasetKmsKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.DisassociateDatasetKmsKey",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateDatasetKmsKeyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DisassociateDatasetKmsKeyInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.ConflictException,
  ],
} as const;

const enableAlarmActionsOperation = {
  name: "EnableAlarmActions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.EnableAlarmActions",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableAlarmActionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: EnableAlarmActionsInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [],
} as const;

const enableInsightRulesOperation = {
  name: "EnableInsightRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.EnableInsightRules",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableInsightRulesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: EnableInsightRulesInput,
  output: EnableInsightRulesOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.LimitExceededException,
    cloudWatchErrors.MissingRequiredParameterException,
  ],
} as const;

const getAlarmMuteRuleOperation = {
  name: "GetAlarmMuteRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetAlarmMuteRule",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetAlarmMuteRuleInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetAlarmMuteRuleInput,
  output: GetAlarmMuteRuleOutput,
  errors: [cloudWatchErrors.ResourceNotFoundException],
} as const;

const getDashboardOperation = {
  name: "GetDashboard",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetDashboard",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDashboardInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetDashboardInput,
  output: GetDashboardOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.DashboardNotFoundError,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const getDatasetOperation = {
  name: "GetDataset",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetDataset",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDatasetInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetDatasetInput,
  output: GetDatasetOutput,
  errors: [cloudWatchErrors.ResourceNotFoundException],
} as const;

const getInsightRuleReportOperation = {
  name: "GetInsightRuleReport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetInsightRuleReport",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetInsightRuleReportInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetInsightRuleReportInput,
  output: GetInsightRuleReportOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.ResourceNotFoundException,
  ],
} as const;

const getMetricDataOperation = {
  name: "GetMetricData",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetMetricData",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxDatapoints",
  },
  requestFields: {
    payload: GetMetricDataInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetMetricDataInput,
  output: GetMetricDataOutput,
  errors: [cloudWatchErrors.InvalidNextToken],
} as const;

const getMetricStatisticsOperation = {
  name: "GetMetricStatistics",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetMetricStatistics",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetMetricStatisticsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetMetricStatisticsInput,
  output: GetMetricStatisticsOutput,
  errors: [
    cloudWatchErrors.InvalidParameterCombinationException,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const getMetricStreamOperation = {
  name: "GetMetricStream",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetMetricStream",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetMetricStreamInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetMetricStreamInput,
  output: GetMetricStreamOutput,
  errors: [
    cloudWatchErrors.InvalidParameterCombinationException,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const getMetricWidgetImageOperation = {
  name: "GetMetricWidgetImage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetMetricWidgetImage",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetMetricWidgetImageInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetMetricWidgetImageInput,
  output: GetMetricWidgetImageOutput,
  errors: [],
} as const;

const getOTelEnrichmentOperation = {
  name: "GetOTelEnrichment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.GetOTelEnrichment",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetOTelEnrichmentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetOTelEnrichmentInput,
  output: GetOTelEnrichmentOutput,
  errors: [],
} as const;

const getResourceMetricsConfigurationOperation = {
  name: "GetResourceMetricsConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "GraniteServiceVersion20100801.GetResourceMetricsConfiguration",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourceMetricsConfigurationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetResourceMetricsConfigurationInput,
  output: GetResourceMetricsConfigurationOutput,
  errors: [cloudWatchErrors.ResourceNotFoundException],
} as const;

const listAlarmMuteRulesOperation = {
  name: "ListAlarmMuteRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.ListAlarmMuteRules",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AlarmMuteRuleSummaries",
    pageSize: "MaxRecords",
  },
  requestFields: {
    payload: ListAlarmMuteRulesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListAlarmMuteRulesInput,
  output: ListAlarmMuteRulesOutput,
  errors: [
    cloudWatchErrors.InvalidNextToken,
    cloudWatchErrors.ResourceNotFoundException,
  ],
} as const;

const listDashboardsOperation = {
  name: "ListDashboards",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.ListDashboards",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "DashboardEntries",
  },
  requestFields: {
    payload: ListDashboardsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListDashboardsInput,
  output: ListDashboardsOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const listManagedInsightRulesOperation = {
  name: "ListManagedInsightRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.ListManagedInsightRules",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListManagedInsightRulesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListManagedInsightRulesInput,
  output: ListManagedInsightRulesOutput,
  errors: [
    cloudWatchErrors.InvalidNextToken,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
  ],
} as const;

const listMetricStreamsOperation = {
  name: "ListMetricStreams",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.ListMetricStreams",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListMetricStreamsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListMetricStreamsInput,
  output: ListMetricStreamsOutput,
  errors: [
    cloudWatchErrors.InvalidNextToken,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const listMetricsOperation = {
  name: "ListMetrics",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.ListMetrics",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: ListMetricsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListMetricsInput,
  output: ListMetricsOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.ListTagsForResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListTagsForResourceInput,
  output: ListTagsForResourceOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const putAlarmMuteRuleOperation = {
  name: "PutAlarmMuteRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutAlarmMuteRule",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAlarmMuteRuleInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutAlarmMuteRuleInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [cloudWatchErrors.LimitExceededFault],
} as const;

const putAnomalyDetectorOperation = {
  name: "PutAnomalyDetector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutAnomalyDetector",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAnomalyDetectorInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutAnomalyDetectorInput,
  output: PutAnomalyDetectorOutput,
  errors: [
    cloudWatchErrors.InvalidParameterCombinationException,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.LimitExceededException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const putCompositeAlarmOperation = {
  name: "PutCompositeAlarm",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutCompositeAlarm",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutCompositeAlarmInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutCompositeAlarmInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [cloudWatchErrors.LimitExceededFault],
} as const;

const putDashboardOperation = {
  name: "PutDashboard",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutDashboard",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDashboardInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutDashboardInput,
  output: PutDashboardOutput,
  errors: [
    cloudWatchErrors.DashboardInvalidInputError,
    cloudWatchErrors.ConflictException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const putInsightRuleOperation = {
  name: "PutInsightRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutInsightRule",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutInsightRuleInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutInsightRuleInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.LimitExceededException,
    cloudWatchErrors.MissingRequiredParameterException,
  ],
} as const;

const putLogAlarmOperation = {
  name: "PutLogAlarm",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutLogAlarm",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutLogAlarmInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutLogAlarmInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.LimitExceededFault,
    cloudWatchErrors.ResourceConflict,
  ],
} as const;

const putManagedInsightRulesOperation = {
  name: "PutManagedInsightRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutManagedInsightRules",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutManagedInsightRulesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutManagedInsightRulesInput,
  output: PutManagedInsightRulesOutput,
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
  ],
} as const;

const putMetricAlarmOperation = {
  name: "PutMetricAlarm",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutMetricAlarm",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutMetricAlarmInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutMetricAlarmInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [cloudWatchErrors.LimitExceededFault],
} as const;

const putMetricDataOperation = {
  name: "PutMetricData",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutMetricData",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutMetricDataInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutMetricDataInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterCombinationException,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const putMetricStreamOperation = {
  name: "PutMetricStream",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.PutMetricStream",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutMetricStreamInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutMetricStreamInput,
  output: PutMetricStreamOutput,
  errors: [
    cloudWatchErrors.InvalidParameterCombinationException,
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.ConcurrentModificationException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const setAlarmStateOperation = {
  name: "SetAlarmState",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.SetAlarmState",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetAlarmStateInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SetAlarmStateInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidFormatFault,
    cloudWatchErrors.ResourceNotFound,
  ],
} as const;

const startMetricStreamsOperation = {
  name: "StartMetricStreams",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.StartMetricStreams",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartMetricStreamsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StartMetricStreamsInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const startOTelEnrichmentOperation = {
  name: "StartOTelEnrichment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.StartOTelEnrichment",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartOTelEnrichmentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StartOTelEnrichmentInput,
  output: StartOTelEnrichmentOutput,
  errors: [cloudWatchErrors.ValidationException],
} as const;

const stopMetricStreamsOperation = {
  name: "StopMetricStreams",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.StopMetricStreams",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopMetricStreamsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StopMetricStreamsInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.MissingRequiredParameterException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const stopOTelEnrichmentOperation = {
  name: "StopOTelEnrichment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.StopOTelEnrichment",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopOTelEnrichmentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StopOTelEnrichmentInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.TagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.ConflictException,
    cloudWatchErrors.ConcurrentModificationException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.UntagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    cloudWatchErrors.InvalidParameterValueException,
    cloudWatchErrors.ResourceNotFoundException,
    cloudWatchErrors.ConflictException,
    cloudWatchErrors.ConcurrentModificationException,
    cloudWatchErrors.InternalServiceFault,
  ],
} as const;

const updateOTelEnrichmentOperation = {
  name: "UpdateOTelEnrichment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "GraniteServiceVersion20100801.UpdateOTelEnrichment",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateOTelEnrichmentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateOTelEnrichmentInput,
  output: UpdateOTelEnrichmentOutput,
  errors: [
    cloudWatchErrors.ValidationException,
    cloudWatchErrors.ResourceNotFoundException,
  ],
} as const;

const updateResourceMetricsConfigurationOperation = {
  name: "UpdateResourceMetricsConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "GraniteServiceVersion20100801.UpdateResourceMetricsConfiguration",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateResourceMetricsConfigurationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateResourceMetricsConfigurationInput,
  output: UpdateResourceMetricsConfigurationOutput,
  errors: [cloudWatchErrors.ResourceNotFoundException],
} as const;

/** The makeCloudWatchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudWatchClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudWatchService);
  const bindOperationPages = aws.bindOperationPages(cloudWatchService);
  return {
    /** Associates an Amazon Web Services Key Management Service (Amazon Web Services KMS) customer managed key with the specified dataset. After this operation completes, all data published to the dataset is encrypted at rest using the specified KMS key. Callers must have kms:Decrypt permission on the key to read the encrypted data. Success means AWS accepted the request. */
    associateDatasetKmsKey: bindOperation(associateDatasetKmsKeyOperation),
    /** Creates a resource metrics configuration for an Amazon Web Services resource. After you create a configuration, Amazon CloudWatch collects detailed metrics for that resource. */
    createResourceMetricsConfiguration: bindOperation(
      createResourceMetricsConfigurationOperation,
    ),
    /** Deletes a specific alarm mute rule. Success means AWS accepted the request. */
    deleteAlarmMuteRule: bindOperation(deleteAlarmMuteRuleOperation),
    /** Deletes the specified alarms. You can delete up to 100 alarms in one operation. However, this total can include no more than one composite alarm. For example, you could delete 99 metric alarms and one composite alarms with one operation, but you can't delete two composite alarms with one operation. Log alarms cannot be batch deleted. Success means AWS accepted the request. */
    deleteAlarms: bindOperation(deleteAlarmsOperation),
    /** Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see Deleting an anomaly detection model in the CloudWatch User Guide. Success means AWS accepted the request. */
    deleteAnomalyDetector: bindOperation(deleteAnomalyDetectorOperation),
    /** Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, the operation attempts to delete as many dashboards as possible. Success means AWS accepted the request. */
    deleteDashboards: bindOperation(deleteDashboardsOperation),
    /** Permanently deletes the specified Contributor Insights rules. */
    deleteInsightRules: bindOperation(deleteInsightRulesOperation),
    /** Permanently deletes the metric stream that you specify. Success means AWS accepted the request. */
    deleteMetricStream: bindOperation(deleteMetricStreamOperation),
    /** Deletes the resource metrics configuration for an Amazon Web Services resource. After you delete the configuration, Amazon CloudWatch stops collecting detailed metrics for the resource. Metric data that Amazon CloudWatch already collected for the resource is not deleted. Success means AWS accepted the request. */
    deleteResourceMetricsConfiguration: bindOperation(
      deleteResourceMetricsConfigurationOperation,
    ),
    /** Returns the information of the current alarm contributors that are in ALARM state. This operation returns details about the individual time series that contribute to the alarm's state. */
    describeAlarmContributors: bindOperation(
      describeAlarmContributorsOperation,
    ),
    /** Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned. This call returns one page. Use describeAlarmHistoryPages to read subsequent pages. */
    describeAlarmHistory: bindOperation(describeAlarmHistoryOperation),
    /** Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action. This call returns one page. Use describeAlarmsPages to read subsequent pages. */
    describeAlarms: bindOperation(describeAlarmsOperation),
    /** Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit. */
    describeAlarmsForMetric: bindOperation(describeAlarmsForMetricOperation),
    /** Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding METRIC_MATH to the AnomalyDetectorTypes array. This will return all metric math anomaly detectors in your account. This call returns one page. Use describeAnomalyDetectorsPages to read subsequent pages. */
    describeAnomalyDetectors: bindOperation(describeAnomalyDetectorsOperation),
    /** Returns a list of all the Contributor Insights rules in your account. This call returns one page. Use describeInsightRulesPages to read subsequent pages. */
    describeInsightRules: bindOperation(describeInsightRulesOperation),
    /** Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes. Success means AWS accepted the request. */
    disableAlarmActions: bindOperation(disableAlarmActionsOperation),
    /** Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs. */
    disableInsightRules: bindOperation(disableInsightRulesOperation),
    /** Removes the customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key association from the specified dataset. After this operation completes, data that you publish to the dataset is encrypted at rest using an Amazon Web Services owned key managed by Amazon CloudWatch. Success means AWS accepted the request. */
    disassociateDatasetKmsKey: bindOperation(
      disassociateDatasetKmsKeyOperation,
    ),
    /** Enables the actions for the specified alarms. Success means AWS accepted the request. */
    enableAlarmActions: bindOperation(enableAlarmActionsOperation),
    /** Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data. */
    enableInsightRules: bindOperation(enableInsightRulesOperation),
    /** Retrieves details for a specific alarm mute rule. */
    getAlarmMuteRule: bindOperation(getAlarmMuteRuleOperation),
    /** Displays the details of the dashboard that you specify. */
    getDashboard: bindOperation(getDashboardOperation),
    /** Returns information about the specified dataset. This includes its identifier, Amazon Resource Name (ARN), and any customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key that is currently associated with it. */
    getDataset: bindOperation(getDatasetOperation),
    /** This operation returns the time series data collected by a Contributor Insights rule. The data includes the identity and number of contributors to the log group. */
    getInsightRuleReport: bindOperation(getInsightRuleReportOperation),
    /** You can use the GetMetricData API to retrieve CloudWatch metric values. The operation can also include a CloudWatch Metrics Insights query, and one or more metric math functions. This call returns one page. Use getMetricDataPages to read subsequent pages. */
    getMetricData: bindOperation(getMetricDataOperation),
    /** Gets statistics for the specified metric. */
    getMetricStatistics: bindOperation(getMetricStatisticsOperation),
    /** Returns information about the metric stream that you specify. */
    getMetricStream: bindOperation(getMetricStreamOperation),
    /** You can use the GetMetricWidgetImage API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard. */
    getMetricWidgetImage: bindOperation(getMetricWidgetImageOperation),
    /** Returns the current status of vended metric enrichment for the account, including whether CloudWatch vended metrics are enriched with resource ARN and resource tag labels and queryable using PromQL. For the list of supported resources, see Supported Amazon Web Services infrastructure metrics. */
    getOTelEnrichment: bindOperation(getOTelEnrichmentOperation),
    /** Retrieves the current resource metrics configuration for an Amazon Web Services resource. The response includes the resource ARN, any metric selections, and the times at which the configuration was created and last updated. */
    getResourceMetricsConfiguration: bindOperation(
      getResourceMetricsConfigurationOperation,
    ),
    /** Lists alarm mute rules in your Amazon Web Services account and region. This call returns one page. Use listAlarmMuteRulesPages to read subsequent pages. */
    listAlarmMuteRules: bindOperation(listAlarmMuteRulesOperation),
    /** Returns a list of the dashboards for your account. If you include DashboardNamePrefix, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. This call returns one page. Use listDashboardsPages to read subsequent pages. */
    listDashboards: bindOperation(listDashboardsOperation),
    /** Returns a list that contains the number of managed Contributor Insights rules in your account. This call returns one page. Use listManagedInsightRulesPages to read subsequent pages. */
    listManagedInsightRules: bindOperation(listManagedInsightRulesOperation),
    /** Returns a list of metric streams in this account. This call returns one page. Use listMetricStreamsPages to read subsequent pages. */
    listMetricStreams: bindOperation(listMetricStreamsOperation),
    /** List the specified metrics. You can use the returned metrics with GetMetricData or GetMetricStatistics to get statistical data. This call returns one page. Use listMetricsPages to read subsequent pages. */
    listMetrics: bindOperation(listMetricsOperation),
    /** Displays the tags associated with a CloudWatch resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Creates or updates an alarm mute rule. Success means AWS accepted the request. */
    putAlarmMuteRule: bindOperation(putAlarmMuteRuleOperation),
    /** Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed. */
    putAnomalyDetector: bindOperation(putAnomalyDetectorOperation),
    /** Creates or updates a composite alarm. When you create a composite alarm, you specify a rule expression for the alarm that takes into account the alarm states of other alarms that you have created. The composite alarm goes into ALARM state only if all conditions of the rule are met. Success means AWS accepted the request. */
    putCompositeAlarm: bindOperation(putCompositeAlarmOperation),
    /** Creates a dashboard if it does not already exist, or updates an existing dashboard. If you update a dashboard, the entire contents are replaced with what you specify here. */
    putDashboard: bindOperation(putDashboardOperation),
    /** Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see Using Contributor Insights to Analyze High-Cardinality Data. Success means AWS accepted the request. */
    putInsightRule: bindOperation(putInsightRuleOperation),
    /** Creates or updates a log alarm. A log alarm evaluates the results of a CloudWatch Logs scheduled query against the configured threshold and comparison operator to determine its state. Success means AWS accepted the request. */
    putLogAlarm: bindOperation(putLogAlarmOperation),
    /** Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with PutInsightRule. The rules can be enabled, disabled, and deleted using EnableInsightRules, DisableInsightRules, and DeleteInsightRules. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use ListManagedInsightRules to describe all available rules. */
    putManagedInsightRules: bindOperation(putManagedInsightRulesOperation),
    /** Creates or updates an alarm and associates it with the specified metric, metric math expression, anomaly detection model, Metrics Insights query, or PromQL query. For more information about using a Metrics Insights query for an alarm, see Create alarms on Metrics Insights queries. Success means AWS accepted the request. */
    putMetricAlarm: bindOperation(putMetricAlarmOperation),
    /** Publishes metric data to Amazon CloudWatch. CloudWatch associates the data with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to ListMetrics. Success means AWS accepted the request. */
    putMetricData: bindOperation(putMetricDataOperation),
    /** Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions. */
    putMetricStream: bindOperation(putMetricStreamOperation),
    /** Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to ALARM sends an SNS message. Success means AWS accepted the request. */
    setAlarmState: bindOperation(setAlarmStateOperation),
    /** Starts the streaming of metrics for one or more of your metric streams. Success means AWS accepted the request. */
    startMetricStreams: bindOperation(startMetricStreamsOperation),
    /** Enables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. Once enabled, metrics that contain a resource identifier dimension (for example, EC2 CPUUtilization with an InstanceId dimension) are enriched with resource ARN and resource tag labels and become queryable using PromQL. */
    startOTelEnrichment: bindOperation(startOTelEnrichmentOperation),
    /** Stops the streaming of metrics for one or more of your metric streams. Success means AWS accepted the request. */
    stopMetricStreams: bindOperation(stopMetricStreamsOperation),
    /** Disables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. After disabling, these metrics are no longer enriched with resource ARN and resource tag labels, and cannot be queried using PromQL. Success means AWS accepted the request. */
    stopOTelEnrichment: bindOperation(stopOTelEnrichmentOperation),
    /** Assigns one or more tags (key-value pairs) to the specified CloudWatch resource. Currently, the only CloudWatch resources that can be tagged are alarms, dashboards, metric streams and Contributor Insights rules. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes one or more tags from the specified resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Replaces the filters that determine which CloudWatch vended metrics are enriched with resource ARN and resource tag labels for the account. Enrichment must already be running for the account. If it is not, this operation returns a ResourceNotFoundException. To start enrichment, use StartOTelEnrichment. */
    updateOTelEnrichment: bindOperation(updateOTelEnrichmentOperation),
    /** Updates the resource metrics configuration for an Amazon Web Services resource. The MetricSelections value that you provide replaces any existing metric selections for the resource; it is not merged with them. */
    updateResourceMetricsConfiguration: bindOperation(
      updateResourceMetricsConfigurationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAlarmHistoryPages: bindOperationPages(
      describeAlarmHistoryOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAlarmsPages: bindOperationPages(describeAlarmsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAnomalyDetectorsPages: bindOperationPages(
      describeAnomalyDetectorsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInsightRulesPages: bindOperationPages(
      describeInsightRulesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getMetricDataPages: bindOperationPages(getMetricDataOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAlarmMuteRulesPages: bindOperationPages(listAlarmMuteRulesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDashboardsPages: bindOperationPages(listDashboardsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listManagedInsightRulesPages: bindOperationPages(
      listManagedInsightRulesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMetricStreamsPages: bindOperationPages(listMetricStreamsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMetricsPages: bindOperationPages(listMetricsOperation),
  };
});
