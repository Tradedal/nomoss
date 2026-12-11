// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const WorkflowExecutionCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    truncated: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type WorkflowExecutionCount = typeof WorkflowExecutionCount.Type;

export const OperationNotPermittedFault = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type OperationNotPermittedFault = typeof OperationNotPermittedFault.Type;

export const UnknownResourceFault = OperationNotPermittedFault;

export type UnknownResourceFault = typeof UnknownResourceFault.Type;

export const PendingTaskCount = WorkflowExecutionCount;

export type PendingTaskCount = typeof PendingTaskCount.Type;

export const TypeNotDeprecatedFault = OperationNotPermittedFault;

export type TypeNotDeprecatedFault = typeof TypeNotDeprecatedFault.Type;

export const TypeDeprecatedFault = OperationNotPermittedFault;

export type TypeDeprecatedFault = typeof TypeDeprecatedFault.Type;

export const DomainDeprecatedFault = OperationNotPermittedFault;

export type DomainDeprecatedFault = typeof DomainDeprecatedFault.Type;

export const LimitExceededFault = OperationNotPermittedFault;

export type LimitExceededFault = typeof LimitExceededFault.Type;

export const ActivityTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cancelRequested: Schema_Boolean.annotate({ default: false }),
  }),
);

export type ActivityTaskStatus = typeof ActivityTaskStatus.Type;

export const TypeAlreadyExistsFault = OperationNotPermittedFault;

export type TypeAlreadyExistsFault = typeof TypeAlreadyExistsFault.Type;

export const DomainAlreadyExistsFault = OperationNotPermittedFault;

export type DomainAlreadyExistsFault = typeof DomainAlreadyExistsFault.Type;

export const TooManyTagsFault = OperationNotPermittedFault;

export type TooManyTagsFault = typeof TooManyTagsFault.Type;

export const DefaultUndefinedFault = OperationNotPermittedFault;

export type DefaultUndefinedFault = typeof DefaultUndefinedFault.Type;

export const WorkflowExecutionAlreadyStartedFault = OperationNotPermittedFault;

export type WorkflowExecutionAlreadyStartedFault =
  typeof WorkflowExecutionAlreadyStartedFault.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const ExecutionTimeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oldestDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    latestDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ExecutionTimeFilter" }),
);

export type ExecutionTimeFilter = typeof ExecutionTimeFilter.Type;

export const WorkflowExecutionOpenCounts = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      openActivityTasks: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      openDecisionTasks: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      openTimers: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      openChildWorkflowExecutions: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      openLambdaFunctions: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "WorkflowExecutionOpenCounts" }),
);

export type WorkflowExecutionOpenCounts =
  typeof WorkflowExecutionOpenCounts.Type;

export const Data = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32768).annotate({ identifier: "Data" }),
  ),
);

export type Data = typeof Data.Type;

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PageToken" }),
  ),
);

export type PageToken = typeof PageToken.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGISTERED"),
    Schema_Literal("DEPRECATED"),
  ]).annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Identity" }),
  ),
);

export type Identity = typeof Identity.Type;

export const TaskToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "TaskToken" }),
  ),
);

export type TaskToken = typeof TaskToken.Type;

export const ActivityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ActivityId" }),
  ),
);

export type ActivityId = typeof ActivityId.Type;

export const LimitedData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "LimitedData" }),
  ),
);

export type LimitedData = typeof LimitedData.Type;

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Version" }),
  ),
);

export type Version = typeof Version.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const DurationInSecondsOptional = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8).annotate({
      identifier: "DurationInSecondsOptional",
    }),
  ),
);

export type DurationInSecondsOptional = typeof DurationInSecondsOptional.Type;

export const DurationInDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8).annotate({ identifier: "DurationInDays" }),
  ),
);

export type DurationInDays = typeof DurationInDays.Type;

export const ChildPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TERMINATE"),
    Schema_Literal("REQUEST_CANCEL"),
    Schema_Literal("ABANDON"),
  ]).annotate({ identifier: "ChildPolicy" }),
);

export type ChildPolicy = typeof ChildPolicy.Type;

export const WorkflowId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "WorkflowId" }),
  ),
);

export type WorkflowId = typeof WorkflowId.Type;

export const WorkflowRunIdOptional = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({
      identifier: "WorkflowRunIdOptional",
    }),
  ),
);

export type WorkflowRunIdOptional = typeof WorkflowRunIdOptional.Type;

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "FailureReason" }),
  ),
);

export type FailureReason = typeof FailureReason.Type;

export const SignalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SignalName" }),
  ),
);

export type SignalName = typeof SignalName.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const WorkflowRunId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "WorkflowRunId" }),
  ),
);

export type WorkflowRunId = typeof WorkflowRunId.Type;

export const TerminateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TerminateReason" }),
  ),
);

export type TerminateReason = typeof TerminateReason.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const VersionOptional = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({ identifier: "VersionOptional" }),
  ),
);

export type VersionOptional = typeof VersionOptional.Type;

export const CloseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("CANCELED"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("CONTINUED_AS_NEW"),
    Schema_Literal("TIMED_OUT"),
  ]).annotate({ identifier: "CloseStatus" }),
);

export type CloseStatus = typeof CloseStatus.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OPEN"), Schema_Literal("CLOSED")]).annotate({
    identifier: "ExecutionStatus",
  }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const DurationInSeconds = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8).annotate({ identifier: "DurationInSeconds" }),
  ),
);

export type DurationInSeconds = typeof DurationInSeconds.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WorkflowExecutionStarted"),
    Schema_Literal("WorkflowExecutionCancelRequested"),
    Schema_Literal("WorkflowExecutionCompleted"),
    Schema_Literal("CompleteWorkflowExecutionFailed"),
    Schema_Literal("WorkflowExecutionFailed"),
    Schema_Literal("FailWorkflowExecutionFailed"),
    Schema_Literal("WorkflowExecutionTimedOut"),
    Schema_Literal("WorkflowExecutionCanceled"),
    Schema_Literal("CancelWorkflowExecutionFailed"),
    Schema_Literal("WorkflowExecutionContinuedAsNew"),
    Schema_Literal("ContinueAsNewWorkflowExecutionFailed"),
    Schema_Literal("WorkflowExecutionTerminated"),
    Schema_Literal("DecisionTaskScheduled"),
    Schema_Literal("DecisionTaskStarted"),
    Schema_Literal("DecisionTaskCompleted"),
    Schema_Literal("DecisionTaskTimedOut"),
    Schema_Literal("ActivityTaskScheduled"),
    Schema_Literal("ScheduleActivityTaskFailed"),
    Schema_Literal("ActivityTaskStarted"),
    Schema_Literal("ActivityTaskCompleted"),
    Schema_Literal("ActivityTaskFailed"),
    Schema_Literal("ActivityTaskTimedOut"),
    Schema_Literal("ActivityTaskCanceled"),
    Schema_Literal("ActivityTaskCancelRequested"),
    Schema_Literal("RequestCancelActivityTaskFailed"),
    Schema_Literal("WorkflowExecutionSignaled"),
    Schema_Literal("MarkerRecorded"),
    Schema_Literal("RecordMarkerFailed"),
    Schema_Literal("TimerStarted"),
    Schema_Literal("StartTimerFailed"),
    Schema_Literal("TimerFired"),
    Schema_Literal("TimerCanceled"),
    Schema_Literal("CancelTimerFailed"),
    Schema_Literal("StartChildWorkflowExecutionInitiated"),
    Schema_Literal("StartChildWorkflowExecutionFailed"),
    Schema_Literal("ChildWorkflowExecutionStarted"),
    Schema_Literal("ChildWorkflowExecutionCompleted"),
    Schema_Literal("ChildWorkflowExecutionFailed"),
    Schema_Literal("ChildWorkflowExecutionTimedOut"),
    Schema_Literal("ChildWorkflowExecutionCanceled"),
    Schema_Literal("ChildWorkflowExecutionTerminated"),
    Schema_Literal("SignalExternalWorkflowExecutionInitiated"),
    Schema_Literal("SignalExternalWorkflowExecutionFailed"),
    Schema_Literal("ExternalWorkflowExecutionSignaled"),
    Schema_Literal("RequestCancelExternalWorkflowExecutionInitiated"),
    Schema_Literal("RequestCancelExternalWorkflowExecutionFailed"),
    Schema_Literal("ExternalWorkflowExecutionCancelRequested"),
    Schema_Literal("LambdaFunctionScheduled"),
    Schema_Literal("LambdaFunctionStarted"),
    Schema_Literal("LambdaFunctionCompleted"),
    Schema_Literal("LambdaFunctionFailed"),
    Schema_Literal("LambdaFunctionTimedOut"),
    Schema_Literal("ScheduleLambdaFunctionFailed"),
    Schema_Literal("StartLambdaFunctionFailed"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const LambdaFunctionStartedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "LambdaFunctionStartedEventAttributes" }),
  );

