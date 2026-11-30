// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type Tag = { readonly key?: string; readonly value?: string };

export const Tag = Schema.Struct({
  key: Schema.optionalKey(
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
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Tag" });

export type EncryptionType = "AWS_OWNED_KEY" | "CUSTOMER_MANAGED_KMS_KEY";

export const EncryptionType = Schema.Literals([
  "AWS_OWNED_KEY",
  "CUSTOMER_MANAGED_KMS_KEY",
]).annotate({ identifier: "EncryptionType" });

export type EncryptionConfiguration = {
  readonly kmsKeyId?: string;
  readonly kmsDataKeyReusePeriodSeconds?: number;
  readonly type: EncryptionType;
};

export const EncryptionConfiguration = Schema.Struct({
  kmsKeyId: Schema.optionalKey(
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
  kmsDataKeyReusePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
  ),
  type: EncryptionType,
}).annotate({ identifier: "EncryptionConfiguration" });

export type StateMachineType = "STANDARD" | "EXPRESS";

export const StateMachineType = Schema.Literals([
  "STANDARD",
  "EXPRESS",
]).annotate({ identifier: "StateMachineType" });

export type LogLevel = "ALL" | "ERROR" | "FATAL" | "OFF";

export const LogLevel = Schema.Literals([
  "ALL",
  "ERROR",
  "FATAL",
  "OFF",
]).annotate({ identifier: "LogLevel" });

export type CloudWatchLogsLogGroup = { readonly logGroupArn?: string };

export const CloudWatchLogsLogGroup = Schema.Struct({
  logGroupArn: Schema.optionalKey(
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
}).annotate({ identifier: "CloudWatchLogsLogGroup" });

export type LogDestination = {
  readonly cloudWatchLogsLogGroup?: CloudWatchLogsLogGroup;
};

export const LogDestination = Schema.Struct({
  cloudWatchLogsLogGroup: Schema.optionalKey(CloudWatchLogsLogGroup),
}).annotate({ identifier: "LogDestination" });

export type LoggingConfiguration = {
  readonly level?: LogLevel;
  readonly includeExecutionData?: boolean;
  readonly destinations?: globalThis.ReadonlyArray<LogDestination>;
};

export const LoggingConfiguration = Schema.Struct({
  level: Schema.optionalKey(LogLevel),
  includeExecutionData: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  destinations: Schema.optionalKey(Schema.Array(LogDestination)),
}).annotate({ identifier: "LoggingConfiguration" });

export type TracingConfiguration = { readonly enabled?: boolean };

export const TracingConfiguration = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "TracingConfiguration" });

export type ValidationExceptionReason =
  | "API_DOES_NOT_SUPPORT_LABELED_ARNS"
  | "MISSING_REQUIRED_PARAMETER"
  | "CANNOT_UPDATE_COMPLETED_MAP_RUN"
  | "INVALID_ROUTING_CONFIGURATION";

export const ValidationExceptionReason = Schema.Literals([
  "API_DOES_NOT_SUPPORT_LABELED_ARNS",
  "MISSING_REQUIRED_PARAMETER",
  "CANNOT_UPDATE_COMPLETED_MAP_RUN",
  "INVALID_ROUTING_CONFIGURATION",
]).annotate({ identifier: "ValidationExceptionReason" });

export type RoutingConfigurationListItem = {
  readonly stateMachineVersionArn: string;
  readonly weight: number;
};

export const RoutingConfigurationListItem = Schema.Struct({
  stateMachineVersionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  weight: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
}).annotate({ identifier: "RoutingConfigurationListItem" });

export type IncludedData = "ALL_DATA" | "METADATA_ONLY";

export const IncludedData = Schema.Literals([
  "ALL_DATA",
  "METADATA_ONLY",
]).annotate({ identifier: "IncludedData" });

export type ExecutionStatus =
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "TIMED_OUT"
  | "ABORTED"
  | "PENDING_REDRIVE";

export const ExecutionStatus = Schema.Literals([
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "TIMED_OUT",
  "ABORTED",
  "PENDING_REDRIVE",
]).annotate({ identifier: "ExecutionStatus" });

export type CloudWatchEventsExecutionDataDetails = {
  readonly included?: boolean;
};

export const CloudWatchEventsExecutionDataDetails = Schema.Struct({
  included: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "CloudWatchEventsExecutionDataDetails" });

export type ExecutionRedriveStatus =
  | "REDRIVABLE"
  | "NOT_REDRIVABLE"
  | "REDRIVABLE_BY_MAP_RUN";

export const ExecutionRedriveStatus = Schema.Literals([
  "REDRIVABLE",
  "NOT_REDRIVABLE",
  "REDRIVABLE_BY_MAP_RUN",
]).annotate({ identifier: "ExecutionRedriveStatus" });

export type KmsKeyState =
  | "DISABLED"
  | "PENDING_DELETION"
  | "PENDING_IMPORT"
  | "UNAVAILABLE"
  | "CREATING";

export const KmsKeyState = Schema.Literals([
  "DISABLED",
  "PENDING_DELETION",
  "PENDING_IMPORT",
  "UNAVAILABLE",
  "CREATING",
]).annotate({ identifier: "KmsKeyState" });

export type MapRunStatus = "RUNNING" | "SUCCEEDED" | "FAILED" | "ABORTED";

export const MapRunStatus = Schema.Literals([
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "ABORTED",
]).annotate({ identifier: "MapRunStatus" });

export type MapRunItemCounts = {
  readonly pending: number;
  readonly running: number;
  readonly succeeded: number;
  readonly failed: number;
  readonly timedOut: number;
  readonly aborted: number;
  readonly total: number;
  readonly resultsWritten: number;
  readonly failuresNotRedrivable?: number;
  readonly pendingRedrive?: number;
};

export const MapRunItemCounts = Schema.Struct({
  pending: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  running: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  succeeded: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  failed: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  timedOut: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  aborted: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  total: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  resultsWritten: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  failuresNotRedrivable: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingRedrive: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "MapRunItemCounts" });

export type MapRunExecutionCounts = {
  readonly pending: number;
  readonly running: number;
  readonly succeeded: number;
  readonly failed: number;
  readonly timedOut: number;
  readonly aborted: number;
  readonly total: number;
  readonly resultsWritten: number;
  readonly failuresNotRedrivable?: number;
  readonly pendingRedrive?: number;
};

export const MapRunExecutionCounts = Schema.Struct({
  pending: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  running: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  succeeded: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  failed: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  timedOut: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  aborted: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  total: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  resultsWritten: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  failuresNotRedrivable: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingRedrive: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "MapRunExecutionCounts" });

export type StateMachineStatus = "ACTIVE" | "DELETING";

export const StateMachineStatus = Schema.Literals([
  "ACTIVE",
  "DELETING",
]).annotate({ identifier: "StateMachineStatus" });

export type VariableReferences = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const VariableReferences = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String.annotate({ format: "password" })),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "VariableReferences",
    }),
  );

