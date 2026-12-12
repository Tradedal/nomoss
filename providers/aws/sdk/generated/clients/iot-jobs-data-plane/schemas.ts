// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+|^\\$next$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[.$a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\p{C}]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

export const DescribeJobExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern),
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      includeJobDocument: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      executionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DescribeJobExecutionRequest =
  typeof DescribeJobExecutionRequest.Type;

export const CertificateValidationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CertificateValidationException =
  typeof CertificateValidationException.Type;

export const InvalidRequestException = CertificateValidationException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = CertificateValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = CertificateValidationException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const TerminalStateException = CertificateValidationException;

export type TerminalStateException = typeof TerminalStateException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    payload: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const GetPendingJobExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    }),
);

export type GetPendingJobExecutionsRequest =
  typeof GetPendingJobExecutionsRequest.Type;

export const StartCommandExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type StartCommandExecutionResponseContent =
  typeof StartCommandExecutionResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = CertificateValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = CertificateValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = CertificateValidationException;

export type ValidationException = typeof ValidationException.Type;

export const InvalidStateTransitionException = CertificateValidationException;

export type InvalidStateTransitionException =
  typeof InvalidStateTransitionException.Type;

export const JobExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    queuedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    versionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    executionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JobExecutionSummary" }),
);

export type JobExecutionSummary = typeof JobExecutionSummary.Type;

export const DetailsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), schemaPattern_6),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "DetailsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DetailsMap = typeof DetailsMap.Type;

export const JobExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobExecutionStatus" }),
);

export type JobExecutionStatus = typeof JobExecutionStatus.Type;

export const CommandParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    B: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    I: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    L: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    D: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    BIN: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    UL: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "CommandParameterValue" }),
);

export type CommandParameterValue = typeof CommandParameterValue.Type;

export const GetPendingJobExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      inProgressJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobExecutionSummary)),
      ),
      queuedJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobExecutionSummary)),
      ),
    }),
  );

export type GetPendingJobExecutionsResponseContent =
  typeof GetPendingJobExecutionsResponseContent.Type;

export const StartNextPendingJobExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      statusDetails: Schema_optionalKey(optionalRestJsonMember(DetailsMap)),
      stepTimeoutInMinutes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type StartNextPendingJobExecutionRequest =
  typeof StartNextPendingJobExecutionRequest.Type;

export const UpdateJobExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    status: JobExecutionStatus,
    statusDetails: Schema_optionalKey(optionalRestJsonMember(DetailsMap)),
    stepTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    includeJobExecutionState: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    includeJobDocument: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    executionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateJobExecutionRequest = typeof UpdateJobExecutionRequest.Type;

export const JobExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JobExecutionStatus)),
    statusDetails: Schema_optionalKey(optionalRestJsonMember(DetailsMap)),
    queuedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    approximateSecondsBeforeTimedOut: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    versionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    executionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    jobDocument: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
  }).annotate({ identifier: "JobExecution" }),
);

export type JobExecution = typeof JobExecution.Type;

export const JobExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(JobExecutionStatus)),
    statusDetails: Schema_optionalKey(optionalRestJsonMember(DetailsMap)),
    versionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobExecutionState" }),
);

export type JobExecutionState = typeof JobExecutionState.Type;

export const CommandExecutionParameterMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, CommandParameterValue).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(192),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "CommandExecutionParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CommandExecutionParameterMap =
  typeof CommandExecutionParameterMap.Type;

export const DescribeJobExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      execution: Schema_optionalKey(optionalRestJsonMember(JobExecution)),
    }),
  );

export type DescribeJobExecutionResponseContent =
  typeof DescribeJobExecutionResponseContent.Type;

export const StartNextPendingJobExecutionResponseContent =
  DescribeJobExecutionResponseContent;

export type StartNextPendingJobExecutionResponseContent =
  typeof StartNextPendingJobExecutionResponseContent.Type;

export const UpdateJobExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionState: Schema_optionalKey(
        optionalRestJsonMember(JobExecutionState),
      ),
      jobDocument: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32768),
          ),
        ),
      ),
    }),
  );

export type UpdateJobExecutionResponseContent =
  typeof UpdateJobExecutionResponseContent.Type;

export const StartCommandExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
      commandArn: Schema_String,
      parameters: Schema_optionalKey(
        optionalRestJsonMember(CommandExecutionParameterMap),
      ),
      executionTimeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type StartCommandExecutionRequest =
  typeof StartCommandExecutionRequest.Type;
