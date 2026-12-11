// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(?=.*[a-zA-Z_\\-\\.])[a-zA-Z0-9_\\-\\.]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

export const ActivityAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type ActivityAlreadyExists = typeof ActivityAlreadyExists.Type;

export const ActivityLimitExceeded = ActivityAlreadyExists;

export type ActivityLimitExceeded = typeof ActivityLimitExceeded.Type;

export const InvalidEncryptionConfiguration = ActivityAlreadyExists;

export type InvalidEncryptionConfiguration =
  typeof InvalidEncryptionConfiguration.Type;

export const InvalidName = ActivityAlreadyExists;

export type InvalidName = typeof InvalidName.Type;

export const KmsAccessDeniedException = ActivityAlreadyExists;

export type KmsAccessDeniedException = typeof KmsAccessDeniedException.Type;

export const KmsThrottlingException = ActivityAlreadyExists;

export type KmsThrottlingException = typeof KmsThrottlingException.Type;

export const InvalidArn = ActivityAlreadyExists;

export type InvalidArn = typeof InvalidArn.Type;

export const InvalidDefinition = ActivityAlreadyExists;

export type InvalidDefinition = typeof InvalidDefinition.Type;

export const InvalidLoggingConfiguration = ActivityAlreadyExists;

export type InvalidLoggingConfiguration =
  typeof InvalidLoggingConfiguration.Type;

export const InvalidTracingConfiguration = ActivityAlreadyExists;

export type InvalidTracingConfiguration =
  typeof InvalidTracingConfiguration.Type;

export const StateMachineAlreadyExists = ActivityAlreadyExists;

export type StateMachineAlreadyExists = typeof StateMachineAlreadyExists.Type;

export const StateMachineDeleting = ActivityAlreadyExists;

export type StateMachineDeleting = typeof StateMachineDeleting.Type;

export const StateMachineLimitExceeded = ActivityAlreadyExists;

export type StateMachineLimitExceeded = typeof StateMachineLimitExceeded.Type;

export const StateMachineTypeNotSupported = ActivityAlreadyExists;

export type StateMachineTypeNotSupported =
  typeof StateMachineTypeNotSupported.Type;

export const ConflictException = ActivityAlreadyExists;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = ActivityAlreadyExists;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ActivityDoesNotExist = ActivityAlreadyExists;

export type ActivityDoesNotExist = typeof ActivityDoesNotExist.Type;

export const ExecutionDoesNotExist = ActivityAlreadyExists;

export type ExecutionDoesNotExist = typeof ExecutionDoesNotExist.Type;

export const StateMachineDoesNotExist = ActivityAlreadyExists;

export type StateMachineDoesNotExist = typeof StateMachineDoesNotExist.Type;

export const ActivityWorkerLimitExceeded = ActivityAlreadyExists;

export type ActivityWorkerLimitExceeded =
  typeof ActivityWorkerLimitExceeded.Type;

export const InvalidToken = ActivityAlreadyExists;

export type InvalidToken = typeof InvalidToken.Type;

export const RedriveExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    redriveDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
);

export type RedriveExecutionOutput = typeof RedriveExecutionOutput.Type;

export const ExecutionLimitExceeded = ActivityAlreadyExists;

export type ExecutionLimitExceeded = typeof ExecutionLimitExceeded.Type;

export const ExecutionNotRedrivable = ActivityAlreadyExists;

export type ExecutionNotRedrivable = typeof ExecutionNotRedrivable.Type;

export const TaskDoesNotExist = ActivityAlreadyExists;

export type TaskDoesNotExist = typeof TaskDoesNotExist.Type;

export const TaskTimedOut = ActivityAlreadyExists;

export type TaskTimedOut = typeof TaskTimedOut.Type;

export const InvalidOutput = ActivityAlreadyExists;

export type InvalidOutput = typeof InvalidOutput.Type;

export const ExecutionAlreadyExists = ActivityAlreadyExists;

export type ExecutionAlreadyExists = typeof ExecutionAlreadyExists.Type;

export const InvalidExecutionInput = ActivityAlreadyExists;

export type InvalidExecutionInput = typeof InvalidExecutionInput.Type;

export const StopExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stopDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
);

export type StopExecutionOutput = typeof StopExecutionOutput.Type;

export const MissingRequiredParameter = ActivityAlreadyExists;

export type MissingRequiredParameter = typeof MissingRequiredParameter.Type;

export const UpdateStateMachineAliasOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      updateDate: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
);

export type UpdateStateMachineAliasOutput =
  typeof UpdateStateMachineAliasOutput.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(80).annotate({
      identifier: "Name",
      expected: "a string with at most 80 code points",
    }),
  ),
);

export type Name = typeof Name.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "Arn",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type Arn = typeof Arn.Type;

export const Definition = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1048576).annotate({
      identifier: "Definition",
      expected: "a string with at most 1048576 code points",
    }),
  ),
);

export type Definition = typeof Definition.Type;

export const StateMachineType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("EXPRESS"),
  ]).annotate({ identifier: "StateMachineType" }),
);

export type StateMachineType = typeof StateMachineType.Type;

export const TracingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "TracingConfiguration" }),
);

export type TracingConfiguration = typeof TracingConfiguration.Type;

export const VersionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "VersionDescription",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type VersionDescription = typeof VersionDescription.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("API_DOES_NOT_SUPPORT_LABELED_ARNS"),
    Schema.Literal("MISSING_REQUIRED_PARAMETER"),
    Schema.Literal("CANNOT_UPDATE_COMPLETED_MAP_RUN"),
    Schema.Literal("INVALID_ROUTING_CONFIGURATION"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AliasDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "AliasDescription",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type AliasDescription = typeof AliasDescription.Type;

export const CharacterRestrictedName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
    schemaPattern.annotate({ identifier: "CharacterRestrictedName" }),
  ),
);

export type CharacterRestrictedName = typeof CharacterRestrictedName.Type;

export const LongArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2000).annotate({
      identifier: "LongArn",
      expected: "a string with at most 2000 code points",
    }),
  ),
);

export type LongArn = typeof LongArn.Type;

export const IncludedData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL_DATA"),
    Schema.Literal("METADATA_ONLY"),
  ]).annotate({ identifier: "IncludedData" }),
);