export type HistoryEventType =
  | "ActivityFailed"
  | "ActivityScheduled"
  | "ActivityScheduleFailed"
  | "ActivityStarted"
  | "ActivitySucceeded"
  | "ActivityTimedOut"
  | "ChoiceStateEntered"
  | "ChoiceStateExited"
  | "ExecutionAborted"
  | "ExecutionFailed"
  | "ExecutionStarted"
  | "ExecutionSucceeded"
  | "ExecutionTimedOut"
  | "FailStateEntered"
  | "LambdaFunctionFailed"
  | "LambdaFunctionScheduled"
  | "LambdaFunctionScheduleFailed"
  | "LambdaFunctionStarted"
  | "LambdaFunctionStartFailed"
  | "LambdaFunctionSucceeded"
  | "LambdaFunctionTimedOut"
  | "MapIterationAborted"
  | "MapIterationFailed"
  | "MapIterationStarted"
  | "MapIterationSucceeded"
  | "MapStateAborted"
  | "MapStateEntered"
  | "MapStateExited"
  | "MapStateFailed"
  | "MapStateStarted"
  | "MapStateSucceeded"
  | "ParallelStateAborted"
  | "ParallelStateEntered"
  | "ParallelStateExited"
  | "ParallelStateFailed"
  | "ParallelStateStarted"
  | "ParallelStateSucceeded"
  | "PassStateEntered"
  | "PassStateExited"
  | "SucceedStateEntered"
  | "SucceedStateExited"
  | "TaskFailed"
  | "TaskScheduled"
  | "TaskStarted"
  | "TaskStartFailed"
  | "TaskStateAborted"
  | "TaskStateEntered"
  | "TaskStateExited"
  | "TaskSubmitFailed"
  | "TaskSubmitted"
  | "TaskSucceeded"
  | "TaskTimedOut"
  | "WaitStateAborted"
  | "WaitStateEntered"
  | "WaitStateExited"
  | "MapRunAborted"
  | "MapRunFailed"
  | "MapRunStarted"
  | "MapRunSucceeded"
  | "ExecutionRedriven"
  | "MapRunRedriven"
  | "EvaluationFailed";

export const HistoryEventType = Schema.Literals([
  "ActivityFailed",
  "ActivityScheduled",
  "ActivityScheduleFailed",
  "ActivityStarted",
  "ActivitySucceeded",
  "ActivityTimedOut",
  "ChoiceStateEntered",
  "ChoiceStateExited",
  "ExecutionAborted",
  "ExecutionFailed",
  "ExecutionStarted",
  "ExecutionSucceeded",
  "ExecutionTimedOut",
  "FailStateEntered",
  "LambdaFunctionFailed",
  "LambdaFunctionScheduled",
  "LambdaFunctionScheduleFailed",
  "LambdaFunctionStarted",
  "LambdaFunctionStartFailed",
  "LambdaFunctionSucceeded",
  "LambdaFunctionTimedOut",
  "MapIterationAborted",
  "MapIterationFailed",
  "MapIterationStarted",
  "MapIterationSucceeded",
  "MapStateAborted",
  "MapStateEntered",
  "MapStateExited",
  "MapStateFailed",
  "MapStateStarted",
  "MapStateSucceeded",
  "ParallelStateAborted",
  "ParallelStateEntered",
  "ParallelStateExited",
  "ParallelStateFailed",
  "ParallelStateStarted",
  "ParallelStateSucceeded",
  "PassStateEntered",
  "PassStateExited",
  "SucceedStateEntered",
  "SucceedStateExited",
  "TaskFailed",
  "TaskScheduled",
  "TaskStarted",
  "TaskStartFailed",
  "TaskStateAborted",
  "TaskStateEntered",
  "TaskStateExited",
  "TaskSubmitFailed",
  "TaskSubmitted",
  "TaskSucceeded",
  "TaskTimedOut",
  "WaitStateAborted",
  "WaitStateEntered",
  "WaitStateExited",
  "MapRunAborted",
  "MapRunFailed",
  "MapRunStarted",
  "MapRunSucceeded",
  "ExecutionRedriven",
  "MapRunRedriven",
  "EvaluationFailed",
]).annotate({ identifier: "HistoryEventType" });

export type ActivityFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const ActivityFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "ActivityFailedEventDetails" });

export type ActivityScheduleFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const ActivityScheduleFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "ActivityScheduleFailedEventDetails" });

export type HistoryEventExecutionDataDetails = { readonly truncated?: boolean };

export const HistoryEventExecutionDataDetails = Schema.Struct({
  truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "HistoryEventExecutionDataDetails" });

export type ActivityScheduledEventDetails = {
  readonly resource: string;
  readonly input?: string;
  readonly inputDetails?: HistoryEventExecutionDataDetails;
  readonly timeoutInSeconds?: number;
  readonly heartbeatInSeconds?: number;
};

export const ActivityScheduledEventDetails = Schema.Struct({
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  inputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
  timeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  heartbeatInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ActivityScheduledEventDetails" });

export type ActivityStartedEventDetails = { readonly workerName?: string };

export const ActivityStartedEventDetails = Schema.Struct({
  workerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ActivityStartedEventDetails" });

export type ActivitySucceededEventDetails = {
  readonly output?: string;
  readonly outputDetails?: HistoryEventExecutionDataDetails;
};

export const ActivitySucceededEventDetails = Schema.Struct({
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
}).annotate({ identifier: "ActivitySucceededEventDetails" });

export type ActivityTimedOutEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const ActivityTimedOutEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "ActivityTimedOutEventDetails" });

export type TaskFailedEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
  readonly error?: string;
  readonly cause?: string;
};

export const TaskFailedEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "TaskFailedEventDetails" });

export type TaskCredentials = { readonly roleArn?: string };

export const TaskCredentials = Schema.Struct({
  roleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
}).annotate({ identifier: "TaskCredentials" });

export type TaskScheduledEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
  readonly region: string;
  readonly parameters: string;
  readonly timeoutInSeconds?: number;
  readonly heartbeatInSeconds?: number;
  readonly taskCredentials?: TaskCredentials;
};

export const TaskScheduledEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  region: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  parameters: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(262144).annotate({
        expected: "a string with at most 262144 code points",
      }),
    ),
  timeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  heartbeatInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  taskCredentials: Schema.optionalKey(TaskCredentials),
}).annotate({ identifier: "TaskScheduledEventDetails" });

export type TaskStartFailedEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
  readonly error?: string;
  readonly cause?: string;
};

export const TaskStartFailedEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "TaskStartFailedEventDetails" });

export type TaskStartedEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
};

export const TaskStartedEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
}).annotate({ identifier: "TaskStartedEventDetails" });

export type TaskSubmitFailedEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
  readonly error?: string;
  readonly cause?: string;
};

export const TaskSubmitFailedEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "TaskSubmitFailedEventDetails" });

export type TaskSubmittedEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
  readonly output?: string;
  readonly outputDetails?: HistoryEventExecutionDataDetails;
};

export const TaskSubmittedEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
}).annotate({ identifier: "TaskSubmittedEventDetails" });

export type TaskSucceededEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
  readonly output?: string;
  readonly outputDetails?: HistoryEventExecutionDataDetails;
};

export const TaskSucceededEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
}).annotate({ identifier: "TaskSucceededEventDetails" });

export type TaskTimedOutEventDetails = {
  readonly resourceType: string;
  readonly resource: string;
  readonly error?: string;
  readonly cause?: string;
};

export const TaskTimedOutEventDetails = Schema.Struct({
  resourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "TaskTimedOutEventDetails" });

export type ExecutionFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const ExecutionFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "ExecutionFailedEventDetails" });

export type ExecutionStartedEventDetails = {
  readonly input?: string;
  readonly inputDetails?: HistoryEventExecutionDataDetails;
  readonly roleArn?: string;
  readonly stateMachineAliasArn?: string;
  readonly stateMachineVersionArn?: string;
};