export type LambdaFunctionStartedEventAttributes =
  typeof LambdaFunctionStartedEventAttributes.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const DecisionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ScheduleActivityTask"),
    Schema_Literal("RequestCancelActivityTask"),
    Schema_Literal("CompleteWorkflowExecution"),
    Schema_Literal("FailWorkflowExecution"),
    Schema_Literal("CancelWorkflowExecution"),
    Schema_Literal("ContinueAsNewWorkflowExecution"),
    Schema_Literal("RecordMarker"),
    Schema_Literal("StartTimer"),
    Schema_Literal("CancelTimer"),
    Schema_Literal("SignalExternalWorkflowExecution"),
    Schema_Literal("RequestCancelExternalWorkflowExecution"),
    Schema_Literal("StartChildWorkflowExecution"),
    Schema_Literal("ScheduleLambdaFunction"),
  ]).annotate({ identifier: "DecisionType" }),
);

export type DecisionType = typeof DecisionType.Type;

export const CompleteWorkflowExecutionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("UNHANDLED_DECISION"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "CompleteWorkflowExecutionFailedCause" }),
  );

export type CompleteWorkflowExecutionFailedCause =
  typeof CompleteWorkflowExecutionFailedCause.Type;

export const FailWorkflowExecutionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("UNHANDLED_DECISION"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "FailWorkflowExecutionFailedCause" }),
  );

export type FailWorkflowExecutionFailedCause =
  typeof FailWorkflowExecutionFailedCause.Type;

export const WorkflowExecutionTimeoutType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("START_TO_CLOSE").annotate({
      identifier: "WorkflowExecutionTimeoutType",
    }),
);

export type WorkflowExecutionTimeoutType =
  typeof WorkflowExecutionTimeoutType.Type;

export const CancelWorkflowExecutionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("UNHANDLED_DECISION"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "CancelWorkflowExecutionFailedCause" }),
  );

export type CancelWorkflowExecutionFailedCause =
  typeof CancelWorkflowExecutionFailedCause.Type;

export const ContinueAsNewWorkflowExecutionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("UNHANDLED_DECISION"),
      Schema_Literal("WORKFLOW_TYPE_DEPRECATED"),
      Schema_Literal("WORKFLOW_TYPE_DOES_NOT_EXIST"),
      Schema_Literal("DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED"),
      Schema_Literal("DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED"),
      Schema_Literal("DEFAULT_TASK_LIST_UNDEFINED"),
      Schema_Literal("DEFAULT_CHILD_POLICY_UNDEFINED"),
      Schema_Literal("CONTINUE_AS_NEW_WORKFLOW_EXECUTION_RATE_EXCEEDED"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "ContinueAsNewWorkflowExecutionFailedCause" }),
  );

export type ContinueAsNewWorkflowExecutionFailedCause =
  typeof ContinueAsNewWorkflowExecutionFailedCause.Type;

export const WorkflowExecutionTerminatedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("CHILD_POLICY_APPLIED"),
      Schema_Literal("EVENT_LIMIT_EXCEEDED"),
      Schema_Literal("OPERATOR_INITIATED"),
    ]).annotate({ identifier: "WorkflowExecutionTerminatedCause" }),
  );

export type WorkflowExecutionTerminatedCause =
  typeof WorkflowExecutionTerminatedCause.Type;

export const WorkflowExecutionCancelRequestedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("CHILD_POLICY_APPLIED").annotate({
      identifier: "WorkflowExecutionCancelRequestedCause",
    }),
  );

export type WorkflowExecutionCancelRequestedCause =
  typeof WorkflowExecutionCancelRequestedCause.Type;

export const DecisionTaskTimeoutType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("START_TO_CLOSE"),
    Schema_Literal("SCHEDULE_TO_START"),
  ]).annotate({ identifier: "DecisionTaskTimeoutType" }),
);

export type DecisionTaskTimeoutType = typeof DecisionTaskTimeoutType.Type;

export const ActivityTaskTimeoutType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("START_TO_CLOSE"),
    Schema_Literal("SCHEDULE_TO_START"),
    Schema_Literal("SCHEDULE_TO_CLOSE"),
    Schema_Literal("HEARTBEAT"),
  ]).annotate({ identifier: "ActivityTaskTimeoutType" }),
);

export type ActivityTaskTimeoutType = typeof ActivityTaskTimeoutType.Type;

export const MarkerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "MarkerName" }),
  ),
);

export type MarkerName = typeof MarkerName.Type;

export const RecordMarkerFailedCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("OPERATION_NOT_PERMITTED").annotate({
    identifier: "RecordMarkerFailedCause",
  }),
);

export type RecordMarkerFailedCause = typeof RecordMarkerFailedCause.Type;

export const TimerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TimerId" }),
  ),
);

export type TimerId = typeof TimerId.Type;

export const SignalExternalWorkflowExecutionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION"),
      Schema_Literal("SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "SignalExternalWorkflowExecutionFailedCause" }),
  );

export type SignalExternalWorkflowExecutionFailedCause =
  typeof SignalExternalWorkflowExecutionFailedCause.Type;

export const RequestCancelExternalWorkflowExecutionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION"),
      Schema_Literal(
        "REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED",
      ),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({
      identifier: "RequestCancelExternalWorkflowExecutionFailedCause",
    }),
  );

export type RequestCancelExternalWorkflowExecutionFailedCause =
  typeof RequestCancelExternalWorkflowExecutionFailedCause.Type;

export const ScheduleActivityTaskFailedCause = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACTIVITY_TYPE_DEPRECATED"),
      Schema_Literal("ACTIVITY_TYPE_DOES_NOT_EXIST"),
      Schema_Literal("ACTIVITY_ID_ALREADY_IN_USE"),
      Schema_Literal("OPEN_ACTIVITIES_LIMIT_EXCEEDED"),
      Schema_Literal("ACTIVITY_CREATION_RATE_EXCEEDED"),
      Schema_Literal("DEFAULT_SCHEDULE_TO_CLOSE_TIMEOUT_UNDEFINED"),
      Schema_Literal("DEFAULT_TASK_LIST_UNDEFINED"),
      Schema_Literal("DEFAULT_SCHEDULE_TO_START_TIMEOUT_UNDEFINED"),
      Schema_Literal("DEFAULT_START_TO_CLOSE_TIMEOUT_UNDEFINED"),
      Schema_Literal("DEFAULT_HEARTBEAT_TIMEOUT_UNDEFINED"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "ScheduleActivityTaskFailedCause" }),
);

export type ScheduleActivityTaskFailedCause =
  typeof ScheduleActivityTaskFailedCause.Type;

export const RequestCancelActivityTaskFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ACTIVITY_ID_UNKNOWN"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "RequestCancelActivityTaskFailedCause" }),
  );

export type RequestCancelActivityTaskFailedCause =
  typeof RequestCancelActivityTaskFailedCause.Type;

export const StartTimerFailedCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TIMER_ID_ALREADY_IN_USE"),
    Schema_Literal("OPEN_TIMERS_LIMIT_EXCEEDED"),
    Schema_Literal("TIMER_CREATION_RATE_EXCEEDED"),
    Schema_Literal("OPERATION_NOT_PERMITTED"),
  ]).annotate({ identifier: "StartTimerFailedCause" }),
);

export type StartTimerFailedCause = typeof StartTimerFailedCause.Type;

export const CancelTimerFailedCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TIMER_ID_UNKNOWN"),
    Schema_Literal("OPERATION_NOT_PERMITTED"),
  ]).annotate({ identifier: "CancelTimerFailedCause" }),
);

export type CancelTimerFailedCause = typeof CancelTimerFailedCause.Type;

export const StartChildWorkflowExecutionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("WORKFLOW_TYPE_DOES_NOT_EXIST"),
      Schema_Literal("WORKFLOW_TYPE_DEPRECATED"),
      Schema_Literal("OPEN_CHILDREN_LIMIT_EXCEEDED"),
      Schema_Literal("OPEN_WORKFLOWS_LIMIT_EXCEEDED"),
      Schema_Literal("CHILD_CREATION_RATE_EXCEEDED"),
      Schema_Literal("WORKFLOW_ALREADY_RUNNING"),
      Schema_Literal("DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED"),
      Schema_Literal("DEFAULT_TASK_LIST_UNDEFINED"),
      Schema_Literal("DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED"),
      Schema_Literal("DEFAULT_CHILD_POLICY_UNDEFINED"),
      Schema_Literal("OPERATION_NOT_PERMITTED"),
    ]).annotate({ identifier: "StartChildWorkflowExecutionFailedCause" }),
  );

export type StartChildWorkflowExecutionFailedCause =
  typeof StartChildWorkflowExecutionFailedCause.Type;

export const FunctionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "FunctionId" }),
  ),
);

export type FunctionId = typeof FunctionId.Type;

export const FunctionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "FunctionName" }),
  ),
);

export type FunctionName = typeof FunctionName.Type;