export type IncludedData = typeof IncludedData.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RUNNING"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("TIMED_OUT"),
    Schema.Literal("ABORTED"),
    Schema.Literal("PENDING_REDRIVE"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const SensitiveData = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(262144).annotate({
      identifier: "SensitiveData",
      expected: "a string with at most 262144 code points",
    }),
  ),
);

export type SensitiveData = typeof SensitiveData.Type;

export const CloudWatchEventsExecutionDataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      included: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    }).annotate({ identifier: "CloudWatchEventsExecutionDataDetails" }),
  );

export type CloudWatchEventsExecutionDataDetails =
  typeof CloudWatchEventsExecutionDataDetails.Type;

export const TraceHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_2.annotate({ identifier: "TraceHeader" }),
  ),
);

export type TraceHeader = typeof TraceHeader.Type;

export const SensitiveError = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "SensitiveError",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type SensitiveError = typeof SensitiveError.Type;

export const SensitiveCause = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(32768).annotate({
      identifier: "SensitiveCause",
      expected: "a string with at most 32768 code points",
    }),
  ),
);

export type SensitiveCause = typeof SensitiveCause.Type;

export const ExecutionRedriveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REDRIVABLE"),
    Schema.Literal("NOT_REDRIVABLE"),
    Schema.Literal("REDRIVABLE_BY_MAP_RUN"),
  ]).annotate({ identifier: "ExecutionRedriveStatus" }),
);

export type ExecutionRedriveStatus = typeof ExecutionRedriveStatus.Type;

export const KmsKeyState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISABLED"),
    Schema.Literal("PENDING_DELETION"),
    Schema.Literal("PENDING_IMPORT"),
    Schema.Literal("UNAVAILABLE"),
    Schema.Literal("CREATING"),
  ]).annotate({ identifier: "KmsKeyState" }),
);

export type KmsKeyState = typeof KmsKeyState.Type;

export const MapRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RUNNING"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("ABORTED"),
  ]).annotate({ identifier: "MapRunStatus" }),
);

export type MapRunStatus = typeof MapRunStatus.Type;

export const MapRunItemCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pending: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    running: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    succeeded: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    failed: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    timedOut: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    aborted: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    total: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    resultsWritten: Schema.Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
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
  }).annotate({ identifier: "MapRunItemCounts" }),
);

export type MapRunItemCounts = typeof MapRunItemCounts.Type;

export const MapRunExecutionCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pending: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    running: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    succeeded: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    failed: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    timedOut: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    aborted: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    total: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    resultsWritten: Schema.Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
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
  }).annotate({ identifier: "MapRunExecutionCounts" }),
);

export type MapRunExecutionCounts = typeof MapRunExecutionCounts.Type;

export const StateMachineStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("DELETING")]).annotate(
    { identifier: "StateMachineStatus" },
  ),
);

export type StateMachineStatus = typeof StateMachineStatus.Type;

export const VariableReferences = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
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
          Schema.isMaxCodePoints(80).annotate({
            expected: "a string with at most 80 code points",
          }),
        ),
      ).annotate({
        identifier: "VariableReferences",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type VariableReferences = typeof VariableReferences.Type;

export const TaskToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "TaskToken",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type TaskToken = typeof TaskToken.Type;

export const SensitiveDataJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1048576).annotate({
      identifier: "SensitiveDataJobInput",
      expected: "a string with at most 1048576 code points",
    }),
  ),
);

export type SensitiveDataJobInput = typeof SensitiveDataJobInput.Type;

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "PageToken",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type PageToken = typeof PageToken.Type;

export const ListExecutionsPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(3096).annotate({
      identifier: "ListExecutionsPageToken",
      expected: "a string with at most 3096 code points",
    }),
  ),
);

export type ListExecutionsPageToken = typeof ListExecutionsPageToken.Type;

export const ExecutionRedriveFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REDRIVEN"),
    Schema.Literal("NOT_REDRIVEN"),
  ]).annotate({ identifier: "ExecutionRedriveFilter" }),
);

export type ExecutionRedriveFilter = typeof ExecutionRedriveFilter.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const SyncExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("TIMED_OUT"),
  ]).annotate({ identifier: "SyncExecutionStatus" }),
);

export type SyncExecutionStatus = typeof SyncExecutionStatus.Type;

export const BillingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    billedMemoryUsedInMB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    billedDurationInMilliseconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "BillingDetails" }),
);

export type BillingDetails = typeof BillingDetails.Type;

export const InspectionLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INFO"),
    Schema.Literal("DEBUG"),
    Schema.Literal("TRACE"),
  ]).annotate({ identifier: "InspectionLevel" }),
);

export type InspectionLevel = typeof InspectionLevel.Type;

export const TestStateStateName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(80).annotate({
      identifier: "TestStateStateName",
      expected: "a string with at most 80 code points",
    }),
  ),
);

export type TestStateStateName = typeof TestStateStateName.Type;

export const StateName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(80).annotate({
      identifier: "StateName",
      expected: "a string with at most 80 code points",
    }),
  ),
);

export type StateName = typeof StateName.Type;

export const TestExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("RETRIABLE"),
    Schema.Literal("CAUGHT_ERROR"),
  ]).annotate({ identifier: "TestExecutionStatus" }),
);

export type TestExecutionStatus = typeof TestExecutionStatus.Type;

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

export const ValidateStateMachineDefinitionSeverity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("ERROR"), Schema.Literal("WARNING")]).annotate(
      { identifier: "ValidateStateMachineDefinitionSeverity" },
    ),
  );

export type ValidateStateMachineDefinitionSeverity =
  typeof ValidateStateMachineDefinitionSeverity.Type;

export const ValidateStateMachineDefinitionResultCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("OK"), Schema.Literal("FAIL")]).annotate({
      identifier: "ValidateStateMachineDefinitionResultCode",
    }),
  );