export const ExecutionStartedEventDetails = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  inputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
  roleArn: Schema.optionalKey(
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
  stateMachineAliasArn: Schema.optionalKey(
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
  stateMachineVersionArn: Schema.optionalKey(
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
}).annotate({ identifier: "ExecutionStartedEventDetails" });

export type ExecutionSucceededEventDetails = {
  readonly output?: string;
  readonly outputDetails?: HistoryEventExecutionDataDetails;
};

export const ExecutionSucceededEventDetails = Schema.Struct({
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
}).annotate({ identifier: "ExecutionSucceededEventDetails" });

export type ExecutionAbortedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const ExecutionAbortedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "ExecutionAbortedEventDetails" });

export type ExecutionTimedOutEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const ExecutionTimedOutEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "ExecutionTimedOutEventDetails" });

export type ExecutionRedrivenEventDetails = { readonly redriveCount?: number };

export const ExecutionRedrivenEventDetails = Schema.Struct({
  redriveCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ExecutionRedrivenEventDetails" });

export type MapStateStartedEventDetails = { readonly length?: number };

export const MapStateStartedEventDetails = Schema.Struct({
  length: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "MapStateStartedEventDetails" });

export type MapIterationEventDetails = {
  readonly name?: string;
  readonly index?: number;
};

export const MapIterationEventDetails = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  index: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "MapIterationEventDetails" });

export type LambdaFunctionFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const LambdaFunctionFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "LambdaFunctionFailedEventDetails" });

export type LambdaFunctionScheduleFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const LambdaFunctionScheduleFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "LambdaFunctionScheduleFailedEventDetails" });

export type LambdaFunctionScheduledEventDetails = {
  readonly resource: string;
  readonly input?: string;
  readonly inputDetails?: HistoryEventExecutionDataDetails;
  readonly timeoutInSeconds?: number;
  readonly taskCredentials?: TaskCredentials;
};

export const LambdaFunctionScheduledEventDetails = Schema.Struct({
  resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  inputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
  timeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  taskCredentials: Schema.optionalKey(TaskCredentials),
}).annotate({ identifier: "LambdaFunctionScheduledEventDetails" });

export type LambdaFunctionStartFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const LambdaFunctionStartFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "LambdaFunctionStartFailedEventDetails" });

export type LambdaFunctionSucceededEventDetails = {
  readonly output?: string;
  readonly outputDetails?: HistoryEventExecutionDataDetails;
};

export const LambdaFunctionSucceededEventDetails = Schema.Struct({
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
}).annotate({ identifier: "LambdaFunctionSucceededEventDetails" });

export type LambdaFunctionTimedOutEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const LambdaFunctionTimedOutEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "LambdaFunctionTimedOutEventDetails" });

export type StateEnteredEventDetails = {
  readonly name: string;
  readonly input?: string;
  readonly inputDetails?: HistoryEventExecutionDataDetails;
};

export const StateEnteredEventDetails = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  inputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
}).annotate({ identifier: "StateEnteredEventDetails" });

export type AssignedVariables = { readonly [x: string]: string };

export const AssignedVariables = Schema.Record(
  Schema.String,
  Schema.String.annotate({ format: "password" }),
).check(
  Schema.isPropertyNames(
    Schema.String.annotate({ format: "password" }),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "AssignedVariables",
  }),
);

export type AssignedVariablesDetails = { readonly truncated?: boolean };

export const AssignedVariablesDetails = Schema.Struct({
  truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "AssignedVariablesDetails" });

export type StateExitedEventDetails = {
  readonly name: string;
  readonly output?: string;
  readonly outputDetails?: HistoryEventExecutionDataDetails;
  readonly assignedVariables?: AssignedVariables;
  readonly assignedVariablesDetails?: AssignedVariablesDetails;
};

export const StateExitedEventDetails = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
  assignedVariables: Schema.optionalKey(AssignedVariables),
  assignedVariablesDetails: Schema.optionalKey(AssignedVariablesDetails),
}).annotate({ identifier: "StateExitedEventDetails" });

export type MapRunStartedEventDetails = { readonly mapRunArn?: string };

export const MapRunStartedEventDetails = Schema.Struct({
  mapRunArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
}).annotate({ identifier: "MapRunStartedEventDetails" });

export type MapRunFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
};

export const MapRunFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "MapRunFailedEventDetails" });

export type MapRunRedrivenEventDetails = {
  readonly mapRunArn?: string;
  readonly redriveCount?: number;
};

export const MapRunRedrivenEventDetails = Schema.Struct({
  mapRunArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  redriveCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "MapRunRedrivenEventDetails" });

export type EvaluationFailedEventDetails = {
  readonly error?: string;
  readonly cause?: string;
  readonly location?: string;
  readonly state: string;
};

export const EvaluationFailedEventDetails = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  state: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
}).annotate({ identifier: "EvaluationFailedEventDetails" });

export type HistoryEvent = {
  readonly timestamp: number;
  readonly type: HistoryEventType;
  readonly id: number;
  readonly previousEventId?: number;
  readonly activityFailedEventDetails?: ActivityFailedEventDetails;
  readonly activityScheduleFailedEventDetails?: ActivityScheduleFailedEventDetails;
  readonly activityScheduledEventDetails?: ActivityScheduledEventDetails;
  readonly activityStartedEventDetails?: ActivityStartedEventDetails;
  readonly activitySucceededEventDetails?: ActivitySucceededEventDetails;
  readonly activityTimedOutEventDetails?: ActivityTimedOutEventDetails;
  readonly taskFailedEventDetails?: TaskFailedEventDetails;
  readonly taskScheduledEventDetails?: TaskScheduledEventDetails;
  readonly taskStartFailedEventDetails?: TaskStartFailedEventDetails;
  readonly taskStartedEventDetails?: TaskStartedEventDetails;
  readonly taskSubmitFailedEventDetails?: TaskSubmitFailedEventDetails;
  readonly taskSubmittedEventDetails?: TaskSubmittedEventDetails;
  readonly taskSucceededEventDetails?: TaskSucceededEventDetails;
  readonly taskTimedOutEventDetails?: TaskTimedOutEventDetails;
  readonly executionFailedEventDetails?: ExecutionFailedEventDetails;
  readonly executionStartedEventDetails?: ExecutionStartedEventDetails;
  readonly executionSucceededEventDetails?: ExecutionSucceededEventDetails;
  readonly executionAbortedEventDetails?: ExecutionAbortedEventDetails;
  readonly executionTimedOutEventDetails?: ExecutionTimedOutEventDetails;
  readonly executionRedrivenEventDetails?: ExecutionRedrivenEventDetails;
  readonly mapStateStartedEventDetails?: MapStateStartedEventDetails;
  readonly mapIterationStartedEventDetails?: MapIterationEventDetails;
  readonly mapIterationSucceededEventDetails?: MapIterationEventDetails;
  readonly mapIterationFailedEventDetails?: MapIterationEventDetails;
  readonly mapIterationAbortedEventDetails?: MapIterationEventDetails;
  readonly lambdaFunctionFailedEventDetails?: LambdaFunctionFailedEventDetails;
  readonly lambdaFunctionScheduleFailedEventDetails?: LambdaFunctionScheduleFailedEventDetails;
  readonly lambdaFunctionScheduledEventDetails?: LambdaFunctionScheduledEventDetails;
  readonly lambdaFunctionStartFailedEventDetails?: LambdaFunctionStartFailedEventDetails;
  readonly lambdaFunctionSucceededEventDetails?: LambdaFunctionSucceededEventDetails;
  readonly lambdaFunctionTimedOutEventDetails?: LambdaFunctionTimedOutEventDetails;
  readonly stateEnteredEventDetails?: StateEnteredEventDetails;
  readonly stateExitedEventDetails?: StateExitedEventDetails;
  readonly mapRunStartedEventDetails?: MapRunStartedEventDetails;
  readonly mapRunFailedEventDetails?: MapRunFailedEventDetails;
  readonly mapRunRedrivenEventDetails?: MapRunRedrivenEventDetails;
  readonly evaluationFailedEventDetails?: EvaluationFailedEventDetails;
};