export const FunctionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32768).annotate({ identifier: "FunctionInput" }),
  ),
);

export type FunctionInput = typeof FunctionInput.Type;

export const LambdaFunctionTimeoutType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("START_TO_CLOSE").annotate({
    identifier: "LambdaFunctionTimeoutType",
  }),
);

export type LambdaFunctionTimeoutType = typeof LambdaFunctionTimeoutType.Type;

export const ScheduleLambdaFunctionFailedCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ID_ALREADY_IN_USE"),
      Schema_Literal("OPEN_LAMBDA_FUNCTIONS_LIMIT_EXCEEDED"),
      Schema_Literal("LAMBDA_FUNCTION_CREATION_RATE_EXCEEDED"),
      Schema_Literal("LAMBDA_SERVICE_NOT_AVAILABLE_IN_REGION"),
    ]).annotate({ identifier: "ScheduleLambdaFunctionFailedCause" }),
  );

export type ScheduleLambdaFunctionFailedCause =
  typeof ScheduleLambdaFunctionFailedCause.Type;

export const StartLambdaFunctionFailedCause = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("ASSUME_ROLE_FAILED").annotate({
      identifier: "StartLambdaFunctionFailedCause",
    }),
);

export type StartLambdaFunctionFailedCause =
  typeof StartLambdaFunctionFailedCause.Type;

export const CauseMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1728).annotate({ identifier: "CauseMessage" }),
  ),
);

export type CauseMessage = typeof CauseMessage.Type;

export const DeprecateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DomainName,
  }),
);

export type DeprecateDomainInput = typeof DeprecateDomainInput.Type;

export const DescribeDomainInput = DeprecateDomainInput;

export type DescribeDomainInput = typeof DescribeDomainInput.Type;

export const UndeprecateDomainInput = DeprecateDomainInput;

export type UndeprecateDomainInput = typeof UndeprecateDomainInput.Type;

export const WorkflowExecutionCompletedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      result: Schema_optionalKey(Data),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "WorkflowExecutionCompletedEventAttributes" }),
  );

export type WorkflowExecutionCompletedEventAttributes =
  typeof WorkflowExecutionCompletedEventAttributes.Type;

export const WorkflowExecutionCanceledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      details: Schema_optionalKey(Data),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "WorkflowExecutionCanceledEventAttributes" }),
  );

export type WorkflowExecutionCanceledEventAttributes =
  typeof WorkflowExecutionCanceledEventAttributes.Type;

export const ActivityTaskCompletedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      result: Schema_optionalKey(Data),
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "ActivityTaskCompletedEventAttributes" }),
  );

export type ActivityTaskCompletedEventAttributes =
  typeof ActivityTaskCompletedEventAttributes.Type;

export const ActivityTaskCanceledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      details: Schema_optionalKey(Data),
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      latestCancelRequestedEventId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "ActivityTaskCanceledEventAttributes" }),
  );

export type ActivityTaskCanceledEventAttributes =
  typeof ActivityTaskCanceledEventAttributes.Type;

export const LambdaFunctionCompletedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      result: Schema_optionalKey(Data),
    }).annotate({ identifier: "LambdaFunctionCompletedEventAttributes" }),
  );

export type LambdaFunctionCompletedEventAttributes =
  typeof LambdaFunctionCompletedEventAttributes.Type;

export const CompleteWorkflowExecutionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      result: Schema_optionalKey(Data),
    }).annotate({ identifier: "CompleteWorkflowExecutionDecisionAttributes" }),
  );

export type CompleteWorkflowExecutionDecisionAttributes =
  typeof CompleteWorkflowExecutionDecisionAttributes.Type;

export const CancelWorkflowExecutionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      details: Schema_optionalKey(Data),
    }).annotate({ identifier: "CancelWorkflowExecutionDecisionAttributes" }),
  );

export type CancelWorkflowExecutionDecisionAttributes =
  typeof CancelWorkflowExecutionDecisionAttributes.Type;

export const TaskList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
  }).annotate({ identifier: "TaskList" }),
);

export type TaskList = typeof TaskList.Type;

export const ListActivityTypesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: DomainName,
    name: Schema_optionalKey(Name),
    registrationStatus: RegistrationStatus,
    nextPageToken: Schema_optionalKey(PageToken),
    maximumPageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    reverseOrder: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type ListActivityTypesInput = typeof ListActivityTypesInput.Type;

export const ListDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextPageToken: Schema_optionalKey(PageToken),
    registrationStatus: RegistrationStatus,
    maximumPageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    reverseOrder: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type ListDomainsInput = typeof ListDomainsInput.Type;

export const ListWorkflowTypesInput = ListActivityTypesInput;

export type ListWorkflowTypesInput = typeof ListWorkflowTypesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const DecisionTaskStartedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identity: Schema_optionalKey(Identity),
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "DecisionTaskStartedEventAttributes" }),
  );

export type DecisionTaskStartedEventAttributes =
  typeof DecisionTaskStartedEventAttributes.Type;

export const ActivityTaskStartedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identity: Schema_optionalKey(Identity),
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "ActivityTaskStartedEventAttributes" }),
  );

export type ActivityTaskStartedEventAttributes =
  typeof ActivityTaskStartedEventAttributes.Type;

export const RespondActivityTaskCanceledInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskToken: TaskToken,
      details: Schema_optionalKey(Data),
    }),
  );

export type RespondActivityTaskCanceledInput =
  typeof RespondActivityTaskCanceledInput.Type;

export const RespondActivityTaskCompletedInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskToken: TaskToken,
      result: Schema_optionalKey(Data),
    }),
  );

export type RespondActivityTaskCompletedInput =
  typeof RespondActivityTaskCompletedInput.Type;

export const ActivityTaskCancelRequestedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      activityId: ActivityId,
    }).annotate({ identifier: "ActivityTaskCancelRequestedEventAttributes" }),
  );

export type ActivityTaskCancelRequestedEventAttributes =
  typeof ActivityTaskCancelRequestedEventAttributes.Type;

export const RequestCancelActivityTaskDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      activityId: ActivityId,
    }).annotate({ identifier: "RequestCancelActivityTaskDecisionAttributes" }),
  );

export type RequestCancelActivityTaskDecisionAttributes =
  typeof RequestCancelActivityTaskDecisionAttributes.Type;

export const RecordActivityTaskHeartbeatInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskToken: TaskToken,
      details: Schema_optionalKey(LimitedData),
    }),
  );

export type RecordActivityTaskHeartbeatInput =
  typeof RecordActivityTaskHeartbeatInput.Type;

export const ActivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    version: Version,
  }).annotate({ identifier: "ActivityType" }),
);

export type ActivityType = typeof ActivityType.Type;

export const WorkflowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    version: Version,
  }).annotate({ identifier: "WorkflowType" }),
);

export type WorkflowType = typeof WorkflowType.Type;

export const DomainInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DomainName,
    status: RegistrationStatus,
    description: Schema_optionalKey(Description),
    arn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "DomainInfo" }),
);

export type DomainInfo = typeof DomainInfo.Type;

export const DomainConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowExecutionRetentionPeriodInDays: DurationInDays,
  }).annotate({ identifier: "DomainConfiguration" }),
);

export type DomainConfiguration = typeof DomainConfiguration.Type;

export const WorkflowExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowId: WorkflowId,
  }).annotate({ identifier: "WorkflowExecutionFilter" }),
);

export type WorkflowExecutionFilter = typeof WorkflowExecutionFilter.Type;

export const RequestCancelWorkflowExecutionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: DomainName,
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
    }),
  );

export type RequestCancelWorkflowExecutionInput =
  typeof RequestCancelWorkflowExecutionInput.Type;

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      control: Schema_optionalKey(Data),
    }).annotate({
      identifier:
        "RequestCancelExternalWorkflowExecutionInitiatedEventAttributes",
    }),
  );

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes =
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributes.Type;

export const RequestCancelExternalWorkflowExecutionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      control: Schema_optionalKey(Data),
    }).annotate({
      identifier: "RequestCancelExternalWorkflowExecutionDecisionAttributes",
    }),
  );

export type RequestCancelExternalWorkflowExecutionDecisionAttributes =
  typeof RequestCancelExternalWorkflowExecutionDecisionAttributes.Type;

export const RespondActivityTaskFailedInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      taskToken: TaskToken,
      reason: Schema_optionalKey(FailureReason),
      details: Schema_optionalKey(Data),
    }),
);

export type RespondActivityTaskFailedInput =
  typeof RespondActivityTaskFailedInput.Type;

export const WorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reason: Schema_optionalKey(FailureReason),
      details: Schema_optionalKey(Data),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "WorkflowExecutionFailedEventAttributes" }),
  );

export type WorkflowExecutionFailedEventAttributes =
  typeof WorkflowExecutionFailedEventAttributes.Type;