export type ValidateStateMachineDefinitionResultCode =
  typeof ValidateStateMachineDefinitionResultCode.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "KmsKeyId",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_OWNED_KEY"),
    Schema.Literal("CUSTOMER_MANAGED_KMS_KEY"),
  ]).annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL"),
    Schema.Literal("ERROR"),
    Schema.Literal("FATAL"),
    Schema.Literal("OFF"),
  ]).annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const HistoryEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ActivityFailed"),
    Schema.Literal("ActivityScheduled"),
    Schema.Literal("ActivityScheduleFailed"),
    Schema.Literal("ActivityStarted"),
    Schema.Literal("ActivitySucceeded"),
    Schema.Literal("ActivityTimedOut"),
    Schema.Literal("ChoiceStateEntered"),
    Schema.Literal("ChoiceStateExited"),
    Schema.Literal("ExecutionAborted"),
    Schema.Literal("ExecutionFailed"),
    Schema.Literal("ExecutionStarted"),
    Schema.Literal("ExecutionSucceeded"),
    Schema.Literal("ExecutionTimedOut"),
    Schema.Literal("FailStateEntered"),
    Schema.Literal("LambdaFunctionFailed"),
    Schema.Literal("LambdaFunctionScheduled"),
    Schema.Literal("LambdaFunctionScheduleFailed"),
    Schema.Literal("LambdaFunctionStarted"),
    Schema.Literal("LambdaFunctionStartFailed"),
    Schema.Literal("LambdaFunctionSucceeded"),
    Schema.Literal("LambdaFunctionTimedOut"),
    Schema.Literal("MapIterationAborted"),
    Schema.Literal("MapIterationFailed"),
    Schema.Literal("MapIterationStarted"),
    Schema.Literal("MapIterationSucceeded"),
    Schema.Literal("MapStateAborted"),
    Schema.Literal("MapStateEntered"),
    Schema.Literal("MapStateExited"),
    Schema.Literal("MapStateFailed"),
    Schema.Literal("MapStateStarted"),
    Schema.Literal("MapStateSucceeded"),
    Schema.Literal("ParallelStateAborted"),
    Schema.Literal("ParallelStateEntered"),
    Schema.Literal("ParallelStateExited"),
    Schema.Literal("ParallelStateFailed"),
    Schema.Literal("ParallelStateStarted"),
    Schema.Literal("ParallelStateSucceeded"),
    Schema.Literal("PassStateEntered"),
    Schema.Literal("PassStateExited"),
    Schema.Literal("SucceedStateEntered"),
    Schema.Literal("SucceedStateExited"),
    Schema.Literal("TaskFailed"),
    Schema.Literal("TaskScheduled"),
    Schema.Literal("TaskStarted"),
    Schema.Literal("TaskStartFailed"),
    Schema.Literal("TaskStateAborted"),
    Schema.Literal("TaskStateEntered"),
    Schema.Literal("TaskStateExited"),
    Schema.Literal("TaskSubmitFailed"),
    Schema.Literal("TaskSubmitted"),
    Schema.Literal("TaskSucceeded"),
    Schema.Literal("TaskTimedOut"),
    Schema.Literal("WaitStateAborted"),
    Schema.Literal("WaitStateEntered"),
    Schema.Literal("WaitStateExited"),
    Schema.Literal("MapRunAborted"),
    Schema.Literal("MapRunFailed"),
    Schema.Literal("MapRunStarted"),
    Schema.Literal("MapRunSucceeded"),
    Schema.Literal("ExecutionRedriven"),
    Schema.Literal("MapRunRedriven"),
    Schema.Literal("EvaluationFailed"),
  ]).annotate({ identifier: "HistoryEventType" }),
);

export type HistoryEventType = typeof HistoryEventType.Type;

export const ExecutionRedrivenEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      redriveCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "ExecutionRedrivenEventDetails" }),
);

export type ExecutionRedrivenEventDetails =
  typeof ExecutionRedrivenEventDetails.Type;

export const MapStateStartedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      length: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "MapStateStartedEventDetails" }),
);

export type MapStateStartedEventDetails =
  typeof MapStateStartedEventDetails.Type;

export const MockResponseValidationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STRICT"),
    Schema.Literal("PRESENT"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "MockResponseValidationMode" }),
);

export type MockResponseValidationMode = typeof MockResponseValidationMode.Type;

export const InspectionDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    protocol: Schema.optionalKey(Schema.String),
    method: Schema.optionalKey(Schema.String),
    url: Schema.optionalKey(Schema.String),
    headers: Schema.optionalKey(Schema.String),
    body: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "InspectionDataRequest" }),
);

export type InspectionDataRequest = typeof InspectionDataRequest.Type;

export const InspectionDataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    protocol: Schema.optionalKey(Schema.String),
    statusCode: Schema.optionalKey(Schema.String),
    statusMessage: Schema.optionalKey(Schema.String),
    headers: Schema.optionalKey(Schema.String),
    body: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "InspectionDataResponse" }),
);

export type InspectionDataResponse = typeof InspectionDataResponse.Type;

export const InspectionErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    catchIndex: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    retryIndex: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    retryBackoffIntervalSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InspectionErrorDetails" }),
);

export type InspectionErrorDetails = typeof InspectionErrorDetails.Type;

export const HistoryEventExecutionDataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      truncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "HistoryEventExecutionDataDetails" }),
  );

export type HistoryEventExecutionDataDetails =
  typeof HistoryEventExecutionDataDetails.Type;

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "Identity",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type Identity = typeof Identity.Type;

export const ConnectorParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(262144).annotate({
      identifier: "ConnectorParameters",
      expected: "a string with at most 262144 code points",
    }),
  ),
);

export type ConnectorParameters = typeof ConnectorParameters.Type;

export const AssignedVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.annotate({ format: "password" }),
  ).check(
    Schema.isPropertyNames(
      Schema.String.annotate({ format: "password" }),
    ).annotate({
      identifier: "AssignedVariables",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssignedVariables = typeof AssignedVariables.Type;

export const AssignedVariablesDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AssignedVariablesDetails" }),
);

export type AssignedVariablesDetails = typeof AssignedVariablesDetails.Type;

export const EvaluationFailureLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "EvaluationFailureLocation",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type EvaluationFailureLocation = typeof EvaluationFailureLocation.Type;

export const TaskStartedEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Name,
    resource: Name,
  }).annotate({ identifier: "TaskStartedEventDetails" }),
);

export type TaskStartedEventDetails = typeof TaskStartedEventDetails.Type;