export const HistoryEvent = Schema.Struct({
  timestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  type: HistoryEventType,
  id: Schema.Number.annotate({ default: 0, format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  previousEventId: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  activityFailedEventDetails: Schema.optionalKey(ActivityFailedEventDetails),
  activityScheduleFailedEventDetails: Schema.optionalKey(
    ActivityScheduleFailedEventDetails,
  ),
  activityScheduledEventDetails: Schema.optionalKey(
    ActivityScheduledEventDetails,
  ),
  activityStartedEventDetails: Schema.optionalKey(ActivityStartedEventDetails),
  activitySucceededEventDetails: Schema.optionalKey(
    ActivitySucceededEventDetails,
  ),
  activityTimedOutEventDetails: Schema.optionalKey(
    ActivityTimedOutEventDetails,
  ),
  taskFailedEventDetails: Schema.optionalKey(TaskFailedEventDetails),
  taskScheduledEventDetails: Schema.optionalKey(TaskScheduledEventDetails),
  taskStartFailedEventDetails: Schema.optionalKey(TaskStartFailedEventDetails),
  taskStartedEventDetails: Schema.optionalKey(TaskStartedEventDetails),
  taskSubmitFailedEventDetails: Schema.optionalKey(
    TaskSubmitFailedEventDetails,
  ),
  taskSubmittedEventDetails: Schema.optionalKey(TaskSubmittedEventDetails),
  taskSucceededEventDetails: Schema.optionalKey(TaskSucceededEventDetails),
  taskTimedOutEventDetails: Schema.optionalKey(TaskTimedOutEventDetails),
  executionFailedEventDetails: Schema.optionalKey(ExecutionFailedEventDetails),
  executionStartedEventDetails: Schema.optionalKey(
    ExecutionStartedEventDetails,
  ),
  executionSucceededEventDetails: Schema.optionalKey(
    ExecutionSucceededEventDetails,
  ),
  executionAbortedEventDetails: Schema.optionalKey(
    ExecutionAbortedEventDetails,
  ),
  executionTimedOutEventDetails: Schema.optionalKey(
    ExecutionTimedOutEventDetails,
  ),
  executionRedrivenEventDetails: Schema.optionalKey(
    ExecutionRedrivenEventDetails,
  ),
  mapStateStartedEventDetails: Schema.optionalKey(MapStateStartedEventDetails),
  mapIterationStartedEventDetails: Schema.optionalKey(MapIterationEventDetails),
  mapIterationSucceededEventDetails: Schema.optionalKey(
    MapIterationEventDetails,
  ),
  mapIterationFailedEventDetails: Schema.optionalKey(MapIterationEventDetails),
  mapIterationAbortedEventDetails: Schema.optionalKey(MapIterationEventDetails),
  lambdaFunctionFailedEventDetails: Schema.optionalKey(
    LambdaFunctionFailedEventDetails,
  ),
  lambdaFunctionScheduleFailedEventDetails: Schema.optionalKey(
    LambdaFunctionScheduleFailedEventDetails,
  ),
  lambdaFunctionScheduledEventDetails: Schema.optionalKey(
    LambdaFunctionScheduledEventDetails,
  ),
  lambdaFunctionStartFailedEventDetails: Schema.optionalKey(
    LambdaFunctionStartFailedEventDetails,
  ),
  lambdaFunctionSucceededEventDetails: Schema.optionalKey(
    LambdaFunctionSucceededEventDetails,
  ),
  lambdaFunctionTimedOutEventDetails: Schema.optionalKey(
    LambdaFunctionTimedOutEventDetails,
  ),
  stateEnteredEventDetails: Schema.optionalKey(StateEnteredEventDetails),
  stateExitedEventDetails: Schema.optionalKey(StateExitedEventDetails),
  mapRunStartedEventDetails: Schema.optionalKey(MapRunStartedEventDetails),
  mapRunFailedEventDetails: Schema.optionalKey(MapRunFailedEventDetails),
  mapRunRedrivenEventDetails: Schema.optionalKey(MapRunRedrivenEventDetails),
  evaluationFailedEventDetails: Schema.optionalKey(
    EvaluationFailedEventDetails,
  ),
}).annotate({ identifier: "HistoryEvent" });

export type ActivityListItem = {
  readonly activityArn: string;
  readonly name: string;
  readonly creationDate: number;
};

export const ActivityListItem = Schema.Struct({
  activityArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ActivityListItem" });

export type ExecutionRedriveFilter = "REDRIVEN" | "NOT_REDRIVEN";

export const ExecutionRedriveFilter = Schema.Literals([
  "REDRIVEN",
  "NOT_REDRIVEN",
]).annotate({ identifier: "ExecutionRedriveFilter" });

export type ExecutionListItem = {
  readonly executionArn: string;
  readonly stateMachineArn: string;
  readonly name: string;
  readonly status: ExecutionStatus;
  readonly startDate: number;
  readonly stopDate?: number;
  readonly mapRunArn?: string;
  readonly itemCount?: number;
  readonly stateMachineVersionArn?: string;
  readonly stateMachineAliasArn?: string;
  readonly redriveCount?: number;
  readonly redriveDate?: number;
};

export const ExecutionListItem = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  status: ExecutionStatus,
  startDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stopDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  mapRunArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  itemCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  stateMachineVersionArn: Schema.optionalKey(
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
  stateMachineAliasArn: Schema.optionalKey(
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
  redriveCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  redriveDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ExecutionListItem" });

export type MapRunListItem = {
  readonly executionArn: string;
  readonly mapRunArn: string;
  readonly stateMachineArn: string;
  readonly startDate: number;
  readonly stopDate?: number;
};

export const MapRunListItem = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  mapRunArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  startDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stopDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "MapRunListItem" });

export type StateMachineAliasListItem = {
  readonly stateMachineAliasArn: string;
  readonly creationDate: number;
};

export const StateMachineAliasListItem = Schema.Struct({
  stateMachineAliasArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "StateMachineAliasListItem" });

export type StateMachineVersionListItem = {
  readonly stateMachineVersionArn: string;
  readonly creationDate: number;
};

export const StateMachineVersionListItem = Schema.Struct({
  stateMachineVersionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "StateMachineVersionListItem" });

export type StateMachineListItem = {
  readonly stateMachineArn: string;
  readonly name: string;
  readonly type: StateMachineType;
  readonly creationDate: number;
};

export const StateMachineListItem = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  type: StateMachineType,
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "StateMachineListItem" });

export type SyncExecutionStatus = "SUCCEEDED" | "FAILED" | "TIMED_OUT";

export const SyncExecutionStatus = Schema.Literals([
  "SUCCEEDED",
  "FAILED",
  "TIMED_OUT",
]).annotate({ identifier: "SyncExecutionStatus" });

export type BillingDetails = {
  readonly billedMemoryUsedInMB?: number;
  readonly billedDurationInMilliseconds?: number;
};

export const BillingDetails = Schema.Struct({
  billedMemoryUsedInMB: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  billedDurationInMilliseconds: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "BillingDetails" });

export type InspectionLevel = "INFO" | "DEBUG" | "TRACE";

export const InspectionLevel = Schema.Literals([
  "INFO",
  "DEBUG",
  "TRACE",
]).annotate({ identifier: "InspectionLevel" });

export type MockErrorOutput = {
  readonly error?: string;
  readonly cause?: string;
};

export const MockErrorOutput = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
}).annotate({ identifier: "MockErrorOutput" });