export const ActivityTaskFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reason: Schema_optionalKey(FailureReason),
      details: Schema_optionalKey(Data),
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "ActivityTaskFailedEventAttributes" }),
  );

export type ActivityTaskFailedEventAttributes =
  typeof ActivityTaskFailedEventAttributes.Type;

export const LambdaFunctionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      reason: Schema_optionalKey(FailureReason),
      details: Schema_optionalKey(Data),
    }).annotate({ identifier: "LambdaFunctionFailedEventAttributes" }),
  );

export type LambdaFunctionFailedEventAttributes =
  typeof LambdaFunctionFailedEventAttributes.Type;

export const FailWorkflowExecutionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reason: Schema_optionalKey(FailureReason),
      details: Schema_optionalKey(Data),
    }).annotate({ identifier: "FailWorkflowExecutionDecisionAttributes" }),
  );

export type FailWorkflowExecutionDecisionAttributes =
  typeof FailWorkflowExecutionDecisionAttributes.Type;

export const SignalWorkflowExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: DomainName,
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      signalName: SignalName,
      input: Schema_optionalKey(Data),
    }),
);

export type SignalWorkflowExecutionInput =
  typeof SignalWorkflowExecutionInput.Type;

export const SignalExternalWorkflowExecutionInitiatedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      signalName: SignalName,
      input: Schema_optionalKey(Data),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      control: Schema_optionalKey(Data),
    }).annotate({
      identifier: "SignalExternalWorkflowExecutionInitiatedEventAttributes",
    }),
  );

export type SignalExternalWorkflowExecutionInitiatedEventAttributes =
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributes.Type;

export const SignalExternalWorkflowExecutionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      signalName: SignalName,
      input: Schema_optionalKey(Data),
      control: Schema_optionalKey(Data),
    }).annotate({
      identifier: "SignalExternalWorkflowExecutionDecisionAttributes",
    }),
  );

export type SignalExternalWorkflowExecutionDecisionAttributes =
  typeof SignalExternalWorkflowExecutionDecisionAttributes.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tag: Tag,
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const Run = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runId: Schema_optionalKey(WorkflowRunId),
  }),
);

export type Run = typeof Run.Type;

export const WorkflowExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowId: WorkflowId,
    runId: WorkflowRunId,
  }).annotate({ identifier: "WorkflowExecution" }),
);

export type WorkflowExecution = typeof WorkflowExecution.Type;

export const TerminateWorkflowExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: DomainName,
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      reason: Schema_optionalKey(TerminateReason),
      details: Schema_optionalKey(Data),
      childPolicy: Schema_optionalKey(ChildPolicy),
    }),
);

export type TerminateWorkflowExecutionInput =
  typeof TerminateWorkflowExecutionInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(ResourceTagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const WorkflowTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    version: Schema_optionalKey(VersionOptional),
  }).annotate({ identifier: "WorkflowTypeFilter" }),
);

export type WorkflowTypeFilter = typeof WorkflowTypeFilter.Type;

export const CloseStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: CloseStatus,
  }).annotate({ identifier: "CloseStatusFilter" }),
);

export type CloseStatusFilter = typeof CloseStatusFilter.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: ResourceTagKey,
    value: Schema_optionalKey(ResourceTagValue),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const CompleteWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cause: CompleteWorkflowExecutionFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "CompleteWorkflowExecutionFailedEventAttributes",
    }),
  );

export type CompleteWorkflowExecutionFailedEventAttributes =
  typeof CompleteWorkflowExecutionFailedEventAttributes.Type;

export const FailWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cause: FailWorkflowExecutionFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "FailWorkflowExecutionFailedEventAttributes" }),
  );

export type FailWorkflowExecutionFailedEventAttributes =
  typeof FailWorkflowExecutionFailedEventAttributes.Type;

export const WorkflowExecutionTimedOutEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutType: WorkflowExecutionTimeoutType,
      childPolicy: ChildPolicy,
    }).annotate({ identifier: "WorkflowExecutionTimedOutEventAttributes" }),
  );

export type WorkflowExecutionTimedOutEventAttributes =
  typeof WorkflowExecutionTimedOutEventAttributes.Type;

export const CancelWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cause: CancelWorkflowExecutionFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "CancelWorkflowExecutionFailedEventAttributes" }),
  );

export type CancelWorkflowExecutionFailedEventAttributes =
  typeof CancelWorkflowExecutionFailedEventAttributes.Type;

export const ContinueAsNewWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cause: ContinueAsNewWorkflowExecutionFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "ContinueAsNewWorkflowExecutionFailedEventAttributes",
    }),
  );

export type ContinueAsNewWorkflowExecutionFailedEventAttributes =
  typeof ContinueAsNewWorkflowExecutionFailedEventAttributes.Type;

export const WorkflowExecutionTerminatedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reason: Schema_optionalKey(TerminateReason),
      details: Schema_optionalKey(Data),
      childPolicy: ChildPolicy,
      cause: Schema_optionalKey(WorkflowExecutionTerminatedCause),
    }).annotate({ identifier: "WorkflowExecutionTerminatedEventAttributes" }),
  );

export type WorkflowExecutionTerminatedEventAttributes =
  typeof WorkflowExecutionTerminatedEventAttributes.Type;

export const DecisionTaskTimedOutEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutType: DecisionTaskTimeoutType,
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "DecisionTaskTimedOutEventAttributes" }),
  );

export type DecisionTaskTimedOutEventAttributes =
  typeof DecisionTaskTimedOutEventAttributes.Type;

export const ActivityTaskTimedOutEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutType: ActivityTaskTimeoutType,
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      details: Schema_optionalKey(LimitedData),
    }).annotate({ identifier: "ActivityTaskTimedOutEventAttributes" }),
  );

export type ActivityTaskTimedOutEventAttributes =
  typeof ActivityTaskTimedOutEventAttributes.Type;

export const MarkerRecordedEventAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      markerName: MarkerName,
      details: Schema_optionalKey(Data),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "MarkerRecordedEventAttributes" }),
);

export type MarkerRecordedEventAttributes =
  typeof MarkerRecordedEventAttributes.Type;

export const RecordMarkerDecisionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      markerName: MarkerName,
      details: Schema_optionalKey(Data),
    }).annotate({ identifier: "RecordMarkerDecisionAttributes" }),
);

export type RecordMarkerDecisionAttributes =
  typeof RecordMarkerDecisionAttributes.Type;

export const RecordMarkerFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      markerName: MarkerName,
      cause: RecordMarkerFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "RecordMarkerFailedEventAttributes" }),
  );

export type RecordMarkerFailedEventAttributes =
  typeof RecordMarkerFailedEventAttributes.Type;

export const TimerStartedEventAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timerId: TimerId,
      control: Schema_optionalKey(Data),
      startToFireTimeout: DurationInSeconds,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "TimerStartedEventAttributes" }),
);

export type TimerStartedEventAttributes =
  typeof TimerStartedEventAttributes.Type;

export const TimerFiredEventAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timerId: TimerId,
    startedEventId: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
  }).annotate({ identifier: "TimerFiredEventAttributes" }),
);

export type TimerFiredEventAttributes = typeof TimerFiredEventAttributes.Type;

export const TimerCanceledEventAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timerId: TimerId,
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "TimerCanceledEventAttributes" }),
);

export type TimerCanceledEventAttributes =
  typeof TimerCanceledEventAttributes.Type;

export const StartTimerDecisionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timerId: TimerId,
      control: Schema_optionalKey(Data),
      startToFireTimeout: DurationInSeconds,
    }).annotate({ identifier: "StartTimerDecisionAttributes" }),
);

export type StartTimerDecisionAttributes =
  typeof StartTimerDecisionAttributes.Type;

export const CancelTimerDecisionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timerId: TimerId,
    }).annotate({ identifier: "CancelTimerDecisionAttributes" }),
);

export type CancelTimerDecisionAttributes =
  typeof CancelTimerDecisionAttributes.Type;

export const SignalExternalWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      cause: SignalExternalWorkflowExecutionFailedCause,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      control: Schema_optionalKey(Data),
    }).annotate({
      identifier: "SignalExternalWorkflowExecutionFailedEventAttributes",
    }),
  );

export type SignalExternalWorkflowExecutionFailedEventAttributes =
  typeof SignalExternalWorkflowExecutionFailedEventAttributes.Type;

export const RequestCancelExternalWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: WorkflowId,
      runId: Schema_optionalKey(WorkflowRunIdOptional),
      cause: RequestCancelExternalWorkflowExecutionFailedCause,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      control: Schema_optionalKey(Data),
    }).annotate({
      identifier: "RequestCancelExternalWorkflowExecutionFailedEventAttributes",
    }),
  );

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes =
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributes.Type;

export const RequestCancelActivityTaskFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      activityId: ActivityId,
      cause: RequestCancelActivityTaskFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "RequestCancelActivityTaskFailedEventAttributes",
    }),
  );