export const MapIterationEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Name),
    index: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "MapIterationEventDetails" }),
);

export type MapIterationEventDetails = typeof MapIterationEventDetails.Type;

export const CreateActivityOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    activityArn: Arn,
    creationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
);

export type CreateActivityOutput = typeof CreateActivityOutput.Type;

export const TooManyTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    resourceName: Schema.optionalKey(Arn),
  }),
);

export type TooManyTags = typeof TooManyTags.Type;

export const CreateStateMachineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
    creationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    stateMachineVersionArn: Schema.optionalKey(Arn),
  }),
);

export type CreateStateMachineOutput = typeof CreateStateMachineOutput.Type;

export const CreateStateMachineAliasOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineAliasArn: Arn,
      creationDate: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
);

export type CreateStateMachineAliasOutput =
  typeof CreateStateMachineAliasOutput.Type;

export const ResourceNotFound = TooManyTags;

export type ResourceNotFound = typeof ResourceNotFound.Type;

export const DeleteActivityInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    activityArn: Arn,
  }),
);

export type DeleteActivityInput = typeof DeleteActivityInput.Type;

export const DeleteStateMachineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
  }),
);

export type DeleteStateMachineInput = typeof DeleteStateMachineInput.Type;

export const DeleteStateMachineAliasInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineAliasArn: Arn,
    }),
);

export type DeleteStateMachineAliasInput =
  typeof DeleteStateMachineAliasInput.Type;

export const DescribeActivityInput = DeleteActivityInput;

export type DescribeActivityInput = typeof DescribeActivityInput.Type;

export const DescribeStateMachineAliasInput = DeleteStateMachineAliasInput;

export type DescribeStateMachineAliasInput =
  typeof DescribeStateMachineAliasInput.Type;

export const GetActivityTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    activityArn: Arn,
    workerName: Schema.optionalKey(Name),
  }),
);

export type GetActivityTaskInput = typeof GetActivityTaskInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PublishStateMachineVersionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      creationDate: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      stateMachineVersionArn: Arn,
    }),
  );

export type PublishStateMachineVersionOutput =
  typeof PublishStateMachineVersionOutput.Type;

export const StartExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    startDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
);

export type StartExecutionOutput = typeof StartExecutionOutput.Type;

export const UpdateStateMachineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    updateDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    revisionId: Schema.optionalKey(Schema.String),
    stateMachineVersionArn: Schema.optionalKey(Arn),
  }),
);

export type UpdateStateMachineOutput = typeof UpdateStateMachineOutput.Type;

export const RoutingConfigurationListItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineVersionArn: Arn,
      weight: Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "RoutingConfigurationListItem" }),
);

export type RoutingConfigurationListItem =
  typeof RoutingConfigurationListItem.Type;

export const ActivityListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    activityArn: Arn,
    name: Name,
    creationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ActivityListItem" }),
);

export type ActivityListItem = typeof ActivityListItem.Type;

export const CloudWatchLogsLogGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupArn: Schema.optionalKey(Arn),
  }).annotate({ identifier: "CloudWatchLogsLogGroup" }),
);

export type CloudWatchLogsLogGroup = typeof CloudWatchLogsLogGroup.Type;

export const StateMachineListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
    name: Name,
    type: StateMachineType,
    creationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "StateMachineListItem" }),
);

export type StateMachineListItem = typeof StateMachineListItem.Type;

export const PublishStateMachineVersionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineArn: Arn,
      revisionId: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(VersionDescription),
    }),
);

export type PublishStateMachineVersionInput =
  typeof PublishStateMachineVersionInput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    reason: Schema.optionalKey(ValidationExceptionReason),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteStateMachineVersionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineVersionArn: LongArn,
    }),
);

export type DeleteStateMachineVersionInput =
  typeof DeleteStateMachineVersionInput.Type;

export const DescribeMapRunInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    mapRunArn: LongArn,
  }),
);

export type DescribeMapRunInput = typeof DescribeMapRunInput.Type;

export const UpdateMapRunInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    mapRunArn: LongArn,
    maxConcurrency: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    toleratedFailurePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "float" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    toleratedFailureCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateMapRunInput = typeof UpdateMapRunInput.Type;

export const MapRunListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    mapRunArn: LongArn,
    stateMachineArn: Arn,
    startDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    stopDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "MapRunListItem" }),
);

export type MapRunListItem = typeof MapRunListItem.Type;

export const StateMachineAliasListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineAliasArn: LongArn,
    creationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "StateMachineAliasListItem" }),
);

export type StateMachineAliasListItem = typeof StateMachineAliasListItem.Type;

export const StateMachineVersionListItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineVersionArn: LongArn,
      creationDate: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }).annotate({ identifier: "StateMachineVersionListItem" }),
);

export type StateMachineVersionListItem =
  typeof StateMachineVersionListItem.Type;

export const MapRunStartedEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    mapRunArn: Schema.optionalKey(LongArn),
  }).annotate({ identifier: "MapRunStartedEventDetails" }),
);

export type MapRunStartedEventDetails = typeof MapRunStartedEventDetails.Type;

export const MapRunRedrivenEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    mapRunArn: Schema.optionalKey(LongArn),
    redriveCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "MapRunRedrivenEventDetails" }),
);

export type MapRunRedrivenEventDetails = typeof MapRunRedrivenEventDetails.Type;

export const TaskCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    roleArn: Schema.optionalKey(LongArn),
  }).annotate({ identifier: "TaskCredentials" }),
);

export type TaskCredentials = typeof TaskCredentials.Type;

export const DescribeExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    includedData: Schema.optionalKey(IncludedData),
  }),
);

export type DescribeExecutionInput = typeof DescribeExecutionInput.Type;

export const DescribeStateMachineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
    includedData: Schema.optionalKey(IncludedData),
  }),
);

export type DescribeStateMachineInput = typeof DescribeStateMachineInput.Type;

export const DescribeStateMachineForExecutionInput = DescribeExecutionInput;

export type DescribeStateMachineForExecutionInput =
  typeof DescribeStateMachineForExecutionInput.Type;

