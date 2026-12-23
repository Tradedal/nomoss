// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-us-gov):connect:[a-z]{2}(-[a-z]+){1,2}-[0-9]{1}:[0-9]{1,20}:instance\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    RetryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    QuotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    RetryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelTimeOffRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    TimeOffId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type CancelTimeOffRequest = typeof CancelTimeOffRequest.Type;

export const CreateTimeOffResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TimeOffId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
);

export type CreateTimeOffResponseContent =
  typeof CreateTimeOffResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      QuotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
      ServiceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const GetTimeOffRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    TimeOffId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type GetTimeOffRequest = typeof GetTimeOffRequest.Type;

export const RejectTimeOffRequest = CancelTimeOffRequest;

export type RejectTimeOffRequest = typeof RejectTimeOffRequest.Type;

export const RuleFailureAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleFailureAction" }),
);

export type RuleFailureAction = typeof RuleFailureAction.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ApprovalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApprovalType" }),
);

export type ApprovalType = typeof ApprovalType.Type;

export const TimeOffStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeOffStatus" }),
);

export type TimeOffStatus = typeof TimeOffStatus.Type;

export const ActorInfo = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ConnectUserArn: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
        ),
      }).annotate({ title: "ConnectUserArn" }),
      Struct({
        AWSIdentityArn: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
        ),
      }).annotate({ title: "AWSIdentityArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ActorInfo" }),
);

export type ActorInfo = typeof ActorInfo.Type;

export const TimeOffValidationSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeOffValidationSeverity" }),
);

export type TimeOffValidationSeverity = typeof TimeOffValidationSeverity.Type;

export const TimeOffValidationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeOffValidationCode" }),
);

export type TimeOffValidationCode = typeof TimeOffValidationCode.Type;

export const DurationUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DurationUnit" }),
);

export type DurationUnit = typeof DurationUnit.Type;

export const ApproveTimeOffRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    TimeOffId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    RuleFailureAction: optionalKey(optionalRestJsonMember(RuleFailureAction)),
  }),
);

export type ApproveTimeOffRequest = typeof ApproveTimeOffRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    FieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateTimeOffRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ShiftActivityId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    StartAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    ApprovalType: ApprovalType,
    RuleFailureAction: optionalKey(optionalRestJsonMember(RuleFailureAction)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type CreateTimeOffRequest = typeof CreateTimeOffRequest.Type;

export const TimeOffValidationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Severity: TimeOffValidationSeverity,
    Code: TimeOffValidationCode,
  }).annotate({ identifier: "TimeOffValidationResult" }),
);

export type TimeOffValidationResult = typeof TimeOffValidationResult.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-52560000).annotate({
        expected: "a value greater than or equal to -52560000",
      }),
      isLessThanOrEqualTo(52560000).annotate({
        expected: "a value less than or equal to 52560000",
      }),
    ),
    Unit: DurationUnit,
  }).annotate({ identifier: "Duration" }),
);

export type Duration = typeof Duration.Type;

export const GetTimeOffResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimeOffId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ShiftActivityId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    StartAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: TimeOffStatus,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    ValidationResults: optionalKey(
      optionalRestJsonMember(Schema_Array(TimeOffValidationResult)),
    ),
    CreatedBy: ActorInfo,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedBy: optionalKey(optionalRestJsonMember(ActorInfo)),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetTimeOffResponseContent = typeof GetTimeOffResponseContent.Type;

export const PutTimeOffBalanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ShiftActivityId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Balance: Duration,
  }),
);

export type PutTimeOffBalanceRequest = typeof PutTimeOffBalanceRequest.Type;