export type RequestCancelActivityTaskFailedEventAttributes =
  typeof RequestCancelActivityTaskFailedEventAttributes.Type;

export const StartTimerFailedEventAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timerId: TimerId,
      cause: StartTimerFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "StartTimerFailedEventAttributes" }),
);

export type StartTimerFailedEventAttributes =
  typeof StartTimerFailedEventAttributes.Type;

export const CancelTimerFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timerId: TimerId,
      cause: CancelTimerFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "CancelTimerFailedEventAttributes" }),
  );

export type CancelTimerFailedEventAttributes =
  typeof CancelTimerFailedEventAttributes.Type;

export const LambdaFunctionScheduledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: FunctionId,
      name: FunctionName,
      control: Schema_optionalKey(Data),
      input: Schema_optionalKey(FunctionInput),
      startToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "LambdaFunctionScheduledEventAttributes" }),
  );

export type LambdaFunctionScheduledEventAttributes =
  typeof LambdaFunctionScheduledEventAttributes.Type;

export const ScheduleLambdaFunctionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: FunctionId,
      name: FunctionName,
      control: Schema_optionalKey(Data),
      input: Schema_optionalKey(FunctionInput),
      startToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
    }).annotate({ identifier: "ScheduleLambdaFunctionDecisionAttributes" }),
  );

export type ScheduleLambdaFunctionDecisionAttributes =
  typeof ScheduleLambdaFunctionDecisionAttributes.Type;

export const LambdaFunctionTimedOutEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      timeoutType: Schema_optionalKey(LambdaFunctionTimeoutType),
    }).annotate({ identifier: "LambdaFunctionTimedOutEventAttributes" }),
  );

export type LambdaFunctionTimedOutEventAttributes =
  typeof LambdaFunctionTimedOutEventAttributes.Type;

export const ScheduleLambdaFunctionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: FunctionId,
      name: FunctionName,
      cause: ScheduleLambdaFunctionFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "ScheduleLambdaFunctionFailedEventAttributes" }),
  );

export type ScheduleLambdaFunctionFailedEventAttributes =
  typeof ScheduleLambdaFunctionFailedEventAttributes.Type;

export const StartLambdaFunctionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledEventId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      cause: Schema_optionalKey(StartLambdaFunctionFailedCause),
      message: Schema_optionalKey(CauseMessage),
    }).annotate({ identifier: "StartLambdaFunctionFailedEventAttributes" }),
  );

export type StartLambdaFunctionFailedEventAttributes =
  typeof StartLambdaFunctionFailedEventAttributes.Type;

export const CountPendingActivityTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: DomainName,
      taskList: TaskList,
    }),
);

export type CountPendingActivityTasksInput =
  typeof CountPendingActivityTasksInput.Type;

export const CountPendingDecisionTasksInput = CountPendingActivityTasksInput;

export type CountPendingDecisionTasksInput =
  typeof CountPendingDecisionTasksInput.Type;

export const PollForActivityTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: DomainName,
    taskList: TaskList,
    identity: Schema_optionalKey(Identity),
  }),
);

export type PollForActivityTaskInput = typeof PollForActivityTaskInput.Type;

export const PollForDecisionTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: DomainName,
    taskList: TaskList,
    identity: Schema_optionalKey(Identity),
    nextPageToken: Schema_optionalKey(PageToken),
    maximumPageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    reverseOrder: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    startAtPreviousStartedEvent: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type PollForDecisionTaskInput = typeof PollForDecisionTaskInput.Type;

export const RegisterActivityTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: DomainName,
    name: Name,
    version: Version,
    description: Schema_optionalKey(Description),
    defaultTaskStartToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultTaskHeartbeatTimeout: Schema_optionalKey(DurationInSecondsOptional),
    defaultTaskList: Schema_optionalKey(TaskList),
    defaultTaskPriority: Schema_optionalKey(Schema_String),
    defaultTaskScheduleToStartTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultTaskScheduleToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
  }),
);

export type RegisterActivityTypeInput = typeof RegisterActivityTypeInput.Type;

export const RegisterWorkflowTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: DomainName,
    name: Name,
    version: Version,
    description: Schema_optionalKey(Description),
    defaultTaskStartToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultExecutionStartToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultTaskList: Schema_optionalKey(TaskList),
    defaultTaskPriority: Schema_optionalKey(Schema_String),
    defaultChildPolicy: Schema_optionalKey(ChildPolicy),
    defaultLambdaRole: Schema_optionalKey(Arn),
  }),
);

export type RegisterWorkflowTypeInput = typeof RegisterWorkflowTypeInput.Type;

export const ActivityTypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultTaskStartToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultTaskHeartbeatTimeout: Schema_optionalKey(DurationInSecondsOptional),
    defaultTaskList: Schema_optionalKey(TaskList),
    defaultTaskPriority: Schema_optionalKey(Schema_String),
    defaultTaskScheduleToStartTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultTaskScheduleToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
  }).annotate({ identifier: "ActivityTypeConfiguration" }),
);

export type ActivityTypeConfiguration = typeof ActivityTypeConfiguration.Type;

export const WorkflowExecutionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      taskStartToCloseTimeout: DurationInSeconds,
      executionStartToCloseTimeout: DurationInSeconds,
      taskList: TaskList,
      taskPriority: Schema_optionalKey(Schema_String),
      childPolicy: ChildPolicy,
      lambdaRole: Schema_optionalKey(Arn),
    }).annotate({ identifier: "WorkflowExecutionConfiguration" }),
);

export type WorkflowExecutionConfiguration =
  typeof WorkflowExecutionConfiguration.Type;

export const WorkflowTypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultTaskStartToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultExecutionStartToCloseTimeout: Schema_optionalKey(
      DurationInSecondsOptional,
    ),
    defaultTaskList: Schema_optionalKey(TaskList),
    defaultTaskPriority: Schema_optionalKey(Schema_String),
    defaultChildPolicy: Schema_optionalKey(ChildPolicy),
    defaultLambdaRole: Schema_optionalKey(Arn),
  }).annotate({ identifier: "WorkflowTypeConfiguration" }),
);

export type WorkflowTypeConfiguration = typeof WorkflowTypeConfiguration.Type;

export const DecisionTaskScheduledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskList: TaskList,
      taskPriority: Schema_optionalKey(Schema_String),
      startToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      scheduleToStartTimeout: Schema_optionalKey(DurationInSecondsOptional),
    }).annotate({ identifier: "DecisionTaskScheduledEventAttributes" }),
  );

export type DecisionTaskScheduledEventAttributes =
  typeof DecisionTaskScheduledEventAttributes.Type;

export const DecisionTaskCompletedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionContext: Schema_optionalKey(Data),
      scheduledEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      taskList: Schema_optionalKey(TaskList),
      taskListScheduleToStartTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
    }).annotate({ identifier: "DecisionTaskCompletedEventAttributes" }),
  );

export type DecisionTaskCompletedEventAttributes =
  typeof DecisionTaskCompletedEventAttributes.Type;

export const ContinueAsNewWorkflowExecutionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      input: Schema_optionalKey(Data),
      executionStartToCloseTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
      taskList: Schema_optionalKey(TaskList),
      taskPriority: Schema_optionalKey(Schema_String),
      taskStartToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      childPolicy: Schema_optionalKey(ChildPolicy),
      tagList: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
      workflowTypeVersion: Schema_optionalKey(Version),
      lambdaRole: Schema_optionalKey(Arn),
    }).annotate({
      identifier: "ContinueAsNewWorkflowExecutionDecisionAttributes",
    }),
  );

export type ContinueAsNewWorkflowExecutionDecisionAttributes =
  typeof ContinueAsNewWorkflowExecutionDecisionAttributes.Type;

export const DeleteActivityTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: DomainName,
    activityType: ActivityType,
  }),
);

export type DeleteActivityTypeInput = typeof DeleteActivityTypeInput.Type;

export const DeprecateActivityTypeInput = DeleteActivityTypeInput;

export type DeprecateActivityTypeInput = typeof DeprecateActivityTypeInput.Type;

export const DescribeActivityTypeInput = DeleteActivityTypeInput;

export type DescribeActivityTypeInput = typeof DescribeActivityTypeInput.Type;

export const UndeprecateActivityTypeInput = DeleteActivityTypeInput;

export type UndeprecateActivityTypeInput =
  typeof UndeprecateActivityTypeInput.Type;

export const ActivityTypeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activityType: ActivityType,
    status: RegistrationStatus,
    description: Schema_optionalKey(Description),
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    deprecationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ActivityTypeInfo" }),
);

export type ActivityTypeInfo = typeof ActivityTypeInfo.Type;