export const ExecutionListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    stateMachineArn: Arn,
    name: Name,
    status: ExecutionStatus,
    startDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    stopDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    mapRunArn: Schema.optionalKey(LongArn),
    itemCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    stateMachineVersionArn: Schema.optionalKey(Arn),
    stateMachineAliasArn: Schema.optionalKey(Arn),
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
  }).annotate({ identifier: "ExecutionListItem" }),
);

export type ExecutionListItem = typeof ExecutionListItem.Type;

export const StartExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
    name: Schema.optionalKey(Name),
    input: Schema.optionalKey(SensitiveData),
    traceHeader: Schema.optionalKey(TraceHeader),
  }),
);

export type StartExecutionInput = typeof StartExecutionInput.Type;

export const StartSyncExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
    name: Schema.optionalKey(Name),
    input: Schema.optionalKey(SensitiveData),
    traceHeader: Schema.optionalKey(TraceHeader),
    includedData: Schema.optionalKey(IncludedData),
  }),
);

export type StartSyncExecutionInput = typeof StartSyncExecutionInput.Type;

export const StopExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
  }),
);

export type StopExecutionInput = typeof StopExecutionInput.Type;

export const ActivityFailedEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
  }).annotate({ identifier: "ActivityFailedEventDetails" }),
);

export type ActivityFailedEventDetails = typeof ActivityFailedEventDetails.Type;

export const ActivityScheduleFailedEventDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "ActivityScheduleFailedEventDetails" }),
  );

export type ActivityScheduleFailedEventDetails =
  typeof ActivityScheduleFailedEventDetails.Type;

export const ActivityTimedOutEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "ActivityTimedOutEventDetails" }),
);

export type ActivityTimedOutEventDetails =
  typeof ActivityTimedOutEventDetails.Type;

export const TaskFailedEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Name,
    resource: Name,
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
  }).annotate({ identifier: "TaskFailedEventDetails" }),
);

export type TaskFailedEventDetails = typeof TaskFailedEventDetails.Type;

export const TaskStartFailedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resourceType: Name,
      resource: Name,
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "TaskStartFailedEventDetails" }),
);

export type TaskStartFailedEventDetails =
  typeof TaskStartFailedEventDetails.Type;

export const TaskSubmitFailedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resourceType: Name,
      resource: Name,
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "TaskSubmitFailedEventDetails" }),
);

export type TaskSubmitFailedEventDetails =
  typeof TaskSubmitFailedEventDetails.Type;

export const TaskTimedOutEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Name,
    resource: Name,
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
  }).annotate({ identifier: "TaskTimedOutEventDetails" }),
);

export type TaskTimedOutEventDetails = typeof TaskTimedOutEventDetails.Type;

export const ExecutionFailedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "ExecutionFailedEventDetails" }),
);

export type ExecutionFailedEventDetails =
  typeof ExecutionFailedEventDetails.Type;

export const ExecutionAbortedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "ExecutionAbortedEventDetails" }),
);

export type ExecutionAbortedEventDetails =
  typeof ExecutionAbortedEventDetails.Type;

export const ExecutionTimedOutEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "ExecutionTimedOutEventDetails" }),
);

export type ExecutionTimedOutEventDetails =
  typeof ExecutionTimedOutEventDetails.Type;

export const LambdaFunctionFailedEventDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "LambdaFunctionFailedEventDetails" }),
  );

export type LambdaFunctionFailedEventDetails =
  typeof LambdaFunctionFailedEventDetails.Type;

export const LambdaFunctionScheduleFailedEventDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "LambdaFunctionScheduleFailedEventDetails" }),
  );

export type LambdaFunctionScheduleFailedEventDetails =
  typeof LambdaFunctionScheduleFailedEventDetails.Type;

export const LambdaFunctionStartFailedEventDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "LambdaFunctionStartFailedEventDetails" }),
  );

export type LambdaFunctionStartFailedEventDetails =
  typeof LambdaFunctionStartFailedEventDetails.Type;

export const LambdaFunctionTimedOutEventDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
    }).annotate({ identifier: "LambdaFunctionTimedOutEventDetails" }),
  );

export type LambdaFunctionTimedOutEventDetails =
  typeof LambdaFunctionTimedOutEventDetails.Type;

export const MapRunFailedEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
  }).annotate({ identifier: "MapRunFailedEventDetails" }),
);

export type MapRunFailedEventDetails = typeof MapRunFailedEventDetails.Type;

export const MockErrorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
  }).annotate({ identifier: "MockErrorOutput" }),
);

export type MockErrorOutput = typeof MockErrorOutput.Type;

export const DescribeExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    stateMachineArn: Arn,
    name: Schema.optionalKey(Name),
    status: ExecutionStatus,
    startDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    stopDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    input: Schema.optionalKey(SensitiveData),
    inputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
    output: Schema.optionalKey(SensitiveData),
    outputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
    traceHeader: Schema.optionalKey(TraceHeader),
    mapRunArn: Schema.optionalKey(LongArn),
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
    stateMachineVersionArn: Schema.optionalKey(Arn),
    stateMachineAliasArn: Schema.optionalKey(Arn),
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
    redriveStatusReason: Schema.optionalKey(SensitiveData),
  }),
);

export type DescribeExecutionOutput = typeof DescribeExecutionOutput.Type;

export const KmsInvalidStateException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    kmsKeyState: Schema.optionalKey(KmsKeyState),
    message: Schema.optionalKey(Schema.String),
  }),
);

export type KmsInvalidStateException = typeof KmsInvalidStateException.Type;

export const DescribeMapRunOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    mapRunArn: LongArn,
    executionArn: Arn,
    status: MapRunStatus,
    startDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    stopDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    maxConcurrency: Schema.Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    toleratedFailurePercentage: Schema.Number.annotate({
      format: "float",
      default: 0,
    }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    toleratedFailureCount: Schema.Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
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
  }),
);

export type DescribeMapRunOutput = typeof DescribeMapRunOutput.Type;

export const SendTaskFailureInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskToken: TaskToken,
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
  }),
);

export type SendTaskFailureInput = typeof SendTaskFailureInput.Type;

export const SendTaskHeartbeatInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskToken: TaskToken,
  }),
);

export type SendTaskHeartbeatInput = typeof SendTaskHeartbeatInput.Type;