export type MockResponseValidationMode = "STRICT" | "PRESENT" | "NONE";

export const MockResponseValidationMode = Schema.Literals([
  "STRICT",
  "PRESENT",
  "NONE",
]).annotate({ identifier: "MockResponseValidationMode" });

export type MockInput = {
  readonly result?: string;
  readonly errorOutput?: MockErrorOutput;
  readonly fieldValidationMode?: MockResponseValidationMode;
};

export const MockInput = Schema.Struct({
  result: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  errorOutput: Schema.optionalKey(MockErrorOutput),
  fieldValidationMode: Schema.optionalKey(MockResponseValidationMode),
}).annotate({ identifier: "MockInput" });

export type TestStateConfiguration = {
  readonly retrierRetryCount?: number;
  readonly errorCausedByState?: string;
  readonly mapIterationFailureCount?: number;
  readonly mapItemReaderData?: string;
};

export const TestStateConfiguration = Schema.Struct({
  retrierRetryCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  errorCausedByState: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
      ),
  ),
  mapIterationFailureCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  mapItemReaderData: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
}).annotate({ identifier: "TestStateConfiguration" });

export type InspectionDataRequest = {
  readonly protocol?: string;
  readonly method?: string;
  readonly url?: string;
  readonly headers?: string;
  readonly body?: string;
};

export const InspectionDataRequest = Schema.Struct({
  protocol: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InspectionDataRequest" });

export type InspectionDataResponse = {
  readonly protocol?: string;
  readonly statusCode?: string;
  readonly statusMessage?: string;
  readonly headers?: string;
  readonly body?: string;
};

export const InspectionDataResponse = Schema.Struct({
  protocol: Schema.optionalKey(Schema.String),
  statusCode: Schema.optionalKey(Schema.String),
  statusMessage: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InspectionDataResponse" });

export type InspectionErrorDetails = {
  readonly catchIndex?: number;
  readonly retryIndex?: number;
  readonly retryBackoffIntervalSeconds?: number;
};

export const InspectionErrorDetails = Schema.Struct({
  catchIndex: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  retryIndex: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  retryBackoffIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "InspectionErrorDetails" });

export type InspectionData = {
  readonly input?: string;
  readonly afterArguments?: string;
  readonly afterInputPath?: string;
  readonly afterParameters?: string;
  readonly result?: string;
  readonly afterResultSelector?: string;
  readonly afterResultPath?: string;
  readonly request?: InspectionDataRequest;
  readonly response?: InspectionDataResponse;
  readonly variables?: string;
  readonly errorDetails?: InspectionErrorDetails;
  readonly afterItemsPath?: string;
  readonly afterItemSelector?: string;
  readonly afterItemBatcher?: string;
  readonly afterItemsPointer?: string;
  readonly toleratedFailureCount?: number;
  readonly toleratedFailurePercentage?: number;
  readonly maxConcurrency?: number;
};

export const InspectionData = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterArguments: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterInputPath: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterParameters: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  result: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterResultSelector: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterResultPath: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  request: Schema.optionalKey(InspectionDataRequest),
  response: Schema.optionalKey(InspectionDataResponse),
  variables: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  errorDetails: Schema.optionalKey(InspectionErrorDetails),
  afterItemsPath: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterItemSelector: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterItemBatcher: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  afterItemsPointer: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  toleratedFailureCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  toleratedFailurePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "float" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  maxConcurrency: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ format: "password", identifier: "InspectionData" });

export type TestExecutionStatus =
  | "SUCCEEDED"
  | "FAILED"
  | "RETRIABLE"
  | "CAUGHT_ERROR";

export const TestExecutionStatus = Schema.Literals([
  "SUCCEEDED",
  "FAILED",
  "RETRIABLE",
  "CAUGHT_ERROR",
]).annotate({ identifier: "TestExecutionStatus" });

export type ValidateStateMachineDefinitionSeverity = "ERROR" | "WARNING";

export const ValidateStateMachineDefinitionSeverity = Schema.Literals([
  "ERROR",
  "WARNING",
]).annotate({ identifier: "ValidateStateMachineDefinitionSeverity" });

export type ValidateStateMachineDefinitionResultCode = "OK" | "FAIL";

export const ValidateStateMachineDefinitionResultCode = Schema.Literals([
  "OK",
  "FAIL",
]).annotate({ identifier: "ValidateStateMachineDefinitionResultCode" });

export type ValidateStateMachineDefinitionDiagnostic = {
  readonly severity: ValidateStateMachineDefinitionSeverity;
  readonly code: string;
  readonly message: string;
  readonly location?: string;
};

export const ValidateStateMachineDefinitionDiagnostic = Schema.Struct({
  severity: ValidateStateMachineDefinitionSeverity,
  code: Schema.String.annotate({ format: "password" }),
  message: Schema.String.annotate({ format: "password" }),
  location: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
}).annotate({ identifier: "ValidateStateMachineDefinitionDiagnostic" });

export type CreateActivityInput = {
  readonly name: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const CreateActivityInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Tag)),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type CreateActivityOutput = {
  readonly activityArn: string;
  readonly creationDate: number;
};

export const CreateActivityOutput = Schema.Struct({
  activityArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type ActivityAlreadyExists = { readonly message?: string };

export const ActivityAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ActivityLimitExceeded = { readonly message?: string };

export const ActivityLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidEncryptionConfiguration = { readonly message?: string };

export const InvalidEncryptionConfiguration = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidName = { readonly message?: string };

export const InvalidName = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsAccessDeniedException = { readonly message?: string };

export const KmsAccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsThrottlingException = { readonly message?: string };

export const KmsThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyTags = {
  readonly message?: string;
  readonly resourceName?: string;
};

export const TooManyTags = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  resourceName: Schema.optionalKey(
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
});

export type CreateStateMachineInput = {
  readonly name: string;
  readonly definition: string;
  readonly roleArn: string;
  readonly type?: StateMachineType;
  readonly loggingConfiguration?: LoggingConfiguration;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly tracingConfiguration?: TracingConfiguration;
  readonly publish?: boolean;
  readonly versionDescription?: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const CreateStateMachineInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  definition: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1048576).annotate({
        expected: "a string with at most 1048576 code points",
      }),
    ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  type: Schema.optionalKey(StateMachineType),
  loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  tags: Schema.optionalKey(Schema.Array(Tag)),
  tracingConfiguration: Schema.optionalKey(TracingConfiguration),
  publish: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  versionDescription: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type CreateStateMachineOutput = {
  readonly stateMachineArn: string;
  readonly creationDate: number;
  readonly stateMachineVersionArn?: string;
};

export const CreateStateMachineOutput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stateMachineVersionArn: Schema.optionalKey(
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
});

export type InvalidArn = { readonly message?: string };

export const InvalidArn = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDefinition = { readonly message?: string };

export const InvalidDefinition = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidLoggingConfiguration = { readonly message?: string };

export const InvalidLoggingConfiguration = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTracingConfiguration = { readonly message?: string };

export const InvalidTracingConfiguration = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineAlreadyExists = { readonly message?: string };

export const StateMachineAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineDeleting = { readonly message?: string };

export const StateMachineDeleting = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineLimitExceeded = { readonly message?: string };

export const StateMachineLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineTypeNotSupported = { readonly message?: string };

export const StateMachineTypeNotSupported = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ValidationException = {
  readonly message?: string;
  readonly reason?: ValidationExceptionReason;
};

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(ValidationExceptionReason),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateStateMachineAliasInput = {
  readonly description?: string;
  readonly name: string;
  readonly routingConfiguration: globalThis.ReadonlyArray<RoutingConfigurationListItem>;
};

export const CreateStateMachineAliasInput = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?=.*[a-zA-Z_\\-\\.])[a-zA-Z0-9_\\-\\.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?=.*[a-zA-Z_\\-\\.])[a-zA-Z0-9_\\-\\.]+$",
      }),
    ),
  routingConfiguration: Schema.Array(RoutingConfigurationListItem)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
});