export const ActivityTaskScheduledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      activityType: ActivityType,
      activityId: ActivityId,
      input: Schema_optionalKey(Data),
      control: Schema_optionalKey(Data),
      scheduleToStartTimeout: Schema_optionalKey(DurationInSecondsOptional),
      scheduleToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      startToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      taskList: TaskList,
      taskPriority: Schema_optionalKey(Schema_String),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      heartbeatTimeout: Schema_optionalKey(DurationInSecondsOptional),
    }).annotate({ identifier: "ActivityTaskScheduledEventAttributes" }),
  );

export type ActivityTaskScheduledEventAttributes =
  typeof ActivityTaskScheduledEventAttributes.Type;

export const ScheduleActivityTaskFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      activityType: ActivityType,
      activityId: ActivityId,
      cause: ScheduleActivityTaskFailedCause,
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "ScheduleActivityTaskFailedEventAttributes" }),
  );

export type ScheduleActivityTaskFailedEventAttributes =
  typeof ScheduleActivityTaskFailedEventAttributes.Type;

export const ScheduleActivityTaskDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      activityType: ActivityType,
      activityId: ActivityId,
      control: Schema_optionalKey(Data),
      input: Schema_optionalKey(Data),
      scheduleToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      taskList: Schema_optionalKey(TaskList),
      taskPriority: Schema_optionalKey(Schema_String),
      scheduleToStartTimeout: Schema_optionalKey(DurationInSecondsOptional),
      startToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      heartbeatTimeout: Schema_optionalKey(DurationInSecondsOptional),
    }).annotate({ identifier: "ScheduleActivityTaskDecisionAttributes" }),
  );

export type ScheduleActivityTaskDecisionAttributes =
  typeof ScheduleActivityTaskDecisionAttributes.Type;

export const DeleteWorkflowTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: DomainName,
    workflowType: WorkflowType,
  }),
);

export type DeleteWorkflowTypeInput = typeof DeleteWorkflowTypeInput.Type;

export const DeprecateWorkflowTypeInput = DeleteWorkflowTypeInput;

export type DeprecateWorkflowTypeInput = typeof DeprecateWorkflowTypeInput.Type;

export const DescribeWorkflowTypeInput = DeleteWorkflowTypeInput;

export type DescribeWorkflowTypeInput = typeof DescribeWorkflowTypeInput.Type;

export const StartWorkflowExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: DomainName,
      workflowId: WorkflowId,
      workflowType: WorkflowType,
      taskList: Schema_optionalKey(TaskList),
      taskPriority: Schema_optionalKey(Schema_String),
      input: Schema_optionalKey(Data),
      executionStartToCloseTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
      tagList: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
      taskStartToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      childPolicy: Schema_optionalKey(ChildPolicy),
      lambdaRole: Schema_optionalKey(Arn),
    }),
);

export type StartWorkflowExecutionInput =
  typeof StartWorkflowExecutionInput.Type;

export const UndeprecateWorkflowTypeInput = DeleteWorkflowTypeInput;

export type UndeprecateWorkflowTypeInput =
  typeof UndeprecateWorkflowTypeInput.Type;

export const WorkflowTypeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowType: WorkflowType,
    status: RegistrationStatus,
    description: Schema_optionalKey(Description),
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    deprecationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "WorkflowTypeInfo" }),
);

export type WorkflowTypeInfo = typeof WorkflowTypeInfo.Type;

export const WorkflowExecutionContinuedAsNewEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      input: Schema_optionalKey(Data),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      newExecutionRunId: WorkflowRunId,
      executionStartToCloseTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
      taskList: TaskList,
      taskPriority: Schema_optionalKey(Schema_String),
      taskStartToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      childPolicy: ChildPolicy,
      tagList: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
      workflowType: WorkflowType,
      lambdaRole: Schema_optionalKey(Arn),
    }).annotate({
      identifier: "WorkflowExecutionContinuedAsNewEventAttributes",
    }),
  );

export type WorkflowExecutionContinuedAsNewEventAttributes =
  typeof WorkflowExecutionContinuedAsNewEventAttributes.Type;

export const StartChildWorkflowExecutionInitiatedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: WorkflowId,
      workflowType: WorkflowType,
      control: Schema_optionalKey(Data),
      input: Schema_optionalKey(Data),
      executionStartToCloseTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
      taskList: TaskList,
      taskPriority: Schema_optionalKey(Schema_String),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      childPolicy: ChildPolicy,
      taskStartToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      tagList: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
      lambdaRole: Schema_optionalKey(Arn),
    }).annotate({
      identifier: "StartChildWorkflowExecutionInitiatedEventAttributes",
    }),
  );

export type StartChildWorkflowExecutionInitiatedEventAttributes =
  typeof StartChildWorkflowExecutionInitiatedEventAttributes.Type;

export const StartChildWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowType: WorkflowType,
      cause: StartChildWorkflowExecutionFailedCause,
      workflowId: WorkflowId,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      decisionTaskCompletedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      control: Schema_optionalKey(Data),
    }).annotate({
      identifier: "StartChildWorkflowExecutionFailedEventAttributes",
    }),
  );

export type StartChildWorkflowExecutionFailedEventAttributes =
  typeof StartChildWorkflowExecutionFailedEventAttributes.Type;

export const StartChildWorkflowExecutionDecisionAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowType: WorkflowType,
      workflowId: WorkflowId,
      control: Schema_optionalKey(Data),
      input: Schema_optionalKey(Data),
      executionStartToCloseTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
      taskList: Schema_optionalKey(TaskList),
      taskPriority: Schema_optionalKey(Schema_String),
      taskStartToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      childPolicy: Schema_optionalKey(ChildPolicy),
      tagList: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
      lambdaRole: Schema_optionalKey(Arn),
    }).annotate({
      identifier: "StartChildWorkflowExecutionDecisionAttributes",
    }),
  );

export type StartChildWorkflowExecutionDecisionAttributes =
  typeof StartChildWorkflowExecutionDecisionAttributes.Type;

export const DomainInfos = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainInfos: Schema_Array(DomainInfo),
    nextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type DomainInfos = typeof DomainInfos.Type;

export const DomainDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainInfo: DomainInfo,
    configuration: DomainConfiguration,
  }),
);

export type DomainDetail = typeof DomainDetail.Type;

export const DescribeWorkflowExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: DomainName,
      execution: WorkflowExecution,
    }),
);

export type DescribeWorkflowExecutionInput =
  typeof DescribeWorkflowExecutionInput.Type;

export const GetWorkflowExecutionHistoryInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: DomainName,
      execution: WorkflowExecution,
      nextPageToken: Schema_optionalKey(PageToken),
      maximumPageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      reverseOrder: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type GetWorkflowExecutionHistoryInput =
  typeof GetWorkflowExecutionHistoryInput.Type;

export const ActivityTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskToken: TaskToken,
    activityId: ActivityId,
    startedEventId: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
    workflowExecution: WorkflowExecution,
    activityType: ActivityType,
    input: Schema_optionalKey(Data),
  }),
);

export type ActivityTask = typeof ActivityTask.Type;

export const WorkflowExecutionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    execution: WorkflowExecution,
    workflowType: WorkflowType,
    startTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    closeTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    executionStatus: ExecutionStatus,
    closeStatus: Schema_optionalKey(CloseStatus),
    parent: Schema_optionalKey(WorkflowExecution),
    tagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
    cancelRequested: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "WorkflowExecutionInfo" }),
);

export type WorkflowExecutionInfo = typeof WorkflowExecutionInfo.Type;

export const WorkflowExecutionStartedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      input: Schema_optionalKey(Data),
      executionStartToCloseTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
      taskStartToCloseTimeout: Schema_optionalKey(DurationInSecondsOptional),
      childPolicy: ChildPolicy,
      taskList: TaskList,
      taskPriority: Schema_optionalKey(Schema_String),
      workflowType: WorkflowType,
      tagList: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
      continuedExecutionRunId: Schema_optionalKey(WorkflowRunIdOptional),
      parentWorkflowExecution: Schema_optionalKey(WorkflowExecution),
      parentInitiatedEventId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      lambdaRole: Schema_optionalKey(Arn),
    }).annotate({ identifier: "WorkflowExecutionStartedEventAttributes" }),
  );

export type WorkflowExecutionStartedEventAttributes =
  typeof WorkflowExecutionStartedEventAttributes.Type;

export const WorkflowExecutionCancelRequestedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      externalWorkflowExecution: Schema_optionalKey(WorkflowExecution),
      externalInitiatedEventId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      cause: Schema_optionalKey(WorkflowExecutionCancelRequestedCause),
    }).annotate({
      identifier: "WorkflowExecutionCancelRequestedEventAttributes",
    }),
  );

export type WorkflowExecutionCancelRequestedEventAttributes =
  typeof WorkflowExecutionCancelRequestedEventAttributes.Type;

export const WorkflowExecutionSignaledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      signalName: SignalName,
      input: Schema_optionalKey(Data),
      externalWorkflowExecution: Schema_optionalKey(WorkflowExecution),
      externalInitiatedEventId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "WorkflowExecutionSignaledEventAttributes" }),
  );