export const SendTaskSuccessInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskToken: TaskToken,
    output: SensitiveData,
  }),
);

export type SendTaskSuccessInput = typeof SendTaskSuccessInput.Type;

export const GetActivityTaskOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskToken: Schema.optionalKey(TaskToken),
    input: Schema.optionalKey(SensitiveDataJobInput),
  }),
);

export type GetActivityTaskOutput = typeof GetActivityTaskOutput.Type;

export const GetExecutionHistoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    reverseOrder: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    nextToken: Schema.optionalKey(PageToken),
    includeExecutionData: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetExecutionHistoryInput = typeof GetExecutionHistoryInput.Type;

export const ListActivitiesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(PageToken),
  }),
);

export type ListActivitiesInput = typeof ListActivitiesInput.Type;

export const ListMapRunsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(PageToken),
  }),
);

export type ListMapRunsInput = typeof ListMapRunsInput.Type;

export const ListStateMachineAliasesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineArn: Arn,
      nextToken: Schema.optionalKey(PageToken),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListStateMachineAliasesInput =
  typeof ListStateMachineAliasesInput.Type;

export const ListStateMachineVersionsInput = ListStateMachineAliasesInput;

export type ListStateMachineVersionsInput =
  typeof ListStateMachineVersionsInput.Type;

export const ListStateMachinesInput = ListActivitiesInput;

export type ListStateMachinesInput = typeof ListStateMachinesInput.Type;

export const ListExecutionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Schema.optionalKey(Arn),
    statusFilter: Schema.optionalKey(ExecutionStatus),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(ListExecutionsPageToken),
    mapRunArn: Schema.optionalKey(LongArn),
    redriveFilter: Schema.optionalKey(ExecutionRedriveFilter),
  }),
);

export type ListExecutionsInput = typeof ListExecutionsInput.Type;

export const RedriveExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    clientToken: Schema.optionalKey(ClientToken),
  }),
);

export type RedriveExecutionInput = typeof RedriveExecutionInput.Type;

export const StartSyncExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionArn: Arn,
    stateMachineArn: Schema.optionalKey(Arn),
    name: Schema.optionalKey(Name),
    startDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    stopDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    status: SyncExecutionStatus,
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
    input: Schema.optionalKey(SensitiveData),
    inputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
    output: Schema.optionalKey(SensitiveData),
    outputDetails: Schema.optionalKey(CloudWatchEventsExecutionDataDetails),
    traceHeader: Schema.optionalKey(TraceHeader),
    billingDetails: Schema.optionalKey(BillingDetails),
  }),
);

export type StartSyncExecutionOutput = typeof StartSyncExecutionOutput.Type;

export const TestStateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    retrierRetryCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    errorCausedByState: Schema.optionalKey(TestStateStateName),
    mapIterationFailureCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    mapItemReaderData: Schema.optionalKey(SensitiveData),
  }).annotate({ identifier: "TestStateConfiguration" }),
);

export type TestStateConfiguration = typeof TestStateConfiguration.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Arn,
    tagKeys: Schema.Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const ValidateStateMachineDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      definition: Definition,
      type: Schema.optionalKey(StateMachineType),
      severity: Schema.optionalKey(ValidateStateMachineDefinitionSeverity),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ValidateStateMachineDefinitionInput =
  typeof ValidateStateMachineDefinitionInput.Type;

export const ValidateStateMachineDefinitionDiagnostic =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      severity: ValidateStateMachineDefinitionSeverity,
      code: Schema.String.annotate({ format: "password" }),
      message: Schema.String.annotate({ format: "password" }),
      location: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }).annotate({ identifier: "ValidateStateMachineDefinitionDiagnostic" }),
  );

export type ValidateStateMachineDefinitionDiagnostic =
  typeof ValidateStateMachineDefinitionDiagnostic.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Schema.optionalKey(TagKey),
    value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    kmsKeyId: Schema.optionalKey(KmsKeyId),
    kmsDataKeyReusePeriodSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema.isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
    type: EncryptionType,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const InspectionData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    input: Schema.optionalKey(SensitiveData),
    afterArguments: Schema.optionalKey(SensitiveData),
    afterInputPath: Schema.optionalKey(SensitiveData),
    afterParameters: Schema.optionalKey(SensitiveData),
    result: Schema.optionalKey(SensitiveData),
    afterResultSelector: Schema.optionalKey(SensitiveData),
    afterResultPath: Schema.optionalKey(SensitiveData),
    request: Schema.optionalKey(InspectionDataRequest),
    response: Schema.optionalKey(InspectionDataResponse),
    variables: Schema.optionalKey(SensitiveData),
    errorDetails: Schema.optionalKey(InspectionErrorDetails),
    afterItemsPath: Schema.optionalKey(SensitiveData),
    afterItemSelector: Schema.optionalKey(SensitiveData),
    afterItemBatcher: Schema.optionalKey(SensitiveData),
    afterItemsPointer: Schema.optionalKey(SensitiveData),
    toleratedFailureCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    toleratedFailurePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "float" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    maxConcurrency: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InspectionData", format: "password" }),
);

export type InspectionData = typeof InspectionData.Type;

export const ActivityScheduledEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resource: Arn,
      input: Schema.optionalKey(SensitiveData),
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
    }).annotate({ identifier: "ActivityScheduledEventDetails" }),
);

export type ActivityScheduledEventDetails =
  typeof ActivityScheduledEventDetails.Type;

export const ActivitySucceededEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      output: Schema.optionalKey(SensitiveData),
      outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
    }).annotate({ identifier: "ActivitySucceededEventDetails" }),
);

export type ActivitySucceededEventDetails =
  typeof ActivitySucceededEventDetails.Type;

export const TaskSubmittedEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Name,
    resource: Name,
    output: Schema.optionalKey(SensitiveData),
    outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
  }).annotate({ identifier: "TaskSubmittedEventDetails" }),
);

export type TaskSubmittedEventDetails = typeof TaskSubmittedEventDetails.Type;

export const TaskSucceededEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Name,
    resource: Name,
    output: Schema.optionalKey(SensitiveData),
    outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
  }).annotate({ identifier: "TaskSucceededEventDetails" }),
);

export type TaskSucceededEventDetails = typeof TaskSucceededEventDetails.Type;

