// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Json,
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
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]{1,256}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]{1,128}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{20,64}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x00-\\x7F]+$", "u")),
);

export const CreateAbuseReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      correlationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateAbuseReportResponseContent =
  typeof CreateAbuseReportResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const AccessDeniedException = ConflictException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const GetAbuseReportStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
);

export type GetAbuseReportStatusRequest =
  typeof GetAbuseReportStatusRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ListAbuseReportStatusesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      correlationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListAbuseReportStatusesRequest =
  typeof ListAbuseReportStatusesRequest.Type;

export const ReportData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        xarf: Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "xarf" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReportData", format: "password" }),
);

export type ReportData = typeof ReportData.Type;

export const SubmissionRequirement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "SubmissionRequirement" }),
);

export type SubmissionRequirement = typeof SubmissionRequirement.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ReportSubmissionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportSubmissionStatus" }),
);

export type ReportSubmissionStatus = typeof ReportSubmissionStatus.Type;

export const ReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReasonCode" }),
);

export type ReasonCode = typeof ReasonCode.Type;

export const CreateAbuseReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    report: ReportData,
    correlationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateAbuseReportRequest = typeof CreateAbuseReportRequest.Type;

export const SubmissionRequirementException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      unmetRequirements: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SubmissionRequirement).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
    }),
);

export type SubmissionRequirementException =
  typeof SubmissionRequirementException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetAbuseReportStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      correlationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      status: ReportSubmissionStatus,
      description: Schema_String,
      reasonCode: optionalKey(optionalRestJsonMember(ReasonCode)),
      submittedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetAbuseReportStatusResponseContent =
  typeof GetAbuseReportStatusResponseContent.Type;

export const ReportStatusListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(64),
      schemaPattern_3,
    ),
    correlationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    status: ReportSubmissionStatus,
    description: Schema_String,
    reasonCode: optionalKey(optionalRestJsonMember(ReasonCode)),
  }).annotate({ identifier: "ReportStatusListItem" }),
);

export type ReportStatusListItem = typeof ReportStatusListItem.Type;

export const ListAbuseReportStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reports: Schema_Array(ReportStatusListItem).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListAbuseReportStatusesResponseContent =
  typeof ListAbuseReportStatusesResponseContent.Type;