export type WorkflowExecutionSignaledEventAttributes =
  typeof WorkflowExecutionSignaledEventAttributes.Type;

export const ChildWorkflowExecutionStartedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      workflowType: WorkflowType,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "ChildWorkflowExecutionStartedEventAttributes" }),
  );

export type ChildWorkflowExecutionStartedEventAttributes =
  typeof ChildWorkflowExecutionStartedEventAttributes.Type;

export const ChildWorkflowExecutionCompletedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      workflowType: WorkflowType,
      result: Schema_optionalKey(Data),
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "ChildWorkflowExecutionCompletedEventAttributes",
    }),
  );

export type ChildWorkflowExecutionCompletedEventAttributes =
  typeof ChildWorkflowExecutionCompletedEventAttributes.Type;

export const ChildWorkflowExecutionFailedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      workflowType: WorkflowType,
      reason: Schema_optionalKey(FailureReason),
      details: Schema_optionalKey(Data),
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "ChildWorkflowExecutionFailedEventAttributes" }),
  );

export type ChildWorkflowExecutionFailedEventAttributes =
  typeof ChildWorkflowExecutionFailedEventAttributes.Type;

export const ChildWorkflowExecutionTimedOutEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      workflowType: WorkflowType,
      timeoutType: WorkflowExecutionTimeoutType,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "ChildWorkflowExecutionTimedOutEventAttributes",
    }),
  );

export type ChildWorkflowExecutionTimedOutEventAttributes =
  typeof ChildWorkflowExecutionTimedOutEventAttributes.Type;

export const ChildWorkflowExecutionCanceledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      workflowType: WorkflowType,
      details: Schema_optionalKey(Data),
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "ChildWorkflowExecutionCanceledEventAttributes",
    }),
  );

export type ChildWorkflowExecutionCanceledEventAttributes =
  typeof ChildWorkflowExecutionCanceledEventAttributes.Type;

export const ChildWorkflowExecutionTerminatedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      workflowType: WorkflowType,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
      startedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "ChildWorkflowExecutionTerminatedEventAttributes",
    }),
  );

export type ChildWorkflowExecutionTerminatedEventAttributes =
  typeof ChildWorkflowExecutionTerminatedEventAttributes.Type;

export const ExternalWorkflowExecutionSignaledEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "ExternalWorkflowExecutionSignaledEventAttributes",
    }),
  );

export type ExternalWorkflowExecutionSignaledEventAttributes =
  typeof ExternalWorkflowExecutionSignaledEventAttributes.Type;

export const ExternalWorkflowExecutionCancelRequestedEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowExecution: WorkflowExecution,
      initiatedEventId: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({
      identifier: "ExternalWorkflowExecutionCancelRequestedEventAttributes",
    }),
  );

export type ExternalWorkflowExecutionCancelRequestedEventAttributes =
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributes.Type;

export const CountOpenWorkflowExecutionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: DomainName,
      startTimeFilter: ExecutionTimeFilter,
      typeFilter: Schema_optionalKey(WorkflowTypeFilter),
      tagFilter: Schema_optionalKey(TagFilter),
      executionFilter: Schema_optionalKey(WorkflowExecutionFilter),
    }),
  );

export type CountOpenWorkflowExecutionsInput =
  typeof CountOpenWorkflowExecutionsInput.Type;

export const ListOpenWorkflowExecutionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: DomainName,
      startTimeFilter: ExecutionTimeFilter,
      typeFilter: Schema_optionalKey(WorkflowTypeFilter),
      tagFilter: Schema_optionalKey(TagFilter),
      nextPageToken: Schema_optionalKey(PageToken),
      maximumPageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      reverseOrder: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      executionFilter: Schema_optionalKey(WorkflowExecutionFilter),
    }),
);

export type ListOpenWorkflowExecutionsInput =
  typeof ListOpenWorkflowExecutionsInput.Type;

export const CountClosedWorkflowExecutionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: DomainName,
      startTimeFilter: Schema_optionalKey(ExecutionTimeFilter),
      closeTimeFilter: Schema_optionalKey(ExecutionTimeFilter),
      executionFilter: Schema_optionalKey(WorkflowExecutionFilter),
      typeFilter: Schema_optionalKey(WorkflowTypeFilter),
      tagFilter: Schema_optionalKey(TagFilter),
      closeStatusFilter: Schema_optionalKey(CloseStatusFilter),
    }),
  );

export type CountClosedWorkflowExecutionsInput =
  typeof CountClosedWorkflowExecutionsInput.Type;

export const ListClosedWorkflowExecutionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: DomainName,
      startTimeFilter: Schema_optionalKey(ExecutionTimeFilter),
      closeTimeFilter: Schema_optionalKey(ExecutionTimeFilter),
      executionFilter: Schema_optionalKey(WorkflowExecutionFilter),
      closeStatusFilter: Schema_optionalKey(CloseStatusFilter),
      typeFilter: Schema_optionalKey(WorkflowTypeFilter),
      tagFilter: Schema_optionalKey(TagFilter),
      nextPageToken: Schema_optionalKey(PageToken),
      maximumPageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      reverseOrder: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ListClosedWorkflowExecutionsInput =
  typeof ListClosedWorkflowExecutionsInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_optionalKey(Schema_Array(ResourceTag)),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const RegisterDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DomainName,
    description: Schema_optionalKey(Description),
    workflowExecutionRetentionPeriodInDays: DurationInDays,
    tags: Schema_optionalKey(Schema_Array(ResourceTag)),
  }),
);

export type RegisterDomainInput = typeof RegisterDomainInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tags: Schema_Array(ResourceTag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ActivityTypeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    typeInfo: ActivityTypeInfo,
    configuration: ActivityTypeConfiguration,
  }),
);

export type ActivityTypeDetail = typeof ActivityTypeDetail.Type;

export const ActivityTypeInfos = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    typeInfos: Schema_Array(ActivityTypeInfo),
    nextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type ActivityTypeInfos = typeof ActivityTypeInfos.Type;

export const WorkflowTypeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    typeInfo: WorkflowTypeInfo,
    configuration: WorkflowTypeConfiguration,
  }),
);

export type WorkflowTypeDetail = typeof WorkflowTypeDetail.Type;

export const WorkflowTypeInfos = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    typeInfos: Schema_Array(WorkflowTypeInfo),
    nextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type WorkflowTypeInfos = typeof WorkflowTypeInfos.Type;

export const Decision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    decisionType: DecisionType,
    scheduleActivityTaskDecisionAttributes: Schema_optionalKey(
      ScheduleActivityTaskDecisionAttributes,
    ),
    requestCancelActivityTaskDecisionAttributes: Schema_optionalKey(
      RequestCancelActivityTaskDecisionAttributes,
    ),
    completeWorkflowExecutionDecisionAttributes: Schema_optionalKey(
      CompleteWorkflowExecutionDecisionAttributes,
    ),
    failWorkflowExecutionDecisionAttributes: Schema_optionalKey(
      FailWorkflowExecutionDecisionAttributes,
    ),
    cancelWorkflowExecutionDecisionAttributes: Schema_optionalKey(
      CancelWorkflowExecutionDecisionAttributes,
    ),
    continueAsNewWorkflowExecutionDecisionAttributes: Schema_optionalKey(
      ContinueAsNewWorkflowExecutionDecisionAttributes,
    ),
    recordMarkerDecisionAttributes: Schema_optionalKey(
      RecordMarkerDecisionAttributes,
    ),
    startTimerDecisionAttributes: Schema_optionalKey(
      StartTimerDecisionAttributes,
    ),
    cancelTimerDecisionAttributes: Schema_optionalKey(
      CancelTimerDecisionAttributes,
    ),
    signalExternalWorkflowExecutionDecisionAttributes: Schema_optionalKey(
      SignalExternalWorkflowExecutionDecisionAttributes,
    ),
    requestCancelExternalWorkflowExecutionDecisionAttributes:
      Schema_optionalKey(
        RequestCancelExternalWorkflowExecutionDecisionAttributes,
      ),
    startChildWorkflowExecutionDecisionAttributes: Schema_optionalKey(
      StartChildWorkflowExecutionDecisionAttributes,
    ),
    scheduleLambdaFunctionDecisionAttributes: Schema_optionalKey(
      ScheduleLambdaFunctionDecisionAttributes,
    ),
  }).annotate({ identifier: "Decision" }),
);

export type Decision = typeof Decision.Type;

export const WorkflowExecutionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionInfo: WorkflowExecutionInfo,
    executionConfiguration: WorkflowExecutionConfiguration,
    openCounts: WorkflowExecutionOpenCounts,
    latestActivityTaskTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    latestExecutionContext: Schema_optionalKey(Data),
  }),
);

export type WorkflowExecutionDetail = typeof WorkflowExecutionDetail.Type;

export const WorkflowExecutionInfos = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionInfos: Schema_Array(WorkflowExecutionInfo),
    nextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type WorkflowExecutionInfos = typeof WorkflowExecutionInfos.Type;