export const ExecutionStartedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      input: Schema.optionalKey(SensitiveData),
      inputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
      roleArn: Schema.optionalKey(Arn),
      stateMachineAliasArn: Schema.optionalKey(Arn),
      stateMachineVersionArn: Schema.optionalKey(Arn),
    }).annotate({ identifier: "ExecutionStartedEventDetails" }),
);

export type ExecutionStartedEventDetails =
  typeof ExecutionStartedEventDetails.Type;

export const ExecutionSucceededEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      output: Schema.optionalKey(SensitiveData),
      outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
    }).annotate({ identifier: "ExecutionSucceededEventDetails" }),
);

export type ExecutionSucceededEventDetails =
  typeof ExecutionSucceededEventDetails.Type;

export const LambdaFunctionSucceededEventDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      output: Schema.optionalKey(SensitiveData),
      outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
    }).annotate({ identifier: "LambdaFunctionSucceededEventDetails" }),
  );

export type LambdaFunctionSucceededEventDetails =
  typeof LambdaFunctionSucceededEventDetails.Type;

export const StateEnteredEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Name,
    input: Schema.optionalKey(SensitiveData),
    inputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
  }).annotate({ identifier: "StateEnteredEventDetails" }),
);

export type StateEnteredEventDetails = typeof StateEnteredEventDetails.Type;

export const ActivityStartedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      workerName: Schema.optionalKey(Identity),
    }).annotate({ identifier: "ActivityStartedEventDetails" }),
);

export type ActivityStartedEventDetails =
  typeof ActivityStartedEventDetails.Type;

export const StateExitedEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Name,
    output: Schema.optionalKey(SensitiveData),
    outputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
    assignedVariables: Schema.optionalKey(AssignedVariables),
    assignedVariablesDetails: Schema.optionalKey(AssignedVariablesDetails),
  }).annotate({ identifier: "StateExitedEventDetails" }),
);

export type StateExitedEventDetails = typeof StateExitedEventDetails.Type;

export const EvaluationFailedEventDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      error: Schema.optionalKey(SensitiveError),
      cause: Schema.optionalKey(SensitiveCause),
      location: Schema.optionalKey(EvaluationFailureLocation),
      state: StateName,
    }).annotate({ identifier: "EvaluationFailedEventDetails" }),
);

export type EvaluationFailedEventDetails =
  typeof EvaluationFailedEventDetails.Type;

export const CreateStateMachineAliasInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      description: Schema.optionalKey(AliasDescription),
      name: CharacterRestrictedName,
      routingConfiguration: Schema.Array(RoutingConfigurationListItem).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    }),
);

export type CreateStateMachineAliasInput =
  typeof CreateStateMachineAliasInput.Type;

export const DescribeStateMachineAliasOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineAliasArn: Schema.optionalKey(Arn),
      name: Schema.optionalKey(Name),
      description: Schema.optionalKey(AliasDescription),
      routingConfiguration: Schema.optionalKey(
        Schema.Array(RoutingConfigurationListItem).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
    }),
);

export type DescribeStateMachineAliasOutput =
  typeof DescribeStateMachineAliasOutput.Type;

export const UpdateStateMachineAliasInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineAliasArn: Arn,
      description: Schema.optionalKey(AliasDescription),
      routingConfiguration: Schema.optionalKey(
        Schema.Array(RoutingConfigurationListItem).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
    }),
);

export type UpdateStateMachineAliasInput =
  typeof UpdateStateMachineAliasInput.Type;

export const ListActivitiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    activities: Schema.Array(ActivityListItem),
    nextToken: Schema.optionalKey(PageToken),
  }),
);

export type ListActivitiesOutput = typeof ListActivitiesOutput.Type;

export const LogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cloudWatchLogsLogGroup: Schema.optionalKey(CloudWatchLogsLogGroup),
  }).annotate({ identifier: "LogDestination" }),
);

export type LogDestination = typeof LogDestination.Type;

export const ListStateMachinesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachines: Schema.Array(StateMachineListItem),
    nextToken: Schema.optionalKey(PageToken),
  }),
);

export type ListStateMachinesOutput = typeof ListStateMachinesOutput.Type;

export const ListMapRunsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    mapRuns: Schema.Array(MapRunListItem),
    nextToken: Schema.optionalKey(PageToken),
  }),
);

export type ListMapRunsOutput = typeof ListMapRunsOutput.Type;

export const ListStateMachineAliasesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineAliases: Schema.Array(StateMachineAliasListItem),
      nextToken: Schema.optionalKey(PageToken),
    }),
);

export type ListStateMachineAliasesOutput =
  typeof ListStateMachineAliasesOutput.Type;

export const ListStateMachineVersionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      stateMachineVersions: Schema.Array(StateMachineVersionListItem),
      nextToken: Schema.optionalKey(PageToken),
    }),
);

export type ListStateMachineVersionsOutput =
  typeof ListStateMachineVersionsOutput.Type;

export const TaskScheduledEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Name,
    resource: Name,
    region: Name,
    parameters: ConnectorParameters,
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
  }).annotate({ identifier: "TaskScheduledEventDetails" }),
);

export type TaskScheduledEventDetails = typeof TaskScheduledEventDetails.Type;

export const LambdaFunctionScheduledEventDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resource: Arn,
      input: Schema.optionalKey(SensitiveData),
      inputDetails: Schema.optionalKey(HistoryEventExecutionDataDetails),
      timeoutInSeconds: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      taskCredentials: Schema.optionalKey(TaskCredentials),
    }).annotate({ identifier: "LambdaFunctionScheduledEventDetails" }),
  );

export type LambdaFunctionScheduledEventDetails =
  typeof LambdaFunctionScheduledEventDetails.Type;

export const ListExecutionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executions: Schema.Array(ExecutionListItem),
    nextToken: Schema.optionalKey(ListExecutionsPageToken),
  }),
);

export type ListExecutionsOutput = typeof ListExecutionsOutput.Type;

export const MockInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    result: Schema.optionalKey(SensitiveData),
    errorOutput: Schema.optionalKey(MockErrorOutput),
    fieldValidationMode: Schema.optionalKey(MockResponseValidationMode),
  }).annotate({ identifier: "MockInput" }),
);