export type CreateStateMachineAliasOutput = {
  readonly stateMachineAliasArn: string;
  readonly creationDate: number;
};

export const CreateStateMachineAliasOutput = Schema.Struct({
  stateMachineAliasArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type ServiceQuotaExceededException = { readonly message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFound = {
  readonly message?: string;
  readonly resourceName?: string;
};

export const ResourceNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  resourceName: Schema.optionalKey(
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
});

export type DeleteActivityInput = { readonly activityArn: string };

export const DeleteActivityInput = Schema.Struct({
  activityArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DeleteStateMachineInput = { readonly stateMachineArn: string };

export const DeleteStateMachineInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DeleteStateMachineAliasInput = {
  readonly stateMachineAliasArn: string;
};

export const DeleteStateMachineAliasInput = Schema.Struct({
  stateMachineAliasArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DeleteStateMachineVersionInput = {
  readonly stateMachineVersionArn: string;
};

export const DeleteStateMachineVersionInput = Schema.Struct({
  stateMachineVersionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
});

export type DescribeActivityInput = { readonly activityArn: string };

export const DescribeActivityInput = Schema.Struct({
  activityArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DescribeActivityOutput = {
  readonly activityArn: string;
  readonly name: string;
  readonly creationDate: number;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const DescribeActivityOutput = Schema.Struct({
  activityArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type ActivityDoesNotExist = { readonly message?: string };

export const ActivityDoesNotExist = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeExecutionInput = {
  readonly executionArn: string;
  readonly includedData?: IncludedData;
};

export const DescribeExecutionInput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  includedData: Schema.optionalKey(IncludedData),
});

export type DescribeExecutionOutput = {
  readonly executionArn: string;
  readonly stateMachineArn: string;
  readonly name?: string;
  readonly status: ExecutionStatus;
  readonly startDate: number;
  readonly stopDate?: number;
  readonly input?: string;
  readonly inputDetails?: CloudWatchEventsExecutionDataDetails;
  readonly output?: string;
  readonly outputDetails?: CloudWatchEventsExecutionDataDetails;
  readonly traceHeader?: string;
  readonly mapRunArn?: string;
  readonly error?: string;
  readonly cause?: string;
  readonly stateMachineVersionArn?: string;
  readonly stateMachineAliasArn?: string;
  readonly redriveCount?: number;
  readonly redriveDate?: number;
  readonly redriveStatus?: ExecutionRedriveStatus;
  readonly redriveStatusReason?: string;
};

export const DescribeExecutionOutput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  status: ExecutionStatus,
  startDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stopDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  inputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
  traceHeader: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")).annotate({
          expected: "a string matching the RegExp ^\\p{ASCII}*$",
        }),
      ),
  ),
  mapRunArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
  stateMachineVersionArn: Schema.optionalKey(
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
  stateMachineAliasArn: Schema.optionalKey(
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
  redriveCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  redriveDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  redriveStatus: Schema.optionalKey(ExecutionRedriveStatus),
  redriveStatusReason: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
});

export type ExecutionDoesNotExist = { readonly message?: string };

export const ExecutionDoesNotExist = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsInvalidStateException = {
  readonly kmsKeyState?: KmsKeyState;
  readonly message?: string;
};

export const KmsInvalidStateException = Schema.Struct({
  kmsKeyState: Schema.optionalKey(KmsKeyState),
  message: Schema.optionalKey(Schema.String),
});

export type DescribeMapRunInput = { readonly mapRunArn: string };

export const DescribeMapRunInput = Schema.Struct({
  mapRunArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
});

export type DescribeMapRunOutput = {
  readonly mapRunArn: string;
  readonly executionArn: string;
  readonly status: MapRunStatus;
  readonly startDate: number;
  readonly stopDate?: number;
  readonly maxConcurrency: number;
  readonly toleratedFailurePercentage: number;
  readonly toleratedFailureCount: number;
  readonly itemCounts: MapRunItemCounts;
  readonly executionCounts: MapRunExecutionCounts;
  readonly redriveCount?: number;
  readonly redriveDate?: number;
};

export const DescribeMapRunOutput = Schema.Struct({
  mapRunArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  status: MapRunStatus,
  startDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stopDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  maxConcurrency: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  toleratedFailurePercentage: Schema.Number.annotate({
    default: 0,
    format: "float",
  })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  toleratedFailureCount: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  itemCounts: MapRunItemCounts,
  executionCounts: MapRunExecutionCounts,
  redriveCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  redriveDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeStateMachineInput = {
  readonly stateMachineArn: string;
  readonly includedData?: IncludedData;
};

export const DescribeStateMachineInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  includedData: Schema.optionalKey(IncludedData),
});

export type DescribeStateMachineOutput = {
  readonly stateMachineArn: string;
  readonly name: string;
  readonly status?: StateMachineStatus;
  readonly definition: string;
  readonly roleArn: string;
  readonly type: StateMachineType;
  readonly creationDate: number;
  readonly loggingConfiguration?: LoggingConfiguration;
  readonly tracingConfiguration?: TracingConfiguration;
  readonly label?: string;
  readonly revisionId?: string;
  readonly description?: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly variableReferences?: VariableReferences;
};

export const DescribeStateMachineOutput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  status: Schema.optionalKey(StateMachineStatus),
  definition: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1048576).annotate({
        expected: "a string with at most 1048576 code points",
      }),
    ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  type: StateMachineType,
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  tracingConfiguration: Schema.optionalKey(TracingConfiguration),
  label: Schema.optionalKey(Schema.String),
  revisionId: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  variableReferences: Schema.optionalKey(VariableReferences),
});

export type StateMachineDoesNotExist = { readonly message?: string };

export const StateMachineDoesNotExist = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeStateMachineAliasInput = {
  readonly stateMachineAliasArn: string;
};

export const DescribeStateMachineAliasInput = Schema.Struct({
  stateMachineAliasArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DescribeStateMachineAliasOutput = {
  readonly stateMachineAliasArn?: string;
  readonly name?: string;
  readonly description?: string;
  readonly routingConfiguration?: globalThis.ReadonlyArray<RoutingConfigurationListItem>;
  readonly creationDate?: number;
  readonly updateDate?: number;
};

export const DescribeStateMachineAliasOutput = Schema.Struct({
  stateMachineAliasArn: Schema.optionalKey(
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
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  routingConfiguration: Schema.optionalKey(
    Schema.Array(RoutingConfigurationListItem)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  creationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updateDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeStateMachineForExecutionInput = {
  readonly executionArn: string;
  readonly includedData?: IncludedData;
};

export const DescribeStateMachineForExecutionInput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  includedData: Schema.optionalKey(IncludedData),
});

export type DescribeStateMachineForExecutionOutput = {
  readonly stateMachineArn: string;
  readonly name: string;
  readonly definition: string;
  readonly roleArn: string;
  readonly updateDate: number;
  readonly loggingConfiguration?: LoggingConfiguration;
  readonly tracingConfiguration?: TracingConfiguration;
  readonly mapRunArn?: string;
  readonly label?: string;
  readonly revisionId?: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly variableReferences?: VariableReferences;
};

export const DescribeStateMachineForExecutionOutput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  definition: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1048576).annotate({
        expected: "a string with at most 1048576 code points",
      }),
    ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  updateDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  tracingConfiguration: Schema.optionalKey(TracingConfiguration),
  mapRunArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  label: Schema.optionalKey(Schema.String),
  revisionId: Schema.optionalKey(Schema.String),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  variableReferences: Schema.optionalKey(VariableReferences),
});

export type GetActivityTaskInput = {
  readonly activityArn: string;
  readonly workerName?: string;
};

export const GetActivityTaskInput = Schema.Struct({
  activityArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  workerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
});

export type GetActivityTaskOutput = {
  readonly taskToken?: string;
  readonly input?: string;
};

export const GetActivityTaskOutput = Schema.Struct({
  taskToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1048576).annotate({
          expected: "a string with at most 1048576 code points",
        }),
      ),
  ),
});