export const HistoryEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: EventType,
    eventId: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
    ),
    workflowExecutionStartedEventAttributes: Schema_optionalKey(
      WorkflowExecutionStartedEventAttributes,
    ),
    workflowExecutionCompletedEventAttributes: Schema_optionalKey(
      WorkflowExecutionCompletedEventAttributes,
    ),
    completeWorkflowExecutionFailedEventAttributes: Schema_optionalKey(
      CompleteWorkflowExecutionFailedEventAttributes,
    ),
    workflowExecutionFailedEventAttributes: Schema_optionalKey(
      WorkflowExecutionFailedEventAttributes,
    ),
    failWorkflowExecutionFailedEventAttributes: Schema_optionalKey(
      FailWorkflowExecutionFailedEventAttributes,
    ),
    workflowExecutionTimedOutEventAttributes: Schema_optionalKey(
      WorkflowExecutionTimedOutEventAttributes,
    ),
    workflowExecutionCanceledEventAttributes: Schema_optionalKey(
      WorkflowExecutionCanceledEventAttributes,
    ),
    cancelWorkflowExecutionFailedEventAttributes: Schema_optionalKey(
      CancelWorkflowExecutionFailedEventAttributes,
    ),
    workflowExecutionContinuedAsNewEventAttributes: Schema_optionalKey(
      WorkflowExecutionContinuedAsNewEventAttributes,
    ),
    continueAsNewWorkflowExecutionFailedEventAttributes: Schema_optionalKey(
      ContinueAsNewWorkflowExecutionFailedEventAttributes,
    ),
    workflowExecutionTerminatedEventAttributes: Schema_optionalKey(
      WorkflowExecutionTerminatedEventAttributes,
    ),
    workflowExecutionCancelRequestedEventAttributes: Schema_optionalKey(
      WorkflowExecutionCancelRequestedEventAttributes,
    ),
    decisionTaskScheduledEventAttributes: Schema_optionalKey(
      DecisionTaskScheduledEventAttributes,
    ),
    decisionTaskStartedEventAttributes: Schema_optionalKey(
      DecisionTaskStartedEventAttributes,
    ),
    decisionTaskCompletedEventAttributes: Schema_optionalKey(
      DecisionTaskCompletedEventAttributes,
    ),
    decisionTaskTimedOutEventAttributes: Schema_optionalKey(
      DecisionTaskTimedOutEventAttributes,
    ),
    activityTaskScheduledEventAttributes: Schema_optionalKey(
      ActivityTaskScheduledEventAttributes,
    ),
    activityTaskStartedEventAttributes: Schema_optionalKey(
      ActivityTaskStartedEventAttributes,
    ),
    activityTaskCompletedEventAttributes: Schema_optionalKey(
      ActivityTaskCompletedEventAttributes,
    ),
    activityTaskFailedEventAttributes: Schema_optionalKey(
      ActivityTaskFailedEventAttributes,
    ),
    activityTaskTimedOutEventAttributes: Schema_optionalKey(
      ActivityTaskTimedOutEventAttributes,
    ),
    activityTaskCanceledEventAttributes: Schema_optionalKey(
      ActivityTaskCanceledEventAttributes,
    ),
    activityTaskCancelRequestedEventAttributes: Schema_optionalKey(
      ActivityTaskCancelRequestedEventAttributes,
    ),
    workflowExecutionSignaledEventAttributes: Schema_optionalKey(
      WorkflowExecutionSignaledEventAttributes,
    ),
    markerRecordedEventAttributes: Schema_optionalKey(
      MarkerRecordedEventAttributes,
    ),
    recordMarkerFailedEventAttributes: Schema_optionalKey(
      RecordMarkerFailedEventAttributes,
    ),
    timerStartedEventAttributes: Schema_optionalKey(
      TimerStartedEventAttributes,
    ),
    timerFiredEventAttributes: Schema_optionalKey(TimerFiredEventAttributes),
    timerCanceledEventAttributes: Schema_optionalKey(
      TimerCanceledEventAttributes,
    ),
    startChildWorkflowExecutionInitiatedEventAttributes: Schema_optionalKey(
      StartChildWorkflowExecutionInitiatedEventAttributes,
    ),
    childWorkflowExecutionStartedEventAttributes: Schema_optionalKey(
      ChildWorkflowExecutionStartedEventAttributes,
    ),
    childWorkflowExecutionCompletedEventAttributes: Schema_optionalKey(
      ChildWorkflowExecutionCompletedEventAttributes,
    ),
    childWorkflowExecutionFailedEventAttributes: Schema_optionalKey(
      ChildWorkflowExecutionFailedEventAttributes,
    ),
    childWorkflowExecutionTimedOutEventAttributes: Schema_optionalKey(
      ChildWorkflowExecutionTimedOutEventAttributes,
    ),
    childWorkflowExecutionCanceledEventAttributes: Schema_optionalKey(
      ChildWorkflowExecutionCanceledEventAttributes,
    ),
    childWorkflowExecutionTerminatedEventAttributes: Schema_optionalKey(
      ChildWorkflowExecutionTerminatedEventAttributes,
    ),
    signalExternalWorkflowExecutionInitiatedEventAttributes: Schema_optionalKey(
      SignalExternalWorkflowExecutionInitiatedEventAttributes,
    ),
    externalWorkflowExecutionSignaledEventAttributes: Schema_optionalKey(
      ExternalWorkflowExecutionSignaledEventAttributes,
    ),
    signalExternalWorkflowExecutionFailedEventAttributes: Schema_optionalKey(
      SignalExternalWorkflowExecutionFailedEventAttributes,
    ),
    externalWorkflowExecutionCancelRequestedEventAttributes: Schema_optionalKey(
      ExternalWorkflowExecutionCancelRequestedEventAttributes,
    ),
    requestCancelExternalWorkflowExecutionInitiatedEventAttributes:
      Schema_optionalKey(
        RequestCancelExternalWorkflowExecutionInitiatedEventAttributes,
      ),
    requestCancelExternalWorkflowExecutionFailedEventAttributes:
      Schema_optionalKey(
        RequestCancelExternalWorkflowExecutionFailedEventAttributes,
      ),
    scheduleActivityTaskFailedEventAttributes: Schema_optionalKey(
      ScheduleActivityTaskFailedEventAttributes,
    ),
    requestCancelActivityTaskFailedEventAttributes: Schema_optionalKey(
      RequestCancelActivityTaskFailedEventAttributes,
    ),
    startTimerFailedEventAttributes: Schema_optionalKey(
      StartTimerFailedEventAttributes,
    ),
    cancelTimerFailedEventAttributes: Schema_optionalKey(
      CancelTimerFailedEventAttributes,
    ),
    startChildWorkflowExecutionFailedEventAttributes: Schema_optionalKey(
      StartChildWorkflowExecutionFailedEventAttributes,
    ),
    lambdaFunctionScheduledEventAttributes: Schema_optionalKey(
      LambdaFunctionScheduledEventAttributes,
    ),
    lambdaFunctionStartedEventAttributes: Schema_optionalKey(
      LambdaFunctionStartedEventAttributes,
    ),
    lambdaFunctionCompletedEventAttributes: Schema_optionalKey(
      LambdaFunctionCompletedEventAttributes,
    ),
    lambdaFunctionFailedEventAttributes: Schema_optionalKey(
      LambdaFunctionFailedEventAttributes,
    ),
    lambdaFunctionTimedOutEventAttributes: Schema_optionalKey(
      LambdaFunctionTimedOutEventAttributes,
    ),
    scheduleLambdaFunctionFailedEventAttributes: Schema_optionalKey(
      ScheduleLambdaFunctionFailedEventAttributes,
    ),
    startLambdaFunctionFailedEventAttributes: Schema_optionalKey(
      StartLambdaFunctionFailedEventAttributes,
    ),
  }).annotate({ identifier: "HistoryEvent" }),
);

export type HistoryEvent = typeof HistoryEvent.Type;

export const RespondDecisionTaskCompletedInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskToken: TaskToken,
      decisions: Schema_optionalKey(Schema_Array(Decision)),
      executionContext: Schema_optionalKey(Data),
      taskList: Schema_optionalKey(TaskList),
      taskListScheduleToStartTimeout: Schema_optionalKey(
        DurationInSecondsOptional,
      ),
    }),
  );

export type RespondDecisionTaskCompletedInput =
  typeof RespondDecisionTaskCompletedInput.Type;

export const History = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    events: Schema_Array(HistoryEvent),
    nextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type History = typeof History.Type;

export const DecisionTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskToken: TaskToken,
    startedEventId: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
    workflowExecution: WorkflowExecution,
    workflowType: WorkflowType,
    events: Schema_Array(HistoryEvent),
    nextPageToken: Schema_optionalKey(PageToken),
    previousStartedEventId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type DecisionTask = typeof DecisionTask.Type;