export type MockInput = typeof MockInput.Type;

export const ValidateStateMachineDefinitionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      result: ValidateStateMachineDefinitionResultCode,
      diagnostics: Schema.Array(ValidateStateMachineDefinitionDiagnostic),
      truncated: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ValidateStateMachineDefinitionOutput =
  typeof ValidateStateMachineDefinitionOutput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Arn,
    tags: Schema.Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateActivityInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Name,
    tags: Schema.optionalKey(Schema.Array(Tag)),
    encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  }),
);

export type CreateActivityInput = typeof CreateActivityInput.Type;

export const DescribeActivityOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    activityArn: Arn,
    name: Name,
    creationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  }),
);

export type DescribeActivityOutput = typeof DescribeActivityOutput.Type;

export const TestStateOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    output: Schema.optionalKey(SensitiveData),
    error: Schema.optionalKey(SensitiveError),
    cause: Schema.optionalKey(SensitiveCause),
    inspectionData: Schema.optionalKey(InspectionData),
    nextState: Schema.optionalKey(StateName),
    status: Schema.optionalKey(TestExecutionStatus),
  }),
);

export type TestStateOutput = typeof TestStateOutput.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    level: Schema.optionalKey(LogLevel),
    includeExecutionData: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    destinations: Schema.optionalKey(Schema.Array(LogDestination)),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const HistoryEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    timestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    type: HistoryEventType,
    id: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    previousEventId: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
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
    activityStartedEventDetails: Schema.optionalKey(
      ActivityStartedEventDetails,
    ),
    activitySucceededEventDetails: Schema.optionalKey(
      ActivitySucceededEventDetails,
    ),
    activityTimedOutEventDetails: Schema.optionalKey(
      ActivityTimedOutEventDetails,
    ),
    taskFailedEventDetails: Schema.optionalKey(TaskFailedEventDetails),
    taskScheduledEventDetails: Schema.optionalKey(TaskScheduledEventDetails),
    taskStartFailedEventDetails: Schema.optionalKey(
      TaskStartFailedEventDetails,
    ),
    taskStartedEventDetails: Schema.optionalKey(TaskStartedEventDetails),
    taskSubmitFailedEventDetails: Schema.optionalKey(
      TaskSubmitFailedEventDetails,
    ),
    taskSubmittedEventDetails: Schema.optionalKey(TaskSubmittedEventDetails),
    taskSucceededEventDetails: Schema.optionalKey(TaskSucceededEventDetails),
    taskTimedOutEventDetails: Schema.optionalKey(TaskTimedOutEventDetails),
    executionFailedEventDetails: Schema.optionalKey(
      ExecutionFailedEventDetails,
    ),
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
    mapStateStartedEventDetails: Schema.optionalKey(
      MapStateStartedEventDetails,
    ),
    mapIterationStartedEventDetails: Schema.optionalKey(
      MapIterationEventDetails,
    ),
    mapIterationSucceededEventDetails: Schema.optionalKey(
      MapIterationEventDetails,
    ),
    mapIterationFailedEventDetails: Schema.optionalKey(
      MapIterationEventDetails,
    ),
    mapIterationAbortedEventDetails: Schema.optionalKey(
      MapIterationEventDetails,
    ),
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
  }).annotate({ identifier: "HistoryEvent" }),
);

export type HistoryEvent = typeof HistoryEvent.Type;

export const TestStateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    definition: Definition,
    roleArn: Schema.optionalKey(Arn),
    input: Schema.optionalKey(SensitiveData),
    inspectionLevel: Schema.optionalKey(InspectionLevel),
    revealSecrets: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    variables: Schema.optionalKey(SensitiveData),
    stateName: Schema.optionalKey(TestStateStateName),
    mock: Schema.optionalKey(MockInput),
    context: Schema.optionalKey(SensitiveData),
    stateConfiguration: Schema.optionalKey(TestStateConfiguration),
  }),
);

export type TestStateInput = typeof TestStateInput.Type;

export const CreateStateMachineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Name,
    definition: Definition,
    roleArn: Arn,
    type: Schema.optionalKey(StateMachineType),
    loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
    tags: Schema.optionalKey(Schema.Array(Tag)),
    tracingConfiguration: Schema.optionalKey(TracingConfiguration),
    publish: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    versionDescription: Schema.optionalKey(VersionDescription),
    encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  }),
);

export type CreateStateMachineInput = typeof CreateStateMachineInput.Type;

export const DescribeStateMachineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
    name: Name,
    status: Schema.optionalKey(StateMachineStatus),
    definition: Definition,
    roleArn: Arn,
    type: StateMachineType,
    creationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
    tracingConfiguration: Schema.optionalKey(TracingConfiguration),
    label: Schema.optionalKey(Schema.String),
    revisionId: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(VersionDescription),
    encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    variableReferences: Schema.optionalKey(VariableReferences),
  }),
);

export type DescribeStateMachineOutput = typeof DescribeStateMachineOutput.Type;

export const DescribeStateMachineForExecutionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      stateMachineArn: Arn,
      name: Name,
      definition: Definition,
      roleArn: Arn,
      updateDate: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
      tracingConfiguration: Schema.optionalKey(TracingConfiguration),
      mapRunArn: Schema.optionalKey(LongArn),
      label: Schema.optionalKey(Schema.String),
      revisionId: Schema.optionalKey(Schema.String),
      encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
      variableReferences: Schema.optionalKey(VariableReferences),
    }),
  );

export type DescribeStateMachineForExecutionOutput =
  typeof DescribeStateMachineForExecutionOutput.Type;

export const UpdateStateMachineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stateMachineArn: Arn,
    definition: Schema.optionalKey(Definition),
    roleArn: Schema.optionalKey(Arn),
    loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
    tracingConfiguration: Schema.optionalKey(TracingConfiguration),
    publish: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    versionDescription: Schema.optionalKey(VersionDescription),
    encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateStateMachineInput = typeof UpdateStateMachineInput.Type;

export const GetExecutionHistoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    events: Schema.Array(HistoryEvent),
    nextToken: Schema.optionalKey(PageToken),
  }),
);

export type GetExecutionHistoryOutput = typeof GetExecutionHistoryOutput.Type;