export type ActivityWorkerLimitExceeded = { readonly message?: string };

export const ActivityWorkerLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetExecutionHistoryInput = {
  readonly executionArn: string;
  readonly maxResults?: number;
  readonly reverseOrder?: boolean;
  readonly nextToken?: string;
  readonly includeExecutionData?: boolean;
};

export const GetExecutionHistoryInput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  reverseOrder: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  nextToken: Schema.optionalKey(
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
  includeExecutionData: Schema.optionalKey(Schema.Boolean),
});

export type GetExecutionHistoryOutput = {
  readonly events: globalThis.ReadonlyArray<HistoryEvent>;
  readonly nextToken?: string;
};

export const GetExecutionHistoryOutput = Schema.Struct({
  events: Schema.Array(HistoryEvent),
  nextToken: Schema.optionalKey(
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

export type InvalidToken = { readonly message?: string };

export const InvalidToken = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListActivitiesInput = {
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListActivitiesInput = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  nextToken: Schema.optionalKey(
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

export type ListActivitiesOutput = {
  readonly activities: globalThis.ReadonlyArray<ActivityListItem>;
  readonly nextToken?: string;
};

export const ListActivitiesOutput = Schema.Struct({
  activities: Schema.Array(ActivityListItem),
  nextToken: Schema.optionalKey(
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

export type ListExecutionsInput = {
  readonly stateMachineArn?: string;
  readonly statusFilter?: ExecutionStatus;
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly mapRunArn?: string;
  readonly redriveFilter?: ExecutionRedriveFilter;
};

export const ListExecutionsInput = Schema.Struct({
  stateMachineArn: Schema.optionalKey(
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
  statusFilter: Schema.optionalKey(ExecutionStatus),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(3096).annotate({
        expected: "a string with at most 3096 code points",
      }),
    ),
  ),
  mapRunArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  redriveFilter: Schema.optionalKey(ExecutionRedriveFilter),
});

export type ListExecutionsOutput = {
  readonly executions: globalThis.ReadonlyArray<ExecutionListItem>;
  readonly nextToken?: string;
};

export const ListExecutionsOutput = Schema.Struct({
  executions: Schema.Array(ExecutionListItem),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(3096).annotate({
        expected: "a string with at most 3096 code points",
      }),
    ),
  ),
});

export type ListMapRunsInput = {
  readonly executionArn: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListMapRunsInput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  nextToken: Schema.optionalKey(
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

export type ListMapRunsOutput = {
  readonly mapRuns: globalThis.ReadonlyArray<MapRunListItem>;
  readonly nextToken?: string;
};

export const ListMapRunsOutput = Schema.Struct({
  mapRuns: Schema.Array(MapRunListItem),
  nextToken: Schema.optionalKey(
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

export type ListStateMachineAliasesInput = {
  readonly stateMachineArn: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListStateMachineAliasesInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  nextToken: Schema.optionalKey(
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
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
});

export type ListStateMachineAliasesOutput = {
  readonly stateMachineAliases: globalThis.ReadonlyArray<StateMachineAliasListItem>;
  readonly nextToken?: string;
};

export const ListStateMachineAliasesOutput = Schema.Struct({
  stateMachineAliases: Schema.Array(StateMachineAliasListItem),
  nextToken: Schema.optionalKey(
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

export type ListStateMachineVersionsInput = {
  readonly stateMachineArn: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListStateMachineVersionsInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  nextToken: Schema.optionalKey(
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
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
});

export type ListStateMachineVersionsOutput = {
  readonly stateMachineVersions: globalThis.ReadonlyArray<StateMachineVersionListItem>;
  readonly nextToken?: string;
};

export const ListStateMachineVersionsOutput = Schema.Struct({
  stateMachineVersions: Schema.Array(StateMachineVersionListItem),
  nextToken: Schema.optionalKey(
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

export type ListStateMachinesInput = {
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListStateMachinesInput = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  nextToken: Schema.optionalKey(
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

export type ListStateMachinesOutput = {
  readonly stateMachines: globalThis.ReadonlyArray<StateMachineListItem>;
  readonly nextToken?: string;
};

export const ListStateMachinesOutput = Schema.Struct({
  stateMachines: Schema.Array(StateMachineListItem),
  nextToken: Schema.optionalKey(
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

export type ListTagsForResourceInput = { readonly resourceArn: string };

export const ListTagsForResourceInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type ListTagsForResourceOutput = {
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceOutput = Schema.Struct({
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type PublishStateMachineVersionInput = {
  readonly stateMachineArn: string;
  readonly revisionId?: string;
  readonly description?: string;
};

export const PublishStateMachineVersionInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  revisionId: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
});

export type PublishStateMachineVersionOutput = {
  readonly creationDate: number;
  readonly stateMachineVersionArn: string;
};

export const PublishStateMachineVersionOutput = Schema.Struct({
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stateMachineVersionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type RedriveExecutionInput = {
  readonly executionArn: string;
  readonly clientToken?: string;
};

export const RedriveExecutionInput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  clientToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[!-~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[!-~]+$",
        }),
      ),
  ),
});

export type RedriveExecutionOutput = { readonly redriveDate: number };

export const RedriveExecutionOutput = Schema.Struct({
  redriveDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type ExecutionLimitExceeded = { readonly message?: string };

export const ExecutionLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ExecutionNotRedrivable = { readonly message?: string };

export const ExecutionNotRedrivable = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SendTaskFailureInput = {
  readonly taskToken: string;
  readonly error?: string;
  readonly cause?: string;
};

export const SendTaskFailureInput = Schema.Struct({
  taskToken: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
});

export type TaskDoesNotExist = { readonly message?: string };

export const TaskDoesNotExist = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TaskTimedOut = { readonly message?: string };

export const TaskTimedOut = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SendTaskHeartbeatInput = { readonly taskToken: string };

export const SendTaskHeartbeatInput = Schema.Struct({
  taskToken: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
});

export type SendTaskSuccessInput = {
  readonly taskToken: string;
  readonly output: string;
};

export const SendTaskSuccessInput = Schema.Struct({
  taskToken: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  output: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(262144).annotate({
        expected: "a string with at most 262144 code points",
      }),
    ),
});

export type InvalidOutput = { readonly message?: string };

export const InvalidOutput = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartExecutionInput = {
  readonly stateMachineArn: string;
  readonly name?: string;
  readonly input?: string;
  readonly traceHeader?: string;
};

export const StartExecutionInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  traceHeader: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")).annotate({
          expected: "a string matching the RegExp ^\\p{ASCII}*$",
        }),
      ),
  ),
});

export type StartExecutionOutput = {
  readonly executionArn: string;
  readonly startDate: number;
};

export const StartExecutionOutput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  startDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type ExecutionAlreadyExists = { readonly message?: string };

export const ExecutionAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidExecutionInput = { readonly message?: string };

export const InvalidExecutionInput = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartSyncExecutionInput = {
  readonly stateMachineArn: string;
  readonly name?: string;
  readonly input?: string;
  readonly traceHeader?: string;
  readonly includedData?: IncludedData;
};

export const StartSyncExecutionInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  traceHeader: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")).annotate({
          expected: "a string matching the RegExp ^\\p{ASCII}*$",
        }),
      ),
  ),
  includedData: Schema.optionalKey(IncludedData),
});

export type StartSyncExecutionOutput = {
  readonly executionArn: string;
  readonly stateMachineArn?: string;
  readonly name?: string;
  readonly startDate: number;
  readonly stopDate: number;
  readonly status: SyncExecutionStatus;
  readonly error?: string;
  readonly cause?: string;
  readonly input?: string;
  readonly inputDetails?: CloudWatchEventsExecutionDataDetails;
  readonly output?: string;
  readonly outputDetails?: CloudWatchEventsExecutionDataDetails;
  readonly traceHeader?: string;
  readonly billingDetails?: BillingDetails;
};

export const StartSyncExecutionOutput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  stateMachineArn: Schema.optionalKey(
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
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  startDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stopDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  status: SyncExecutionStatus,
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  inputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  outputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
  traceHeader: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")).annotate({
          expected: "a string matching the RegExp ^\\p{ASCII}*$",
        }),
      ),
  ),
  billingDetails: Schema.optionalKey(BillingDetails),
});

export type StopExecutionInput = {
  readonly executionArn: string;
  readonly error?: string;
  readonly cause?: string;
};

export const StopExecutionInput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
});

export type StopExecutionOutput = { readonly stopDate: number };

export const StopExecutionOutput = Schema.Struct({
  stopDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type TagResourceInput = {
  readonly resourceArn: string;
  readonly tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  tags: Schema.Array(Tag),
});

export type TestStateInput = {
  readonly definition: string;
  readonly roleArn?: string;
  readonly input?: string;
  readonly inspectionLevel?: InspectionLevel;
  readonly revealSecrets?: boolean;
  readonly variables?: string;
  readonly stateName?: string;
  readonly mock?: MockInput;
  readonly context?: string;
  readonly stateConfiguration?: TestStateConfiguration;
};

export const TestStateInput = Schema.Struct({
  definition: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1048576).annotate({
        expected: "a string with at most 1048576 code points",
      }),
    ),
  roleArn: Schema.optionalKey(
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
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  inspectionLevel: Schema.optionalKey(InspectionLevel),
  revealSecrets: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  variables: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  stateName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
      ),
  ),
  mock: Schema.optionalKey(MockInput),
  context: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  stateConfiguration: Schema.optionalKey(TestStateConfiguration),
});

export type TestStateOutput = {
  readonly output?: string;
  readonly error?: string;
  readonly cause?: string;
  readonly inspectionData?: InspectionData;
  readonly nextState?: string;
  readonly status?: TestExecutionStatus;
};

export const TestStateOutput = Schema.Struct({
  output: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  cause: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
  inspectionData: Schema.optionalKey(InspectionData),
  nextState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  status: Schema.optionalKey(TestExecutionStatus),
});

export type UntagResourceInput = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  tagKeys: Schema.Array(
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

export type UpdateMapRunInput = {
  readonly mapRunArn: string;
  readonly maxConcurrency?: number;
  readonly toleratedFailurePercentage?: number;
  readonly toleratedFailureCount?: number;
};

export const UpdateMapRunInput = Schema.Struct({
  mapRunArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
  maxConcurrency: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  toleratedFailurePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "float" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  toleratedFailureCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type UpdateStateMachineInput = {
  readonly stateMachineArn: string;
  readonly definition?: string;
  readonly roleArn?: string;
  readonly loggingConfiguration?: LoggingConfiguration;
  readonly tracingConfiguration?: TracingConfiguration;
  readonly publish?: boolean;
  readonly versionDescription?: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const UpdateStateMachineInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  definition: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1048576).annotate({
          expected: "a string with at most 1048576 code points",
        }),
      ),
  ),
  roleArn: Schema.optionalKey(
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
  loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  tracingConfiguration: Schema.optionalKey(TracingConfiguration),
  publish: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  versionDescription: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type UpdateStateMachineOutput = {
  readonly updateDate: number;
  readonly revisionId?: string;
  readonly stateMachineVersionArn?: string;
};

export const UpdateStateMachineOutput = Schema.Struct({
  updateDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  revisionId: Schema.optionalKey(Schema.String),
  stateMachineVersionArn: Schema.optionalKey(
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
});

export type MissingRequiredParameter = { readonly message?: string };

export const MissingRequiredParameter = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateStateMachineAliasInput = {
  readonly stateMachineAliasArn: string;
  readonly description?: string;
  readonly routingConfiguration?: globalThis.ReadonlyArray<RoutingConfigurationListItem>;
};

export const UpdateStateMachineAliasInput = Schema.Struct({
  stateMachineAliasArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  routingConfiguration: Schema.optionalKey(
    Schema.Array(RoutingConfigurationListItem)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
});

export type UpdateStateMachineAliasOutput = { readonly updateDate: number };

export const UpdateStateMachineAliasOutput = Schema.Struct({
  updateDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type ValidateStateMachineDefinitionInput = {
  readonly definition: string;
  readonly type?: StateMachineType;
  readonly severity?: ValidateStateMachineDefinitionSeverity;
  readonly maxResults?: number;
};

export const ValidateStateMachineDefinitionInput = Schema.Struct({
  definition: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1048576).annotate({
        expected: "a string with at most 1048576 code points",
      }),
    ),
  type: Schema.optionalKey(StateMachineType),
  severity: Schema.optionalKey(ValidateStateMachineDefinitionSeverity),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ValidateStateMachineDefinitionOutput = {
  readonly result: ValidateStateMachineDefinitionResultCode;
  readonly diagnostics: globalThis.ReadonlyArray<ValidateStateMachineDefinitionDiagnostic>;
  readonly truncated?: boolean;
};

export const ValidateStateMachineDefinitionOutput = Schema.Struct({
  result: ValidateStateMachineDefinitionResultCode,
  diagnostics: Schema.Array(ValidateStateMachineDefinitionDiagnostic),
  truncated: Schema.optionalKey(Schema.Boolean),
});
